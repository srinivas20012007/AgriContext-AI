import React, { useState } from 'react';
import { GitCompare, Layers } from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';

export default function FarmComparison({ farms }) {
  const [farmAId, setFarmAId] = useState(farms[0]?.id || 1);
  const [farmBId, setFarmBId] = useState(farms[1]?.id || farms[0]?.id || 1);

  const farmA = farms.find((f) => f.id === parseInt(farmAId)) || farms[0];
  const farmB = farms.find((f) => f.id === parseInt(farmBId)) || farms[1] || farms[0];

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 space-y-6">
      <DisclaimerBanner />

      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <GitCompare className="w-6 h-6 text-emerald-400" />
          Side-by-Side Farm Profile & Telemetry Comparison
        </h1>
        <p className="text-xs text-slate-400">
          Compare soil structure, weather telemetry, crop suitability, and risk profiles across two farms.
        </p>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-4 rounded-xl flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-400">Select Farm A:</span>
          <select
            value={farmAId}
            onChange={(e) => setFarmAId(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-xs text-white p-2 rounded-xl"
          >
            {farms.map((f) => (
              <option key={f.id} value={f.id}>{f.farm_id_code} - {f.farmer_name}</option>
            ))}
          </select>
        </div>

        <div className="glass-card p-4 rounded-xl flex items-center justify-between">
          <span className="text-xs font-bold text-cyan-400">Select Farm B:</span>
          <select
            value={farmBId}
            onChange={(e) => setFarmBId(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-xs text-white p-2 rounded-xl"
          >
            {farms.map((f) => (
              <option key={f.id} value={f.id}>{f.farm_id_code} - {f.farmer_name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Grid */}
      {farmA && farmB && (
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white">Direct Parameter Comparison</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Parameter</th>
                  <th className="py-3 px-4 text-emerald-400">{farmA.farm_id_code} ({farmA.farmer_name})</th>
                  <th className="py-3 px-4 text-cyan-400">{farmB.farm_id_code} ({farmB.farmer_name})</th>
                  <th className="py-3 px-4">Variance / Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Location</td>
                  <td className="py-3 px-4">{farmA.location}</td>
                  <td className="py-3 px-4">{farmB.location}</td>
                  <td className="py-3 px-4 text-slate-400">{farmA.location === farmB.location ? 'Same Region' : 'Different Geography'}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Farm Area</td>
                  <td className="py-3 px-4">{farmA.farm_area} Acres</td>
                  <td className="py-3 px-4">{farmB.farm_area} Acres</td>
                  <td className="py-3 px-4 font-semibold text-white">{(farmA.farm_area - farmB.farm_area).toFixed(1)} Acres</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Soil Structure</td>
                  <td className="py-3 px-4">{farmA.soil_type}</td>
                  <td className="py-3 px-4">{farmB.soil_type}</td>
                  <td className="py-3 px-4 text-slate-400">{farmA.soil_type === farmB.soil_type ? 'Identical Texture' : 'Soil Variant'}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Irrigation System</td>
                  <td className="py-3 px-4">{farmA.irrigation_type}</td>
                  <td className="py-3 px-4">{farmB.irrigation_type}</td>
                  <td className="py-3 px-4 text-slate-400">{farmA.irrigation_type === farmB.irrigation_type ? 'Same Setup' : 'Different System'}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Active Crop</td>
                  <td className="py-3 px-4 font-bold text-emerald-400">{farmA.current_crop}</td>
                  <td className="py-3 px-4 font-bold text-cyan-400">{farmB.current_crop}</td>
                  <td className="py-3 px-4 text-slate-400">{farmA.current_crop === farmB.current_crop ? 'Same Crop' : 'Different Crop'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
