import React, { useState, useEffect } from 'react';
import { ShieldCheck, Search, Cpu, Clock, CheckCircle2, AlertTriangle, Eye, Filter } from 'lucide-react';
import { auditService } from '../services/api';

export default function AuditTrail() {
  const [logs, setLogs] = useState([]);
  const [roleFilter, setRoleFilter] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, [roleFilter]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await auditService.getLogs(roleFilter);
      setLogs(res.logs || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-bold text-white">Complete AI Inference Audit Trail</h1>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Immutable system execution record of every AI analysis, input feature vector, model signature, and latency metric.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 font-medium"
          >
            <option value="">All Roles</option>
            <option value="Farmer">Farmer</option>
            <option value="Admin">Admin</option>
            <option value="Researcher">Researcher</option>
          </select>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 backdrop-blur-md shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-3 font-semibold">Log ID &amp; Timestamp</th>
                <th className="pb-3 font-semibold">Model Version</th>
                <th className="pb-3 font-semibold">Role</th>
                <th className="pb-3 font-semibold">Action</th>
                <th className="pb-3 font-semibold">Latency</th>
                <th className="pb-3 font-semibold">Anomalies</th>
                <th className="pb-3 font-semibold text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {logs.map((l) => (
                <tr key={l.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 font-mono">
                    <span className="font-bold text-emerald-400">#{l.id}</span>
                    <div className="text-[11px] text-slate-500">{l.timestamp}</div>
                  </td>
                  <td className="py-3 text-slate-200 font-semibold">{l.model_version}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      l.user_role === 'Admin' ? 'bg-purple-950 text-purple-300 border border-purple-500/30' :
                      l.user_role === 'Researcher' ? 'bg-blue-950 text-blue-300 border border-blue-500/30' :
                      'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {l.user_role}
                    </span>
                  </td>
                  <td className="py-3 text-slate-300 font-mono text-[11px]">{l.action}</td>
                  <td className="py-3 font-mono text-slate-400">{l.execution_time_ms} ms</td>
                  <td className="py-3">
                    {l.anomaly_flags && l.anomaly_flags.length > 0 ? (
                      <span className="text-amber-400 font-bold flex items-center">
                        <AlertTriangle className="w-3.5 h-3.5 mr-1" /> {l.anomaly_flags.length} Anomaly
                      </span>
                    ) : (
                      <span className="text-emerald-400 flex items-center">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Clean
                      </span>
                    )}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => setSelectedLog(l)}
                      className="p-1.5 bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white rounded transition"
                      title="View Input/Output Snapshots"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for detailed log inspection */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-emerald-500/40 rounded-xl p-6 max-w-2xl w-full text-slate-100 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-emerald-300">Audit Log Payload Details #{selectedLog.id}</h3>
              <button onClick={() => setSelectedLog(null)} className="text-slate-400 hover:text-white text-lg">×</button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block font-semibold mb-1">Input Feature Vector</span>
                <pre className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-emerald-300 overflow-x-auto">
                  {JSON.stringify(selectedLog.input_snapshot, null, 2)}
                </pre>
              </div>

              <div>
                <span className="text-slate-400 block font-semibold mb-1">Output Response Payload</span>
                <pre className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-amber-300 overflow-x-auto">
                  {JSON.stringify(selectedLog.output_snapshot, null, 2)}
                </pre>
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white font-bold text-xs"
              >
                Close Audit Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
