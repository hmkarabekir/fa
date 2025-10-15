// Kullanıcı profil türleri
export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // cm
  currentWeight: number; // kg
  targetWeight: number; // kg
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
  goal: 'lose' | 'maintain' | 'gain';
  dietType?: DietType;
}

// Diyet türleri
export type DietType = 'balanced' | 'ketogenic' | 'vegan' | 'vegetarian' | 'paleo' | 'mediterranean';

// Besin türleri
export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  serving: string;
}

// Günlük besin kaydı
export interface MealEntry {
  id: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  food: Food;
  quantity: number;
  timestamp: Date;
}

// Egzersiz türleri
export interface Exercise {
  id: string;
  name: string;
  type: 'cardio' | 'strength' | 'flexibility' | 'sports';
  caloriesPerMinute: number;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  muscleGroups?: string[];
}

// Antrenman kaydı
export interface WorkoutEntry {
  id: string;
  date: string;
  exercise: Exercise;
  duration: number; // dakika
  caloriesBurned: number;
  timestamp: Date;
  notes?: string;
}

// Tarif türleri
export interface Recipe {
  id: string;
  name: string;
  dietType: DietType[];
  cookTime: number; // dakika
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string[];
  instructions: string[];
  image?: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

// Günlük özet
export interface DailySummary {
  date: string;
  caloriesConsumed: number;
  caloriesBurned: number;
  bmr: number; // Bazal Metabolizma Hızı
  tdee: number; // Toplam Günlük Enerji Harcaması
  deficit: number;
  protein: number;
  carbs: number;
  fat: number;
  workouts: WorkoutEntry[];
  meals: MealEntry[];
}

// Hedef hesaplama
export interface GoalCalculation {
  dailyCalorieTarget: number;
  weeklyWeightChangeGoal: number; // kg
  estimatedDaysToGoal: number;
  estimatedDateToGoal: Date;
  recommendedDeficit: number;
}
