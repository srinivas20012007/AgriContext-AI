import React, { useState } from 'react';
import { MapPin, Layers, Satellite, Compass, Droplet, Eye, Maximize2 } from 'lucide-react';

export default function InteractiveMap({ activeFarm, analysis }) {
  const [activeLayer, setActiveLayer] = useState('ndvi'); // 'ndvi', 'soil', 'elevation'
  const [selectedMarker, setSelectedMarker] = useState(null);

  const farmName = activeFarm?.farmer_name || 'AgriContext Field Plot';
  const location = activeFarm?.location || 'Kurnool, Andhra Pradesh';
  const area = activeFarm?.farm_area || 4.5;
  const crop = activeFarm?.current_crop || 'Rice';

  // Sample plot boundary coordinates & markers
  const soilPins = [
    { id: 1, label: 'Soil Zone A (pH 6.5)', x: 160, y: 120, ph: 6.5, n: 85, moisture: '36%' },
    { id: 2, label: 'Soil Zone B (pH 6.8)', x: 280, y: 180, ph: 6.8, n: 92, moisture: '38%' },
    { id: 3, label: 'Low Moisture Sector', x: 220, y: 260, ph: 6.2, n: 74, moisture: '24%' },
  ];

  return (
    <div className="bg-slate-900/90 border border-emerald-500/20 rounded-xl p-5 backdrop-blur-md shadow-xl text-slate-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-emerald-300">Interactive Farm Boundary Map</h3>
            <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-950 border border-emerald-500/40 text-emerald-400 rounded-full">
              GPS Sentinel Synchronized
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {location} • Plot Area: {area} Acres • Active Crop: <strong className="text-emerald-400">{crop}</strong>
          </p>
        </div>

        {/* Layer Controls */}
        <div className="flex items-center space-x-2 bg-slate-950/80 p-1.5 rounded-lg border border-slate-800">
          <span className="text-xs text-slate-400 font-semibold px-2 flex items-center">
            <Layers className="w-3.5 h-3.5 mr-1" /> Layers:
          </span>
          <button
            onClick={() => setActiveLayer('ndvi')}
            className={`px-3 py-1 text-xs rounded-md font-semibold transition ${
              activeLayer === 'ndvi' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            NDVI Satellite
          </button>
          <button
            onClick={() => setActiveLayer('soil')}
            className={`px-3 py-1 text-xs rounded-md font-semibold transition ${
              activeLayer === 'soil' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Soil Pins
          </button>
          <button
            onClick={() => setActiveLayer('elevation')}
            className={`px-3 py-1 text-xs rounded-md font-semibold transition ${
              activeLayer === 'elevation' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Moisture Contour
          </button>
        </div>
      </div>

      {/* SVG Canvas Interactive Map */}
      <div className="relative w-full h-[340px] bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 500 350">
          {/* Background Grid Pattern */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.8" />
            </pattern>
            {/* Gradient Overlays */}
            <linearGradient id="ndviGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#84cc16" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#eab308" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="elevationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#0d9488" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Topography Lines */}
          <path d="M 50 100 Q 200 40 450 110" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M 30 200 Q 250 140 470 230" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Main Field Plot Polygon */}
          <polygon
            points="90,80 390,60 430,280 120,310"
            fill={activeLayer === 'ndvi' ? 'url(#ndviGradient)' : activeLayer === 'elevation' ? 'url(#elevationGradient)' : '#1e3a8a'}
            fillOpacity="0.45"
            stroke="#10b981"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Sub-zone Dividers */}
          <line x1="240" y1="70" x2="270" y2="295" stroke="#10b981" strokeWidth="1.5" strokeDasharray="6 4" />
          <text x="150" y="100" fill="#a7f3d0" fontSize="11" fontWeight="bold">ZONE 1 (West)</text>
          <text x="310" y="90" fill="#a7f3d0" fontSize="11" fontWeight="bold">ZONE 2 (East)</text>

          {/* Interactive Soil Sampling Pins */}
          {soilPins.map((pin) => (
            <g
              key={pin.id}
              className="cursor-pointer transition transform hover:scale-125"
              onClick={() => setSelectedMarker(pin)}
            >
              <circle cx={pin.x} cy={pin.y} r="14" fill="#047857" fillOpacity="0.6" stroke="#34d399" strokeWidth="2" />
              <circle cx={pin.x} cy={pin.y} r="5" fill="#34d399" />
              <text x={pin.x + 16} y={pin.y + 4} fill="#e2e8f0" fontSize="10" fontWeight="bold">
                {pin.label}
              </text>
            </g>
          ))}

          {/* North Arrow & Scale Indicator */}
          <g transform="translate(450, 40)">
            <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
            <text x="-4" y="-3" fill="#f8fafc" fontSize="10" fontWeight="bold">N</text>
            <polygon points="0,-12 -4,-4 4,-4" fill="#ef4444" />
          </g>
        </svg>

        {/* Overlay Details Tooltip */}
        {selectedMarker && (
          <div className="absolute bottom-4 left-4 bg-slate-900/95 border border-emerald-500/50 p-3 rounded-lg text-xs shadow-2xl max-w-xs backdrop-blur-md animate-fade-in">
            <div className="flex justify-between items-center mb-1">
              <strong className="text-emerald-300 font-bold">{selectedMarker.label}</strong>
              <button onClick={() => setSelectedMarker(null)} className="text-slate-400 hover:text-slate-100 ml-2">×</button>
            </div>
            <p className="text-slate-300">pH level: <strong className="text-white">{selectedMarker.ph}</strong></p>
            <p className="text-slate-300">Nitrogen: <strong className="text-white">{selectedMarker.n} kg/ha</strong></p>
            <p className="text-slate-300">Moisture: <strong className="text-white">{selectedMarker.moisture}</strong></p>
          </div>
        )}
      </div>

      {/* Map Legend */}
      <div className="mt-3 flex flex-wrap justify-between items-center text-xs text-slate-400">
        <div className="flex items-center space-x-4">
          <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-emerald-500 mr-1.5"></span> High Vegetation (NDVI &gt; 0.7)</span>
          <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-yellow-500 mr-1.5"></span> Moderate Stress (NDVI 0.4 - 0.7)</span>
          <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-red-500 mr-1.5"></span> Anomaly / Dry Sector</span>
        </div>
        <span className="text-slate-500 font-mono">Coordinate Center: 15.8281° N, 78.0373° E</span>
      </div>
    </div>
  );
}
