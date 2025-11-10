import axios from 'axios';
import { TestResult } from '../../drizzle/schema';

/**
 * Notification service for sending test failure alerts
 * Supports Telegram and Slack
 */

interface NotificationConfig {
  telegramBotToken?: string;
  telegramChatId?: string;
  slackWebhookUrl?: string;
}

/**
 * Send notification via Telegram
 */
export async function sendTelegramNotification(
  config: NotificationConfig,
  testResult: TestResult,
  screenshotUrl?: string
): Promise<boolean> {
  if (!config.telegramBotToken || !config.telegramChatId) {
    console.warn('Telegram configuration missing');
    return false;
  }

  try {
    const message = `
🚨 *Test Failed!*

*Test:* ${testResult.testName}
*Companion:* ${testResult.companionName}
*Duration:* ${testResult.duration}ms
*Timestamp:* ${new Date(testResult.timestamp).toISOString()}

*Error:* ${testResult.errorMessage || 'Unknown error'}

*Details:* ${testResult.details || 'No additional details'}
${screenshotUrl ? `\n📸 [View Screenshot](${screenshotUrl})` : ''}
    `;

    const url = `https://api.telegram.org/bot${config.telegramBotToken}/sendMessage`;

    const response = await axios.post(url, {
      chat_id: config.telegramChatId,
      text: message,
      parse_mode: 'Markdown',
    });

    console.log('Telegram notification sent successfully');
    return true;
  } catch (error) {
    console.error('Failed to send Telegram notification:', error);
    return false;
  }
}

/**
 * Send notification via Slack
 */
export async function sendSlackNotification(
  config: NotificationConfig,
  testResult: TestResult,
  screenshotUrl?: string
): Promise<boolean> {
  if (!config.slackWebhookUrl) {
    console.warn('Slack webhook URL not configured');
    return false;
  }

  try {
    const color = testResult.status === 'fail' ? 'danger' : 'good';

    const payload = {
      attachments: [
        {
          color,
          title: `Test ${testResult.status.toUpperCase()}: ${testResult.testName}`,
          fields: [
            {
              title: 'Companion',
              value: testResult.companionName,
              short: true,
            },
            {
              title: 'Duration',
              value: `${testResult.duration}ms`,
              short: true,
            },
            {
              title: 'Timestamp',
              value: new Date(testResult.timestamp).toISOString(),
              short: false,
            },
            {
              title: 'Details',
              value: testResult.details || 'No additional details',
              short: false,
            },
          ],
          ...(testResult.errorMessage && {
            text: `*Error:* ${testResult.errorMessage}`,
          }),
          ...(screenshotUrl && {
            image_url: screenshotUrl,
          }),
        },
      ],
    };

    await axios.post(config.slackWebhookUrl, payload);

    console.log('Slack notification sent successfully');
    return true;
  } catch (error) {
    console.error('Failed to send Slack notification:', error);
    return false;
  }
}

/**
 * Send notification via both Telegram and Slack if configured
 */
export async function sendNotification(
  config: NotificationConfig,
  testResult: TestResult,
  screenshotUrl?: string
): Promise<{ telegram: boolean; slack: boolean }> {
  const results = {
    telegram: false,
    slack: false,
  };

  if (config.telegramBotToken && config.telegramChatId) {
    results.telegram = await sendTelegramNotification(config, testResult, screenshotUrl);
  }

  if (config.slackWebhookUrl) {
    results.slack = await sendSlackNotification(config, testResult, screenshotUrl);
  }

  return results;
}

/**
 * Get notification configuration from environment variables
 */
export function getNotificationConfig(): NotificationConfig {
  return {
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN,
    telegramChatId: process.env.TELEGRAM_CHAT_ID,
    slackWebhookUrl: process.env.SLACK_WEBHOOK_URL,
  };
}
