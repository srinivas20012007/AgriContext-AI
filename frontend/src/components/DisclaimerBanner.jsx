import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function DisclaimerBanner() {
  return (
    <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 mb-6 flex items-start gap-3 text-amber-200 text-xs sm:text-sm shadow-sm backdrop-blur-md">
      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-amber-300">Agricultural Decision Support Notice:</span> AgriContext AI provides AI/ML statistical decision-support and risk indicators. It does NOT issue medical, pesticide, or chemical prescriptions. Always consult qualified agronomists for real-world farming decisions.
      </div>
    </div>
  );
}
