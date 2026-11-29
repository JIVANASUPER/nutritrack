import React, { useState } from 'react';
import { useTracker } from '../context/TrackerContext';
import { COMMON_FOODS, MEAL_TYPES } from '../data/foodDatabase';
import { X, Search, Plus, Utensils, Sparkles, Check } from 'lucide-react';

export default function AddFoodModal() {
  const { 
    isAddFoodOpen, 
    setIsAddFoodOpen, 
    activeMealCategory, 
    addMealEntry,
    openAIScannerModal 
  } = useTracker();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMealType, setSelectedMealType] = useState(activeMealCategory || 'breakfast');
  
  // Custom Food Form state
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customCalories, setCustomCalories] = useState('');
  const [customProtein, setCustomProtein] = useState('');
  const [customCarbs, setCustomCarbs] = useState('');
  const [customFat, setCustomFat] = useState('');
  const [customServing, setCustomServing] = useState('');

  if (!isAddFoodOpen) return null;

  const filteredFoods = COMMON_FOODS.filter((food) =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    food.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleQuickAdd = (food) => {
    addMealEntry({
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      serving: food.serving,
      mealType: selectedMealType,
    });
    setIsAddFoodOpen(false);
    setSearchQuery('');
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customName.trim() || !customCalories) return;

    addMealEntry({
      name: customName.trim(),
      calories: Number(customCalories),
      protein: Number(customProtein) || 0,
      carbs: Number(customCarbs) || 0,
      fat: Number(customFat) || 0,
      serving: customServing.trim() || '1 serving',
      mealType: selectedMealType,
    });

    setIsAddFoodOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setCustomName('');
    setCustomCalories('');
    setCustomProtein('');
    setCustomCarbs('');
    setCustomFat('');
    setCustomServing('');
    setIsCustomMode(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Utensils className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-slate-800 text-base">Add Food to Diary</h2>
              <p className="text-xs text-slate-400">Choose from verified foods or enter custom</p>
            </div>
          </div>
          
          <button
            onClick={() => setIsAddFoodOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Meal Type Selector */}
        <div className="px-6 pt-3 pb-2 bg-slate-50 border-b border-slate-100 flex gap-2 overflow-x-auto">
          {MEAL_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedMealType(type.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                selectedMealType === type.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {type.name}
            </button>
          ))}
        </div>

        {/* AI Scanner Banner */}
        <div className="px-6 py-2.5 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-sky-500/10 border-b border-emerald-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-medium text-emerald-900">
              Have a photo of your food?
            </span>
          </div>
          <button
            onClick={() => {
              setIsAddFoodOpen(false);
              openAIScannerModal(selectedMealType);
            }}
            className="text-xs font-bold text-emerald-700 bg-white hover:bg-emerald-50 border border-emerald-300 px-3 py-1 rounded-lg shadow-2xs transition-all"
          >
            AI Camera Scan →
          </button>
        </div>

        {/* Mode Toggle & Search */}
        <div className="p-6 pb-2">
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setIsCustomMode(false)}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                !isCustomMode 
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Search Food Library
            </button>
            <button
              onClick={() => setIsCustomMode(true)}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                isCustomMode 
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              + Custom Food Entry
            </button>
          </div>

          {!isCustomMode && (
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search food (e.g. Avocado Toast, Salmon, Salad...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                autoFocus
              />
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          {isCustomMode ? (
            /* Custom Food Form */
            <form onSubmit={handleCustomSubmit} className="space-y-3.5 pt-1">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Food Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Homemade Chicken Fried Rice"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Calories (kcal) *
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 450"
                    value={customCalories}
                    onChange={(e) => setCustomCalories(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Serving Description
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1 medium bowl"
                    value={customServing}
                    onChange={(e) => setCustomServing(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Macros */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Protein (g)
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={customProtein}
                    onChange={(e) => setCustomProtein(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Carbs (g)
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={customCarbs}
                    onChange={(e) => setCustomCarbs(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fat (g)
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={customFat}
                    onChange={(e) => setCustomFat(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-colors"
                >
                  Save to {selectedMealType.toUpperCase()}
                </button>
              </div>
            </form>
          ) : (
            /* Search List */
            <div className="space-y-2 mt-2">
              {filteredFoods.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <p className="text-xs">No foods matched "{searchQuery}"</p>
                  <button
                    onClick={() => {
                      setCustomName(searchQuery);
                      setIsCustomMode(true);
                    }}
                    className="mt-2 text-xs font-semibold text-emerald-600 hover:underline"
                  >
                    + Create custom entry for "{searchQuery}"
                  </button>
                </div>
              ) : (
                filteredFoods.map((food) => (
                  <div
                    key={food.id}
                    className="p-3 rounded-xl border border-slate-100 hover:border-emerald-200 bg-white hover:bg-emerald-50/30 flex items-center justify-between gap-3 transition-all group"
                  >
                    <div>
                      <h4 className="font-semibold text-xs sm:text-sm text-slate-800">
                        {food.name}
                      </h4>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                        <span>{food.serving}</span>
                        <span>•</span>
                        <span className="text-emerald-600">P: {food.protein}g</span>
                        <span className="text-amber-600">C: {food.carbs}g</span>
                        <span className="text-indigo-600">F: {food.fat}g</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-xs sm:text-sm text-slate-800">
                        {food.calories} <span className="text-[10px] text-slate-400">kcal</span>
                      </span>

                      <button
                        onClick={() => handleQuickAdd(food)}
                        className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-2xs"
                        title="Add this food"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
