import React, { useState } from 'react';
import { useTracker } from '../context/TrackerContext';
import { 
  Droplets, 
  Plus, 
  RotateCcw, 
  CheckCircle2, 
  Sparkles,
  CupSoda,
  GlassWater
} from 'lucide-react';

export default function HydrationCard() {
  const { 
    totalWaterToday, 
    goals, 
    addWater, 
    removeLastWater, 
    resetDayWater 
  } = useTracker();

  const [customAmount, setCustomAmount] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const waterTarget = goals.water;
  const percentage = Math.min(Math.round((totalWaterToday / waterTarget) * 100), 100);
  const remaining = Math.max(0, waterTarget - totalWaterToday);
  const isGoalReached = totalWaterToday >= waterTarget;

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const val = parseInt(customAmount, 10);
    if (!isNaN(val) && val > 0) {
      addWater(val);
      setCustomAmount('');
      setShowCustomInput(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 transition-all hover:shadow-md flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center">
              <Droplets className="w-4 h-4 fill-sky-500" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">Water & Hydration</h2>
              <p className="text-xs text-slate-500">Goal: {waterTarget.toLocaleString()} ml / day</p>
            </div>
          </div>

          {isGoalReached ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Goal Reached!
            </span>
          ) : (
            <span className="text-xs font-semibold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-full">
              {remaining.toLocaleString()} ml remaining
            </span>
          )}
        </div>

        {/* Visual Water Tank / Bottle and Stats */}
        <div className="flex items-center gap-5 my-2">
          {/* Animated Water Flask/Vessel */}
          <div className="relative w-20 h-28 bg-sky-50/80 rounded-2xl border-2 border-sky-200 overflow-hidden shadow-inner flex flex-col justify-end">
            {/* Liquid Fill Level */}
            <div 
              className="bg-gradient-to-t from-sky-500 via-sky-400 to-cyan-300 w-full transition-all duration-700 ease-out relative"
              style={{ height: `${percentage}%` }}
            >
              {/* Subtle wave top */}
              <div className="absolute -top-2 left-0 right-0 h-3 bg-cyan-200/50 rounded-full blur-[1px]"></div>
              
              {/* Bubble particle effect */}
              <div className="absolute bottom-2 left-3 w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce"></div>
              <div className="absolute bottom-6 right-3 w-1 h-1 bg-white/70 rounded-full animate-ping"></div>
            </div>

            {/* Glass reflection glare */}
            <div className="absolute top-1 left-1.5 bottom-1 w-1.5 bg-white/30 rounded-full pointer-events-none"></div>

            {/* Text badge over flask */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className={`text-xs font-black drop-shadow-sm ${percentage > 50 ? 'text-white' : 'text-sky-800'}`}>
                {percentage}%
              </span>
            </div>
          </div>

          {/* Numbers */}
          <div className="flex-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {totalWaterToday.toLocaleString()}
              </span>
              <span className="text-sm font-semibold text-slate-400">/ {waterTarget} ml</span>
            </div>
            
            <p className="text-xs text-slate-500 mt-1">
              {isGoalReached 
                ? 'Hydration master! Your body and mind thank you.' 
                : `Drink ~${Math.ceil(remaining / 250)} more glasses to hit optimal hydration.`}
            </p>

            {/* Mini Progress Bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-3">
              <div 
                className="bg-sky-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Log Buttons */}
      <div className="mt-5 pt-4 border-t border-slate-100">
        <div className="text-xs font-semibold text-slate-600 mb-2.5 flex items-center justify-between">
          <span>Quick Log:</span>
          {totalWaterToday > 0 && (
            <button
              onClick={removeLastWater}
              className="text-[11px] text-slate-400 hover:text-rose-500 flex items-center gap-1 transition-colors"
              title="Undo last logged drink"
            >
              <RotateCcw className="w-3 h-3" />
              Undo Last
            </button>
          )}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {/* Glass (250ml) */}
          <button
            onClick={() => addWater(250)}
            className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-sky-50 hover:bg-sky-100/90 text-sky-800 border border-sky-100 hover:border-sky-200 transition-all active:scale-95 group"
          >
            <GlassWater className="w-4 h-4 text-sky-600 group-hover:scale-110 transition-transform mb-1" />
            <span className="text-xs font-bold">+250ml</span>
            <span className="text-[10px] text-sky-600/70">Glass</span>
          </button>

          {/* Mug (350ml) */}
          <button
            onClick={() => addWater(350)}
            className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-sky-50 hover:bg-sky-100/90 text-sky-800 border border-sky-100 hover:border-sky-200 transition-all active:scale-95 group"
          >
            <CupSoda className="w-4 h-4 text-sky-600 group-hover:scale-110 transition-transform mb-1" />
            <span className="text-xs font-bold">+350ml</span>
            <span className="text-[10px] text-sky-600/70">Mug</span>
          </button>

          {/* Bottle (500ml) */}
          <button
            onClick={() => addWater(500)}
            className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-sky-500 hover:bg-sky-600 text-white shadow-xs hover:shadow-md hover:shadow-sky-500/20 transition-all active:scale-95 group"
          >
            <Droplets className="w-4 h-4 text-white group-hover:scale-110 transition-transform mb-1" />
            <span className="text-xs font-bold">+500ml</span>
            <span className="text-[10px] text-sky-100">Bottle</span>
          </button>

          {/* Custom */}
          <button
            onClick={() => setShowCustomInput(!showCustomInput)}
            className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200/70 transition-all active:scale-95 group"
          >
            <Plus className="w-4 h-4 text-slate-600 group-hover:scale-110 transition-transform mb-1" />
            <span className="text-xs font-bold">Custom</span>
            <span className="text-[10px] text-slate-500">ml</span>
          </button>
        </div>

        {/* Custom amount drawer */}
        {showCustomInput && (
          <form onSubmit={handleCustomSubmit} className="mt-3 flex gap-2">
            <input
              type="number"
              placeholder="e.g. 750"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              min="10"
              max="5000"
              className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              autoFocus
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-sky-600 text-white text-xs font-semibold rounded-lg hover:bg-sky-700 transition-colors"
            >
              Add ml
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
