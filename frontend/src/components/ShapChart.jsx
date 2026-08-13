import React from 'react';
import { ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';

export default function ShapChart({ title = "Feature Contribution Breakdown", features = [] }) {
  if (!features || features.length === 0) {
    return (
      <div className="glass-card p-6 rounded-2xl text-center text-slate-400 text-sm">
        No feature attribution data available. Run AI analysis to populate SHAP breakdown.
      </div>
    );
  }

  return (
    <div className="glass-card p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-white flex items-center gap-2">
            {title}
            <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">SHAP Explainable AI</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Quantified impact of soil, weather, and farm inputs on model predictions.</p>
        </div>
        <Info className="w-4 h-4 text-slate-400" />
      </div>

      <div className="space-y-4">
        {features.map((item, idx) => {
          const isPos = item.impact === 'positive';
          const absVal = Math.abs(item.shap_value || 0.1);
          const barWidth = Math.min(100, Math.max(12, absVal * 300));

          return (
            <div key={idx} className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-slate-200">{item.feature_label || item.feature}</span>
                <div className="flex items-center gap-1.5 font-semibold">
                  <span className="text-slate-400">Val: {item.value}</span>
                  <span className={isPos ? "text-emerald-400" : "text-rose-400"}>
                    {isPos ? "+" : ""}{item.shap_value}
                  </span>
                  {isPos ? (
                    <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5 text-rose-400" />
                  )}
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden flex">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    isPos ? "bg-emerald-500" : "bg-rose-500"
                  }`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>

              <p className="text-[11px] text-slate-400 mt-1.5 leading-snug">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
