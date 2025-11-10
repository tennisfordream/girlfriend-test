import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";

/**
 * Home page - Entry point to the testing dashboard
 */
export default function Home() {
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Girlfriend.ai Test Platform
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Continuous automated testing for girlfriend.ai with hourly test runs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Automated Testing</h2>
            <p className="text-slate-600 mb-4">
              Runs comprehensive tests every hour to ensure girlfriend.ai is working correctly
            </p>
            <ul className="text-slate-600 space-y-2">
              <li>✓ Chat functionality tests</li>
              <li>✓ Image request tests</li>
              <li>✓ G-Point consumption tracking</li>
              <li>✓ Response time measurement</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Real-time Dashboard</h2>
            <p className="text-slate-600 mb-4">
              Monitor test results in real-time with detailed analytics and statistics
            </p>
            <ul className="text-slate-600 space-y-2">
              <li>✓ Live test status</li>
              <li>✓ Pass/fail statistics</li>
              <li>✓ Historical trends</li>
              <li>✓ Detailed error logs</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Smart Notifications</h2>
            <p className="text-slate-600 mb-4">
              Get instant alerts when tests fail with screenshots and detailed error information
            </p>
            <ul className="text-slate-600 space-y-2">
              <li>✓ Telegram notifications</li>
              <li>✓ Error screenshots</li>
              <li>✓ Detailed error messages</li>
              <li>✓ Test history tracking</li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <a
            href="/dashboard"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition"
          >
            Go to Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
