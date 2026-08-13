import React from 'react';
import {
  Home, LayoutDashboard, Tractor, TestTube, CloudSun, Cpu,
  SlidersHorizontal, History, GitCompare, MessageSquareCode,
  LineChart, FileText, Settings as SettingsIcon, Satellite, DollarSign, RotateCw,
  TrendingUp, ClipboardList, ShieldCheck
} from 'lucide-react';
import { getTranslation } from '../utils/i18n';

const menuItems = [
  { id: 'landing', labelKey: 'Overview & Landing', icon: Home },
  { id: 'dashboard', labelKey: 'dashboard', icon: LayoutDashboard },
  { id: 'farms', labelKey: 'farms', icon: Tractor },
  { id: 'soil', labelKey: 'soil', icon: TestTube },
  { id: 'weather', labelKey: 'weather', icon: CloudSun },
  { id: 'field-satellite', labelKey: 'AI Field Intelligence', icon: Satellite },
  { id: 'ndvi', labelKey: 'ndvi', icon: Satellite },
  { id: 'economics', labelKey: 'economics', icon: DollarSign },
  { id: 'rotation', labelKey: 'rotation', icon: RotateCw },

  { id: 'market', labelKey: 'market', icon: TrendingUp },
  { id: 'observations', labelKey: 'observations', icon: ClipboardList },
  { id: 'analysis', labelKey: 'analysis', icon: Cpu },
  { id: 'simulation', labelKey: 'simulation', icon: SlidersHorizontal },
  { id: 'history', labelKey: 'history', icon: History },
  { id: 'comparison', labelKey: 'comparison', icon: GitCompare },
  { id: 'assistant', labelKey: 'assistant', icon: MessageSquareCode },
  { id: 'metrics', labelKey: 'lab', icon: LineChart },
  { id: 'audit', labelKey: 'audit', icon: ShieldCheck },
  { id: 'reports', labelKey: 'reports', icon: FileText },
  { id: 'settings', labelKey: 'settings', icon: SettingsIcon },
];

export default function Sidebar({ activeTab, setActiveTab, lang = 'en' }) {
  return (
    <aside className="w-64 border-r border-slate-800 bg-[#0a1812]/90 flex flex-col justify-between shrink-0 h-[calc(100vh-4rem)] sticky top-16 z-20 text-slate-100">
      <div className="p-3 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3 py-2">
          AgriContext AI Menu
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const label = getTranslation(lang, item.labelKey) || item.labelKey;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-600/30 to-emerald-900/10 text-emerald-400 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
        <div className="text-[11px] text-slate-400 font-medium mb-1">Backend Connection</div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-emerald-400">FastAPI Online</span>
        </div>
      </div>
    </aside>
  );
}

