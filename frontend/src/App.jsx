import { useState, useEffect } from "react";
import { Sparkles, Terminal, Loader2, AlertCircle, AlertTriangle, Wrench } from "lucide-react";
import Sidebar from "./components/Sidebar";

const SAMPLE_INCIDENTS = [
  {
    label: "Database Timeout",
    log: "ERROR 2026-12-27 14:22:09 [db-pool] Connection timed out after 30000ms while querying table 'orders'. Active connections: 50/50.",
  },
  {
    label: "502 Bad Gateway",
    log: "NGINX 502 Bad Gateway: upstream prematurely closed connection while reading response header from upstream http://127.0.0.1:5000/api/checkout",
  },
  {
    label: "Memory Leak",
    log: "FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory in worker-service.js:142",
  },
];

const SEVERITY_STYLES = {
  High: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  Medium: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Low: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

export default function App() {
  const [isOnline, setIsOnline] = useState(false);
  const [incidentLog, setIncidentLog] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((res) => res.json())
      .then((data) => setIsOnline(data.status === "ok"))
      .catch(() => setIsOnline(false));
  }, []);

  async function handleAnalyze(e) {
    e.preventDefault();
    if (!incidentLog.trim()) return;

    setIsLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const response = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ log: incidentLog }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong while analyzing.");
      }

      setAnalysis(data);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot reach backend — make sure your backend server is running!"
          : err.message
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Left Sidebar Component */}
      <Sidebar isOnline={isOnline} />

      {/* Main Content Area */}
      <main className="flex-1 p-8 max-w-4xl mx-auto">
        <header className="mb-8">
          <h2 className="text-2xl font-bold text-white">Incident & Log Analyzer</h2>
          <p className="text-slate-400 text-sm mt-1">
            Paste a server error or click a sample below to diagnose root cause and fix.
          </p>
        </header>

        {/* Input Card */}
        <form
          onSubmit={handleAnalyze}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-3">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <span>Raw Error Log / Incident Description</span>
          </div>

          <textarea
            rows="5"
            value={incidentLog}
            onChange={(e) => setIncidentLog(e.target.value)}
            placeholder="Paste your stack trace, server error, or incident log here..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 font-mono focus:outline-none focus:border-indigo-500 transition"
          />

          {/* One-Click Sample Buttons for Recruiters */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 mr-1">Try a sample:</span>
            {SAMPLE_INCIDENTS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => setIncidentLog(sample.log)}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
              >
                {sample.label}
              </button>
            ))}
          </div>

          {/* Submit Button */}
          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={isLoading || !incidentLog.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium text-sm transition cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analyze Incident
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error State */}
        {error && (
          <div className="mt-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* AI Analysis Result Card */}
        {analysis && (
          <section className="mt-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  AI Diagnosis
                </p>
                <h3 className="text-xl font-bold text-white mt-1">
                  {analysis.title}
                </h3>
              </div>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                  SEVERITY_STYLES[analysis.severity] || SEVERITY_STYLES.Medium
                }`}
              >
                {analysis.severity} Severity
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="flex items-center gap-2 text-sm font-medium text-amber-300 mb-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Root Cause</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {analysis.rootCause}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-400 mb-2">
                <Wrench className="w-4 h-4" />
                <span>Recommended Fix</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {analysis.recommendedFix}
              </p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}