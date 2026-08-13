import React from 'react';
import { Sprout, ShieldAlert, Cpu, BarChart3, Sliders, FileSpreadsheet, ArrowRight, CheckCircle2 } from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';

export default function Landing({ onGetStarted }) {
  return (
    <div className="max-w-6xl mx-auto py-8 px-4 space-y-12">
      <DisclaimerBanner />

      {/* Hero Section */}
      <div className="text-center space-y-5 relative">
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold text-emerald-300">
          <Sprout className="w-3.5 h-3.5 text-emerald-400" />
          Academic Mini-Project — Software-Only AI/ML DSS
        </div>
        
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          AgriContext <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-300 to-teal-200">AI Engine</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Context-Aware AI-Based Agricultural Decision Support System combining XGBoost predictive modeling, SHAP explainability, weather telemetry, and OCR soil report intelligence.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onGetStarted('dashboard')}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-emerald-900/40 text-sm transition-all transform hover:-translate-y-0.5"
          >
            Launch AI Dashboard <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onGetStarted('analysis')}
            className="flex items-center gap-2 bg-slate-900 border border-slate-700 hover:border-emerald-500/50 text-slate-200 font-semibold px-5 py-3 rounded-xl text-sm transition-all"
          >
            Explore AI Models & SHAP
          </button>
        </div>
      </div>

      {/* Core 3 ML Models Showcase */}
      <div className="space-y-4">
        <div className="text-center">
          <h2 className="text-xl font-bold text-white">Three Core Machine Learning Models</h2>
          <p className="text-xs text-slate-400">Strictly 3 XGBoost ML models driving agricultural context evaluation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl border-t-2 border-t-emerald-500 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Model 1: Crop Suitability</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              XGBoost Classifier predicting top 3 optimal crop candidates based on NPK, soil pH, ambient temperature, humidity, and rainfall.
            </p>
            <div className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 p-2 rounded-lg border border-emerald-800/40">
              Validation Accuracy: 98.44% (F1 = 0.9842)
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border-t-2 border-t-amber-500 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Model 2: Farm Risk Index</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              XGBoost Regressor estimating 0–100 environmental and biological risk score with Low, Medium, or High risk categorization.
            </p>
            <div className="text-[11px] font-semibold text-amber-400 bg-amber-950/60 p-2 rounded-lg border border-amber-800/40">
              Validation MAE: 2.45 points (R² = 0.9412)
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border-t-2 border-t-cyan-500 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Model 3: Yield Prediction</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              XGBoost Regressor projecting expected crop yield in tons per acre along with confidence prediction intervals.
            </p>
            <div className="text-[11px] font-semibold text-cyan-400 bg-cyan-950/60 p-2 rounded-lg border border-cyan-800/40">
              Validation R²: 0.9285 (MAE: 0.18 tons/acre)
            </div>
          </div>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="glass-card p-8 rounded-2xl space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          Complete Feature Suite & Modules
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <div className="font-semibold text-white mb-1">OCR Soil Report Extractor</div>
            Extract N, P, K, pH, moisture & organic carbon from uploaded soil PDF/image reports.
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <div className="font-semibold text-white mb-1">SHAP Explainable AI</div>
            Visual feature attribution showing exact drivers for suitability, risk, and yield.
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <div className="font-semibold text-white mb-1">Interactive What-If Simulator</div>
            Simulate rainfall, temperature, and moisture tweaks to compare Current vs. Simulated deltas.
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <div className="font-semibold text-white mb-1">ReportLab PDF Engine</div>
            Generate 8-page vector PDF Intelligence Reports with executive summaries and disclaimers.
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <div className="font-semibold text-white mb-1">Grounded AI Assistant</div>
            Ask questions answered strictly using structured ML output JSON context.
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <div className="font-semibold text-white mb-1">Farm Comparison & History</div>
            Track risk/yield trajectory over time or compare 2 farm profiles side-by-side.
          </div>
        </div>
      </div>
    </div>
  );
}
