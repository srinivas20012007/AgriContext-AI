import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, ArrowRightLeft, TrendingUp, ShieldAlert, Sparkles } from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { simulationService } from '../services/api';
import { useWeather } from '../context/WeatherContext';

export default function WhatIfSimulator({ activeFarm, analysis, weather: propWeather }) {
  const { weather: contextWeather } = useWeather();
  const weather = contextWeather || propWeather;

  const currentTemp = weather?.temperature ?? 26.5;
  const currentRain = weather?.rainfall ?? 25.0;

  const [baseTemp, setBaseTemp] = useState(currentTemp);
  const [baseRain, setBaseRain] = useState(currentRain);
  const [baseMoisture, setBaseMoisture] = useState(analysis?.soil_snapshot?.moisture || 35.0);

  const [simTemp, setSimTemp] = useState(currentTemp);
  const [simRain, setSimRain] = useState(currentRain);
  const [simMoisture, setSimMoisture] = useState(analysis?.soil_snapshot?.moisture || 35.0);

  useEffect(() => {
    if (weather && weather.temperature !== null) {
      setBaseTemp(weather.temperature);
      setSimTemp(weather.temperature);
    }
    if (weather && weather.rainfall !== null) {
      setBaseRain(weather.rainfall);
      setSimRain(weather.rainfall);
    }
  }, [weather?.temperature, weather?.rainfall]);


  const [simResult, setSimResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSimulate = async () => {
    if (!activeFarm) return;
    setIsLoading(true);
    try {
      const payload = {
        farm_id: activeFarm.id,
        crop: analysis?.crop || activeFarm.current_crop,
        growth_stage: analysis?.growth_stage || 'Vegetative',
        base_rainfall: baseRain,
        base_temperature: baseTemp,
        base_soil_moisture: baseMoisture,
        sim_rainfall: simRain,
        sim_temperature: simTemp,
        sim_soil_moisture: simMoisture
      };
      const res = await simulationService.runSimulation(payload);
      setSimResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleSimulate();
  }, [simTemp, simRain, simMoisture]);

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 space-y-6">
      <DisclaimerBanner />

      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <SlidersHorizontal className="w-6 h-6 text-emerald-400" />
          Interactive What-If Scenario Simulator
        </h1>
        <p className="text-xs text-slate-400">
          Tweak environmental parameters (Rainfall, Temperature, Soil Moisture) to evaluate simulated risk and yield deltas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Slider Controls Card */}
        <div className="glass-card p-6 rounded-2xl space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            Environmental Parameter Controls
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-semibold">Live Simulation</span>
          </h3>

          {/* Temperature Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Simulated Temperature (°C)</span>
              <span className="text-amber-400 font-bold">{simTemp} °C</span>
            </div>
            <input
              type="range"
              min="10"
              max="45"
              step="0.5"
              value={simTemp}
              onChange={(e) => setSimTemp(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>10°C (Cold)</span>
              <span>25°C (Ideal)</span>
              <span>45°C (Extreme Heat)</span>
            </div>
          </div>

          {/* Rainfall Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Simulated Rainfall (mm)</span>
              <span className="text-cyan-400 font-bold">{simRain} mm</span>
            </div>
            <input
              type="range"
              min="0"
              max="300"
              step="5"
              value={simRain}
              onChange={(e) => setSimRain(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>0 mm (Drought)</span>
              <span>120 mm (Moderate)</span>
              <span>300 mm (Flooding)</span>
            </div>
          </div>

          {/* Soil Moisture Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Simulated Soil Moisture (%)</span>
              <span className="text-emerald-400 font-bold">{simMoisture} %</span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              step="1"
              value={simMoisture}
              onChange={(e) => setSimMoisture(parseFloat(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>10% (Dry)</span>
              <span>35% (Optimal)</span>
              <span>90% (Saturated)</span>
            </div>
          </div>

          <button
            onClick={handleSimulate}
            disabled={isLoading}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold text-xs transition-all border border-slate-700"
          >
            {isLoading ? 'Re-evaluating XGBoost Models...' : 'Reset to Baseline Telemetry'}
          </button>
        </div>

        {/* Comparison Output Card */}
        <div className="glass-card p-6 rounded-2xl space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5 text-emerald-400" />
            Current vs. Simulated Deltas
          </h3>

          {simResult ? (
            <div className="space-y-6">
              {/* Risk Comparison */}
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-amber-400" /> Farm Risk Score Comparison
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-[11px] text-slate-400 font-medium">CURRENT</div>
                    <div className="text-2xl font-bold text-white mt-1">{simResult.current_risk} / 100</div>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-[11px] text-slate-400 font-medium">SIMULATED</div>
                    <div className={`text-2xl font-bold mt-1 ${simResult.risk_delta > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {simResult.simulated_risk} / 100
                    </div>
                  </div>
                </div>

                <div className="text-xs text-center font-bold">
                  Risk Delta: <span className={simResult.risk_delta > 0 ? "text-rose-400" : "text-emerald-400"}>
                    {simResult.risk_delta > 0 ? `+${simResult.risk_delta}` : simResult.risk_delta} points
                  </span>
                </div>
              </div>

              {/* Yield Comparison */}
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-cyan-400" /> Projected Crop Yield Comparison
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-[11px] text-slate-400 font-medium">CURRENT</div>
                    <div className="text-2xl font-bold text-white mt-1">{simResult.current_yield} T/A</div>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-[11px] text-slate-400 font-medium">SIMULATED</div>
                    <div className={`text-2xl font-bold mt-1 ${simResult.yield_delta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {simResult.simulated_yield} T/A
                    </div>
                  </div>
                </div>

                <div className="text-xs text-center font-bold">
                  Yield Delta: <span className={simResult.yield_delta >= 0 ? "text-emerald-400" : "text-rose-400"}>
                    {simResult.yield_delta >= 0 ? `+${simResult.yield_delta}` : simResult.yield_delta} tons/acre
                  </span>
                </div>
              </div>

              {/* Insights */}
              <div className="bg-emerald-950/30 border border-emerald-800/40 p-3 rounded-xl text-xs space-y-1">
                <div className="font-bold text-emerald-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Simulation Insight:
                </div>
                {simResult.insights.map((ins, idx) => (
                  <div key={idx} className="text-slate-300">• {ins}</div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">Adjust sliders to view simulated risk and yield deltas.</div>
          )}
        </div>
      </div>
    </div>
  );
}
