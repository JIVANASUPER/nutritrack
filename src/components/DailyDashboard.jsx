import React from 'react';
import CalorieOverviewCard from './CalorieOverviewCard';
import HydrationCard from './HydrationCard';
import MealSection from './MealSection';
import { useTracker } from '../context/TrackerContext';
import { Sparkles, Plus, Flame, Droplets } from 'lucide-react';

export default function DailyDashboard() {
  const { openAIScannerModal, openAddFoodModal } = useTracker();

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Banner Quick-Action for AI Meal Logging */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 rounded-3xl p-6 text-white shadow-md relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Subtle decorative circles */}
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-emerald-400/20 blur-xl pointer-events-none" />

        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-semibold text-emerald-100 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>AI Food Computer Vision</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
            Track effortlessly with a photo.
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
            Snap your plate, breakfast bowl, or restaurant dish — our AI instantly recognizes ingredients, portion sizes, and calories.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => openAIScannerModal('lunch')}
            className="px-4 py-2.5 bg-white text-emerald-800 hover:bg-emerald-50 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Scan Meal Photo</span>
          </button>

          <button
            onClick={() => openAddFoodModal('breakfast')}
            className="px-3.5 py-2.5 bg-emerald-700/80 hover:bg-emerald-700 text-white border border-white/20 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Manual Add</span>
          </button>
        </div>
      </div>

      {/* Primary Tracking Cards: Calories & Hydration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <CalorieOverviewCard />
        </div>
        <div className="lg:col-span-5">
          <HydrationCard />
        </div>
      </div>

      {/* Meals Diary Sections */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pt-2">
          <h2 className="text-base font-extrabold text-slate-800 tracking-tight">
            Today's Food Diary
          </h2>
          <span className="text-xs text-slate-400">
            Categorized by meal schedule
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <MealSection mealType="breakfast" />
          <MealSection mealType="lunch" />
          <MealSection mealType="dinner" />
          <MealSection mealType="snack" />
        </div>
      </div>
    </div>
  );
}
