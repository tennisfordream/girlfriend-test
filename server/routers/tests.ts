import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { getTestRunsList, getTestResultsByRunId, insertTestRun, insertTestResults } from "../db";

export const testsRouter = router({
  /**
   * Get all test runs with pagination
   */
  getRuns: publicProcedure
    .input(z.object({ limit: z.number().default(50) }).optional())
    .query(async ({ input }) => {
      const runs = await getTestRunsList(input?.limit || 50);
      return runs;
    }),

  /**
   * Get test results for a specific run
   */
  getResultsByRunId: publicProcedure
    .input(z.object({ runId: z.number() }))
    .query(async ({ input }) => {
      const results = await getTestResultsByRunId(input.runId);
      return results;
    }),

  /**
   * Get latest test run with all its results
   */
  getLatestRun: publicProcedure.query(async () => {
    const runs = await getTestRunsList(1);
    if (runs.length === 0) return null;

    const latestRun = runs[0];
    const results = await getTestResultsByRunId(latestRun.id);

    return {
      run: latestRun,
      results,
    };
  }),

  /**
   * Get test statistics
   */
  getStatistics: publicProcedure.query(async () => {
    const runs = await getTestRunsList(100);

    if (runs.length === 0) {
      return {
        totalRuns: 0,
        totalTests: 0,
        totalPassed: 0,
        totalFailed: 0,
        passRate: 0,
        averageDuration: 0,
      };
    }

    const totalRuns = runs.length;
    const totalTests = runs.reduce((sum, run) => sum + run.totalTests, 0);
    const totalPassed = runs.reduce((sum, run) => sum + run.passed, 0);
    const totalFailed = runs.reduce((sum, run) => sum + run.failed, 0);
    const passRate = totalTests > 0 ? (totalPassed / totalTests) * 100 : 0;
    const averageDuration = runs.reduce((sum, run) => sum + run.totalDuration, 0) / totalRuns;

    return {
      totalRuns,
      totalTests,
      totalPassed,
      totalFailed,
      passRate: Math.round(passRate * 100) / 100,
      averageDuration: Math.round(averageDuration),
    };
  }),

  /**
   * Get test history for a specific companion
   */
  getCompanionHistory: publicProcedure
    .input(z.object({ companionName: z.string(), limit: z.number().default(20) }))
    .query(async ({ input }) => {
      const runs = await getTestRunsList(100);
      const history = [];

      for (const run of runs) {
        const results = await getTestResultsByRunId(run.id);
        const companionResults = results.filter(
          (r) => r.companionName === input.companionName
        );

        if (companionResults.length > 0) {
          history.push({
            run,
            results: companionResults,
          });

          if (history.length >= input.limit) break;
        }
      }

      return history;
    }),
});
