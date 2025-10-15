import { GoalCalculation } from '@/types';

/**
 * Bazal Metabolizma Hızı hesaplama (Mifflin-St Jeor formülü)
 * @param weight - Ağırlık (kg)
 * @param height - Boy (cm)
 * @param age - Yaş
 * @param gender - Cinsiyet
 * @returns BMR (kalori/gün)
 */
export function calculateBMR(
  weight: number,
  height: number,
  age: number,
  gender: 'male' | 'female' | 'other'
): number {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

/**
 * Toplam Günlük Enerji Harcaması hesaplama
 * @param bmr - Bazal Metabolizma Hızı
 * @param activityLevel - Aktivite seviyesi
 * @returns TDEE (kalori/gün)
 */
export function calculateTDEE(
  bmr: number,
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active'
): number {
  const multipliers = {
    sedentary: 1.2, // Hareketsiz (masa başı iş)
    light: 1.375, // Hafif egzersiz (haftada 1-3 gün)
    moderate: 1.55, // Orta seviye egzersiz (haftada 3-5 gün)
    active: 1.725, // Yoğun egzersiz (haftada 6-7 gün)
    'very-active': 1.9, // Çok yoğun egzersiz (günde 2 kez)
  };

  return bmr * multipliers[activityLevel];
}

/**
 * Hedef hesaplama
 * @param currentWeight - Mevcut kilo (kg)
 * @param targetWeight - Hedef kilo (kg)
 * @param tdee - Toplam Günlük Enerji Harcaması
 * @param goal - Hedef (kilo verme/alma/koruma)
 * @returns Hedef hesaplama sonuçları
 */
export function calculateGoal(
  currentWeight: number,
  targetWeight: number,
  tdee: number,
  goal: 'lose' | 'maintain' | 'gain'
): GoalCalculation {
  const weightDifference = targetWeight - currentWeight;

  let weeklyWeightChangeGoal: number;
  let recommendedDeficit: number;

  if (goal === 'lose') {
    // Kilo vermek için haftada 0.5-1 kg önerilir
    weeklyWeightChangeGoal = -0.5;
    recommendedDeficit = 500; // Günlük 500 kalori açığı
  } else if (goal === 'gain') {
    // Kilo almak için haftada 0.25-0.5 kg önerilir
    weeklyWeightChangeGoal = 0.5;
    recommendedDeficit = -500; // Günlük 500 kalori fazlası
  } else {
    // Korumak için
    weeklyWeightChangeGoal = 0;
    recommendedDeficit = 0;
  }

  const dailyCalorieTarget = tdee - recommendedDeficit;

  // 1 kg yağ = yaklaşık 7700 kalori
  const totalCaloriesNeeded = Math.abs(weightDifference) * 7700;
  const estimatedDaysToGoal = Math.ceil(totalCaloriesNeeded / Math.abs(recommendedDeficit));

  const estimatedDateToGoal = new Date();
  estimatedDateToGoal.setDate(estimatedDateToGoal.getDate() + estimatedDaysToGoal);

  return {
    dailyCalorieTarget,
    weeklyWeightChangeGoal,
    estimatedDaysToGoal,
    estimatedDateToGoal,
    recommendedDeficit,
  };
}

/**
 * Kalori açığı/fazlası hesaplama
 * @param consumed - Alınan kalori
 * @param burned - Yakılan kalori (egzersiz)
 * @param tdee - Toplam Günlük Enerji Harcaması
 * @returns Net kalori farkı (pozitif = açık, negatif = fazla)
 */
export function calculateDeficit(consumed: number, burned: number, tdee: number): number {
  return tdee + burned - consumed;
}

/**
 * Makro besin dağılımı hesaplama
 * @param calories - Toplam kalori
 * @param type - Diyet tipi
 * @returns Protein, karbonhidrat ve yağ gram miktarları
 */
export function calculateMacros(
  calories: number,
  type: 'balanced' | 'ketogenic' | 'low-carb' | 'high-protein'
): { protein: number; carbs: number; fat: number } {
  let proteinPercent: number;
  let carbsPercent: number;
  let fatPercent: number;

  switch (type) {
    case 'ketogenic':
      proteinPercent = 0.25;
      carbsPercent = 0.05;
      fatPercent = 0.7;
      break;
    case 'low-carb':
      proteinPercent = 0.3;
      carbsPercent = 0.2;
      fatPercent = 0.5;
      break;
    case 'high-protein':
      proteinPercent = 0.4;
      carbsPercent = 0.3;
      fatPercent = 0.3;
      break;
    default: // balanced
      proteinPercent = 0.3;
      carbsPercent = 0.4;
      fatPercent = 0.3;
  }

  // 1g protein = 4 kalori, 1g karbonhidrat = 4 kalori, 1g yağ = 9 kalori
  const protein = (calories * proteinPercent) / 4;
  const carbs = (calories * carbsPercent) / 4;
  const fat = (calories * fatPercent) / 9;

  return { protein, carbs, fat };
}

/**
 * BMI hesaplama
 * @param weight - Ağırlık (kg)
 * @param height - Boy (cm)
 * @returns BMI değeri
 */
export function calculateBMI(weight: number, height: number): number {
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
}

/**
 * BMI kategorisi
 * @param bmi - BMI değeri
 * @returns Kategori açıklaması
 */
export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Zayıf';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Fazla Kilolu';
  return 'Obez';
}
