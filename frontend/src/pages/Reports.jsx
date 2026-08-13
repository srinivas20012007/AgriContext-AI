import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { reportService } from '../services/api';

export default function Reports({ activeFarm, analysis }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [pdfInfo, setPdfInfo] = useState(null);

  const handleGenerate = async () => {
    if (!analysis) return;
    setIsGenerating(true);
    try {
      const res = await reportService.generatePDF(analysis.analysis_id);
      if (res.status === 'success') {
        setPdfInfo(res);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 space-y-6">
      <DisclaimerBanner />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-emerald-400" />
            ReportLab PDF Intelligence Generator Engine
          </h1>
          <p className="text-xs text-slate-400">
            Generate professional 8-page vector PDF Farm Intelligence Reports with executive summaries, SHAP charts, and disclaimers.
          </p>
        </div>
      </div>

      <div className="glass-card p-8 rounded-2xl text-center space-y-6 max-w-2xl mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-900/40">
          <FileText className="w-8 h-8" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">Generate Farm Intelligence PDF Report</h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto mt-1 leading-relaxed">
            Includes Executive Summary, Soil Intelligence, Weather Telemetry, XGBoost Model Predictions, SHAP Explainability, Advisory Guidelines, Historical Comparison, and Disclaimer.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !analysis}
          className="bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-bold text-sm px-8 py-3 rounded-xl shadow-lg shadow-emerald-900/40 transition-all flex items-center gap-2 mx-auto disabled:opacity-50"
        >
          {isGenerating ? 'Building ReportLab Vector Document...' : 'Generate 8-Page PDF Report'}
        </button>

        {pdfInfo && (
          <div className="bg-emerald-950/60 border border-emerald-800/60 p-4 rounded-xl space-y-3 text-xs">
            <div className="text-emerald-400 font-bold flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Report Successfully Compiled ({pdfInfo.filename})
            </div>
            <a
              href={reportService.getDownloadUrl(pdfInfo.filename)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl shadow-md transition-all text-xs"
            >
              <Download className="w-4 h-4" /> Download PDF Report Document
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
