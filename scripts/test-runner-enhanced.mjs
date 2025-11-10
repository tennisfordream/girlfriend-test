#!/usr/bin/env node

/**
 * Enhanced Test Runner
 * Runs Playwright tests and logs results to database with notifications
 */

import { spawn } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.dirname(__dirname);

/**
 * Run Playwright tests
 */
async function runTests() {
  console.log(`[${new Date().toISOString()}] Starting test run...`);

  return new Promise((resolve) => {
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
        resolve(false);
      }
    });

    playwright.on('error', (err) => {
      console.error(`[${new Date().toISOString()}] Error running tests:`, err);
      resolve(false);
    });
  });
}

/**
 * Parse test results from JSONL file
 */
function parseTestResults() {
  try {
    const resultsDir = path.join(projectRoot, 'test-results');
    const testResultsFile = path.join(resultsDir, 'test-results.jsonl');

    if (!fs.existsSync(testResultsFile)) {
      console.log('No test results found');
      return [];
    }

    const content = fs.readFileSync(testResultsFile, 'utf-8');
    const lines = content.trim().split('\n').filter(line => line.length > 0);

    return lines.map(line => JSON.parse(line));
  } catch (error) {
    console.error('Error parsing test results:', error);
    return [];
  }
}

/**
 * Send failed test notifications
 */
async function sendFailureNotifications(results) {
  const failedTests = results.filter(r => r.status === 'fail');

  if (failedTests.length === 0) {
    console.log('No failed tests, skipping notifications');
    return;
  }

  console.log(`Sending notifications for ${failedTests.length} failed tests...`);

  for (const testResult of failedTests) {
    try {
      // Call the notification API endpoint
      const response = await axios.post(
        `http://localhost:3000/api/trpc/tests.notifyFailure`,
        {
          testResult,
          screenshotUrl: testResult.screenshotPath,
        }
      );

      console.log(`Notification sent for ${testResult.testName}`);
    } catch (error) {
      console.error(`Failed to send notification for ${testResult.testName}:`, error.message);
    }
  }
}

/**
 * Save test run summary to database
 */
async function saveTestRunSummary(results) {
  try {
    const passed = results.filter(r => r.status === 'pass').length;
    const failed = results.filter(r => r.status === 'fail').length;
    const totalDuration = results.reduce((sum, r) => sum + r.duration, 0);

    const summary = {
      timestamp: new Date().toISOString(),
      totalTests: results.length,
      passed,
      failed,
      totalDuration,
      success: failed === 0,
    };

    // Call the API to save the test run
    const response = await axios.post(
      `http://localhost:3000/api/trpc/tests.saveRun`,
      summary
    );

    console.log('Test run summary saved to database');
    return summary;
  } catch (error) {
    console.error('Failed to save test run summary:', error.message);
    return null;
  }
}

/**
 * Main execution
 */
async function main() {
  try {
    const success = await runTests();
    const results = parseTestResults();

    if (results.length > 0) {
      await saveTestRunSummary(results);
      await sendFailureNotifications(results);
    }

    process.exit(success ? 0 : 1);
  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  }
}

main();
