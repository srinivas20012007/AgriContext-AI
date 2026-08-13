import React from 'react';

export default function RiskGauge({ score = 45, category = 'MEDIUM' }) {
  const normalizedScore = Math.max(0, Math.min(100, score));
  
  // Calculate arc angle (180 deg semi-circle)
  const angle = (normalizedScore / 100) * 180;
  
  let colorClass = "stroke-emerald-500 text-emerald-400";
  let bgGradient = "from-emerald-500/20 to-transparent";
  let badgeBg = "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
  
  if (category === 'HIGH' || normalizedScore >= 65) {
    colorClass = "stroke-rose-500 text-rose-400";
    bgGradient = "from-rose-500/20 to-transparent";
    badgeBg = "bg-rose-500/20 text-rose-300 border-rose-500/40";
  } else if (category === 'MEDIUM' || normalizedScore >= 35) {
    colorClass = "stroke-amber-500 text-amber-400";
    bgGradient = "from-amber-500/20 to-transparent";
    badgeBg = "bg-amber-500/20 text-amber-300 border-amber-500/40";
  }

  return (
    <div className={`flex flex-col items-center justify-center p-6 rounded-2xl glass-card bg-gradient-to-b ${bgGradient} relative overflow-hidden`}>
      <div className="text-xs uppercase tracking-wider font-medium text-slate-400 mb-2">Overall Farm Risk Index</div>
      
      <div className="relative w-44 h-24 flex items-end justify-center">
        <svg className="w-44 h-44 -rotate-90 overflow-visible" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="40"
            className="stroke-slate-800"
            strokeWidth="10"
            fill="none"
            strokeDasharray="125.6 251.2" // Half circumference
            strokeLinecap="round"
          />
          <circle
            cx="50" cy="50" r="40"
            className={`${colorClass} transition-all duration-1000 ease-out`}
            strokeWidth="10"
            fill="none"
            strokeDasharray={`${(normalizedScore / 100) * 125.6} 251.2`}
            strokeLinecap="round"
          />
        </svg>
        
        <div className="absolute bottom-1 text-center">
          <span className="text-3xl font-extrabold tracking-tight text-white">{score}</span>
          <span className="text-xs text-slate-400 font-medium">/100</span>
        </div>
      </div>

      <div className={`mt-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${badgeBg}`}>
        {category} Risk
      </div>
    </div>
  );
}
