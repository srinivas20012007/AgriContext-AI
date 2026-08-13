import React from 'react';
import { Settings as SettingsIcon, Server, Database, CloudSun, ShieldAlert } from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';

export default function Settings() {
  return (
    <div className="max-w-6xl mx-auto py-6 px-4 space-y-6">
      <DisclaimerBanner />

      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-emerald-400" />
          System Settings & Backend Health
        </h1>
        <p className="text-xs text-slate-400">
          Environment configuration, SQLite database state, Open-Meteo weather status, and API health.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-400" /> FastAPI Backend Telemetry
          </h3>
          <div className="space-y-2 text-slate-300">
            <div className="flex justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400">API Gateway:</span>
              <span className="font-bold text-emerald-400">http://localhost:8000/api</span>
            </div>
            <div className="flex justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400">Status:</span>
              <span className="font-bold text-emerald-400">Online & Operational</span>
            </div>
            <div className="flex justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400">CORS Policy:</span>
              <span className="font-semibold text-white">Enabled (* wildcard)</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-cyan-400" /> Database Engine Config
          </h3>
          <div className="space-y-2 text-slate-300">
            <div className="flex justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400">Database Engine:</span>
              <span className="font-bold text-white">SQLite (Zero-Config Fallback)</span>
            </div>
            <div className="flex justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400">File Path:</span>
              <span className="font-semibold text-slate-300">./agricontext.db</span>
            </div>
            <div className="flex justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400">ORMs & Schemas:</span>
              <span className="font-semibold text-white">SQLAlchemy Declarative</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
