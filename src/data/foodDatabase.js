export const COMMON_FOODS = [
  // Breakfast
  { id: 'f-1', name: 'Scrambled Eggs (2 eggs)', category: 'breakfast', calories: 180, protein: 12, carbs: 2, fat: 14, serving: '2 large eggs' },
  { id: 'f-2', name: 'Avocado Toast (1 slice)', category: 'breakfast', calories: 240, protein: 5, carbs: 22, fat: 16, serving: '1 slice sourdough' },
  { id: 'f-3', name: 'Oatmeal with Blueberries & Honey', category: 'breakfast', calories: 290, protein: 8, carbs: 54, fat: 5, serving: '1 medium bowl' },
  { id: 'f-4', name: 'Greek Yogurt with Granola', category: 'breakfast', calories: 260, protein: 18, carbs: 32, fat: 6, serving: '200g bowl' },
  { id: 'f-5', name: 'Banana Protein Smoothie', category: 'breakfast', calories: 310, protein: 25, carbs: 42, fat: 4, serving: '400ml glass' },
  { id: 'f-6', name: 'Whole Wheat Bagel with Cream Cheese', category: 'breakfast', calories: 340, protein: 11, carbs: 52, fat: 10, serving: '1 bagel' },
  { id: 'f-7', name: 'Black Coffee / Americano', category: 'breakfast', calories: 5, protein: 0, carbs: 1, fat: 0, serving: '1 cup (240ml)' },
  { id: 'f-8', name: 'Oat Milk Latte', category: 'breakfast', calories: 130, protein: 3, carbs: 16, fat: 5, serving: '1 cup (300ml)' },

  // Lunch & Dinner
  { id: 'f-9', name: 'Grilled Chicken Breast with Brown Rice', category: 'lunch', calories: 480, protein: 46, carbs: 52, fat: 8, serving: '1 plate (350g)' },
  { id: 'f-10', name: 'Salmon Bowl with Quinoa & Avocado', category: 'lunch', calories: 590, protein: 38, carbs: 48, fat: 26, serving: '1 bowl (400g)' },
  { id: 'f-11', name: 'Mediterranean Chicken Salad', category: 'lunch', calories: 380, protein: 32, carbs: 14, fat: 22, serving: '1 large bowl' },
  { id: 'f-12', name: 'Turkey & Swiss Whole Wheat Wrap', category: 'lunch', calories: 420, protein: 30, carbs: 38, fat: 14, serving: '1 wrap' },
  { id: 'f-13', name: 'Spaghetti Bolognese (Lean Beef)', category: 'dinner', calories: 580, protein: 34, carbs: 72, fat: 16, serving: '1 regular plate' },
  { id: 'f-14', name: 'Steak with Roasted Asparagus & Sweet Potato', category: 'dinner', calories: 620, protein: 48, carbs: 36, fat: 28, serving: '1 plate' },
  { id: 'f-15', name: 'Tofu Vegetable Stir Fry with Rice', category: 'dinner', calories: 440, protein: 22, carbs: 60, fat: 12, serving: '1 bowl' },
  { id: 'f-16', name: 'Poke Bowl (Ahi Tuna & Edamame)', category: 'lunch', calories: 520, protein: 36, carbs: 64, fat: 12, serving: '1 bowl' },
  { id: 'f-17', name: 'Classic Cheeseburger with Lettuce & Tomato', category: 'dinner', calories: 650, protein: 34, carbs: 45, fat: 36, serving: '1 burger' },
  { id: 'f-18', name: 'Margherita Pizza (2 slices)', category: 'dinner', calories: 540, protein: 22, carbs: 68, fat: 20, serving: '2 medium slices' },
  { id: 'f-19', name: 'Caesar Salad with Grilled Shrimp', category: 'dinner', calories: 390, protein: 28, carbs: 12, fat: 24, serving: '1 large bowl' },
  { id: 'f-20', name: 'Lentil Soup with Sourdough Bread', category: 'lunch', calories: 360, protein: 18, carbs: 58, fat: 6, serving: '1 bowl + 1 slice' },

  // Snacks & Treats
  { id: 'f-21', name: 'Crisp Red Apple', category: 'snack', calories: 95, protein: 0.5, carbs: 25, fat: 0.3, serving: '1 medium apple' },
  { id: 'f-22', name: 'Banana', category: 'snack', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, serving: '1 medium banana' },
  { id: 'f-23', name: 'Mixed Roasted Almonds (30g)', category: 'snack', calories: 170, protein: 6, carbs: 6, fat: 15, serving: '1 handful (30g)' },
  { id: 'f-24', name: 'Whey Protein Shake', category: 'snack', calories: 140, protein: 26, carbs: 4, fat: 2, serving: '1 scoop with water' },
  { id: 'f-25', name: 'Dark Chocolate 70% (2 squares)', category: 'snack', calories: 120, protein: 2, carbs: 12, fat: 8, serving: '20g' },
  { id: 'f-26', name: 'Hummus with Carrot & Cucumber Sticks', category: 'snack', calories: 160, protein: 5, carbs: 18, fat: 8, serving: '4 tbsp + veggies' },
  { id: 'f-27', name: 'String Cheese (Mozzarella)', category: 'snack', calories: 85, protein: 7, carbs: 1, fat: 6, serving: '1 stick (28g)' },
  { id: 'f-28', name: 'Boiled Egg with Sea Salt', category: 'snack', calories: 78, protein: 6.5, carbs: 0.6, fat: 5.3, serving: '1 large egg' }
];

export const MEAL_TYPES = [
  { id: 'breakfast', name: 'Breakfast', icon: 'Sun', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/30' },
  { id: 'lunch', name: 'Lunch', icon: 'Utensils', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
  { id: 'dinner', name: 'Dinner', icon: 'Moon', color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-950/30' },
  { id: 'snack', name: 'Snacks', icon: 'Apple', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-950/30' }
];
