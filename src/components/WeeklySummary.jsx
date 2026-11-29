import React, { useState } from 'react';
import { useTracker } from '../context/TrackerContext';
import { 
  BarChart3, 
  Flame, 
  Droplets, 
  TrendingUp, 
  CheckCircle2, 
  Calendar, 
  Award, 
  Sparkles,
  ArrowRight,
  Download,
  AlertCircle
} from 'lucide-react';

export default function WeeklySummary() {
  const { 
    meals, 
    waterLogs, 
    goals, 
    setSelectedDate, 
    setActiveTab, 
    loadDemoData 
  } = useTracker();

  const [activeDayIdx, setActiveDayIdx] = useState(null);

  // Calculate past 7 days data
  const daysData = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];

    const dayMeals = meals.filter((m) => m.date === dateStr);
    const dayWater = waterLogs.filter((w) => w.date === dateStr);

    const cals = dayMeals.reduce((sum, item) => sum + (Number(item.calories) || 0), 0);
    const protein = dayMeals.reduce((sum, item) => sum + (Number(item.protein) || 0), 0);
    const carbs = dayMeals.reduce((sum, item) => sum + (Number(item.carbs) || 0), 0);
    const fat = dayMeals.reduce((sum, item) => sum + (Number(item.fat) || 0), 0);
    const water = dayWater.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

    const weekdayShort = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dateShort = d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' });

    daysData.push({
      dateStr,
      weekdayShort,
      dateShort,
      calories: cals,
      water,
      protein,
      carbs,
      fat,
      isCalGoalMet: cals > 0 && Math.abs(cals - goals.calories) <= 200,
      isWaterGoalMet: water >= goals.water,
      mealCount: dayMeals.length,
      meals: dayMeals,
    });
  }

  // Aggregate weekly stats
  const daysWithData = daysData.filter((d) => d.calories > 0 || d.water > 0);
  const dataCount = Math.max(1, daysWithData.length);

  const totalWeeklyCalories = daysData.reduce((sum, d) => sum + d.calories, 0);
  const avgDailyCalories = Math.round(totalWeeklyCalories / dataCount);

  const totalWeeklyWater = daysData.reduce((sum, d) => sum + d.water, 0);
  const avgDailyWater = Math.round(totalWeeklyWater / dataCount);

  const totalWeeklyProtein = daysData.reduce((sum, d) => sum + d.protein, 0);
  const avgDailyProtein = Math.round(totalWeeklyProtein / dataCount);

  const totalWeeklyCarbs = daysData.reduce((sum, d) => sum + d.carbs, 0);
  const avgDailyCarbs = Math.round(totalWeeklyCarbs / dataCount);

  const totalWeeklyFat = daysData.reduce((sum, d) => sum + d.fat, 0);
  const avgDailyFat = Math.round(totalWeeklyFat / dataCount);

  const waterGoalMetDays = daysData.filter((d) => d.isWaterGoalMet).length;
  const calGoalMetDays = daysData.filter((d) => d.isCalGoalMet).length;

  const maxCalorieInWeek = Math.max(goals.calories * 1.25, ...daysData.map((d) => d.calories));
  const maxWaterInWeek = Math.max(goals.water * 1.25, ...daysData.map((d) => d.water));

  const jumpToDay = (dateStr) => {
    setSelectedDate(dateStr);
    setActiveTab('daily');
  };

  const handleExportData = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      weeklyAverageCalories: avgDailyCalories,
      weeklyAverageWaterMl: avgDailyWater,
      dailyBreakdown: daysData,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nutritrack-weekly-${daysData[0].dateStr}-to-${daysData[6].dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header & Date Range */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
              7-Day Performance
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Weekly Nutrition & Hydration Summary
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {daysData[0].dateStr} through {daysData[6].dateStr} (Today)
          </p>
        </div>

        <div className="flex items-center gap-2">
          {daysWithData.length <= 2 && (
            <button
              onClick={loadDemoData}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-all"
              title="Populate 7 days of realistic meals & water"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Load Sample 7-Day History
            </button>
          )}

          <button
            onClick={handleExportData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition-all"
            title="Download weekly summary report"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export Report</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Daily Average Calories */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold">Avg Daily Calories</span>
            <Flame className="w-4 h-4 text-orange-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">
              {avgDailyCalories.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400">kcal / day</span>
          </div>
          <div className="mt-2 text-xs flex items-center justify-between text-slate-500">
            <span>Goal: {goals.calories} kcal</span>
            <span className={avgDailyCalories <= goals.calories ? 'text-emerald-600 font-bold' : 'text-rose-500 font-bold'}>
              {avgDailyCalories > goals.calories ? `+${avgDailyCalories - goals.calories}` : `${avgDailyCalories - goals.calories}`} kcal
            </span>
          </div>
        </div>

        {/* Daily Average Water */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold">Avg Daily Water</span>
            <Droplets className="w-4 h-4 text-sky-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">
              {avgDailyWater.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400">ml / day</span>
          </div>
          <div className="mt-2 text-xs flex items-center justify-between text-slate-500">
            <span>Goal: {goals.water} ml</span>
            <span className={avgDailyWater >= goals.water ? 'text-emerald-600 font-bold' : 'text-sky-600 font-bold'}>
              {Math.round((avgDailyWater / goals.water) * 100)}% met
            </span>
          </div>
        </div>

        {/* Hydration Consistency */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold">Water Goal Hit</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">
              {waterGoalMetDays} / 7
            </span>
            <span className="text-xs text-slate-400">days</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-3">
            <div 
              className="bg-emerald-500 h-full rounded-full" 
              style={{ width: `${(waterGoalMetDays / 7) * 100}%` }}
            />
          </div>
        </div>

        {/* Weekly Macro Balance */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold">Avg Daily Macros</span>
            <TrendingUp className="w-4 h-4 text-purple-500" />
          </div>
          <div className="flex items-center justify-between text-xs font-semibold pt-1">
            <span className="text-emerald-600">P: {avgDailyProtein}g</span>
            <span className="text-amber-600">C: {avgDailyCarbs}g</span>
            <span className="text-indigo-600">F: {avgDailyFat}g</span>
          </div>
          <div className="mt-2.5 flex h-2 rounded-full overflow-hidden bg-slate-100">
            <div 
              className="bg-emerald-500" 
              style={{ width: `${(avgDailyProtein * 4 / Math.max(1, avgDailyCalories)) * 100}%` }}
              title="Protein %"
            />
            <div 
              className="bg-amber-500" 
              style={{ width: `${(avgDailyCarbs * 4 / Math.max(1, avgDailyCalories)) * 100}%` }}
              title="Carbs %"
            />
            <div 
              className="bg-indigo-500" 
              style={{ width: `${(avgDailyFat * 9 / Math.max(1, avgDailyCalories)) * 100}%` }}
              title="Fat %"
            />
          </div>
        </div>
      </div>

      {/* Main Charts: 7-Day Calorie Chart & Water Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calorie Trend Chart */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">7-Day Calorie Intake</h3>
              <p className="text-xs text-slate-400">Target line at {goals.calories} kcal</p>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-orange-50 text-orange-600">
              Avg: {avgDailyCalories} kcal
            </span>
          </div>

          {/* Bar Chart Area */}
          <div className="h-56 relative flex items-end justify-between pt-6 pb-2 px-2 border-b border-slate-100">
            {/* Target Line */}
            <div 
              className="absolute left-0 right-0 border-b-2 border-dashed border-orange-300 pointer-events-none z-10"
              style={{ bottom: `${(goals.calories / maxCalorieInWeek) * 100}%` }}
            >
              <span className="absolute -top-3.5 right-1 text-[10px] font-bold text-orange-600 bg-white/90 px-1 rounded">
                Target ({goals.calories})
              </span>
            </div>

            {/* Bars */}
            {daysData.map((day, idx) => {
              const heightPercent = maxCalorieInWeek > 0 
                ? Math.min(100, Math.round((day.calories / maxCalorieInWeek) * 100)) 
                : 0;

              const isOver = day.calories > goals.calories + 100;
              const isTarget = day.calories > 0 && Math.abs(day.calories - goals.calories) <= 100;

              return (
                <div 
                  key={idx}
                  onClick={() => jumpToDay(day.dateStr)}
                  className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer group px-1"
                >
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-slate-900 text-white text-[10px] py-1 px-2 rounded pointer-events-none z-20 whitespace-nowrap shadow-md">
                    {day.weekdayShort} ({day.dateShort}): {day.calories} kcal
                  </div>

                  {/* Bar */}
                  <div 
                    className={`w-full max-w-[36px] rounded-t-xl transition-all duration-500 group-hover:brightness-95 ${
                      day.calories === 0 
                        ? 'bg-slate-100 h-2' 
                        : isOver 
                          ? 'bg-rose-500' 
                          : isTarget 
                            ? 'bg-emerald-500' 
                            : 'bg-orange-400'
                    }`}
                    style={{ height: `${Math.max(4, heightPercent)}%` }}
                  />
                  
                  {/* Day label */}
                  <div className="text-center mt-2">
                    <span className="block text-[11px] font-bold text-slate-700 group-hover:text-emerald-600">
                      {day.weekdayShort}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {day.dateShort}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-4 text-xs text-slate-500 mt-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
              <span>On Target</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-400 inline-block"></span>
              <span>Under Budget</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
              <span>Over Budget</span>
            </div>
          </div>
        </div>

        {/* Water Trend Chart */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">7-Day Hydration (Water)</h3>
              <p className="text-xs text-slate-400">Target line at {goals.water} ml</p>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-sky-50 text-sky-600">
              Avg: {avgDailyWater} ml
            </span>
          </div>

          {/* Bar Chart Area */}
          <div className="h-56 relative flex items-end justify-between pt-6 pb-2 px-2 border-b border-slate-100">
            {/* Target Line */}
            <div 
              className="absolute left-0 right-0 border-b-2 border-dashed border-sky-300 pointer-events-none z-10"
              style={{ bottom: `${(goals.water / maxWaterInWeek) * 100}%` }}
            >
              <span className="absolute -top-3.5 right-1 text-[10px] font-bold text-sky-600 bg-white/90 px-1 rounded">
                Target ({goals.water} ml)
              </span>
            </div>

            {/* Bars */}
            {daysData.map((day, idx) => {
              const heightPercent = maxWaterInWeek > 0 
                ? Math.min(100, Math.round((day.water / maxWaterInWeek) * 100)) 
                : 0;

              const isGoalMet = day.water >= goals.water;

              return (
                <div 
                  key={idx}
                  onClick={() => jumpToDay(day.dateStr)}
                  className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer group px-1"
                >
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-slate-900 text-white text-[10px] py-1 px-2 rounded pointer-events-none z-20 whitespace-nowrap shadow-md">
                    {day.weekdayShort} ({day.dateShort}): {day.water} ml
                  </div>

                  {/* Bar */}
                  <div 
                    className={`w-full max-w-[36px] rounded-t-xl transition-all duration-500 group-hover:brightness-95 ${
                      day.water === 0 
                        ? 'bg-slate-100 h-2' 
                        : isGoalMet 
                          ? 'bg-gradient-to-t from-sky-600 to-emerald-400' 
                          : 'bg-gradient-to-t from-sky-400 to-sky-300'
                    }`}
                    style={{ height: `${Math.max(4, heightPercent)}%` }}
                  />
                  
                  {/* Day label */}
                  <div className="text-center mt-2">
                    <span className="block text-[11px] font-bold text-slate-700 group-hover:text-sky-600">
                      {day.weekdayShort}
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {day.dateShort}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-4 text-xs text-slate-500 mt-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
              <span>Goal Reached (100%+)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-300 inline-block"></span>
              <span>Partial Hydration</span>
            </div>
          </div>
        </div>
      </div>

      {/* Day-by-Day Historical Diary Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 text-sm">7-Day Diary Breakdown</h3>
          <span className="text-xs text-slate-400">Click any day to edit or log meals</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-100 uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Day</th>
                <th className="py-3 px-4">Calories</th>
                <th className="py-3 px-4">Water</th>
                <th className="py-3 px-4">Protein</th>
                <th className="py-3 px-4">Carbs</th>
                <th className="py-3 px-4">Fat</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {daysData.map((day, idx) => (
                <tr 
                  key={idx}
                  className="hover:bg-slate-50/70 transition-colors cursor-pointer"
                  onClick={() => jumpToDay(day.dateStr)}
                >
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {day.weekdayShort}, {day.dateShort}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">
                    {day.calories.toLocaleString()} <span className="text-slate-400 font-normal">kcal</span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-sky-700">
                    {day.water.toLocaleString()} <span className="text-slate-400 font-normal">ml</span>
                  </td>
                  <td className="py-3.5 px-4 text-emerald-600 font-medium">{day.protein}g</td>
                  <td className="py-3.5 px-4 text-amber-600 font-medium">{day.carbs}g</td>
                  <td className="py-3.5 px-4 text-indigo-600 font-medium">{day.fat}g</td>
                  <td className="py-3.5 px-4">
                    {day.calories === 0 && day.water === 0 ? (
                      <span className="text-[10px] text-slate-400 font-medium">No logs</span>
                    ) : day.isWaterGoalMet && day.isCalGoalMet ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Perfect Day ★
                      </span>
                    ) : day.isWaterGoalMet ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                        Hydrated
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        Logged ({day.mealCount} items)
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="text-emerald-600 font-bold hover:underline inline-flex items-center gap-1">
                      View Day <ArrowRight className="w-3 h-3" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
