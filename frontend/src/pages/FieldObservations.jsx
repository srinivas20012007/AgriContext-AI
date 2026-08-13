import React, { useState, useEffect } from 'react';
import { ClipboardList, Plus, Star, CheckCircle, AlertTriangle, Image, Calendar, MessageSquare, ThumbsUp } from 'lucide-react';
import { observationService, feedbackService } from '../services/api';

export default function FieldObservations({ activeFarm, analysis }) {
  const [observations, setObservations] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [category, setCategory] = useState('Pest Outbreak');
  const [notes, setNotes] = useState('');
  const [severity, setSeverity] = useState('LOW');
  const [yieldOutcome, setYieldOutcome] = useState('');

  // Farmer Feedback Form state
  const [rating, setRating] = useState(5);
  const [actualYield, setActualYield] = useState('');
  const [comments, setComments] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState('');

  useEffect(() => {
    if (activeFarm) {
      fetchObservations();
    }
  }, [activeFarm]);

  const fetchObservations = async () => {
    try {
      const res = await observationService.getObservations(activeFarm.id);
      setObservations(res);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateObservation = async (e) => {
    e.preventDefault();
    try {
      await observationService.createObservation({
        farm_id: activeFarm.id,
        category,
        notes,
        severity,
        yield_outcome: yieldOutcome ? parseFloat(yieldOutcome) : null
      });
      setShowAddModal(false);
      setNotes('');
      setYieldOutcome('');
      fetchObservations();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    try {
      const res = await feedbackService.submitFarmerFeedback({
        farm_id: activeFarm.id,
        analysis_id: analysis?.analysis_id,
        rating,
        actual_yield: actualYield ? parseFloat(actualYield) : null,
        comments,
        helpfulness_vote: 'UP'
      });
      setFeedbackSuccess(res.calibration_note || "Feedback submitted!");
      setTimeout(() => setFeedbackSuccess(''), 5000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ClipboardList className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-bold text-white">Field Observations &amp; Outcome Journal</h1>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Log pest outbreaks, irrigation events, weather impacts, and actual harvest outcomes to train personalized farm AI models.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white font-semibold text-xs flex items-center space-x-2 shadow-lg transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Log Entry</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Log Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-emerald-300">Observation Timeline ({activeFarm?.farmer_name || 'Plot 1'})</h2>

          {observations.map((obs) => (
            <div key={obs.id} className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-xl space-y-2 relative">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-2">
                  <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${
                    obs.severity === 'CRITICAL' ? 'bg-red-950 text-red-400 border border-red-500/40' :
                    obs.severity === 'MEDIUM' ? 'bg-amber-950 text-amber-400 border border-amber-500/40' :
                    'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                  }`}>
                    {obs.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center">
                    <Calendar className="w-3 h-3 mr-1" /> {obs.created_at}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed">{obs.notes}</p>

              {obs.photo_url && (
                <div className="mt-2 rounded-lg overflow-hidden border border-slate-800 max-h-48">
                  <img src={obs.photo_url} alt="Observation attachment" className="w-full h-full object-cover" />
                </div>
              )}

              {obs.yield_outcome && (
                <div className="mt-2 bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-500/30 text-xs text-emerald-300 font-semibold flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Harvest Outcome Logged: <strong>{obs.yield_outcome} Tons/Acre</strong></span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Column: Farmer Feedback & Learning Calibration Form */}
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-emerald-500/30 rounded-xl p-5 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-emerald-300 flex items-center">
              <Star className="w-4 h-4 mr-2 text-amber-400" /> Rate AI Accuracy &amp; Log Yield
            </h3>
            <p className="text-xs text-slate-400">
              Your feedback trains our XGBoost model and calibrates future yield predictions specifically for your soil profile.
            </p>

            {feedbackSuccess && (
              <div className="bg-emerald-950 border border-emerald-500/50 p-3 rounded-lg text-xs text-emerald-300 animate-fade-in">
                {feedbackSuccess}
              </div>
            )}

            <form onSubmit={handleSubmitFeedback} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">AI Recommendation Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      className={`p-2 rounded-lg border ${
                        rating >= s ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-slate-950 text-slate-500 border-slate-800'
                      }`}
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Actual Observed Harvest Yield (Tons/Acre)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="e.g. 3.85"
                  value={actualYield}
                  onChange={(e) => setActualYield(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Qualitative Field Comments</label>
                <textarea
                  rows={3}
                  placeholder="Notes on pest resilience, water uptake, or AI accuracy..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 font-bold rounded-lg text-white transition flex items-center justify-center space-x-2 shadow-lg"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>Submit Feedback &amp; Calibrate</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Modal for adding log entry */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-emerald-500/40 rounded-xl p-6 max-w-md w-full text-slate-100 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-emerald-300">Add Field Observation Log</h3>

            <form onSubmit={handleCreateObservation} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                >
                  <option value="Pest Outbreak">Pest Outbreak</option>
                  <option value="Disease Symptoms">Disease Symptoms</option>
                  <option value="Irrigation Event">Irrigation Event</option>
                  <option value="Fertilizer Application">Fertilizer Application</option>
                  <option value="Harvest Outcome">Harvest Outcome</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Severity</label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Observation Notes</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe field conditions, symptoms, or interventions..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
                />
              </div>

              {category === 'Harvest Outcome' && (
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Harvested Yield (Tons/Acre)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g. 3.92"
                    value={yieldOutcome}
                    onChange={(e) => setYieldOutcome(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white font-mono"
                  />
                </div>
              )}

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white font-bold"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
