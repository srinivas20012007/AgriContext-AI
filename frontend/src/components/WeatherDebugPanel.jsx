import React, { useState } from 'react';
import { Terminal, ChevronDown, ChevronUp, Cpu, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';

export default function WeatherDebugPanel({ activeFarm }) {
  const [isOpen, setIsOpen] = useState(false);
  const { weather, loading, isRefreshing, refreshWeather } = useWeather();

  if (!weather) return null;

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden text-xs font-mono my-4 shadow-xl">
      {/* Header Bar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2.5 bg-slate-900 hover:bg-slate-850 flex items-center justify-between text-slate-300 transition"
      >
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-white">Developer Weather Debug Inspection Panel</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-sans">
            Single Source Active
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-400">
            {weather.status === 'LIVE' ? (
              <span className="text-emerald-400 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> LIVE (Open-Meteo)</span>
            ) : (
              <span className="text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> UNAVAILABLE</span>
            )}
          </span>
          {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </button>

      {/* Expanded Debug Data */}
      {isOpen && (
        <div className="p-4 space-y-3 bg-slate-950 border-t border-slate-800 text-slate-300">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-[11px]">
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">API Provider:</span>
              <strong className="text-emerald-400">{weather.source || 'Open-Meteo'}</strong>
            </div>

            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Farm Location:</span>
              <strong className="text-white">{weather.location || activeFarm?.location}</strong>
            </div>

            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Exact Coordinates:</span>
              <strong className="text-cyan-300">{weather.latitude}° N, {weather.longitude}° E</strong>
            </div>

            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Last Retrieved:</span>
              <strong className="text-amber-300">{weather.retrieved_at || weather.timestamp}</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-center text-[11px]">
            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Temp</span>
              <span className="font-bold text-white">{weather.temperature !== null ? `${weather.temperature}°C` : 'N/A'}</span>
            </div>

            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Feels Like</span>
              <span className="font-bold text-slate-300">{weather.feels_like !== null ? `${weather.feels_like}°C` : 'N/A'}</span>
            </div>

            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Humidity</span>
              <span className="font-bold text-cyan-400">{weather.humidity !== null ? `${weather.humidity}%` : 'N/A'}</span>
            </div>

            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">24h Rain</span>
              <span className="font-bold text-blue-400">{weather.rainfall !== null ? `${weather.rainfall} mm` : 'N/A'}</span>
            </div>

            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Wind Speed</span>
              <span className="font-bold text-teal-400">{weather.wind_speed !== null ? `${weather.wind_speed} km/h` : 'N/A'}</span>
            </div>

            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">Cloud Cover</span>
              <span className="font-bold text-slate-300">{weather.cloud_cover !== null ? `${weather.cloud_cover}%` : 'N/A'}</span>
            </div>
          </div>

          <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center text-[10px] text-slate-400 truncate">
            <span className="truncate">Endpoint: <code className="text-emerald-400">{weather.api_endpoint || 'https://api.open-meteo.com/v1/forecast'}</code></span>
            <button
              onClick={refreshWeather}
              disabled={isRefreshing}
              className="px-3 py-1 bg-emerald-700 hover:bg-emerald-600 text-white rounded font-sans font-bold flex items-center gap-1 shrink-0"
            >
              <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Refreshing...' : 'Refresh Weather'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
