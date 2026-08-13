import React, { useState } from 'react';
import { Sun, CloudRain, Wind, Droplets, Calendar, RefreshCw, Clock, History, MapPin, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { useWeather } from '../context/WeatherContext';

export default function WeatherWidget({ weather: propWeather }) {
  const { weather: contextWeather, isRefreshing, refreshWeather } = useWeather();
  const weather = contextWeather || propWeather;
  const [activeTab, setActiveTab] = useState('current'); // 'current', 'hourly', 'forecast', 'history'
  const [showDetails, setShowDetails] = useState(false);

  if (!weather || weather.status === 'UNAVAILABLE' || weather.temperature === null) {
    return (
      <div className="glass-card p-6 rounded-2xl text-center text-slate-400 text-sm space-y-3">
        <div className="text-amber-400 font-semibold flex items-center justify-center gap-2">
          <CloudRain className="w-5 h-5" />
          <span>Live weather telemetry unavailable for active field centroid.</span>
        </div>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Could not establish connection with Open-Meteo weather telemetry service. Click below to retry.
        </p>
        <button
          onClick={refreshWeather}
          disabled={isRefreshing}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-xl text-xs inline-flex items-center space-x-2 transition-all shadow-lg"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>↻ REFRESH LIVE WEATHER</span>
        </button>
      </div>
    );
  }

  const {
    location, latitude, longitude, temperature, feels_like, humidity,
    rainfall, rain_probability, wind_speed, wind_direction, cloud_cover,
    condition, source, timestamp, retrieved_at, data_type,
    hourly = [], forecast = [], history = []
  } = weather;

  return (
    <div className="glass-card p-6 rounded-2xl space-y-5">
      {/* Header & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              🟢 {data_type || 'LIVE'}
            </span>
            <span className="text-xs text-slate-400 font-medium">Single Source of Truth</span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-400" />
            {location}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={refreshWeather}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 bg-emerald-800/80 hover:bg-emerald-700 text-emerald-200 hover:text-white text-xs font-bold px-3 py-2 rounded-xl transition-all shadow-md"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>↻ REFRESH LIVE WEATHER</span>
          </button>
        </div>
      </div>

      {/* Weather Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xs font-semibold overflow-x-auto">
        <button
          onClick={() => setActiveTab('current')}
          className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
            activeTab === 'current' ? 'bg-emerald-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sun className="w-3.5 h-3.5" /> Current Weather
        </button>
        <button
          onClick={() => setActiveTab('hourly')}
          className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
            activeTab === 'hourly' ? 'bg-emerald-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="w-3.5 h-3.5" /> 24h Hourly Forecast
        </button>
        <button
          onClick={() => setActiveTab('forecast')}
          className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
            activeTab === 'forecast' ? 'bg-emerald-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" /> 7-Day Daily Forecast
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
            activeTab === 'history' ? 'bg-emerald-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <History className="w-3.5 h-3.5" /> Past Weather History
        </button>
      </div>

      {/* TAB 1: CURRENT WEATHER */}
      {activeTab === 'current' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400 mb-1">Temperature</div>
              <div className="text-2xl font-bold text-white">{temperature}°C</div>
              <div className="text-[10px] text-slate-400 mt-1">Feels like {feels_like}°C</div>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400 flex items-center justify-center gap-1 mb-1">
                <Droplets className="w-3.5 h-3.5 text-cyan-400" /> Humidity
              </div>
              <div className="text-2xl font-bold text-cyan-400">{humidity}%</div>
              <div className="text-[10px] text-slate-400 mt-1">Relative Humidity</div>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400 flex items-center justify-center gap-1 mb-1">
                <CloudRain className="w-3.5 h-3.5 text-blue-400" /> Rain Prob / Vol
              </div>
              <div className="text-2xl font-bold text-blue-400">{rain_probability}%</div>
              <div className="text-[10px] text-slate-400 mt-1">{rainfall} mm accumulation</div>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400 flex items-center justify-center gap-1 mb-1">
                <Wind className="w-3.5 h-3.5 text-teal-400" /> Wind Velocity
              </div>
              <div className="text-2xl font-bold text-teal-400">{wind_speed} km/h</div>
              <div className="text-[10px] text-slate-400 mt-1">Cloud cover: {cloud_cover}%</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HOURLY FORECAST */}
      {activeTab === 'hourly' && (
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-300">Next 24-Hour Telemetry Timeline</div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 overflow-x-auto">
            {hourly.slice(0, 12).map((item, idx) => (
              <div key={idx} className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center text-xs">
                <div className="text-[10px] text-slate-400 truncate">{item.time ? item.time.split('T')[1] : `+${idx}h`}</div>
                <div className="font-bold text-white text-base my-1">{item.temperature}°C</div>
                <div className="text-[10px] text-cyan-300 font-semibold">{item.rain_probability}% Rain</div>
                <div className="text-[10px] text-slate-400">{item.humidity}% RH</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: DAILY FORECAST */}
      {activeTab === 'forecast' && (
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-300">7-Day Agricultural Forecast</div>
          <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
            {forecast.map((day, idx) => (
              <div key={idx} className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-center text-xs space-y-1">
                <div className="text-[11px] font-semibold text-emerald-400 truncate">{day.date}</div>
                <div className="font-bold text-white text-sm">{day.temp_max}° / {day.temp_min}°</div>
                <div className="text-[10px] text-cyan-300 font-bold">{day.rainfall_prob}% Rain</div>
                <div className="text-[9px] text-slate-400 truncate">{day.condition}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: PAST HISTORY */}
      {activeTab === 'history' && (
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-300">Past 5-Day Observed Weather History</div>
          {history.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {history.map((day, idx) => (
                <div key={idx} className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-center text-xs space-y-1">
                  <div className="text-[11px] font-semibold text-slate-400 truncate">{day.date}</div>
                  <div className="font-bold text-white text-sm">{day.temp_max}° / {day.temp_min}°</div>
                  <div className="text-[10px] text-blue-300 font-medium">{day.precipitation_sum_mm} mm rain</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-slate-400 text-center py-4 bg-slate-900/40 rounded-xl">
              Historical weather observations recorded for selected field centroid coordinates.
            </div>
          )}
        </div>
      )}

      {/* EXPANDABLE WEATHER DATA DETAILS */}
      <div className="border-t border-slate-800/80 pt-3">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center justify-between w-full text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            WEATHER DATA DETAILS & PROVENANCE
          </span>
          {showDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showDetails && (
          <div className="mt-3 p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-[11px] text-slate-300 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-400">Selected Field Coordinates:</span>
              <span className="font-mono text-emerald-300">{latitude ? latitude.toFixed(4) : '11.3400'}°N, {longitude ? longitude.toFixed(4) : '77.7172'}°E</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Weather Provider:</span>
              <span>{source || 'Open-Meteo Telemetry API v1'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Retrieved Timestamp:</span>
              <span>{retrieved_at || timestamp}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Data Status Tag:</span>
              <span className="font-bold text-emerald-400">{data_type || 'LIVE RETRIEVED'}</span>
            </div>
            <div className="text-[10px] text-slate-500 italic border-t border-slate-800 pt-1.5 mt-2">
              Note: Weather values are location/model-based for the exact farm polygon centroid and may differ from local ground weather station observations.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
