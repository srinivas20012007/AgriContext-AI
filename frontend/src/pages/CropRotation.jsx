import React, { useState, useEffect } from 'react';
import { RotateCw, ShieldCheck, Sprout, Leaf, AlertCircle, ArrowRight } from 'lucide-react';
import { rotationService } from '../services/api';

export default function CropRotation({ activeFarm, analysis }) {
  const [rotData, setRotData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (analysis && analysis.rotation_snapshot) {
      setRotData(analysis.rotation_snapshot);
    } else if (activeFarm) {
      setLoading(true);
      rotationService.getRotation(activeFarm.id)
        .then((data) => setRotData(data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [activeFarm, analysis]);

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-400">
        <div className="animate-spin w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full mx-auto mb-3" />
        <p className="text-sm">Evaluating Agronomic Soil Recovery & Multi-Season Crop Rotation Plan...</p>
      </div>
    );
  }

  const rot = rotData || {
    current_crop: activeFarm ? activeFarm.current_crop : 'Tomato',
    recovery_index: 88.5,
    rotation_plan: [
      { season: "Season 1 (Upcoming)", crop: "Chickpea / Legume", crop_family: "Fabaceae", purpose: "Biological Nitrogen Fixation & Soil Restoration", expected_nitrogen_fixation_kg: 40.0 },
      { season: "Season 2 (Mid-term)", crop: "Maize / Millet", crop_family: "Poaceae", purpose: "Break Solanaceae Wilt Pathogens & Biomass Addition", expected_nitrogen_fixation_kg: 0.0 },
      { season: "Season 3 (Long-term)", crop: "Tomato / Pepper", crop_family: "Solanaceae", purpose: "High-value Cash Crop Return to Restored Soil", expected_nitrogen_fixation_kg: 0.0 }
    ],
    benefits: [
      "Disrupts bacterial wilt (Ralstonia solanacearum) and root-knot nematode lifecycles",
      "Adds ~40 kg/ha atmospheric Nitrogen via Rhizobia nodulation in Season 1",
      "Improves topsoil structure and organic carbon through deep millet rooting"
    ]
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border border-emerald-800/50 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-900/50 border border-emerald-500/40 rounded-xl text-emerald-400">
              <RotateCw className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100">Crop Rotation Intelligence & Soil Health Planner</h1>
              <p className="text-xs text-slate-400 mt-1">
                Multi-Season Agronomic Strategy • Current Crop: <b className="text-emerald-400">{rot.current_crop}</b>
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400">Soil Recovery Index</div>
            <div className="text-xl font-black text-emerald-400">{rot.recovery_index} / 100</div>
          </div>
        </div>
      </div>

      {/* 3-Season Visual Sequence Cards */}
      <div>
        <h2 className="text-base font-bold text-slate-200 mb-4 flex items-center gap-2">
          <Sprout className="w-5 h-5 text-emerald-400" />
          Recommended 3-Season Crop Rotation Sequence
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rot.rotation_plan.map((item, idx) => (
            <div
              key={item.season}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg relative flex flex-col justify-between hover:border-emerald-500/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 text-[11px] font-extrabold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
                    {item.season}
                  </span>
                  {item.expected_nitrogen_fixation_kg > 0 && (
                    <span className="text-[10px] font-bold text-teal-400 bg-teal-950/60 px-2 py-0.5 rounded border border-teal-800">
                      +{item.expected_nitrogen_fixation_kg} kg N/ha
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-extrabold text-slate-100 mb-1">{item.crop}</h3>
                <div className="text-xs font-semibold text-emerald-400 mb-3">{item.crop_family}</div>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  {item.purpose}
                </p>
              </div>

              {idx < rot.rotation_plan.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-slate-800 text-emerald-400 p-1 rounded-full border border-slate-700">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Agronomic Benefits & Biological Impact */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <h2 className="text-sm font-bold text-slate-200 mb-4 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Agronomic Biological Impact & Soil Restoration Benefits
        </h2>
        <div className="space-y-3">
          {rot.benefits.map((b, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
              <Leaf className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span className="text-xs text-slate-200 font-medium">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
