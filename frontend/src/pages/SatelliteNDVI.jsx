import React, { useState, useEffect } from 'react';
import { Satellite, Eye, Layers, TrendingUp, Info, Cloud, Cpu } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ndviService } from '../services/api';
import InteractiveMap from '../components/InteractiveMap';
import FreshnessBadge from '../components/FreshnessBadge';

export default function SatelliteNDVI({ activeFarm, analysis }) {
  const [ndviData, setNdviData] = useState(null);
  const [hoveredCell, setHoveredCell] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState('NDVI'); // 'NDVI', 'EVI', 'NDWI'

  useEffect(() => {
    if (analysis && analysis.ndvi_snapshot) {
      setNdviData(analysis.ndvi_snapshot);
    } else if (activeFarm) {
      setLoading(true);
      ndviService.getNDVI(activeFarm.id)
        .then((data) => setNdviData(data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [activeFarm, analysis]);

  const ndvi = ndviData || {
    mean_ndvi: 0.72,
    evi: 0.63,
    ndwi: 0.30,
    health_category: "Dense & Healthy Canopy",
    recommendation: "Canopy vigor is optimal. Maintain current irrigation and nitrogen management.",
    grid_matrix: [
      [0.68, 0.72, 0.75, 0.71, 0.69],
      [0.70, 0.74, 0.78, 0.76, 0.72],
      [0.71, 0.76, 0.81, 0.79, 0.74],
      [0.69, 0.73, 0.77, 0.75, 0.70],
      [0.67, 0.70, 0.74, 0.72, 0.68]
    ],
    historical_trend: [
      { month: "Mar", ndvi: 0.35, benchmark: 0.30 },
      { month: "Apr", ndvi: 0.52, benchmark: 0.48 },
      { month: "May", ndvi: 0.68, benchmark: 0.61 },
      { month: "Jun", ndvi: 0.79, benchmark: 0.72 },
      { month: "Jul", ndvi: 0.76, benchmark: 0.70 },
      { month: "Aug", ndvi: 0.72, benchmark: 0.68 }
    ]
  };

  const getGridColor = (val) => {
    if (val >= 0.75) return 'bg-emerald-500 text-slate-950 font-bold border-emerald-400';
    if (val >= 0.60) return 'bg-emerald-600/80 text-white font-semibold border-emerald-500';
    if (val >= 0.45) return 'bg-yellow-500/80 text-slate-950 font-semibold border-yellow-400';
    if (val >= 0.30) return 'bg-orange-500/80 text-white border-orange-400';
    return 'bg-red-600/80 text-white border-red-500';
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto text-slate-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border border-emerald-800/50 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-900/50 border border-emerald-500/40 rounded-xl text-emerald-400">
              <Satellite className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100">Satellite Remote Sensing &amp; NDVI Analysis</h1>
              <p className="text-xs text-slate-400 mt-1">
                Sentinel-2 L2A Multispectral Infrared • {activeFarm ? activeFarm.farmer_name : 'Demo Farm'} ({activeFarm ? activeFarm.location : 'Punjab, India'})
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveIndex('NDVI')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition ${
                activeIndex === 'NDVI' ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              NDVI Index
            </button>
            <button
              onClick={() => setActiveIndex('EVI')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition ${
                activeIndex === 'EVI' ? 'bg-teal-600 text-white border-teal-400' : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              EVI Canopy
            </button>
            <button
              onClick={() => setActiveIndex('NDWI')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition ${
                activeIndex === 'NDWI' ? 'bg-cyan-600 text-white border-cyan-400' : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              NDWI Water
            </button>
          </div>
        </div>
      </div>

      <FreshnessBadge freshness={{ satellite: { status: 'FRESH', age: '6 hours ago' } }} />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow-lg">
          <div className="text-xs text-slate-400 font-medium">Mean Canopy NDVI</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">{ndvi.mean_ndvi}</div>
          <div className="text-[11px] text-slate-500 mt-1">Range: -1.0 to +1.0</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow-lg">
          <div className="text-xs text-slate-400 font-medium">Enhanced Veg Index (EVI)</div>
          <div className="text-2xl font-black text-teal-400 mt-1">{ndvi.evi}</div>
          <div className="text-[11px] text-slate-500 mt-1">Canopy background calibrated</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow-lg">
          <div className="text-xs text-slate-400 font-medium">Water Index (NDWI)</div>
          <div className="text-2xl font-black text-cyan-400 mt-1">{ndvi.ndwi}</div>
          <div className="text-[11px] text-slate-500 mt-1">Leaf moisture status</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow-lg">
          <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
            <span>Satellite Telemetry</span>
            <Cloud className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="text-sm font-bold text-emerald-300 mt-2">Cloud Cover: 2.1%</div>
          <div className="text-[11px] text-slate-400 mt-1">Resolution: 10m / Pixel</div>
        </div>
      </div>

      {/* Feature 2: Interactive Farm Boundary Map */}
      <InteractiveMap activeFarm={activeFarm} analysis={analysis} />

      {/* Grid Heatmap & Trend Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 5x5 Spatial Grid Matrix */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              5x5 Spatial Canopy Density Heatmap ({activeIndex})
            </h2>
            <span className="text-[11px] text-slate-400">Resolution: 10m x 10m Pixels</span>
          </div>

          <div className="grid grid-cols-5 gap-2 p-3 bg-slate-950/80 rounded-xl border border-slate-800">
            {ndvi.grid_matrix.map((row, rIdx) =>
              row.map((val, cIdx) => (
                <div
                  key={`${rIdx}-${cIdx}`}
                  onMouseEnter={() => setHoveredCell({ r: rIdx + 1, c: cIdx + 1, val })}
                  onMouseLeave={() => setHoveredCell(null)}
                  className={`h-14 rounded-lg flex flex-col items-center justify-center border transition-transform hover:scale-105 cursor-pointer shadow-md ${getGridColor(val)}`}
                >
                  <span className="text-xs font-extrabold">{val}</span>
                  <span className="text-[9px] opacity-75">Zone [{rIdx + 1},{cIdx + 1}]</span>
                </div>
              ))
            )}
          </div>

          {hoveredCell ? (
            <div className="mt-3 p-2.5 bg-emerald-950/60 border border-emerald-800/60 rounded-lg text-xs text-emerald-300 flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>
                Zone [{hoveredCell.r},{hoveredCell.c}]: {activeIndex} <b>{hoveredCell.val}</b> — {hoveredCell.val >= 0.7 ? 'Optimal photosynthetic activity' : 'Moderate canopy density'}
              </span>
            </div>
          ) : (
            <div className="mt-3 p-2.5 bg-slate-950/40 text-slate-500 text-xs text-center rounded-lg">
              Hover over grid zones to inspect local canopy values.
            </div>
          )}
        </div>

        {/* Temporal Trend Chart */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              6-Month Temporal NDVI Vegetation Curve
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ndvi.historical_trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis domain={[0, 1.0]} stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Line type="monotone" dataKey="ndvi" name="Farm NDVI" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} />
                  <Line type="monotone" dataKey="benchmark" name="Regional Benchmark" stroke="#64748b" strokeWidth={2} strokeDasharray="4 4" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 p-3 bg-slate-950/60 border border-slate-800 rounded-xl text-xs text-slate-300">
            <span className="font-semibold text-emerald-400">Agronomic Satellite Insight:</span> {ndvi.recommendation}
          </div>
        </div>
      </div>
    </div>
  );
}

