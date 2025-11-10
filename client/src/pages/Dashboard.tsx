import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard() {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30000); // 30 seconds

  // Fetch latest test run
  const latestRunQuery = trpc.tests.getLatestRun.useQuery(undefined, {
    refetchInterval: autoRefresh ? refreshInterval : false,
  });

  // Fetch statistics
  const statsQuery = trpc.tests.getStatistics.useQuery(undefined, {
    refetchInterval: autoRefresh ? refreshInterval : false,
  });

  // Fetch all runs
  const runsQuery = trpc.tests.getRuns.useQuery({ limit: 20 }, {
    refetchInterval: autoRefresh ? refreshInterval : false,
  });

  const latestRun = latestRunQuery.data;
  const stats = statsQuery.data;
  const runs = runsQuery.data;

  const isLoading = latestRunQuery.isLoading || statsQuery.isLoading || runsQuery.isLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Girlfriend.ai Test Dashboard
          </h1>
          <p className="text-slate-600">
            Continuous testing platform for girlfriend.ai with automated hourly test runs
          </p>
        </div>

        {/* Controls */}
        <div className="flex gap-4 mb-8">
          <Button
            onClick={() => {
              latestRunQuery.refetch();
              statsQuery.refetch();
              runsQuery.refetch();
            }}
            disabled={isLoading}
            variant="outline"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>

          <Button
            onClick={() => setAutoRefresh(!autoRefresh)}
            variant={autoRefresh ? 'default' : 'outline'}
          >
            {autoRefresh ? 'Auto-refresh: ON' : 'Auto-refresh: OFF'}
          </Button>

          <select
            value={refreshInterval}
            onChange={(e) => setRefreshInterval(parseInt(e.target.value))}
            className="px-4 py-2 border border-slate-300 rounded-md bg-white text-sm"
            disabled={!autoRefresh}
          >
            <option value={10000}>10 seconds</option>
            <option value={30000}>30 seconds</option>
            <option value={60000}>1 minute</option>
            <option value={300000}>5 minutes</option>
          </select>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Total Runs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.totalRuns}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Total Tests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.totalTests}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Passed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">{stats.totalPassed}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Failed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">{stats.totalFailed}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Pass Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{stats.passRate}%</div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Latest Run */}
        {latestRun && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Latest Test Run</CardTitle>
              <CardDescription>
                {format(new Date(latestRun.run.timestamp), 'PPpp')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-slate-600">Total Tests</p>
                    <p className="text-2xl font-bold">{latestRun.run.totalTests}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Passed</p>
                    <p className="text-2xl font-bold text-green-600">{latestRun.run.passed}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Failed</p>
                    <p className="text-2xl font-bold text-red-600">{latestRun.run.failed}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Duration</p>
                    <p className="text-2xl font-bold">{latestRun.run.totalDuration}ms</p>
                  </div>
                </div>

                {/* Test Results */}
                <div className="mt-6">
                  <h3 className="font-semibold mb-4">Test Results</h3>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {latestRun.results.map((result) => (
                      <div
                        key={result.id}
                        className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          {result.status === 'pass' ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )}
                          <div className="flex-1">
                            <p className="font-medium text-sm">{result.testName}</p>
                            <p className="text-xs text-slate-600">{result.companionName}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={result.status === 'pass' ? 'default' : 'destructive'}
                          >
                            {result.status}
                          </Badge>
                          <p className="text-xs text-slate-600 mt-1">{result.duration}ms</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Test Run History */}
        {runs && runs.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Test Run History</CardTitle>
              <CardDescription>Last 20 test runs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {runs.map((run) => (
                  <div
                    key={run.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      {run.success ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                      <div>
                        <p className="font-medium text-sm">
                          {run.passed}/{run.totalTests} passed
                        </p>
                        <p className="text-xs text-slate-600">
                          {format(new Date(run.timestamp), 'PPpp')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={run.success ? 'default' : 'destructive'}>
                        {run.success ? 'Success' : 'Failed'}
                      </Badge>
                      <p className="text-xs text-slate-600 mt-1">{run.totalDuration}ms</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
          </div>
        )}
      </div>
    </div>
  );
}
