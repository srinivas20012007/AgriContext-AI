import React from 'react';
import { Sprout, Bell, RefreshCw, Layers, Globe, Shield, Wifi, WifiOff } from 'lucide-react';
import { getTranslation } from '../utils/i18n';

export default function Navbar({
  activeFarm, farms = [], onSelectFarm, onRunAnalysis, isAnalyzing,
  userRole = 'Farmer', onChangeRole, lang = 'en', onChangeLang,
  isDemoMode = false, onToggleDemoMode
}) {
  const isOnline = navigator.onLine;

  return (
    <header className="h-16 border-b border-slate-800 bg-[#0d1f18]/90 backdrop-blur-md sticky top-0 z-30 px-6 flex items-center justify-between text-slate-100">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center shadow-lg shadow-emerald-900/40">
          <Sprout className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
            {getTranslation(lang, 'system_title')}
            <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-md font-semibold">
              v2.4 REAL-DATA
            </span>
          </h1>
          <p className="text-[11px] text-slate-400">{getTranslation(lang, 'tagline')}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* DEMO MODE Toggle Button */}
        <button
          onClick={onToggleDemoMode}
          className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
            isDemoMode ? 'bg-amber-600 text-white border-amber-400 animate-pulse' : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
          }`}
          title="Toggle Demo Mode Data"
        >
          {isDemoMode ? '⚡ DEMO MODE ON' : '🟢 LIVE MODE'}
        </button>

        {/* Offline Status Badge */}
        <div className={`flex items-center space-x-1 text-xs px-2.5 py-1 rounded-lg font-bold border ${
          isOnline ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/30' : 'bg-red-950/90 text-red-300 border-red-500/50 animate-pulse'
        }`}>
          {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          <span>{isOnline ? 'ONLINE' : 'OFFLINE'}</span>
        </div>


        {/* Language Switcher (EN / TA) */}
        <div className="flex items-center bg-slate-900 border border-slate-700/80 px-2.5 py-1 rounded-xl text-xs space-x-1">
          <Globe className="w-3.5 h-3.5 text-emerald-400" />
          <button
            onClick={() => onChangeLang('en')}
            className={`px-1.5 py-0.5 rounded font-bold transition ${lang === 'en' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
          >
            EN
          </button>
          <button
            onClick={() => onChangeLang('ta')}
            className={`px-1.5 py-0.5 rounded font-bold transition ${lang === 'ta' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
          >
            தமிழ்
          </button>
        </div>

        {/* Feature 13: Role-Based Access Control Switcher */}
        <div className="flex items-center bg-slate-900 border border-slate-700/80 px-2.5 py-1.5 rounded-xl text-xs space-x-1.5">
          <Shield className="w-3.5 h-3.5 text-purple-400" />
          <select
            value={userRole}
            onChange={(e) => onChangeRole(e.target.value)}
            className="bg-transparent text-slate-200 font-bold focus:outline-none cursor-pointer"
          >
            <option value="Farmer" className="bg-slate-900">Farmer Mode</option>
            <option value="Admin" className="bg-slate-900">Admin Mode</option>
            <option value="Researcher" className="bg-slate-900">Researcher Mode</option>
          </select>
        </div>

        {/* Active Farm Selector */}
        {farms.length > 0 && (
          <div className="hidden lg:flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 px-3 py-1.5 rounded-xl">
            <Layers className="w-4 h-4 text-emerald-400" />
            <select
              value={activeFarm?.id || ''}
              onChange={(e) => {
                const found = farms.find(f => f.id === parseInt(e.target.value));
                if (found) onSelectFarm(found);
              }}
              className="bg-transparent text-xs text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              {farms.map(f => (
                <option key={f.id} value={f.id} className="bg-slate-900 text-slate-200">
                  {f.farm_id_code} - {f.farmer_name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Quick Analysis Trigger Button */}
        <button
          onClick={onRunAnalysis}
          disabled={isAnalyzing}
          className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg shadow-emerald-900/30 transition-all active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
          {isAnalyzing ? getTranslation(lang, 'analyzing') : getTranslation(lang, 'run_analysis')}
        </button>
      </div>
    </header>
  );
}

