# Girlfriend.ai Continuous Testing Platform - TODO

## Phase 3: Playwright Testing Project Setup
- [ ] Install Playwright and dependencies
- [ ] Create test configuration and base setup
- [ ] Set up environment variables for girlfriend.ai login credentials
- [ ] Create test data file with all AI Companion names

## Phase 4: Core Test Scenarios Development
- [ ] Test Scenario 1: Chat Functionality
  - [ ] Login to girlfriend.ai with test account
  - [ ] Send "Hello" message to each AI Companion
  - [ ] Verify response received
  - [ ] Measure response time
  - [ ] Log results (pass/fail, response time, message content)

- [ ] Test Scenario 2: Image Request
  - [ ] Request image from AI Companion
  - [ ] Verify image is received (locked or unlocked based on plan)
  - [ ] Check if G-Point is deducted correctly
  - [ ] Capture screenshot if image request fails
  - [ ] Log results (pass/fail, image status, G-Point deduction)

- [ ] Test Scenario 3: Audio Message
  - [ ] Request audio message from AI Companion
  - [ ] Verify audio is received
  - [ ] Check if G-Point is deducted correctly
  - [ ] Log results (pass/fail, audio received, G-Point deduction)

- [ ] Test Scenario 4: G-Point Balance Check
  - [ ] Get current G-Point balance before test
  - [ ] Perform action that costs G-Points
  - [ ] Get G-Point balance after action
  - [ ] Verify correct deduction
  - [ ] Log results (pass/fail, balance before/after, deduction amount)

## Phase 5: Continuous Execution and Result Logging
- [ ] Create database schema for test results
  - [ ] test_runs table (id, timestamp, status, total_tests, passed, failed)
  - [ ] test_results table (id, run_id, test_name, status, response_time, details, screenshot_url)
- [ ] Implement test runner script
- [ ] Set up hourly scheduler (cron job)
- [ ] Create logging system for test results
- [ ] Implement screenshot capture on failure

## Phase 6: Web Dashboard Development
- [ ] Create dashboard layout and navigation
- [ ] Build test results overview page
  - [ ] Show latest test run status
  - [ ] Display pass/fail statistics
  - [ ] Show test history timeline
- [ ] Build detailed test results page
  - [ ] Show individual test details
  - [ ] Display response times
  - [ ] Show screenshots for failed tests
- [ ] Create test control panel
  - [ ] Manual trigger for test run
  - [ ] View scheduled runs
  - [ ] Configure test settings
- [ ] Implement real-time updates (if needed)

## Phase 7: Notification System Integration
- [ ] Research Telegram/Slack integration options
- [ ] Implement failure notification handler
  - [ ] Capture screenshot on failure
  - [ ] Send notification with failure details
  - [ ] Include screenshot in notification
- [ ] Test notification delivery
- [ ] Set up notification configuration in dashboard

## Phase 8: Final Review and Documentation
- [ ] Test all scenarios end-to-end
- [ ] Verify dashboard functionality
- [ ] Verify notification system
- [ ] Create user documentation
- [ ] Create deployment guide
- [ ] Create test scenario documentation
- [ ] Verify hourly scheduler works correctly
- [ ] Performance optimization if needed

## Known Issues and Blockers
- (None yet)

## Notes
- Using Playwright for cross-browser testing capability
- All AI Companions will be tested in rotation
- Test results stored in database for historical tracking
- Dashboard provides real-time visibility into test status
- Hourly execution allows for continuous monitoring
