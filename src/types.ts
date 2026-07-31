export type Language = 'uz' | 'ru' | 'en';

export interface UserProfile {
  name: string;
  age: number;
  heightMeters: number;
  currentWeightKg: number;
  targetWeightKg: number;
  gender?: 'male' | 'female';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active';
  goalType: 'lose' | 'maintain' | 'gain';
  reason: string;
}

export interface FoodItem {
  name: string;
  grams: number;
  calories: number;
  powerPercent: number; // % of total daily target
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
  icon?: string;
}

export interface MealPlanItem {
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  title: string;
  time: string;
  items: FoodItem[];
  totalGrams: number;
  totalCalories: number;
  powerPercent: number;
}

export interface DailyPlanResult {
  bmr: number;
  tdee: number;
  targetCalories: number;
  waterLitres: number;
  estimatedWeeks: number;
  bmi: number;
  bmiStatus: string;
  aiRecommendation: string;
  menuBadge?: string;
  macros: {
    proteinGrams: number;
    carbsGrams: number;
    fatGrams: number;
    proteinPct: number;
    carbsPct: number;
    fatPct: number;
  };
  meals: MealPlanItem[];
}

export interface FoodAnalysisResult {
  isFood?: boolean;
  foodName: string;
  weightGrams: number;
  weightKg?: string;
  calories: number;
  powerPercentage: number;
  proteinGrams: number;
  proteinPercent: number;
  carbsGrams: number;
  carbsPercent: number;
  fatsGrams: number;
  fatsPercent: number;
  healthGrade: string;
  healthBenefits?: string;
  recommendation: string;
  weightGoalTip: string;
  nonFoodWarning?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  startWeight: number;
  endWeight: number;
  comment: string;
  rating: number;
  date: string;
}
