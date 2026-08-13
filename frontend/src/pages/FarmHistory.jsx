import React, { useEffect, useState } from 'react';
import { History, Calendar, FileText, TrendingUp, ShieldAlert } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { historyService } from '../services/api';

export default function FarmHistory({ activeFarm, onSelectAnalysis }) {
  const [historyData, setHistoryData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!activeFarm) return;
    setLoading(true);
    historyService.getHistory(activeFarm.id)
      .then((data) => {
        setHistoryData(data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [activeFarm]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto py-12 px-4 text-center text-slate-400 text-sm">
        Loading historical farm telemetry...
      </div>
    );
  }

  const records = historyData?.history || [];
  const trends = historyData?.trends || [];

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 space-y-6">
      <DisclaimerBanner />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <History className="w-6 h-6 text-emerald-400" />
            Historical Farm Analysis Logs & Trends
          </h1>
          <p className="text-xs text-slate-400">
            Historical evaluations for farm {historyData?.farm_id_code || activeFarm?.farm_id_code}.
          </p>
        </div>
      </div>

      {/* Recharts Historical Trend Line Chart */}
      {trends.length > 0 && (
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            Risk & Yield Trajectory Over Time
          </h3>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1b3a2e" />
                <XAxis dataKey="date" stroke="#80b996" fontSize={11} />
                <YAxis yAxisId="left" stroke="#f77f00" fontSize={11} />
                <YAxis yAxisId="right" orientation="right" stroke="#40916c" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0d1f18', borderColor: '#2b9348', borderRadius: '12px', fontSize: '12px' }}
                />
                <Line yAxisId="left" type="monotone" dataKey="risk_score" stroke="#f77f00" strokeWidth={2} name="Risk Score (0-100)" />
                <Line yAxisId="right" type="monotone" dataKey="expected_yield" stroke="#40916c" strokeWidth={2} name="Expected Yield (Tons/Acre)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* History Records Table */}
      <div className="glass-card p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-white">Past Analysis Runs</h3>

        {records.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-xs">No saved analysis records found for this farm.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4">Crop</th>
                  <th className="py-3 px-4">Growth Stage</th>
                  <th className="py-3 px-4">Risk Score</th>
                  <th className="py-3 px-4">Expected Yield</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {records.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-900/40">
                    <td className="py-3 px-4 text-slate-300 font-medium">{r.date}</td>
                    <td className="py-3 px-4 font-bold text-white">{r.crop}</td>
                    <td className="py-3 px-4 text-slate-300">{r.growth_stage}</td>
                    <td className="py-3 px-4 font-bold text-amber-400">{r.risk_score} ({r.risk_category})</td>
                    <td className="py-3 px-4 font-bold text-cyan-400">{r.expected_yield} T/A</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onSelectAnalysis(r)}
                        className="bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white px-3 py-1 rounded-lg text-xs font-semibold border border-emerald-500/40 transition-all"
                      >
                        Open Record
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
