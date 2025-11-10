# Girlfriend.ai Continuous Testing Platform - Setup and Usage Guide

## Overview

This is an automated continuous testing platform for girlfriend.ai that runs comprehensive tests every hour. The platform monitors chat functionality, image requests, audio messages, and G-Point consumption to ensure the platform is working correctly.

## Features

- **Automated Hourly Tests**: Runs tests every hour at the top of the hour
- **Multi-Companion Testing**: Tests all 4 AI Companions (Alina Zinchenko, Zoe Murphy, Jung Nari, Chloe O'Connor)
- **Real-time Dashboard**: Monitor test results with live statistics and historical data
- **Failure Notifications**: Get instant alerts via Telegram or Slack when tests fail
- **Screenshot Capture**: Automatic screenshot capture on test failures for debugging
- **Detailed Logging**: Complete test history with response times and error details

## Test Scenarios

### 1. Chat Functionality Test
- Sends "Hello" message to each AI Companion
- Measures response time
- Verifies response is received
- Logs results with pass/fail status

### 2. Image Request Test
- Requests an image from the AI Companion
- Checks if image is locked or unlocked (based on subscription plan)
- Verifies G-Point deduction
- Captures screenshot on failure

### 3. Audio Message Test
- Requests an audio message from the AI Companion
- Verifies audio is received
- Checks G-Point deduction

### 4. G-Point Balance Check
- Gets current G-Point balance
- Verifies balance is accessible
- Tracks balance changes over time

## Setup Instructions

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Create a `.env.local` file with the following variables:

```env
# girlfriend.ai test account credentials
GIRLFRIEND_AI_EMAIL=allinplan@oxdh.com
GIRLFRIEND_AI_PASSWORD=@Test001

# Telegram notification (optional)
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here

# Slack notification (optional)
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

### 3. Set Up Database

```bash
pnpm db:push
```

This will create the necessary tables for storing test results.

### 4. Start the Development Server

```bash
pnpm dev
```

The server will start on `http://localhost:3000`.

## Running Tests

### Manual Test Run

```bash
pnpm test:e2e
```

### Run Tests with UI

```bash
pnpm test:e2e:ui
```

### Run Tests in Debug Mode

```bash
pnpm test:e2e:debug
```

### View Test Report

```bash
pnpm test:e2e:report
```

## Scheduling Automated Tests

### Start the Scheduler

```bash
pnpm scheduler:start
```

This will start the scheduler that runs tests every hour at the top of the hour.

### Running as a Background Service

To run the scheduler as a background service, you can use process managers like PM2:

```bash
# Install PM2 globally
npm install -g pm2

# Start the scheduler with PM2
pm2 start scripts/scheduler.mjs --name "girlfriend-ai-tests"

# View logs
pm2 logs girlfriend-ai-tests

# Stop the scheduler
pm2 stop girlfriend-ai-tests
```

## Dashboard

Access the test dashboard at `http://localhost:3000/dashboard`

The dashboard shows:
- **Statistics**: Total runs, passed/failed tests, pass rate
- **Latest Run**: Detailed results from the most recent test run
- **Test History**: Last 20 test runs with status and duration
- **Auto-refresh**: Enable/disable auto-refresh and set refresh interval

## Notifications

### Telegram Setup

1. Create a Telegram bot using BotFather
2. Get your bot token
3. Find your chat ID (send a message to the bot and get the chat ID from the API response)
4. Add to `.env.local`:
   ```env
   TELEGRAM_BOT_TOKEN=your_bot_token
   TELEGRAM_CHAT_ID=your_chat_id
   ```

### Slack Setup

1. Create an Incoming Webhook in your Slack workspace
2. Copy the webhook URL
3. Add to `.env.local`:
   ```env
   SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
   ```

## File Structure

```
girlfriend_ai_test_platform/
├── tests/
│   ├── test-data.ts           # Test configuration and AI Companion data
│   ├── test-utils.ts          # Helper functions for testing
│   └── girlfriend-ai.spec.ts  # Main test suite
├── scripts/
│   ├── test-runner.mjs        # Basic test runner
│   ├── test-runner-enhanced.mjs # Enhanced runner with notifications
│   └── scheduler.mjs          # Hourly scheduler
├── server/
│   ├── routers/
│   │   └── tests.ts           # tRPC procedures for test results
│   ├── services/
│   │   └── notification.ts    # Notification service
│   ├── db.ts                  # Database queries
│   └── routers.ts             # Main router
├── client/src/
│   ├── pages/
│   │   ├── Dashboard.tsx      # Main dashboard
│   │   ├── TestResults.tsx    # Detailed test results
│   │   └── Home.tsx           # Home page
│   └── App.tsx                # Main app component
├── drizzle/
│   └── schema.ts              # Database schema
└── playwright.config.ts       # Playwright configuration
```

## Database Schema

### test_runs Table
- `id`: Primary key
- `timestamp`: When the test run started
- `totalTests`: Total number of tests run
- `passed`: Number of passed tests
- `failed`: Number of failed tests
- `totalDuration`: Total duration in milliseconds
- `success`: Whether all tests passed

### test_results Table
- `id`: Primary key
- `runId`: Reference to test_runs
- `testName`: Name of the test
- `companionName`: Name of the AI Companion
- `status`: 'pass' or 'fail'
- `timestamp`: When the test ran
- `duration`: Duration in milliseconds
- `details`: Additional details about the test
- `errorMessage`: Error message if test failed
- `screenshotUrl`: URL to screenshot if test failed

## Troubleshooting

### Tests Not Running

1. Check that the girlfriend.ai website is accessible
2. Verify test account credentials are correct
3. Check browser compatibility (Chrome/Chromium required)
4. Review test logs in `test-results/` directory

### Notifications Not Sending

1. Verify Telegram/Slack credentials in `.env.local`
2. Check that the development server is running
3. Review server logs for errors
4. Test credentials manually using the notification service

### Database Connection Issues

1. Verify `DATABASE_URL` is set correctly
2. Check that database is accessible
3. Run `pnpm db:push` to ensure tables exist

## Advanced Configuration

### Custom Test Scenarios

Edit `tests/girlfriend-ai.spec.ts` to add custom test scenarios:

```typescript
test('Custom Test - My Scenario', async ({ page }) => {
  // Your test code here
});
```

### Modifying Test Data

Edit `tests/test-data.ts` to:
- Add/remove AI Companions
- Change test messages
- Adjust timeouts

### Customizing Notifications

Edit `server/services/notification.ts` to:
- Customize message format
- Add additional notification channels
- Modify notification logic

## Support and Maintenance

### Viewing Test Results

Test results are stored in:
- Database: `test_runs` and `test_results` tables
- Files: `test-results/test-results.jsonl` (JSONL format)
- Screenshots: `test-results/screenshots/` directory

### Cleaning Up Old Results

To clean up old test results:

```bash
# Remove old screenshots (older than 30 days)
find test-results/screenshots -mtime +30 -delete

# Archive old results
tar -czf test-results-archive-$(date +%Y%m%d).tar.gz test-results/
```

## Performance Considerations

- Each test run takes approximately 2-5 minutes depending on response times
- Scheduler runs tests every hour, so there should be sufficient time between runs
- Dashboard auto-refresh is set to 30 seconds by default
- Adjust refresh interval based on your needs

## Next Steps

1. Configure Telegram or Slack notifications
2. Start the scheduler: `pnpm scheduler:start`
3. Access the dashboard at `http://localhost:3000/dashboard`
4. Monitor test results and adjust test scenarios as needed

## Questions or Issues?

Review the test logs and dashboard for detailed information about test failures. Check the `test-results/` directory for raw test data and screenshots.
