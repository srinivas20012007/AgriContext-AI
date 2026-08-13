import React from 'react';
import { Clock, RefreshCw, Wifi } from 'lucide-react';

export default function FreshnessBadge({ freshness, onRefresh }) {
  const weatherStatus = freshness?.weather || { status: 'LIVE', age: '2m ago' };
  const soilStatus = freshness?.soil || { status: 'VALID', age: '1d ago' };
  const satelliteStatus = freshness?.satellite || { status: 'FRESH', age: '6h ago' };
  const marketStatus = freshness?.market || { status: 'CURRENT', age: '15m ago' };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
      <div className="flex items-center space-x-2">
        <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
        <span className="font-bold text-slate-200">Data Freshness Matrix:</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping mr-1"></span>
          <span>Weather: <strong>{weatherStatus.age}</strong> ({weatherStatus.status})</span>
        </div>

        <div className="px-2.5 py-1 rounded-md bg-blue-950/80 border border-blue-500/30 text-blue-300 flex items-center space-x-1">
          <span>Soil: <strong>{soilStatus.age}</strong></span>
        </div>

        <div className="px-2.5 py-1 rounded-md bg-purple-950/80 border border-purple-500/30 text-purple-300 flex items-center space-x-1">
          <span>Satellite: <strong>{satelliteStatus.age}</strong></span>
        </div>

        <div className="px-2.5 py-1 rounded-md bg-amber-950/80 border border-amber-500/30 text-amber-300 flex items-center space-x-1">
          <span>Mandi Price: <strong>{marketStatus.age}</strong></span>
        </div>
      </div>

      {onRefresh && (
        <button
          onClick={onRefresh}
          className="flex items-center space-x-1 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md transition font-medium text-xs border border-slate-700"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh All</span>
        </button>
      )}
    </div>
  );
}
