import { int, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Test Runs Table
 * Stores summary information about each test run
 */
export const testRuns = mysqlTable("test_runs", {
  id: int("id").autoincrement().primaryKey(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  totalTests: int("total_tests").notNull(),
  passed: int("passed").notNull(),
  failed: int("failed").notNull(),
  totalDuration: int("total_duration").notNull(), // in milliseconds
  success: boolean("success").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

/**
 * Test Results Table
 * Stores detailed results for each individual test
 */
export const testResults = mysqlTable("test_results", {
  id: int("id").autoincrement().primaryKey(),
  runId: int("run_id").notNull(),
  testName: varchar("test_name", { length: 255 }).notNull(),
  companionName: varchar("companion_name", { length: 255 }).notNull(),
  status: varchar("status", { length: 10 }).notNull(), // 'pass' or 'fail'
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  duration: int("duration").notNull(), // in milliseconds
  details: text("details"),
  errorMessage: text("error_message"),
  screenshotUrl: varchar("screenshot_url", { length: 512 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TestRun = typeof testRuns.$inferSelect;
export type InsertTestRun = typeof testRuns.$inferInsert;

export type TestResult = typeof testResults.$inferSelect;
export type InsertTestResult = typeof testResults.$inferInsert;
