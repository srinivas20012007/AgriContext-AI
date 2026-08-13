import React, { useState } from 'react';
import { MessageSquareCode, Send, Bot, User, Sparkles, ShieldCheck } from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { assistantService } from '../services/api';

const defaultPrompts = [
  "Why is my current risk high?",
  "What factors influenced the yield prediction?",
  "Why was this crop ranked first?",
  "Compare my current analysis with last week."
];

export default function AIAssistant({ activeFarm, analysis }) {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Hello! I am your AgriContext AI Explanation Assistant. Ask me anything about farm ${activeFarm?.farm_id_code || 'FARM-2026-101'}'s XGBoost predictions, SHAP feature attributions, or risk drivers.`,
      disclaimer: 'Grounded in active model output context. Not a medical or chemical prescription.'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (questionText) => {
    const q = questionText || input;
    if (!q.trim()) return;

    const userMsg = { sender: 'user', text: q };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const payload = {
        farm_id: activeFarm?.id,
        analysis_id: analysis?.analysis_id,
        question: q
      };
      const res = await assistantService.ask(payload);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: res.answer,
          disclaimer: res.disclaimer
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'Unable to query AI explanation assistant at this time. Please verify backend connection.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 space-y-6">
      <DisclaimerBanner />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <MessageSquareCode className="w-6 h-6 text-emerald-400" />
            AI Explanation Assistant
          </h1>
          <p className="text-xs text-slate-400">
            Evidence-based Q&A bot answering strictly using structured outputs from XGBoost models and farm telemetry.
          </p>
        </div>
      </div>

      {/* Prompt Suggestion Chips */}
      <div className="flex flex-wrap gap-2">
        {defaultPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p)}
            className="text-xs bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white px-3 py-1.5 rounded-full border border-slate-700/80 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-emerald-400" />
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages Drawer */}
      <div className="glass-card p-6 rounded-2xl flex flex-col h-[420px]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                  m.sender === 'user' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-emerald-400 border border-slate-700'
                }`}
              >
                {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`p-4 rounded-2xl max-w-xl text-xs space-y-2 leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-emerald-600/30 text-white border border-emerald-500/40'
                    : 'bg-slate-900/80 text-slate-200 border border-slate-800'
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>
                {m.disclaimer && (
                  <div className="text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" /> {m.disclaimer}
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800 w-fit">
              <Bot className="w-4 h-4 text-emerald-400 animate-spin" /> Grounding question against XGBoost telemetry...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="mt-4 flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask a question about your farm risk, yield drivers, or crop match..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-900/30 text-xs flex items-center gap-1.5 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
