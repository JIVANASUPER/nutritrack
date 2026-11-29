import React, { useState } from 'react';
import { useTracker } from '../context/TrackerContext';
import { 
  X, 
  Settings, 
  KeyRound, 
  Target, 
  Droplets, 
  Flame, 
  Sparkles, 
  RotateCcw, 
  Check, 
  HelpCircle,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

export default function SettingsModal() {
  const { 
    isSettingsOpen, 
    setIsSettingsOpen, 
    goals, 
    setGoals, 
    apiKey, 
    setApiKey, 
    loadDemoData, 
    resetAllData 
  } = useTracker();

  const [calInput, setCalInput] = useState(goals.calories);
  const [waterInput, setWaterInput] = useState(goals.water);
  const [proteinInput, setProteinInput] = useState(goals.protein);
  const [carbsInput, setCarbsInput] = useState(goals.carbs);
  const [fatInput, setFatInput] = useState(goals.fat);
  const [keyInput, setKeyInput] = useState(apiKey);
  const [savedAlert, setSavedAlert] = useState(false);

  if (!isSettingsOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    setGoals({
      calories: Number(calInput) || 2000,
      water: Number(waterInput) || 2500,
      protein: Number(proteinInput) || 120,
      carbs: Number(carbsInput) || 220,
      fat: Number(fatInput) || 65,
    });
    setApiKey(keyInput.trim());

    setSavedAlert(true);
    setTimeout(() => {
      setSavedAlert(false);
      setIsSettingsOpen(false);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-slate-800 text-base">Targets & Preferences</h2>
              <p className="text-xs text-slate-400">Personalize your calorie & water goals</p>
            </div>
          </div>

          <button
            onClick={() => setIsSettingsOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Daily Goals */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-slate-500" />
              Daily Intake Targets
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-orange-500" />
                  Calorie Budget (kcal)
                </label>
                <input
                  type="number"
                  value={calInput}
                  onChange={(e) => setCalInput(e.target.value)}
                  min="500"
                  max="10000"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-sky-500" />
                  Water Goal (ml)
                </label>
                <input
                  type="number"
                  value={waterInput}
                  onChange={(e) => setWaterInput(e.target.value)}
                  min="500"
                  max="10000"
                  step="50"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>
          </div>

          {/* Macro Targets */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Macronutrient Targets (Grams)
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Protein (g)
                </label>
                <input
                  type="number"
                  value={proteinInput}
                  onChange={(e) => setProteinInput(e.target.value)}
                  min="10"
                  max="500"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Carbs (g)
                </label>
                <input
                  type="number"
                  value={carbsInput}
                  onChange={(e) => setCarbsInput(e.target.value)}
                  min="10"
                  max="1000"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Fats (g)
                </label>
                <input
                  type="number"
                  value={fatInput}
                  onChange={(e) => setFatInput(e.target.value)}
                  min="10"
                  max="500"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Gemini AI Vision Configuration */}
          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-emerald-600" />
                Gemini AI Vision API Key
              </h3>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-semibold text-emerald-600 hover:underline flex items-center gap-1"
              >
                Get Free Key <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <p className="text-xs text-slate-500 mb-2">
              Optional: connect your free Google Gemini API key to activate live Gemini 1.5/2.0 Flash Vision meal photo recognition. Without a key, the app uses its built-in smart visual nutrition model.
            </p>

            <input
              type="password"
              placeholder="AIzaSy..."
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
            />
          </div>

          {/* Data Tools */}
          <div className="pt-3 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Sample Data & Storage
            </h3>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={() => {
                  loadDemoData();
                  setIsSettingsOpen(false);
                }}
                className="flex-1 py-2 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl border border-emerald-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Load 7-Day Demo Records
              </button>

              <button
                type="button"
                onClick={() => {
                  if (confirm('Are you sure you want to clear your diary history?')) {
                    resetAllData();
                    setIsSettingsOpen(false);
                  }
                }}
                className="py-2 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl border border-rose-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Diary
              </button>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              {savedAlert ? (
                <>
                  <Check className="w-4 h-4" />
                  Saved Successfully!
                </>
              ) : (
                'Save Preferences'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
