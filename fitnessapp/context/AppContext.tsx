import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  UserProfile,
  MealEntry,
  WorkoutEntry,
  DailySummary,
  GoalCalculation,
  Recipe,
  Exercise,
} from '@/types';
import { calculateBMR, calculateTDEE, calculateGoal } from '@/utils/calculations';

interface AppContextType {
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile) => void;
  mealEntries: MealEntry[];
  addMealEntry: (entry: MealEntry) => void;
  removeMealEntry: (id: string) => void;
  workoutEntries: WorkoutEntry[];
  addWorkoutEntry: (entry: WorkoutEntry) => void;
  removeWorkoutEntry: (id: string) => void;
  dailySummary: DailySummary | null;
  goalCalculation: GoalCalculation | null;
  refreshData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>({
    id: '1',
    name: 'Kullanıcı',
    age: 25,
    gender: 'male',
    height: 175,
    currentWeight: 80,
    targetWeight: 75,
    activityLevel: 'moderate',
    goal: 'lose',
    dietType: 'balanced',
  });

  const [mealEntries, setMealEntries] = useState<MealEntry[]>([]);
  const [workoutEntries, setWorkoutEntries] = useState<WorkoutEntry[]>([]);
  const [dailySummary, setDailySummary] = useState<DailySummary | null>(null);
  const [goalCalculation, setGoalCalculation] = useState<GoalCalculation | null>(null);

  const addMealEntry = (entry: MealEntry) => {
    setMealEntries((prev) => [...prev, entry]);
  };

  const removeMealEntry = (id: string) => {
    setMealEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const addWorkoutEntry = (entry: WorkoutEntry) => {
    setWorkoutEntries((prev) => [...prev, entry]);
  };

  const removeWorkoutEntry = (id: string) => {
    setWorkoutEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const refreshData = () => {
    if (!userProfile) return;

    const today = new Date().toISOString().split('T')[0];
    const todayMeals = mealEntries.filter((m) => m.date === today);
    const todayWorkouts = workoutEntries.filter((w) => w.date === today);

    const caloriesConsumed = todayMeals.reduce(
      (sum, meal) => sum + meal.food.calories * meal.quantity,
      0
    );

    const caloriesBurned = todayWorkouts.reduce(
      (sum, workout) => sum + workout.caloriesBurned,
      0
    );

    const protein = todayMeals.reduce(
      (sum, meal) => sum + meal.food.protein * meal.quantity,
      0
    );

    const carbs = todayMeals.reduce(
      (sum, meal) => sum + meal.food.carbs * meal.quantity,
      0
    );

    const fat = todayMeals.reduce(
      (sum, meal) => sum + meal.food.fat * meal.quantity,
      0
    );

    const bmr = calculateBMR(
      userProfile.currentWeight,
      userProfile.height,
      userProfile.age,
      userProfile.gender
    );

    const tdee = calculateTDEE(bmr, userProfile.activityLevel);

    const deficit = tdee + caloriesBurned - caloriesConsumed;

    const summary: DailySummary = {
      date: today,
      caloriesConsumed,
      caloriesBurned,
      bmr,
      tdee,
      deficit,
      protein,
      carbs,
      fat,
      workouts: todayWorkouts,
      meals: todayMeals,
    };

    setDailySummary(summary);

    const goal = calculateGoal(
      userProfile.currentWeight,
      userProfile.targetWeight,
      tdee,
      userProfile.goal
    );

    setGoalCalculation(goal);
  };

  useEffect(() => {
    refreshData();
  }, [userProfile, mealEntries, workoutEntries]);

  return (
    <AppContext.Provider
      value={{
        userProfile,
        setUserProfile,
        mealEntries,
        addMealEntry,
        removeMealEntry,
        workoutEntries,
        addWorkoutEntry,
        removeWorkoutEntry,
        dailySummary,
        goalCalculation,
        refreshData,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
