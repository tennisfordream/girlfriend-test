import { useEffect, useState } from 'react';
import { useRoute } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, ArrowLeft, CheckCircle, XCircle, Download } from 'lucide-react';
import { format } from 'date-fns';

export default function TestResults() {
  const [match, params] = useRoute('/test-results/:runId');
  const runId = params?.runId ? parseInt(params.runId) : null;

  const resultsQuery = trpc.tests.getResultsByRunId.useQuery(
    { runId: runId! },
    { enabled: !!runId }
  );

  const results = resultsQuery.data || [];
  const isLoading = resultsQuery.isLoading;

  if (!runId) {
    return <div>Invalid test run ID</div>;
  }

  const passed = results.filter(r => r.status === 'pass').length;
  const failed = results.filter(r => r.status === 'fail').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Test Run #{runId} Results
          </h1>
          <p className="text-slate-600">
            Detailed results for test run {runId}
          </p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Total Tests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{results.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Passed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{passed}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Failed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{failed}</div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Results */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Test Results</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
              </div>
            ) : results.length === 0 ? (
              <p className="text-slate-600">No test results found</p>
            ) : (
              <div className="space-y-4">
                {results.map((result) => (
                  <div
                    key={result.id}
                    className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {result.status === 'pass' ? (
                          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                        )}
                        <div>
                          <h3 className="font-semibold text-slate-900">{result.testName}</h3>
                          <p className="text-sm text-slate-600">{result.companionName}</p>
                        </div>
                      </div>
                      <Badge variant={result.status === 'pass' ? 'default' : 'destructive'}>
                        {result.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3 text-sm">
                      <div>
                        <p className="text-slate-600">Duration</p>
                        <p className="font-medium">{result.duration}ms</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Timestamp</p>
                        <p className="font-medium">{format(new Date(result.timestamp), 'HH:mm:ss')}</p>
                      </div>
                    </div>

                    {result.details && (
                      <div className="mb-3 p-3 bg-slate-100 rounded text-sm">
                        <p className="font-medium mb-1 text-slate-900">Details:</p>
                        <p className="text-slate-700">{result.details}</p>
                      </div>
                    )}

                    {result.errorMessage && (
                      <div className="mb-3 p-3 bg-red-50 rounded text-sm border border-red-200">
                        <p className="font-medium mb-1 text-red-900">Error:</p>
                        <p className="text-red-800">{result.errorMessage}</p>
                      </div>
                    )}

                    {result.screenshotUrl && (
                      <div className="mt-3">
                        <a
                          href={result.screenshotUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm"
                        >
                          <Download className="w-4 h-4" />
                          View Screenshot
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
