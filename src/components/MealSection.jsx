import React from 'react';
import { useTracker } from '../context/TrackerContext';
import { 
  Sun, 
  Utensils, 
  Moon, 
  Apple, 
  Plus, 
  Sparkles, 
  Trash2,
  ChevronDown,
  Layers
} from 'lucide-react';

const MEAL_CONFIGS = {
  breakfast: {
    title: 'Breakfast',
    icon: Sun,
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200',
    iconBg: 'bg-amber-100 text-amber-600',
    badgeBg: 'bg-amber-500/10 text-amber-700',
    suggestedCalRatio: 0.25,
  },
  lunch: {
    title: 'Lunch',
    icon: Utensils,
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    iconBg: 'bg-emerald-100 text-emerald-600',
    badgeBg: 'bg-emerald-500/10 text-emerald-700',
    suggestedCalRatio: 0.35,
  },
  dinner: {
    title: 'Dinner',
    icon: Moon,
    accentBg: 'bg-indigo-50',
    accentBorder: 'border-indigo-200',
    iconBg: 'bg-indigo-100 text-indigo-600',
    badgeBg: 'bg-indigo-500/10 text-indigo-700',
    suggestedCalRatio: 0.30,
  },
  snack: {
    title: 'Snacks & Drinks',
    icon: Apple,
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-200',
    iconBg: 'bg-rose-100 text-rose-600',
    badgeBg: 'bg-rose-500/10 text-rose-700',
    suggestedCalRatio: 0.10,
  },
};

export default function MealSection({ mealType }) {
  const { 
    selectedDayMeals, 
    removeMealEntry, 
    openAddFoodModal, 
    openAIScannerModal,
    goals 
  } = useTracker();

  const config = MEAL_CONFIGS[mealType] || MEAL_CONFIGS.breakfast;
  const IconComponent = config.icon;

  const items = selectedDayMeals.filter((m) => m.mealType === mealType);
  const totalCalories = items.reduce((sum, item) => sum + (Number(item.calories) || 0), 0);
  const totalProtein = items.reduce((sum, item) => sum + (Number(item.protein) || 0), 0);
  const totalCarbs = items.reduce((sum, item) => sum + (Number(item.carbs) || 0), 0);
  const totalFat = items.reduce((sum, item) => sum + (Number(item.fat) || 0), 0);

  const suggestedTarget = Math.round(goals.calories * config.suggestedCalRatio);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden transition-all hover:shadow-md">
      {/* Header bar */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl ${config.iconBg} flex items-center justify-center shadow-xs`}>
            <IconComponent className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-slate-800">{config.title}</h3>
              <span className="text-[11px] font-semibold text-slate-400">
                (target ~{suggestedTarget} kcal)
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
              <span>P: {totalProtein}g</span>
              <span>•</span>
              <span>C: {totalCarbs}g</span>
              <span>•</span>
              <span>F: {totalFat}g</span>
            </div>
          </div>
        </div>

        {/* Action buttons & Total Cal */}
        <div className="flex items-center gap-2">
          <div className="text-right mr-1">
            <span className="text-base font-extrabold text-slate-900">{totalCalories.toLocaleString()}</span>
            <span className="text-xs text-slate-400 ml-1">kcal</span>
          </div>

          {/* AI Scan button */}
          <button
            onClick={() => openAIScannerModal(mealType)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold border border-emerald-200/60 transition-all active:scale-95"
            title="Scan meal with AI camera"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span className="hidden sm:inline">AI Photo</span>
          </button>

          {/* Quick Add Food button */}
          <button
            onClick={() => openAddFoodModal(mealType)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition-all active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Food items list */}
      {items.length === 0 ? (
        <div className="px-5 py-6 text-center text-slate-400">
          <p className="text-xs">No foods logged for {config.title.toLowerCase()} yet.</p>
          <div className="flex justify-center gap-3 mt-2">
            <button
              onClick={() => openAIScannerModal(mealType)}
              className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold underline underline-offset-2 flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" /> Snap a picture
            </button>
            <span className="text-slate-300">•</span>
            <button
              onClick={() => openAddFoodModal(mealType)}
              className="text-xs text-slate-600 hover:text-slate-800 font-medium underline underline-offset-2"
            >
              Search database
            </button>
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map((food) => (
            <li 
              key={food.id}
              className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors group"
            >
              {/* Item detail */}
              <div className="flex items-center gap-3 min-w-0">
                {food.imageUrl ? (
                  <img 
                    src={food.imageUrl} 
                    alt={food.name} 
                    className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0 shadow-xs" 
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                    <Utensils className="w-4 h-4" />
                  </div>
                )}
                
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-semibold text-xs sm:text-sm text-slate-800 truncate">
                      {food.name}
                    </h4>
                    {food.imageUrl && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                        AI Scanned
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                    <span>{food.serving || '1 serving'}</span>
                    <span>•</span>
                    <span className="text-emerald-600 font-medium">P: {food.protein}g</span>
                    <span className="text-amber-600 font-medium">C: {food.carbs}g</span>
                    <span className="text-indigo-600 font-medium">F: {food.fat}g</span>
                  </div>
                </div>
              </div>

              {/* Calories & Delete action */}
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm font-bold text-slate-800">
                  {food.calories} <span className="text-xs font-normal text-slate-400">kcal</span>
                </span>
                
                <button
                  onClick={() => removeMealEntry(food.id)}
                  className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                  title="Remove food"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
