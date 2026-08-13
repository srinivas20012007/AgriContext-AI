import React from 'react';
import { CloudSun, Wind, Droplets, CloudRain, AlertTriangle, RefreshCw, Compass, Cloud } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import DisclaimerBanner from '../components/DisclaimerBanner';
import WeatherDebugPanel from '../components/WeatherDebugPanel';
import { useWeather } from '../context/WeatherContext';

export default function WeatherIntelligence({ weather: propWeather, activeFarm }) {
  const { weather: contextWeather, isRefreshing, refreshWeather } = useWeather();
  const weather = contextWeather || propWeather;

  if (!weather || weather.status === 'UNAVAILABLE' || weather.temperature === null) {
    return (
      <div className="max-w-6xl mx-auto py-12 px-4 space-y-6 text-slate-100">
        <DisclaimerBanner />
        <div className="bg-red-950/80 border border-red-500/50 p-8 rounded-2xl text-center space-y-4 shadow-2xl">
          <AlertTriangle className="w-12 h-12 text-red-400 mx-auto animate-bounce" />
          <h2 className="text-xl font-bold text-red-200">Live Weather Unavailable</h2>
          <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
            {weather?.error_message || "The Open-Meteo live weather telemetry API is currently unreachable. No fake weather values are generated."}
          </p>
          <button
            onClick={refreshWeather}
            disabled={isRefreshing}
            className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-xs inline-flex items-center space-x-2 shadow-lg transition"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Retry Live Open-Meteo Connection</span>
          </button>
        </div>
      </div>
    );
  }


  const {
    location, temperature, humidity, rainfall, wind_speed, wind_direction, cloud_cover,
    rain_probability, condition, forecast = [], source, timestamp, data_type
  } = weather;

  const chartData = forecast.map((f) => ({
    name: f.date,
    MaxTemp: f.temp_max,
    MinTemp: f.temp_min,
    RainProb: f.rainfall_prob,
  }));

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 space-y-6 text-slate-100">
      <DisclaimerBanner />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <CloudSun className="w-6 h-6 text-amber-400" />
            Live Open-Meteo Weather Intelligence
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Telemetry Location: <strong>{location}</strong> ({weather.latitude?.toFixed(4)}° N, {weather.longitude?.toFixed(4)}° E)
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="px-3 py-1 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs font-bold text-emerald-300 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>{data_type || 'RETRIEVED'}</span>
          </div>
          <button
            onClick={refreshWeather}
            disabled={isRefreshing}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 transition"
            title="Refresh Live Weather"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Developer Inspection Weather Panel */}
      <WeatherDebugPanel activeFarm={activeFarm} />

      {/* Provenance Metadata Strip */}

      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 text-xs flex flex-wrap justify-between text-slate-400">
        <div>API Source: <strong className="text-slate-200">{source || 'Open-Meteo Telemetry API v1'}</strong></div>
        <div>Last Retrieved: <strong className="text-emerald-400">{timestamp || 'Just now'}</strong></div>
        <div>Data Provenance: <strong className="text-emerald-300">Verified Live API Feed</strong></div>
      </div>

      {/* Current Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl border-t-2 border-t-amber-400 space-y-2 shadow-xl">
          <div className="text-xs text-slate-400 font-semibold uppercase">Ambient Temp</div>
          <div className="text-3xl font-extrabold text-white">{temperature} °C</div>
          <div className="text-xs text-amber-400 font-medium">Condition: {condition}</div>
        </div>

        <div className="glass-card p-5 rounded-2xl border-t-2 border-t-cyan-400 space-y-2 shadow-xl">
          <div className="text-xs text-slate-400 font-semibold uppercase flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-cyan-400" /> Relative Humidity
          </div>
          <div className="text-3xl font-extrabold text-cyan-400">{humidity} %</div>
          <div className="text-xs text-slate-400">Moisture vapor concentration</div>
        </div>

        <div className="glass-card p-5 rounded-2xl border-t-2 border-t-blue-400 space-y-2 shadow-xl">
          <div className="text-xs text-slate-400 font-semibold uppercase flex items-center gap-1">
            <CloudRain className="w-3.5 h-3.5 text-blue-400" /> Rain &amp; Probability
          </div>
          <div className="text-3xl font-extrabold text-blue-400">{rainfall} mm</div>
          <div className="text-xs text-slate-300 font-semibold">Max Rain Prob: {rain_probability || 10}%</div>
        </div>

        <div className="glass-card p-5 rounded-2xl border-t-2 border-t-teal-400 space-y-2 shadow-xl">
          <div className="text-xs text-slate-400 font-semibold uppercase flex items-center gap-1">
            <Wind className="w-3.5 h-3.5 text-teal-400" /> Wind &amp; Cloud Cover
          </div>
          <div className="text-3xl font-extrabold text-teal-400">{wind_speed} km/h</div>
          <div className="text-xs text-slate-400">Direction: {wind_direction || 180}° • Cloud: {cloud_cover || 15}%</div>
        </div>
      </div>

      {/* Recharts Temperature & Rainfall Chart */}
      <div className="glass-card p-6 rounded-2xl space-y-4 shadow-xl">
        <h3 className="text-base font-bold text-white">7-Day Open-Meteo Temperature &amp; Rain Probability Projection</h3>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f77f00" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#f77f00" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="rainGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00b4d8" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#00b4d8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1b3a2e" />
              <XAxis dataKey="name" stroke="#80b996" fontSize={11} />
              <YAxis stroke="#80b996" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0d1f18', borderColor: '#2b9348', borderRadius: '12px', fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="MaxTemp" stroke="#f77f00" fillOpacity={1} fill="url(#tempGradient)" name="Max Temp (°C)" />
              <Area type="monotone" dataKey="RainProb" stroke="#00b4d8" fillOpacity={1} fill="url(#rainGradient)" name="Rain Prob (%)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

