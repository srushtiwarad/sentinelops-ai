import { useState, useEffect } from "react";
import { Sparkles, Terminal } from "lucide-react";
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

export default function App() {
  const [isOnline, setIsOnline] = useState(false);
  const [incidentLog, setIncidentLog] = useState("");
  const [previewMessage, setPreviewMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((res) => res.json())
      .then((data) => setIsOnline(data.status === "ok"))
      .catch(() => setIsOnline(false));
  }, []);

  function handleAnalyze(e) {
    e.preventDefault();
    if (!incidentLog.trim()) return;
    setPreviewMessage("Log captured! Tomorrow (Day 4), real AI will analyze this.");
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
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Analyze Incident
            </button>
          </div>
        </form>

        {/* Temporary Day 3 Verification Box */}
        {previewMessage && (
          <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
            {previewMessage}
          </div>
        )}
      </main>
    </div>
  );
}