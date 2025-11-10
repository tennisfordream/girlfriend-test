import { test, expect, Page } from '@playwright/test';
import {
  loginToGirlfrienAI,
  navigateToCompanion,
  sendMessage,
  requestImage,
  getGPointBalance,
  captureScreenshot,
  logTestResult,
  TestResult,
} from './test-utils';
import { TEST_CREDENTIALS, AI_COMPANIONS, TEST_MESSAGES } from './test-data';

/**
 * Test Suite: Girlfriend.ai Continuous Testing
 * Tests core functionality: chat, image requests, audio, and G-Point consumption
 */

test.describe('Girlfriend.ai Continuous Testing Suite', () => {
  let initialGPoints: number | null = null;

  test.beforeAll(async ({ browser }) => {
    // Setup: Login once for all tests
    const context = await browser.newContext();
    const page = await context.newPage();

    const loginSuccess = await loginToGirlfrienAI(
      page,
      TEST_CREDENTIALS.email,
      TEST_CREDENTIALS.password
    );

    if (!loginSuccess) {
      throw new Error('Failed to login to girlfriend.ai');
    }

    // Get initial G-Point balance
    initialGPoints = await getGPointBalance(page);
    console.log(`Initial G-Point balance: ${initialGPoints}`);

    await context.close();
  });

  // Test 1: Chat Functionality with all AI Companions
  for (const companion of AI_COMPANIONS) {
    test(`Chat Test - ${companion.name}`, async ({ page }) => {
      const testName = `chat-${companion.id}`;
      const startTime = Date.now();

      try {
        // Login
        const loginSuccess = await loginToGirlfrienAI(
          page,
          TEST_CREDENTIALS.email,
          TEST_CREDENTIALS.password
        );

        if (!loginSuccess) {
          throw new Error('Login failed');
        }

        // Navigate to companion
        const navSuccess = await navigateToCompanion(page, companion.id);
        if (!navSuccess) {
          throw new Error(`Failed to navigate to ${companion.name}`);
        }

        // Send greeting message
        const messageResult = await sendMessage(page, TEST_MESSAGES.greeting);

        if (!messageResult.success) {
          throw new Error('Failed to send message or receive response');
        }

        const duration = Date.now() - startTime;

        // Log successful result
        const result: TestResult = {
          testName,
          companionName: companion.name,
          status: 'pass',
          timestamp: new Date(),
          duration,
          details: `Successfully sent "${TEST_MESSAGES.greeting}" and received response in ${messageResult.responseTime}ms`,
        };

        await logTestResult(result);
      } catch (error) {
        const duration = Date.now() - startTime;
        const screenshot = await captureScreenshot(page, testName, companion.name);

        const result: TestResult = {
          testName,
          companionName: companion.name,
          status: 'fail',
          timestamp: new Date(),
          duration,
          details: `Chat test failed for ${companion.name}`,
          errorMessage: error instanceof Error ? error.message : String(error),
          screenshotPath: screenshot,
        };

        await logTestResult(result);
        throw error;
      }
    });
  }

  // Test 2: Image Request Test
  test('Image Request Test - Alina Zinchenko', async ({ page }) => {
    const companion = AI_COMPANIONS[0]; // Alina Zinchenko
    const testName = 'image-request-alina';
    const startTime = Date.now();

    try {
      // Login
      const loginSuccess = await loginToGirlfrienAI(
        page,
        TEST_CREDENTIALS.email,
        TEST_CREDENTIALS.password
      );

      if (!loginSuccess) {
        throw new Error('Login failed');
      }

      // Get initial G-Point balance
      const balanceBefore = await getGPointBalance(page);

      // Navigate to companion
      const navSuccess = await navigateToCompanion(page, companion.id);
      if (!navSuccess) {
        throw new Error('Failed to navigate to companion');
      }

      // Request image
      const imageResult = await requestImage(page);

      if (!imageResult.success) {
        throw new Error('Failed to request image');
      }

      // Get final G-Point balance
      const balanceAfter = await getGPointBalance(page);

      const duration = Date.now() - startTime;

      // Log successful result
      const result: TestResult = {
        testName,
        companionName: companion.name,
        status: 'pass',
        timestamp: new Date(),
        duration,
        details: `Image request successful. Response time: ${imageResult.responseTime}ms. Image locked: ${imageResult.imageLocked}. G-Points before: ${balanceBefore}, after: ${balanceAfter}`,
      };

      await logTestResult(result);
    } catch (error) {
      const duration = Date.now() - startTime;
      const screenshot = await captureScreenshot(page, testName, companion.name);

      const result: TestResult = {
        testName,
        companionName: companion.name,
        status: 'fail',
        timestamp: new Date(),
        duration,
        details: 'Image request test failed',
        errorMessage: error instanceof Error ? error.message : String(error),
        screenshotPath: screenshot,
      };

      await logTestResult(result);
      throw error;
    }
  });

  // Test 3: G-Point Balance Check
  test('G-Point Balance Verification', async ({ page }) => {
    const testName = 'gpoint-balance-check';
    const startTime = Date.now();

    try {
      // Login
      const loginSuccess = await loginToGirlfrienAI(
        page,
        TEST_CREDENTIALS.email,
        TEST_CREDENTIALS.password
      );

      if (!loginSuccess) {
        throw new Error('Login failed');
      }

      // Get current balance
      const currentBalance = await getGPointBalance(page);

      if (currentBalance === null) {
        throw new Error('Could not retrieve G-Point balance');
      }

      const duration = Date.now() - startTime;

      // Log successful result
      const result: TestResult = {
        testName,
        companionName: 'System',
        status: 'pass',
        timestamp: new Date(),
        duration,
        details: `Current G-Point balance: ${currentBalance}`,
      };

      await logTestResult(result);
    } catch (error) {
      const duration = Date.now() - startTime;
      const screenshot = await captureScreenshot(page, testName, 'system');

      const result: TestResult = {
        testName,
        companionName: 'System',
        status: 'fail',
        timestamp: new Date(),
        duration,
        details: 'G-Point balance check failed',
        errorMessage: error instanceof Error ? error.message : String(error),
        screenshotPath: screenshot,
      };

      await logTestResult(result);
      throw error;
    }
  });
});
