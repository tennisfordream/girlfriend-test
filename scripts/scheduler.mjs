#!/usr/bin/env node

/**
 * Test Scheduler
 * Runs tests every hour and logs results to database
 * Can be started as a background service
 */

import cron from 'node-cron';
import { spawn } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.dirname(__dirname);

// Store scheduler state
let isRunning = false;
let lastRunTime = null;
let nextRunTime = null;

/**
 * Execute test runner
 */
async function executeTests() {
  if (isRunning) {
    console.log(`[${new Date().toISOString()}] Tests already running, skipping...`);
    return;
  }

  isRunning = true;
  lastRunTime = new Date();

  console.log(`[${new Date().toISOString()}] Starting scheduled test run...`);

  return new Promise((resolve) => {
    const playwright = spawn('pnpm', ['test:e2e'], {
      cwd: projectRoot,
      stdio: 'pipe',
    });

    let output = '';
    let errorOutput = '';

    playwright.stdout.on('data', (data) => {
      output += data.toString();
      console.log(`[TEST] ${data.toString().trim()}`);
    });

    playwright.stderr.on('data', (data) => {
      errorOutput += data.toString();
      console.error(`[TEST ERROR] ${data.toString().trim()}`);
    });

    playwright.on('close', (code) => {
      isRunning = false;
      const success = code === 0;

      console.log(`[${new Date().toISOString()}] Test run completed with code ${code}`);

      // Log to scheduler log file
      logSchedulerEvent({
        timestamp: new Date().toISOString(),
        type: 'test_run_completed',
        success,
        exitCode: code,
      });

      resolve(success);
    });

    playwright.on('error', (err) => {
      isRunning = false;
      console.error(`[${new Date().toISOString()}] Error running tests:`, err);

      logSchedulerEvent({
        timestamp: new Date().toISOString(),
        type: 'test_run_error',
        error: err.message,
      });

      resolve(false);
    });
  });
}

/**
 * Log scheduler events
 */
function logSchedulerEvent(event) {
  try {
    const logsDir = path.join(projectRoot, 'test-results', 'logs');

    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }

    const logFile = path.join(logsDir, 'scheduler.jsonl');
    fs.appendFileSync(logFile, JSON.stringify(event) + '\n');
  } catch (error) {
    console.error('Failed to log scheduler event:', error);
  }
}

/**
 * Get scheduler status
 */
function getStatus() {
  return {
    isRunning,
    lastRunTime,
    nextRunTime,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Start the scheduler
 * Runs tests every hour at the top of the hour
 */
function startScheduler() {
  console.log(`[${new Date().toISOString()}] Starting test scheduler...`);

  // Schedule tests to run every hour at minute 0
  // Cron format: minute hour day month day-of-week
  const task = cron.schedule('0 * * * *', async () => {
    nextRunTime = new Date(Date.now() + 3600000); // Next hour
    await executeTests();
  });

  // Calculate next run time
  const now = new Date();
  const nextHour = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours() + 1, 0, 0);
  nextRunTime = nextHour;

  console.log(`[${new Date().toISOString()}] Scheduler started. Next run: ${nextRunTime.toISOString()}`);

  // Log scheduler start
  logSchedulerEvent({
    timestamp: new Date().toISOString(),
    type: 'scheduler_started',
    nextRunTime: nextRunTime.toISOString(),
  });

  // Handle graceful shutdown
  process.on('SIGTERM', () => {
    console.log(`[${new Date().toISOString()}] Received SIGTERM, shutting down...`);
    task.stop();
    logSchedulerEvent({
      timestamp: new Date().toISOString(),
      type: 'scheduler_stopped',
      reason: 'SIGTERM',
    });
    process.exit(0);
  });

  process.on('SIGINT', () => {
    console.log(`[${new Date().toISOString()}] Received SIGINT, shutting down...`);
    task.stop();
    logSchedulerEvent({
      timestamp: new Date().toISOString(),
      type: 'scheduler_stopped',
      reason: 'SIGINT',
    });
    process.exit(0);
  });

  // Keep process alive
  return task;
}

/**
 * Main execution
 */
function main() {
  console.log('Girlfriend.ai Test Scheduler');
  console.log('=============================');
  console.log(`Started at: ${new Date().toISOString()}`);

  logSchedulerEvent({
    timestamp: new Date().toISOString(),
    type: 'scheduler_initialized',
  });

  startScheduler();

  // Expose status endpoint for monitoring
  console.log('Scheduler is running. Press Ctrl+C to stop.');
  console.log('Status:', getStatus());
}

main();

// Export for testing
export { executeTests, getStatus, logSchedulerEvent };
