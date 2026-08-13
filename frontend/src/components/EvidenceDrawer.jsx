import React from 'react';
import { BookOpen, ExternalLink, CheckCircle, Database, Cpu, X } from 'lucide-react';

export default function EvidenceDrawer({ isOpen, onClose, evidence }) {
  if (!isOpen) return null;

  const sources = evidence?.sources || [
    { name: "Open-Meteo v2 Telemetry API", type: "Weather", weight: "25%", citation: "https://open-meteo.com" },
    { name: "Sentinel-2 L2A Multispectral", type: "Satellite NDVI", weight: "30%", citation: "https://sentinels.copernicus.eu" },
    { name: "ICAR Agronomic Soil DB", type: "Soil Limits", weight: "25%", citation: "https://icar.org.in" },
    { name: "XGBoost v2.4 ML Model", type: "Ensemble AI", weight: "20%", citation: "AgriContext Model Registry" }
  ];

  const inputs = evidence?.inputs_snapshot || {};

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex justify-end animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border-l border-emerald-500/30 h-full p-6 overflow-y-auto flex flex-col text-slate-100 shadow-2xl">
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-emerald-300">Evidence & Source Provenance</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 flex-1">
          <p className="text-xs text-slate-400">
            Every AgriContext AI prediction is grounded in multi-modal evidence from verified scientific datasets, satellite telemetry, and trained machine learning models.
          </p>

          <h4 className="text-xs font-bold uppercase text-emerald-400 tracking-wider flex items-center">
            <Database className="w-3.5 h-3.5 mr-1" /> Data Sources &amp; Model Weights
          </h4>

          <div className="space-y-2.5">
            {sources.map((src, idx) => (
              <div key={idx} className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs flex justify-between items-center">
                <div>
                  <div className="font-bold text-slate-200">{src.name}</div>
                  <div className="text-slate-400 mt-0.5">{src.type} • Weight: <span className="text-emerald-400 font-semibold">{src.weight}</span></div>
                </div>
                <a
                  href={src.citation}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white rounded transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>

          <h4 className="text-xs font-bold uppercase text-emerald-400 tracking-wider flex items-center pt-2">
            <Cpu className="w-3.5 h-3.5 mr-1" /> Input Snapshot (Feature Vector)
          </h4>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-[11px] space-y-1 text-slate-300 overflow-x-auto">
            {Object.keys(inputs).length > 0 ? (
              Object.entries(inputs).map(([k, v]) => (
                <div key={k} className="flex justify-between py-0.5 border-b border-slate-900">
                  <span className="text-slate-500">{k}:</span>
                  <span className="text-emerald-400 font-semibold">{String(v)}</span>
                </div>
              ))
            ) : (
              <p className="text-slate-500 italic">No input snapshot available.</p>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-500">
          AgriContext AI Model Version: <strong className="text-slate-400">v2.4-XGBoost (Audited)</strong>
        </div>
      </div>
    </div>
  );
}
