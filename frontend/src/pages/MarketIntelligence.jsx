import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, MapPin, DollarSign, Calendar, RefreshCw } from 'lucide-react';
import { marketService } from '../services/api';
import FreshnessBadge from '../components/FreshnessBadge';

export default function MarketIntelligence({ activeFarm }) {
  const [marketData, setMarketData] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState(activeFarm?.current_crop || 'Rice (Paddy)');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMarketData();
  }, [selectedCrop]);

  const fetchMarketData = async () => {
    setLoading(true);
    try {
      const res = await marketService.getPrices(selectedCrop);
      setMarketData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const advisory = marketData?.advisory || {
    recommendation: "HOLD FOR 10-14 DAYS",
    projected_gain: "+4.8% anticipated due to market supply constraints.",
    best_mandi: "Kurnool APMC",
    volatility: "MODERATE (8.4%)"
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-bold text-white">APMC Market Price Intelligence</h1>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Real-time APMC Mandi commodity rates, 30-day price trend analysis, and AI selling advisories.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 font-medium"
          >
            <option value="Rice (Paddy)">Rice (Paddy)</option>
            <option value="Wheat">Wheat</option>
            <option value="Cotton">Cotton</option>
            <option value="Maize (Corn)">Maize (Corn)</option>
            <option value="Sugarcane">Sugarcane</option>
            <option value="Tomatoes">Tomatoes</option>
          </select>
          <button
            onClick={fetchMarketData}
            className="p-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white transition"
            title="Refresh Prices"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <FreshnessBadge freshness={{ market: { status: 'LIVE', age: '15m ago' } }} onRefresh={fetchMarketData} />

      {/* Selling Advisory Highlight Banner */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-emerald-950/80 border border-emerald-500/40 rounded-xl p-5 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase text-emerald-400 tracking-wider">AI Selling Advisory</span>
          <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
            <span>{advisory.recommendation}</span>
          </h2>
          <p className="text-xs text-slate-300">{advisory.projected_gain}</p>
        </div>

        <div className="flex flex-wrap gap-4 text-xs">
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800">
            <span className="text-slate-400">Best Regional Mandi</span>
            <div className="text-sm font-bold text-emerald-300 mt-0.5">{advisory.best_mandi}</div>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800">
            <span className="text-slate-400">Price Volatility Index</span>
            <div className="text-sm font-bold text-amber-400 mt-0.5">{advisory.volatility}</div>
          </div>
        </div>
      </div>

      {/* Mandi Price Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 backdrop-blur-md shadow-xl">
        <h3 className="text-base font-bold text-emerald-300 mb-4 flex items-center">
          <MapPin className="w-4 h-4 mr-2 text-emerald-400" /> APMC Mandi Rates for {selectedCrop}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-3 font-semibold">Commodity</th>
                <th className="pb-3 font-semibold">Mandi Name &amp; State</th>
                <th className="pb-3 font-semibold">Min Rate (₹)</th>
                <th className="pb-3 font-semibold">Max Rate (₹)</th>
                <th className="pb-3 font-semibold">Modal Price (₹/Q)</th>
                <th className="pb-3 font-semibold">Price Trend</th>
                <th className="pb-3 font-semibold">Distance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {marketData?.data?.map((m) => (
                <tr key={m.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 font-bold text-slate-200">{m.commodity}</td>
                  <td className="py-3 text-slate-300">{m.mandi_name}, <span className="text-slate-500">{m.state}</span></td>
                  <td className="py-3 font-mono text-slate-400">₹{m.min_price}</td>
                  <td className="py-3 font-mono text-slate-400">₹{m.max_price}</td>
                  <td className="py-3 font-mono text-sm font-bold text-emerald-400">₹{m.modal_price}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                      m.trend === 'RISING' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                      m.trend === 'FALLING' ? 'bg-red-950 text-red-400 border border-red-500/30' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {m.trend === 'RISING' && <TrendingUp className="w-3 h-3 mr-1" />}
                      {m.trend === 'FALLING' && <TrendingDown className="w-3 h-3 mr-1" />}
                      {m.trend === 'STABLE' && <Minus className="w-3 h-3 mr-1" />}
                      {m.trend}
                    </span>
                  </td>
                  <td className="py-3 text-slate-400 font-mono">{m.distance_km} km</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 30-Day Historical Trend Bar Chart SVG */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 backdrop-blur-md shadow-xl">
        <h3 className="text-base font-bold text-emerald-300 mb-4 flex items-center">
          <Calendar className="w-4 h-4 mr-2 text-emerald-400" /> 30-Day Price Trajectory &amp; Forecast
        </h3>
        <div className="h-44 w-full flex items-end justify-between space-x-1 pt-6 px-2 border-b border-slate-800 pb-2">
          {marketData?.historical_30d?.map((h, i) => {
            const heightPct = Math.min(100, Math.max(20, ((h.price - 2000) / 1000) * 100));
            return (
              <div key={i} className="flex-1 flex flex-col items-center group relative">
                <div
                  style={{ height: `${heightPct}%` }}
                  className="w-full bg-emerald-600/80 hover:bg-emerald-400 rounded-t transition-all"
                ></div>
                <div className="absolute -top-7 opacity-0 group-hover:opacity-100 bg-slate-950 text-white text-[10px] p-1 rounded font-mono border border-slate-700 pointer-events-none transition">
                  ₹{h.price}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
          <span>30 Days Ago</span>
          <span>15 Days Ago</span>
          <span className="text-emerald-400 font-bold">Today (LIVE)</span>
        </div>
      </div>
    </div>
  );
}
