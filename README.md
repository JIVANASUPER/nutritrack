# NutriTrack AI - Smart Calorie & Hydration Companion

A modern, UX-focused React web application designed for daily nutrition tracking, hydration logging, weekly health analytics, and AI-powered food photo calorie scanning.

## ✨ Key Features

- **Daily Calorie Tracker**:
  - Interactive circular progress ring and remaining calorie budget.
  - Macronutrient tracking (Protein, Carbs, Fat) with real-time target bars and ratio breakdown.
  - Categorized meal timeline (Breakfast, Lunch, Dinner, Snacks) with portion details and macronutrient badges.
  - Searchable database of common foods with verified nutrition data + custom food entry.

- **Hydration Station**:
  - Animated fluid vessel with dynamic liquid fill level and percentage.
  - Quick-log buttons: `+250ml Glass`, `+350ml Mug`, `+500ml Bottle`, and custom `+ml`.
  - Undo last sip and celebration confetti on reaching the daily hydration target.
  - Synthesized Web Audio water-drop feedback.

- **AI Food & Calorie Scanner**:
  - Upload or snap meal photos to automatically detect food items, ingredients, portions, calories, and macros.
  - Sample dish gallery for instant testing.
  - Dual Vision Engine: Works out-of-the-box with smart built-in nutrition vision, or connects to your free **Google Gemini 1.5/2.0 Flash Vision** API key.
  - Interactive portion multiplier (`0.5x` to `2.0x`) with live recalculation before logging.

- **Weekly Summary & Analytics**:
  - 7-Day interactive Calorie Bar Chart with target benchmark line and color coding.
  - 7-Day Hydration Trend Chart.
  - Weekly KPI cards: Daily average calories, daily average water, days goal met, and average macro balance.
  - Day-by-day historical table with one-click navigation to inspect or edit any past day.
  - 1-click **Load 7-Day Demo Records** to instantly visualize full weekly trends.
  - Export weekly reports as JSON.

- **Privacy & Persistence**:
  - All logs, settings, and goals are stored in your browser's `localStorage` for privacy and offline convenience.

## 🚀 Running the App

```bash
cd C:\Users\havoc\.gemini\antigravity\scratch\nutritrack
npm run dev
```

Open `http://localhost:3000` in your web browser.
