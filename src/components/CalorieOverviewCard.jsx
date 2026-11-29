import React from 'react';
import { useTracker } from '../context/TrackerContext';
import { Flame, Target, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function CalorieOverviewCard() {
  const { 
    totalCaloriesToday, 
    totalProteinToday, 
    totalCarbsToday, 
    totalFatToday, 
    goals 
  } = useTracker();

  const calorieBudget = goals.calories;
  const remainingCalories = calorieBudget - totalCaloriesToday;
  const caloriePercent = Math.min(Math.round((totalCaloriesToday / calorieBudget) * 100), 100);

  // Macro percentages
  const proteinPercent = Math.min(Math.round((totalProteinToday / goals.protein) * 100), 100);
  const carbsPercent = Math.min(Math.round((totalCarbsToday / goals.carbs) * 100), 100);
  const fatPercent = Math.min(Math.round((totalFatToday / goals.fat) * 100), 100);

  // SVG circular ring calculations
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (caloriePercent / 100) * circumference;

  const isOver = totalCaloriesToday > calorieBudget;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 transition-all hover:shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
            <Flame className="w-4 h-4 fill-orange-500" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">Daily Calorie Budget</h2>
            <p className="text-xs text-slate-500">Goal: {calorieBudget.toLocaleString()} kcal</p>
          </div>
        </div>

        {isOver ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
            <AlertCircle className="w-3.5 h-3.5" />
            +{(totalCaloriesToday - calorieBudget).toLocaleString()} kcal over
          </span>
        ) : remainingCalories <= 150 && remainingCalories >= -50 ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            On Target!
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
            <Target className="w-3.5 h-3.5 text-slate-500" />
            {remainingCalories.toLocaleString()} kcal left
          </span>
        )}
      </div>

      {/* Main Stats with Progress Ring */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Ring Chart */}
        <div className="md:col-span-5 flex items-center justify-center">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              {/* Background circle */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="text-slate-100"
                strokeWidth="14"
                stroke="currentColor"
                fill="transparent"
              />
              {/* Progress circle */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className={`transition-all duration-1000 ease-out ${
                  isOver ? 'text-rose-500' : 'text-orange-500'
                }`}
                strokeWidth="14"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
              />
            </svg>

            {/* Inner Ring Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {totalCaloriesToday.toLocaleString()}
              </span>
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                kcal eaten
              </span>
              <span className="text-[11px] font-semibold text-emerald-600 mt-0.5">
                {caloriePercent}% of goal
              </span>
            </div>
          </div>
        </div>

        {/* Macros Breakdown */}
        <div className="md:col-span-7 flex flex-col justify-center space-y-3.5">
          {/* Protein */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                Protein
              </span>
              <span className="text-slate-500">
                <strong className="text-slate-900">{totalProteinToday}g</strong> / {goals.protein}g ({proteinPercent}%)
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${proteinPercent}%` }}
              />
            </div>
          </div>

          {/* Carbs */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                Carbohydrates
              </span>
              <span className="text-slate-500">
                <strong className="text-slate-900">{totalCarbsToday}g</strong> / {goals.carbs}g ({carbsPercent}%)
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-amber-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${carbsPercent}%` }}
              />
            </div>
          </div>

          {/* Fat */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block"></span>
                Healthy Fats
              </span>
              <span className="text-slate-500">
                <strong className="text-slate-900">{totalFatToday}g</strong> / {goals.fat}g ({fatPercent}%)
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${fatPercent}%` }}
              />
            </div>
          </div>

          {/* Calorie Macro Distribution Summary */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Macro Calorie Ratio:</span>
            <span className="font-medium text-slate-700">
              P: {totalCaloriesToday ? Math.round((totalProteinToday * 4 / totalCaloriesToday) * 100) : 0}% • 
              C: {totalCaloriesToday ? Math.round((totalCarbsToday * 4 / totalCaloriesToday) * 100) : 0}% • 
              F: {totalCaloriesToday ? Math.round((totalFatToday * 9 / totalCaloriesToday) * 100) : 0}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
