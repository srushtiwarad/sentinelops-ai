import { useState, useEffect } from "react";

export default function App() {
  const [backendStatus, setBackendStatus] = useState("Checking connection...");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((res) => res.json())
      .then((data) => setBackendStatus(`Connected: ${data.service} (${data.status})`))
      .catch(() => setBackendStatus("Backend offline — start your backend server!"));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-md w-full shadow-xl">
        <h1 className="text-2xl font-bold text-indigo-400">SentinelOps AI</h1>
        <p className="text-slate-400 mt-2 text-sm">
          Full-Stack AI Incident & Log Analyzer
        </p>

        <div className="mt-6 p-4 rounded-xl bg-slate-800/70 border border-slate-700">
          <p className="text-xs uppercase tracking-wider text-slate-400">
            Backend Status
          </p>
          <p className="mt-1 font-medium text-emerald-400">{backendStatus}</p>
        </div>
      </div>
    </div>
  );
}