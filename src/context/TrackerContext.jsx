import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { audio } from '../services/audioService';

const TrackerContext = createContext(null);

const STORAGE_KEYS = {
  MEALS: 'nutritrack_meals_v1',
  WATER: 'nutritrack_water_v1',
  GOALS: 'nutritrack_goals_v1',
  API_KEY: 'nutritrack_gemini_key_v1',
};

const DEFAULT_GOALS = {
  calories: 2100,
  water: 2500, // in ml
  protein: 130, // in g
  carbs: 230, // in g
  fat: 65, // in g
};

export function TrackerProvider({ children }) {
  // Current view date: 'YYYY-MM-DD'
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);

  // Active navigation tab: 'daily' | 'weekly'
  const [activeTab, setActiveTab] = useState('daily');

  // Goals
  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GOALS);
      return saved ? JSON.parse(saved) : DEFAULT_GOALS;
    } catch {
      return DEFAULT_GOALS;
    }
  });

  // Food entries: Array of { id, name, calories, protein, carbs, fat, mealType, date, timestamp, imageUrl, serving, notes }
  const [meals, setMeals] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MEALS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return generateInitialTodayMeals(todayStr);
  });

  // Water logs: Array of { id, amount, date, timestamp }
  const [waterLogs, setWaterLogs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WATER);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return generateInitialTodayWater(todayStr);
  });

  // Gemini API key from Google AI Studio
  const [apiKey, setApiKey] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.API_KEY) || import.meta.env.VITE_GEMINI_API_KEY || '';
    } catch {
      return import.meta.env.VITE_GEMINI_API_KEY || '';
    }
  });

  // Modals state
  const [isAddFoodOpen, setIsAddFoodOpen] = useState(false);
  const [isAIScannerOpen, setIsAIScannerOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeMealCategory, setActiveMealCategory] = useState('breakfast');

  // Track if daily goals were already celebrated today to prevent repeat alerts
  const [celebratedDays, setCelebratedDays] = useState({});

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MEALS, JSON.stringify(meals));
  }, [meals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WATER, JSON.stringify(waterLogs));
  }, [waterLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.API_KEY, apiKey);
  }, [apiKey]);

  // Helpers for filtering by selected date
  const selectedDayMeals = meals.filter((m) => m.date === selectedDate);
  const selectedDayWaterLogs = waterLogs.filter((w) => w.date === selectedDate);

  const totalCaloriesToday = selectedDayMeals.reduce((sum, item) => sum + (Number(item.calories) || 0), 0);
  const totalProteinToday = selectedDayMeals.reduce((sum, item) => sum + (Number(item.protein) || 0), 0);
  const totalCarbsToday = selectedDayMeals.reduce((sum, item) => sum + (Number(item.carbs) || 0), 0);
  const totalFatToday = selectedDayMeals.reduce((sum, item) => sum + (Number(item.fat) || 0), 0);

  const totalWaterToday = selectedDayWaterLogs.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  // Trigger celebration when water goal reached
  const checkWaterGoalCelebration = (newTotal) => {
    if (newTotal >= goals.water && !celebratedDays[`water_${selectedDate}`]) {
      setCelebratedDays((prev) => ({ ...prev, [`water_${selectedDate}`]: true }));
      audio.playSuccessChime();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#38bdf8', '#0ea5e9', '#0284c7', '#34d399', '#60a5fa']
        });
      } catch {
        // Confetti fallback
      }
    }
  };

  // Water Actions
  const addWater = (amount) => {
    audio.playWaterDrop();
    const newLog = {
      id: `w_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      amount: Number(amount),
      date: selectedDate,
      timestamp: new Date().toISOString(),
    };
    const nextWater = [...waterLogs, newLog];
    setWaterLogs(nextWater);

    const newDayTotal = totalWaterToday + Number(amount);
    checkWaterGoalCelebration(newDayTotal);
  };

  const removeLastWater = () => {
    audio.playPop();
    // Remove the most recent water entry for this date
    const dayIndices = [];
    waterLogs.forEach((item, index) => {
      if (item.date === selectedDate) dayIndices.push(index);
    });
    if (dayIndices.length === 0) return;

    const lastIdx = dayIndices[dayIndices.length - 1];
    setWaterLogs((prev) => prev.filter((_, idx) => idx !== lastIdx));
  };

  const resetDayWater = () => {
    audio.playPop();
    setWaterLogs((prev) => prev.filter((w) => w.date !== selectedDate));
  };

  // Meal Actions
  const addMealEntry = (entry) => {
    audio.playPop();
    const newMeal = {
      id: `m_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      name: entry.name || 'Untitled Food',
      calories: Math.round(Number(entry.calories) || 0),
      protein: Math.round(Number(entry.protein) || 0),
      carbs: Math.round(Number(entry.carbs) || 0),
      fat: Math.round(Number(entry.fat) || 0),
      mealType: entry.mealType || activeMealCategory || 'breakfast',
      serving: entry.serving || '1 portion',
      imageUrl: entry.imageUrl || null,
      notes: entry.notes || '',
      date: selectedDate,
      timestamp: new Date().toISOString(),
    };
    setMeals((prev) => [newMeal, ...prev]);

    // Check if calories reached near target
    const newTotalCal = totalCaloriesToday + newMeal.calories;
    if (Math.abs(newTotalCal - goals.calories) <= 150 && !celebratedDays[`cal_${selectedDate}`]) {
      setCelebratedDays((prev) => ({ ...prev, [`cal_${selectedDate}`]: true }));
      audio.playSuccessChime();
    }
  };

  const removeMealEntry = (mealId) => {
    audio.playPop();
    setMeals((prev) => prev.filter((m) => m.id !== mealId));
  };

  const openAddFoodModal = (category = 'breakfast') => {
    setActiveMealCategory(category);
    setIsAddFoodOpen(true);
  };

  const openAIScannerModal = (category = 'breakfast') => {
    setActiveMealCategory(category);
    setIsAIScannerOpen(true);
  };

  // Populate realistic 7-day demo history
  const loadDemoData = () => {
    audio.playSuccessChime();
    const generated = generateWeeklyDemoData(todayStr, goals);
    setMeals(generated.meals);
    setWaterLogs(generated.water);
  };

  const resetAllData = () => {
    audio.playPop();
    setMeals([]);
    setWaterLogs([]);
    localStorage.removeItem(STORAGE_KEYS.MEALS);
    localStorage.removeItem(STORAGE_KEYS.WATER);
  };

  return (
    <TrackerContext.Provider
      value={{
        selectedDate,
        setSelectedDate,
        activeTab,
        setActiveTab,
        goals,
        setGoals,
        meals,
        waterLogs,
        selectedDayMeals,
        selectedDayWaterLogs,
        totalCaloriesToday,
        totalProteinToday,
        totalCarbsToday,
        totalFatToday,
        totalWaterToday,
        addWater,
        removeLastWater,
        resetDayWater,
        addMealEntry,
        removeMealEntry,
        isAddFoodOpen,
        setIsAddFoodOpen,
        isAIScannerOpen,
        setIsAIScannerOpen,
        isSettingsOpen,
        setIsSettingsOpen,
        activeMealCategory,
        openAddFoodModal,
        openAIScannerModal,
        apiKey,
        setApiKey,
        loadDemoData,
        resetAllData,
      }}
    >
      {children}
    </TrackerContext.Provider>
  );
}

export function useTracker() {
  const ctx = useContext(TrackerContext);
  if (!ctx) throw new Error('useTracker must be used within TrackerProvider');
  return ctx;
}

// Initial default starter data for today so user starts with a friendly dashboard
function generateInitialTodayMeals(dateStr) {
  return [
    {
      id: 'init-1',
      name: 'Avocado Toast with Poached Egg',
      serving: '1 slice sourdough + 1 egg',
      calories: 340,
      protein: 14,
      carbs: 28,
      fat: 19,
      mealType: 'breakfast',
      date: dateStr,
      timestamp: `${dateStr}T08:30:00.000Z`,
      imageUrl: null,
    },
    {
      id: 'init-2',
      name: 'Oat Milk Flat White',
      serving: '1 cup (240ml)',
      calories: 120,
      protein: 3,
      carbs: 14,
      fat: 5,
      mealType: 'breakfast',
      date: dateStr,
      timestamp: `${dateStr}T08:45:00.000Z`,
      imageUrl: null,
    },
    {
      id: 'init-3',
      name: 'Grilled Salmon Quinoa Bowl',
      serving: '1 bowl (380g)',
      calories: 560,
      protein: 42,
      carbs: 45,
      fat: 22,
      mealType: 'lunch',
      date: dateStr,
      timestamp: `${dateStr}T13:15:00.000Z`,
      imageUrl: null,
    }
  ];
}

function generateInitialTodayWater(dateStr) {
  return [
    { id: 'w-init-1', amount: 500, date: dateStr, timestamp: `${dateStr}T08:00:00.000Z` },
    { id: 'w-init-2', amount: 350, date: dateStr, timestamp: `${dateStr}T11:00:00.000Z` },
    { id: 'w-init-3', amount: 500, date: dateStr, timestamp: `${dateStr}T13:30:00.000Z` },
  ];
}

// Generates rich 7-day realistic data for past week
export function generateWeeklyDemoData(referenceDateStr, userGoals) {
  const meals = [];
  const water = [];

  const mealOptions = {
    breakfast: [
      { name: 'Berry Protein Oatmeal', calories: 340, protein: 22, carbs: 48, fat: 6, serving: '1 warm bowl' },
      { name: 'Scrambled Eggs & Whole Wheat Toast', calories: 380, protein: 24, carbs: 26, fat: 18, serving: '2 eggs + 2 toast' },
      { name: 'Greek Yogurt with Granola & Honey', calories: 290, protein: 20, carbs: 36, fat: 5, serving: '220g cup' },
      { name: 'Acai Bowl with Banana & Chia', calories: 370, protein: 9, carbs: 64, fat: 9, serving: '1 bowl' },
    ],
    lunch: [
      { name: 'Mediterranean Chicken Salad Bowl', calories: 450, protein: 42, carbs: 18, fat: 22, serving: '1 large bowl' },
      { name: 'Turkey Breast Avocado Wrap', calories: 480, protein: 35, carbs: 42, fat: 16, serving: '1 whole wrap' },
      { name: 'Japanese Tuna Poke Bowl', calories: 520, protein: 38, carbs: 56, fat: 12, serving: '1 bowl' },
      { name: 'Grilled Chicken Brown Rice & Broccoli', calories: 490, protein: 46, carbs: 52, fat: 9, serving: '1 plate' },
    ],
    dinner: [
      { name: 'Grilled Salmon with Roasted Asparagus', calories: 540, protein: 44, carbs: 16, fat: 28, serving: '1 fillet + sides' },
      { name: 'Lean Beef Bolognese with Whole Grain Pasta', calories: 610, protein: 38, carbs: 68, fat: 18, serving: '1 deep plate' },
      { name: 'Tofu & Edamame Veggie Stir Fry', calories: 460, protein: 26, carbs: 58, fat: 14, serving: '1 bowl' },
      { name: 'Sirloin Steak with Baked Sweet Potato', calories: 640, protein: 50, carbs: 40, fat: 26, serving: '1 plate' },
    ],
    snack: [
      { name: 'Whey Protein Shake with Almond Milk', calories: 160, protein: 27, carbs: 5, fat: 3, serving: '1 shaker' },
      { name: 'Handful of Mixed Almonds & Walnuts', calories: 180, protein: 6, carbs: 6, fat: 16, serving: '30g' },
      { name: 'Green Apple with Peanut Butter', calories: 210, protein: 6, carbs: 28, fat: 10, serving: '1 apple + 1 tbsp' },
      { name: 'Dark Chocolate 70% & Green Tea', calories: 120, protein: 2, carbs: 12, fat: 8, serving: '2 squares' }
    ]
  };

  const refDate = new Date(referenceDateStr);

  for (let i = 6; i >= 0; i--) {
    const d = new Date(refDate);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];

    // Pick meals
    const b = mealOptions.breakfast[i % mealOptions.breakfast.length];
    const l = mealOptions.lunch[(i + 1) % mealOptions.lunch.length];
    const din = mealOptions.dinner[(i + 2) % mealOptions.dinner.length];
    const s = mealOptions.snack[(i + 3) % mealOptions.snack.length];

    meals.push(
      { id: `demo_m_b_${i}`, ...b, mealType: 'breakfast', date: dateStr, timestamp: `${dateStr}T08:30:00Z` },
      { id: `demo_m_l_${i}`, ...l, mealType: 'lunch', date: dateStr, timestamp: `${dateStr}T12:45:00Z` },
      { id: `demo_m_d_${i}`, ...din, mealType: 'dinner', date: dateStr, timestamp: `${dateStr}T19:00:00Z` },
      { id: `demo_m_s_${i}`, ...s, mealType: 'snack', date: dateStr, timestamp: `${dateStr}T16:15:00Z` }
    );

    // Water intake variation around goal (e.g., 2000ml to 2750ml)
    const waterAmounts = [
      [500, 500, 500, 500, 250], // 2250
      [500, 500, 500, 500, 500], // 2500
      [500, 500, 750, 500, 300], // 2550
      [500, 250, 500, 500, 250], // 2000
      [500, 500, 500, 750, 500], // 2750
      [500, 500, 500, 500, 400], // 2400
      [500, 500, 500, 500, 500], // 2500
    ][i % 7];

    waterAmounts.forEach((amt, idx) => {
      water.push({
        id: `demo_w_${i}_${idx}`,
        amount: amt,
        date: dateStr,
        timestamp: `${dateStr}T${8 + idx * 3}:00:00Z`
      });
    });
  }

  return { meals, water };
}
