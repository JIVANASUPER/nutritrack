import React, { useState, useRef } from 'react';
import { useTracker } from '../context/TrackerContext';
import { analyzeFoodImage } from '../services/aiFoodService';
import { MEAL_TYPES } from '../data/foodDatabase';
import { 
  Sparkles, 
  Upload, 
  Camera, 
  X, 
  Check, 
  RefreshCw, 
  Flame, 
  AlertCircle,
  HelpCircle,
  KeyRound,
  Info
} from 'lucide-react';

// Sample appetizing meal photos for instant testing
const SAMPLE_TEST_PHOTOS = [
  {
    title: 'Salmon Quinoa Bowl',
    url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    expectedName: 'Fresh Salmon Poke & Quinoa Salad',
  },
  {
    title: 'Avocado Toast & Egg',
    url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    expectedName: 'Artisan Avocado Toast with Poached Egg',
  },
  {
    title: 'Grilled Chicken Salad',
    url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    expectedName: 'Mediterranean Grilled Chicken Salad',
  },
  {
    title: 'Acai Berry Bowl',
    url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=80',
    expectedName: 'Acai Superfood Bowl with Chia & Berries',
  }
];

export default function AIFoodScannerModal() {
  const { 
    isAIScannerOpen, 
    setIsAIScannerOpen, 
    activeMealCategory, 
    addMealEntry,
    apiKey,
    setIsSettingsOpen
  } = useTracker();

  const [imagePreview, setImagePreview] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [portionScale, setPortionScale] = useState(1);
  const [selectedMealType, setSelectedMealType] = useState(activeMealCategory || 'breakfast');
  const [dragActive, setDragActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fileInputRef = useRef(null);

  if (!isAIScannerOpen) return null;

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file) => {
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please select a valid image file (JPEG, PNG, WEBP).');
      return;
    }
    setErrorMessage('');
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      setImagePreview(base64);
      triggerAnalysis(base64, file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const selectSamplePhoto = (sample) => {
    setImagePreview(sample.url);
    // Convert to mock base64 for processing
    triggerAnalysis(sample.url, 'image/jpeg');
  };

  const triggerAnalysis = async (imgData, mimeType) => {
    setIsScanning(true);
    setScanResult(null);
    setPortionScale(1);
    setErrorMessage('');

    try {
      const response = await analyzeFoodImage(imgData, mimeType, apiKey);
      if (response && response.success) {
        setScanResult(response.data);
      } else {
        setErrorMessage('Could not accurately analyze image. Please try another angle.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Error scanning image');
    } finally {
      setIsScanning(false);
    }
  };

  const handleConfirmAndLog = () => {
    if (!scanResult) return;

    addMealEntry({
      name: scanResult.name,
      calories: Math.round(scanResult.calories * portionScale),
      protein: Math.round(scanResult.protein * portionScale),
      carbs: Math.round(scanResult.carbs * portionScale),
      fat: Math.round(scanResult.fat * portionScale),
      serving: portionScale !== 1 ? `${portionScale}x (${scanResult.serving})` : scanResult.serving,
      mealType: selectedMealType,
      imageUrl: imagePreview,
      notes: scanResult.healthTip || '',
    });

    handleClose();
  };

  const handleClose = () => {
    setIsAIScannerOpen(false);
    setImagePreview(null);
    setScanResult(null);
    setIsScanning(false);
    setErrorMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-slate-800 text-base">AI Meal Calorie Scanner</h2>
                {apiKey ? (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Gemini Live
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-100 text-sky-800">
                    Smart Vision
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">Photo-based recognition of calories and macronutrients</p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Meal Category Switcher */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Log this meal into:</span>
            <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl">
              {MEAL_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedMealType(type.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                    selectedMealType === type.id
                      ? 'bg-white text-emerald-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {type.name}
                </button>
              ))}
            </div>
          </div>

          {/* Upload or Drop Area */}
          {!imagePreview ? (
            <div>
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                  dragActive 
                    ? 'border-emerald-500 bg-emerald-50/50 scale-[1.01]' 
                    : 'border-slate-200 hover:border-emerald-400 bg-slate-50/70 hover:bg-emerald-50/20'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3 shadow-sm">
                  <Camera className="w-7 h-7" />
                </div>
                
                <h3 className="font-bold text-slate-800 text-sm mb-1">
                  Upload or Snap a Food Photo
                </h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  Drag and drop a meal picture here, or click to browse from your device
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 shadow-2xs">
                    Browse File
                  </span>
                </div>
              </div>

              {/* Sample Photo Tester */}
              <div className="mt-4 pt-3 border-t border-slate-100">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Or test immediately with a sample dish:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SAMPLE_TEST_PHOTOS.map((sample, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => selectSamplePhoto(sample)}
                      className="group relative rounded-xl overflow-hidden border border-slate-200 hover:border-emerald-500 transition-all text-left"
                    >
                      <img 
                        src={sample.url} 
                        alt={sample.title} 
                        className="w-full h-16 object-cover group-hover:scale-105 transition-transform" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-1.5">
                        <span className="text-[10px] font-bold text-white truncate drop-shadow">
                          {sample.title}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* API Key prompt note */}
              {!apiKey && (
                <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 text-xs text-slate-600">
                  <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span>Running with smart built-in nutrition computer vision. Want live Google Gemini 1.5/2.0 Flash Vision? </span>
                    <button
                      onClick={() => {
                        setIsAIScannerOpen(false);
                        setIsSettingsOpen(true);
                      }}
                      className="text-emerald-700 font-bold hover:underline"
                    >
                      Add free Gemini API Key in Settings →
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Image Preview & Scan Results */
            <div className="space-y-4">
              {/* Photo Display with Scanning Overlay */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 max-h-56 flex items-center justify-center border border-slate-200">
                <img 
                  src={imagePreview} 
                  alt="Meal Preview" 
                  className="w-full h-56 object-cover" 
                />

                {/* Laser scan line animation while analyzing */}
                {isScanning && (
                  <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-2xs flex flex-col items-center justify-center text-white">
                    <div className="w-12 h-12 rounded-full border-3 border-emerald-400 border-t-transparent animate-spin mb-3"></div>
                    <p className="text-xs font-bold tracking-wider uppercase text-emerald-300">
                      AI Nutritionist Analyzing...
                    </p>
                    <p className="text-[11px] text-emerald-200/80 mt-0.5">
                      Identifying ingredients, portion & caloric breakdown
                    </p>
                    <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-bounce"></div>
                  </div>
                )}

                {/* Re-upload button */}
                {!isScanning && (
                  <button
                    onClick={() => {
                      setImagePreview(null);
                      setScanResult(null);
                    }}
                    className="absolute top-3 right-3 bg-slate-900/70 hover:bg-slate-900 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg backdrop-blur-sm transition-all flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Change Photo
                  </button>
                )}
              </div>

              {/* Analysis Result Card */}
              {scanResult && !isScanning && (
                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-3.5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {/* Dish Name & Confidence */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-900">
                          {Math.round(scanResult.confidence === 'high' ? 95 : 85)}% AI MATCH
                        </span>
                        <span className="text-xs text-slate-500 font-medium">{scanResult.serving}</span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 mt-1">
                        {scanResult.name}
                      </h3>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-1 text-slate-900">
                        <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                        <span className="text-xl font-extrabold">
                          {Math.round(scanResult.calories * portionScale)}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">kcal</span>
                      </div>
                    </div>
                  </div>

                  {/* Macros Pills */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white p-2.5 rounded-xl border border-emerald-100 text-center shadow-2xs">
                      <span className="text-[11px] font-medium text-slate-500 block">Protein</span>
                      <span className="text-sm font-bold text-emerald-700">
                        {Math.round(scanResult.protein * portionScale)}g
                      </span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-amber-100 text-center shadow-2xs">
                      <span className="text-[11px] font-medium text-slate-500 block">Carbs</span>
                      <span className="text-sm font-bold text-amber-700">
                        {Math.round(scanResult.carbs * portionScale)}g
                      </span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-indigo-100 text-center shadow-2xs">
                      <span className="text-[11px] font-medium text-slate-500 block">Fat</span>
                      <span className="text-sm font-bold text-indigo-700">
                        {Math.round(scanResult.fat * portionScale)}g
                      </span>
                    </div>
                  </div>

                  {/* Detected Ingredients */}
                  {scanResult.ingredients && scanResult.ingredients.length > 0 && (
                    <div>
                      <span className="text-[11px] font-semibold text-slate-600 block mb-1">
                        Detected Ingredients:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {scanResult.ingredients.map((ing, idx) => (
                          <span 
                            key={idx}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200"
                          >
                            ✓ {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Nutritionist Tip */}
                  {scanResult.healthTip && (
                    <div className="p-2.5 rounded-xl bg-white/80 border border-emerald-100 text-[11px] text-slate-700 flex items-start gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{scanResult.healthTip}</span>
                    </div>
                  )}

                  {/* Portion Size Multiplier Adjuster */}
                  <div className="pt-2 border-t border-emerald-200/50">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold text-slate-700">Portion Size Multiplier:</span>
                      <span className="font-bold text-emerald-800">{portionScale}x portion</span>
                    </div>
                    <div className="flex gap-1.5">
                      {[0.5, 0.75, 1.0, 1.25, 1.5, 2.0].map((scale) => (
                        <button
                          key={scale}
                          type="button"
                          onClick={() => setPortionScale(scale)}
                          className={`flex-1 py-1 text-xs font-semibold rounded-lg border transition-all ${
                            portionScale === scale
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {scale}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Error note if failed */}
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        {scanResult && !isScanning && (
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              onClick={handleClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmAndLog}
              className="flex-1 max-w-xs py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5 transition-all active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Log to {selectedMealType.toUpperCase()}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
