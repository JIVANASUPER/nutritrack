import React from 'react';
import { TrackerProvider, useTracker } from './context/TrackerContext';
import Navbar from './components/Navbar';
import DailyDashboard from './components/DailyDashboard';
import WeeklySummary from './components/WeeklySummary';
import AddFoodModal from './components/AddFoodModal';
import AIFoodScannerModal from './components/AIFoodScannerModal';
import SettingsModal from './components/SettingsModal';

function AppContent() {
  const { activeTab } = useTracker();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Sticky Top Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 pb-12">
        {activeTab === 'daily' ? <DailyDashboard /> : <WeeklySummary />}
      </main>

      {/* Modals */}
      <AddFoodModal />
      <AIFoodScannerModal />
      <SettingsModal />

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">NutriTrack AI</span>
            <span>•</span>
            <span>Your Daily Calorie & Hydration Companion</span>
          </div>
          <div>
            <span>Data stored locally in your browser for 100% privacy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <TrackerProvider>
      <AppContent />
    </TrackerProvider>
  );
}
