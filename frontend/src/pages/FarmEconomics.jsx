import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, PieChart as PieIcon, BarChart2, ShieldAlert, CheckCircle2, Sliders } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { economicsService } from '../services/api';

const COLORS = ['#10b981', '#3b82f6', '#06b6d4', '#f59e0b', '#ef4444'];

export default function FarmEconomics({ activeFarm, analysis }) {
  const [econ, setEcon] = useState(null);
  const [farmArea, setFarmArea] = useState(8.5);
  const [expectedYield, setExpectedYield] = useState(3.5);
  const [scenarioMultiplier, setScenarioMultiplier] = useState(1.0); // 1.0 = Base, 1.15 = Optimistic, 0.85 = Pessimistic
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (analysis && analysis.economics_snapshot) {
      setEcon(analysis.economics_snapshot);
    } else {
      recalculate(farmArea, expectedYield);
    }
  }, [activeFarm, analysis]);

  const recalculate = async (area, yld) => {
    setLoading(true);
    try {
      const data = await economicsService.calculate({
        crop: activeFarm ? activeFarm.current_crop : 'Tomato',
        farm_area: area,
        expected_yield: yld
      });
      setEcon(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const rawData = econ || {
    total_cost: 144500,
    estimated_price_per_ton: 18000,
    gross_revenue: 535500,
    net_profit: 391000,
    roi_percentage: 270.59,
    breakeven_yield_tons: 0.94,
    cost_breakdown: {
      seed_costs: 21250,
      fertilizer_costs: 38250,
      irrigation_costs: 25500,
      labor_costs: 51000,
      crop_protection_costs: 8500
    }
  };

  // Adjust for market scenario sensitivity
  const data = {
    ...rawData,
    gross_revenue: Math.round(rawData.gross_revenue * scenarioMultiplier),
    net_profit: Math.round((rawData.gross_revenue * scenarioMultiplier) - rawData.total_cost),
    roi_percentage: Math.round((((rawData.gross_revenue * scenarioMultiplier) - rawData.total_cost) / rawData.total_cost) * 100)
  };

  const pieData = Object.entries(data.cost_breakdown || {}).map(([key, val]) => ({
    name: key.replace('_costs', '').replace('_', ' ').toUpperCase(),
    value: val
  }));

  const barData = [
    { category: 'Cost', amount: data.total_cost, fill: '#ef4444' },
    { category: 'Revenue', amount: data.gross_revenue, fill: '#10b981' },
    { category: 'Profit', amount: data.net_profit, fill: '#06b6d4' }
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto text-slate-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border border-emerald-800/50 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-900/50 border border-emerald-500/40 rounded-xl text-emerald-400">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100">Farm Cost &amp; Profitability Calculator</h1>
              <p className="text-xs text-slate-400 mt-1">
                Itemized Input Costs • Market Sensitivity Sliders • {activeFarm ? activeFarm.current_crop : 'Tomato'} ({activeFarm ? activeFarm.farm_area : 8.5} Acres)
              </p>
            </div>
          </div>

          {/* Scenario Selectors */}
          <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-lg border border-slate-800 text-xs font-semibold">
            <span className="text-slate-400 px-2 flex items-center">
              <Sliders className="w-3.5 h-3.5 mr-1" /> Market Scenario:
            </span>
            <button
              onClick={() => setScenarioMultiplier(0.85)}
              className={`px-3 py-1 rounded transition ${scenarioMultiplier === 0.85 ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Pessimistic (-15%)
            </button>
            <button
              onClick={() => setScenarioMultiplier(1.0)}
              className={`px-3 py-1 rounded transition ${scenarioMultiplier === 1.0 ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Baseline
            </button>
            <button
              onClick={() => setScenarioMultiplier(1.15)}
              className={`px-3 py-1 rounded transition ${scenarioMultiplier === 1.15 ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Optimistic (+15%)
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow-lg">
          <div className="text-xs text-slate-400 font-medium">Estimated Input Cost</div>
          <div className="text-2xl font-black text-red-400 mt-1">₹ {data.total_cost?.toLocaleString()}</div>
          <div className="text-[11px] text-slate-500 mt-1">Seeds, Fert, Labor &amp; Water</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow-lg">
          <div className="text-xs text-slate-400 font-medium">Gross Revenue</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">₹ {data.gross_revenue?.toLocaleString()}</div>
          <div className="text-[11px] text-slate-500 mt-1">Rate: ₹ {data.estimated_price_per_ton?.toLocaleString()} / Ton</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow-lg">
          <div className="text-xs text-slate-400 font-medium">Net Profit Margin</div>
          <div className="text-2xl font-black text-cyan-400 mt-1">₹ {data.net_profit?.toLocaleString()}</div>
          <div className="text-[11px] text-emerald-400 mt-1">Net Earnings</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 shadow-lg">
          <div className="text-xs text-slate-400 font-medium">Return on Investment (ROI)</div>
          <div className="text-2xl font-black text-yellow-400 mt-1">{data.roi_percentage} %</div>
          <div className="text-[11px] text-slate-500 mt-1">Breakeven: {data.breakeven_yield_tons} Tons/Acre</div>
        </div>
      </div>

      {/* Interactive Controls & Financial Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Breakdown Pie Chart */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-4">
            <PieIcon className="w-4 h-4 text-emerald-400" />
            Input Cost Allocation Breakdown (INR ₹)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
            {pieData.map((item, idx) => (
              <div key={item.name} className="flex items-center gap-2 text-slate-300">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span>{item.name}: <b>₹{item.value?.toLocaleString()}</b></span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Comparison Bar Chart */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-4">
            <BarChart2 className="w-4 h-4 text-emerald-400" />
            Financial P&amp;L Comparison (Cost vs Revenue vs Net Profit)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="category" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 p-3 bg-slate-950/60 border border-slate-800 rounded-xl text-xs text-slate-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Breakeven Threshold: <b>{data.breakeven_yield_tons} Tons/Acre</b> required to cover production costs.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

