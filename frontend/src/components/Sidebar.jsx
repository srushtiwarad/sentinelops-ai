import { ShieldAlert, LayoutDashboard, History, Activity } from "lucide-react";

export default function Sidebar({ isOnline }) {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-5">
      <div>
        {/* Brand Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-indigo-500/20 rounded-xl border border-indigo-500/30">
            <ShieldAlert className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white leading-tight">
              SentinelOps
            </h1>
            <p className="text-xs text-indigo-400 font-medium">AI Incident Desk</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-indigo-500/15 text-indigo-300 font-medium text-sm border border-indigo-500/20">
            <LayoutDashboard className="w-4 h-4" />
            Analyzer
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
            <History className="w-4 h-4" />
            Past Incidents
          </button>
        </nav>
      </div>

      {/* Live Backend Status Pill */}
      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2.5">
        <Activity
          className={`w-4 h-4 ${isOnline ? "text-emerald-400" : "text-rose-400"}`}
        />
        <span className="text-xs text-slate-300">
          {isOnline ? "Backend Online" : "Backend Offline"}
        </span>
      </div>
    </aside>
  );
}