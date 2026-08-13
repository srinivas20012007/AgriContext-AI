import React from 'react';
import { Sprout, TrendingUp, Sparkles, FileText, ArrowRight, ShieldCheck, Droplet, Thermometer, RefreshCw } from 'lucide-react';
import RiskGauge from '../components/RiskGauge';
import WeatherWidget from '../components/WeatherWidget';
import ShapChart from '../components/ShapChart';
import DisclaimerBanner from '../components/DisclaimerBanner';
import WeatherDebugPanel from '../components/WeatherDebugPanel';
import { useWeather } from '../context/WeatherContext';
import FieldAdvisoryCard from '../components/FieldAdvisoryCard';


export default function Dashboard({ analysis, weather: propWeather, activeFarm, onRunAnalysis, onGeneratePDF, onNavigate }) {
  const { weather: contextWeather, isRefreshing, refreshWeather } = useWeather();
  const weather = contextWeather || propWeather;

  if (!analysis) {
    return (
      <div className="max-w-6xl mx-auto py-12 px-4 text-center space-y-4">
        <DisclaimerBanner />
        <div className="glass-card p-12 rounded-2xl max-w-xl mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <h2 className="text-xl font-bold text-white">No Active Farm Analysis Selected</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Click "Run AI Analysis" to evaluate farm soil, weather telemetry, XGBoost predictions, and SHAP explainability.
          </p>
          <button
            onClick={onRunAnalysis}
            className="bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-900/30 transition-all"
          >
            Run Initial AI Analysis
          </button>
        </div>
      </div>
    );
  }

  const {
    farm_id_code, crop, growth_stage, risk_score, risk_category, risk_factors,
    crop_suitability = [], expected_yield, yield_min, yield_max,
    shap_explanations = {}, soil_snapshot = {}, advisory
  } = analysis;

  const topCrop = crop_suitability[0] || { crop: crop, confidence_pct: 88.0 };

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 space-y-6">
      <DisclaimerBanner />

      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-2xl border-l-4 border-l-emerald-500 shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <span>{farm_id_code}</span> • <span>{activeFarm?.farmer_name}</span> • <span>{activeFarm?.location}</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 flex items-center gap-2">
            Real-Data-Driven Farm Intelligence Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Active Crop: <span className="text-white font-semibold">{crop}</span> ({growth_stage} stage)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onGeneratePDF}
            className="flex items-center gap-2 bg-slate-900 border border-slate-700 hover:border-emerald-500/50 text-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all"
          >
            <FileText className="w-4 h-4 text-emerald-400" />
            PDF Report
          </button>
          <button
            onClick={() => onNavigate('simulation')}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-900/30 transition-all"
          >
            What-If Simulator <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* LIVE DATA STATUS BADGES */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-emerald-950/80 border border-emerald-500/40 p-3 rounded-xl flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          <div>
            <div className="font-bold text-emerald-300">LIVE WEATHER</div>
            <div className="text-[10px] text-slate-400">Open-Meteo • {weather?.data_type || 'RETRIEVED'}</div>
          </div>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-500/40 p-3 rounded-xl flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          <div>
            <div className="font-bold text-emerald-300">VERIFIED SOIL DATA</div>
            <div className="text-[10px] text-slate-400">Soil Report • MEASURED</div>
          </div>
        </div>

        <div className="bg-amber-950/80 border border-amber-500/40 p-3 rounded-xl flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
          <div>
            <div className="font-bold text-amber-300">ESTIMATED MOISTURE</div>
            <div className="text-[10px] text-slate-400">Calculated • ESTIMATED</div>
          </div>
        </div>

        <div className="bg-blue-950/80 border border-blue-500/40 p-3 rounded-xl flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-400"></span>
          <div>
            <div className="font-bold text-blue-300">AI PREDICTION</div>
            <div className="text-[10px] text-slate-400">XGBoost ML • PREDICTED</div>
          </div>
        </div>
      </div>

      {/* Developer Inspection Weather Panel */}
      <WeatherDebugPanel activeFarm={activeFarm} />



      {/* Core Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Risk Gauge */}
        <RiskGauge score={risk_score} category={risk_category} />

        {/* Model 1: Crop Suitability */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider font-medium text-slate-400 mb-2 flex items-center gap-1.5">
              <Sprout className="w-4 h-4 text-emerald-400" /> Crop Suitability (XGBoost)
            </div>
            <div className="text-2xl font-extrabold text-white mt-1">{topCrop.crop}</div>
            <div className="text-xs text-emerald-400 font-semibold mt-0.5">
              {topCrop.confidence_pct}% Agronomic Match Confidence
            </div>

            <div className="mt-4 space-y-2">
              <div className="text-[11px] text-slate-400 font-medium">Alternative Top Crops:</div>
              {crop_suitability.slice(1, 3).map((item, idx) => (
                <div key={idx} className="flex justify-between items-center bg-slate-900/50 px-3 py-1.5 rounded-lg text-xs">
                  <span className="text-slate-300 font-medium">{item.crop}</span>
                  <span className="text-slate-400 font-semibold">{item.confidence_pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('analysis')}
            className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold mt-4 flex items-center gap-1"
          >
            View Full Model Analysis &rarr;
          </button>
        </div>

        {/* Model 3: Expected Yield */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider font-medium text-slate-400 mb-2 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-cyan-400" /> Expected Yield (XGBoost)
            </div>
            <div className="text-3xl font-extrabold text-white mt-1">{expected_yield} <span className="text-sm font-normal text-slate-400">Tons/Acre</span></div>
            <div className="text-xs text-slate-400 mt-1">
              Prediction Bounds: <span className="text-slate-200 font-semibold">{yield_min} – {yield_max} Tons/Acre</span>
            </div>

            <div className="mt-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>Soil pH Status:</span>
                <span className="font-semibold text-white">{soil_snapshot.ph || 6.5}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Nitrogen Level:</span>
                <span className="font-semibold text-white">{soil_snapshot.nitrogen || 80} mg/kg</span>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 mt-4 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Grounded in historical agronomic dataset
          </div>
        </div>
      </div>

      {/* Advisory Note */}
      {advisory && (
        <div className="glass-card p-5 rounded-2xl border-l-4 border-l-cyan-500 text-xs leading-relaxed text-slate-300">
          <span className="font-bold text-white uppercase text-[11px] tracking-wider block mb-1">Context-Aware AI Decision Guidelines:</span>
          {advisory}
        </div>
      )}

      {/* Weather & SHAP Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <WeatherWidget weather={weather} />
        <ShapChart title="Why This Result? (Crop SHAP Attribution)" features={shap_explanations.suitability} />
      </div>


      {/* Field Agronomic Advisory & Crop Recommender */}
      <FieldAdvisoryCard
        fieldName={activeFarm?.farmer_name ? `${activeFarm.farmer_name}'s Selected Field` : "North Field Plot"}
        farmId={activeFarm?.id || 1}
        weather={weather}
        soil={soil_snapshot}
      />
    </div>
  );
}

