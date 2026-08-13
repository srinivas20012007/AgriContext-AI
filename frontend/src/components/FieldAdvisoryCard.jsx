import React, { useState, useEffect } from 'react';
import { Sparkles, Volume2, VolumeX, ShieldCheck, AlertCircle, CheckCircle2, Eye, XCircle, Sprout, Filter } from 'lucide-react';
import { cropService } from '../services/api';

export default function FieldAdvisoryCard({ fieldName = "Selected Field", farmId = 1, weather, soil }) {
  const [advisory, setAdvisory] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cropRecs, setCropRecs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeTab, setActiveTab] = useState('advisory'); // 'advisory' or 'crops'

  useEffect(() => {
    fetchFieldAdvisory();
    fetchCropRecommendations();
  }, [fieldName, farmId, weather]);

  const fetchFieldAdvisory = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/field/fields/${farmId}/advisory`);
      if (res.ok) {
        const data = await res.json();
        setAdvisory(data);
      }
    } catch (err) {
      console.warn("Could not fetch field advisory:", err);
    }
  };

  const fetchCropRecommendations = async () => {
    try {
      const res = await cropService.recommendCrops("Erode", soil?.ph || 6.5, weather?.temperature || 28.0);
      if (res && res.recommendations) {
        setCropRecs(res.recommendations);
      }
    } catch (err) {
      console.warn("Could not fetch crop recommendations:", err);
    }
  };

  // Browser Speech Synthesis for Tamil / English Audio
  const handleToggleSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    if (!advisory) return;

    const speechText = `Field Status: ${advisory.field_status}. Action items: ${advisory.what_to_do_now.join('. ')}`;
    const utterance = new SpeechSynthesisUtterance(speechText);
    
    // Try finding Tamil or Indian English voice
    const voices = window.speechSynthesis.getVoices();
    const taVoice = voices.find(v => v.lang.includes('ta') || v.lang.includes('IN'));
    if (taVoice) {
      utterance.voice = taVoice;
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const filteredCrops = selectedCategory === 'All' 
    ? cropRecs 
    : cropRecs.filter(c => c.category === selectedCategory);

  return (
    <div className="glass-card p-6 rounded-2xl space-y-5">
      {/* Top Header & Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Field Intelligence System
          </div>
          <h3 className="text-xl font-bold text-white mt-1">
            🌾 {fieldName} Agronomic Advisory
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('advisory')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'advisory' ? 'bg-emerald-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            🌾 What Should I Do?
          </button>
          <button
            onClick={() => setActiveTab('crops')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'crops' ? 'bg-emerald-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            🌱 What Can I Grow Here?
          </button>
        </div>
      </div>

      {/* TAB 1: WHAT SHOULD I DO IN THIS FIELD? */}
      {activeTab === 'advisory' && (
        <div className="space-y-4">
          {/* Audio TTS Button */}
          <div className="flex items-center justify-between bg-slate-900/80 p-3 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-300 font-medium">
              Voice Advisory (English / தமிழ்):
            </div>
            <button
              onClick={handleToggleSpeech}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                isSpeaking ? 'bg-amber-600 text-white animate-pulse' : 'bg-emerald-800 text-emerald-200 hover:bg-emerald-700'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isSpeaking ? 'Stop Audio' : '🔊 Listen Voice Advisory'}</span>
            </button>
          </div>

          {advisory ? (
            <div className="space-y-4">
              {/* Field Status Banner */}
              <div className="bg-emerald-950/80 border border-emerald-500/40 p-4 rounded-xl space-y-1">
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> FIELD STATUS: {advisory.field_status}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {advisory.status_description}
                </p>
              </div>

              {/* Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* WHAT TO DO NOW */}
                <div className="bg-slate-900/80 border border-emerald-800/60 p-4 rounded-xl space-y-2">
                  <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> WHAT TO DO NOW
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                    {advisory.what_to_do_now.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* WHAT TO WATCH */}
                <div className="bg-slate-900/80 border border-amber-800/60 p-4 rounded-xl space-y-2">
                  <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <Eye className="w-4 h-4" /> WHAT TO WATCH
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                    {advisory.what_to_watch.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* WHAT TO AVOID */}
                <div className="bg-slate-900/80 border border-red-800/60 p-4 rounded-xl space-y-2">
                  <div className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" /> WHAT TO AVOID
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                    {advisory.what_to_avoid.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Data Provenance & Confidence */}
              <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
                <div className="font-semibold text-slate-300 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Agronomic Confidence: {advisory.confidence}
                </div>
                <div>{advisory.why_explanation}</div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-400 text-center py-6">
              Analyzing field polygon data and Open-Meteo weather telemetry...
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WHAT CAN I GROW HERE? */}
      {activeTab === 'crops' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <div>Recommended Crops for Selected Field Soil & Microclimate</div>
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-800 text-white rounded-lg px-2 py-1 text-xs border border-slate-700"
              >
                <option value="All">All Categories</option>
                <option value="Cereals">Cereals</option>
                <option value="Millets">Millets</option>
                <option value="Pulses">Pulses</option>
                <option value="Oilseeds">Oilseeds</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredCrops.map((crop, idx) => (
              <div key={idx} className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 hover:border-emerald-500/40 transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Sprout className="w-4 h-4 text-emerald-400" />
                    {crop.name}
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {crop.suitability_score}% Match
                  </span>
                </div>
                <div className="text-xs text-emerald-400 font-medium">
                  {crop.tamil_name} • <span className="italic text-slate-400">{crop.scientific_name}</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {crop.agronomic_reason}
                </p>
                <div className="flex items-center gap-3 text-[10px] text-slate-400 border-t border-slate-800 pt-2 mt-1">
                  <span>Season: {crop.season}</span>
                  <span>Duration: {crop.duration_days} days</span>
                  <span>Water: {crop.water_requirement}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
