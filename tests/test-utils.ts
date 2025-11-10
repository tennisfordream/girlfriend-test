import { Page, Browser, BrowserContext } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Test result interface for logging and reporting
 */
export interface TestResult {
  testName: string;
  companionName: string;
  status: 'pass' | 'fail';
  timestamp: Date;
  duration: number; // in milliseconds
  details: string;
  screenshotPath?: string;
  errorMessage?: string;
}

/**
 * Login to girlfriend.ai
 */
export async function loginToGirlfrienAI(
  page: Page,
  email: string,
  password: string
): Promise<boolean> {
  try {
    // Navigate to signin page
    await page.goto('/auth/signin', { waitUntil: 'networkidle' });

    // Click "Continue with Email"
    await page.click('a:has-text("Continue with Email")');
    await page.waitForURL('**/auth/signin/email', { timeout: 10000 });

    // Fill email
    const emailInput = page.locator('input[placeholder*="email"]').first();
    await emailInput.fill(email);

    // Fill password
    const passwordInput = page.locator('input[placeholder*="•"]').first();
    await passwordInput.fill(password);

    // Click sign in button
    await page.click('button:has-text("Sign in")');

    // Wait for navigation to complete
    await page.waitForURL('/', { timeout: 15000 });

    return true;
  } catch (error) {
    console.error('Login failed:', error);
    return false;
  }
}

/**
 * Navigate to a specific AI Companion's chat
 */
export async function navigateToCompanion(
  page: Page,
  companionId: string
): Promise<boolean> {
  try {
    await page.goto(`/chat/${companionId}`, { waitUntil: 'networkidle' });
    // Wait for chat interface to load
    await page.waitForSelector('button[aria-label="Add emoji"]', { timeout: 10000 });
    return true;
  } catch (error) {
    console.error(`Failed to navigate to companion ${companionId}:`, error);
    return false;
  }
}

/**
 * Send a message and wait for response
 */
export async function sendMessage(
  page: Page,
  message: string,
  timeoutMs: number = 60000
): Promise<{ success: boolean; responseTime: number; response?: string }> {
  const startTime = Date.now();

  try {
    // Find message input
    const messageInput = page.locator('input[placeholder*="Ask anything"]');
    await messageInput.fill(message);

    // Send message (press Enter or click send button)
    await messageInput.press('Enter');

    // Wait for response to appear
    // Look for new message from the AI (usually appears in chat area)
    const chatArea = page.locator('[role="log"]').first();
    await chatArea.waitFor({ state: 'visible', timeout: timeoutMs });

    // Wait a bit more for the response to fully render
    await page.waitForTimeout(2000);

    const responseTime = Date.now() - startTime;

    return {
      success: true,
      responseTime,
    };
  } catch (error) {
    const responseTime = Date.now() - startTime;
    console.error(`Failed to send message or receive response:`, error);
    return {
      success: false,
      responseTime,
    };
  }
}

/**
 * Request an image from the AI
 */
export async function requestImage(
  page: Page,
  timeoutMs: number = 60000
): Promise<{ success: boolean; responseTime: number; imageLocked?: boolean }> {
  const startTime = Date.now();

  try {
    // Send image request message
    const messageInput = page.locator('input[placeholder*="Ask anything"]');
    await messageInput.fill('Send me an image');
    await messageInput.press('Enter');

    // Wait for image to appear
    await page.waitForSelector('img[alt*="image"], img[src*="image"]', {
      timeout: timeoutMs,
    });

    const responseTime = Date.now() - startTime;

    // Check if image is locked (for lower tier plans)
    const lockedIndicator = await page.locator('.lock-icon, [aria-label*="locked"]').isVisible();

    return {
      success: true,
      responseTime,
      imageLocked: lockedIndicator,
    };
  } catch (error) {
    const responseTime = Date.now() - startTime;
    console.error('Failed to request image:', error);
    return {
      success: false,
      responseTime,
    };
  }
}

/**
 * Get current G-Point balance
 */
export async function getGPointBalance(page: Page): Promise<number | null> {
  try {
    // G-Point balance is typically shown in the header
    const balanceText = await page.locator('text=/\\d+ G-points/').first().textContent();
    if (balanceText) {
      const match = balanceText.match(/(\d+)/);
      return match ? parseInt(match[1]) : null;
    }
    return null;
  } catch (error) {
    console.error('Failed to get G-Point balance:', error);
    return null;
  }
}

/**
 * Capture screenshot on failure
 */
export async function captureScreenshot(
  page: Page,
  testName: string,
  companionName: string
): Promise<string | undefined> {
  try {
    const screenshotsDir = path.join(process.cwd(), 'test-results', 'screenshots');

    // Create directory if it doesn't exist
    if (!fs.existsSync(screenshotsDir)) {
      fs.mkdirSync(screenshotsDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${testName}-${companionName}-${timestamp}.png`;
    const filepath = path.join(screenshotsDir, filename);

    await page.screenshot({ path: filepath });
    return filepath;
  } catch (error) {
    console.error('Failed to capture screenshot:', error);
    return undefined;
  }
}

/**
 * Log test result to file
 */
export async function logTestResult(result: TestResult): Promise<void> {
  try {
    const resultsDir = path.join(process.cwd(), 'test-results');

    // Create directory if it doesn't exist
    if (!fs.existsSync(resultsDir)) {
      fs.mkdirSync(resultsDir, { recursive: true });
    }

    const resultsFile = path.join(resultsDir, 'test-results.jsonl');

    // Append result to JSONL file
    const line = JSON.stringify(result) + '\n';
    fs.appendFileSync(resultsFile, line);

    console.log(`Test result logged: ${result.testName} - ${result.status}`);
  } catch (error) {
    console.error('Failed to log test result:', error);
  }
}

/**
 * Get latest test results
 */
export async function getLatestTestResults(limit: number = 100): Promise<TestResult[]> {
  try {
    const resultsFile = path.join(process.cwd(), 'test-results', 'test-results.jsonl');

    if (!fs.existsSync(resultsFile)) {
      return [];
    }

    const content = fs.readFileSync(resultsFile, 'utf-8');
    const lines = content.trim().split('\n').filter(line => line.length > 0);

    return lines
      .slice(-limit)
      .map(line => JSON.parse(line) as TestResult)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  } catch (error) {
    console.error('Failed to get test results:', error);
    return [];
  }
}
