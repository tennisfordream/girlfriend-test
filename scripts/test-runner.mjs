#!/usr/bin/env node

import { spawn } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.dirname(__dirname);

/**
 * Run Playwright tests and log results
 */
async function runTests() {
  console.log(`[${new Date().toISOString()}] Starting test run...`);

  return new Promise((resolve, reject) => {
    const playwright = spawn('pnpm', ['test:e2e'], {
      cwd: projectRoot,
      stdio: 'inherit',
    });

    playwright.on('close', (code) => {
      if (code === 0) {
        console.log(`[${new Date().toISOString()}] Tests completed successfully`);
        resolve(true);
      } else {
        console.error(`[${new Date().toISOString()}] Tests failed with code ${code}`);
        resolve(false); // Don't reject, just log the failure
      }
    });

    playwright.on('error', (err) => {
      console.error(`[${new Date().toISOString()}] Error running tests:`, err);
      reject(err);
    });
  });
}

/**
 * Log test run to database
 */
async function logTestRun(success) {
  try {
    const resultsDir = path.join(projectRoot, 'test-results');
    const testResultsFile = path.join(resultsDir, 'test-results.jsonl');

    if (!fs.existsSync(testResultsFile)) {
      console.log('No test results found');
      return;
    }

    // Read test results
    const content = fs.readFileSync(testResultsFile, 'utf-8');
    const lines = content.trim().split('\n').filter(line => line.length > 0);

    const results = lines.map(line => JSON.parse(line));

    // Calculate summary
    const passed = results.filter(r => r.status === 'pass').length;
    const failed = results.filter(r => r.status === 'fail').length;
    const totalDuration = results.reduce((sum, r) => sum + r.duration, 0);

    const summary = {
      timestamp: new Date().toISOString(),
      totalTests: results.length,
      passed,
      failed,
      totalDuration,
      success,
    };

    console.log('Test Summary:', summary);

    // Log to summary file
    const summaryFile = path.join(resultsDir, 'test-summary.jsonl');
    fs.appendFileSync(summaryFile, JSON.stringify(summary) + '\n');
  } catch (error) {
    console.error('Error logging test run:', error);
  }
}

/**
 * Main execution
 */
async function main() {
  try {
    const success = await runTests();
    await logTestRun(success);
    process.exit(success ? 0 : 1);
  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  }
}

main();
