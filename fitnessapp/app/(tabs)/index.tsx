import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Platform,
} from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { commonFoods } from '@/data/foods';
import { MealEntry, Food } from '@/types';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function CalorieTrackingScreen() {
  const colorScheme = useColorScheme();
  const { dailySummary, goalCalculation, addMealEntry, userProfile } = useApp();
  const [showAddMeal, setShowAddMeal] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState<
    'breakfast' | 'lunch' | 'dinner' | 'snack'
  >('breakfast');
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState('1');

  const colors = Colors[colorScheme ?? 'light'];

  const handleAddMeal = () => {
    if (!selectedFood || !quantity) return;

    const entry: MealEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      mealType: selectedMealType,
      food: selectedFood,
      quantity: parseFloat(quantity),
      timestamp: new Date(),
    };

    addMealEntry(entry);
    setShowAddMeal(false);
    setSelectedFood(null);
    setQuantity('1');
  };

  const caloriesConsumed = dailySummary?.caloriesConsumed || 0;
  const caloriesBurned = dailySummary?.caloriesBurned || 0;
  const tdee = dailySummary?.tdee || 2000;
  const deficit = dailySummary?.deficit || 0;
  const targetCalories = goalCalculation?.dailyCalorieTarget || 2000;
  const remainingCalories = targetCalories - caloriesConsumed;

  const progressPercentage = Math.min((caloriesConsumed / targetCalories) * 100, 100);

  const daysToGoal = goalCalculation?.estimatedDaysToGoal || 0;
  const targetDate = goalCalculation?.estimatedDateToGoal;

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>
            Günlük Kalori Takibi
          </ThemedText>
          <ThemedText style={styles.headerDate}>
            {new Date().toLocaleDateString('tr-TR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </ThemedText>
        </View>

        {/* Main Calorie Card */}
        <View
          style={[
            styles.mainCard,
            { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
          ]}>
          <View style={styles.calorieCircle}>
            <View style={styles.circleContent}>
              <ThemedText style={styles.calorieNumber}>
                {remainingCalories > 0 ? remainingCalories.toFixed(0) : 0}
              </ThemedText>
              <ThemedText style={styles.calorieLabel}>Kalan Kalori</ThemedText>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View
              style={[
                styles.progressBar,
                { backgroundColor: colorScheme === 'dark' ? '#334155' : '#e2e8f0' },
              ]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${progressPercentage}%`,
                    backgroundColor: remainingCalories >= 0 ? '#10b981' : '#ef4444',
                  },
                ]}
              />
            </View>
            <View style={styles.progressLabels}>
              <ThemedText style={styles.progressText}>
                {caloriesConsumed.toFixed(0)} / {targetCalories.toFixed(0)} kcal
              </ThemedText>
              <ThemedText
                style={[
                  styles.progressPercentage,
                  { color: remainingCalories >= 0 ? '#10b981' : '#ef4444' },
                ]}>
                {progressPercentage.toFixed(0)}%
              </ThemedText>
            </View>
          </View>

          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <IconSymbol name="arrow.down.circle.fill" size={24} color="#3b82f6" />
              <ThemedText style={styles.statValue}>{caloriesConsumed.toFixed(0)}</ThemedText>
              <ThemedText style={styles.statLabel}>Alınan</ThemedText>
            </View>
            <View style={styles.statItem}>
              <IconSymbol name="flame.fill" size={24} color="#f59e0b" />
              <ThemedText style={styles.statValue}>{caloriesBurned.toFixed(0)}</ThemedText>
              <ThemedText style={styles.statLabel}>Yakılan</ThemedText>
            </View>
            <View style={styles.statItem}>
              <IconSymbol name="chart.bar.fill" size={24} color="#8b5cf6" />
              <ThemedText style={styles.statValue}>{tdee.toFixed(0)}</ThemedText>
              <ThemedText style={styles.statLabel}>TDEE</ThemedText>
            </View>
            <View style={styles.statItem}>
              <IconSymbol
                name={deficit >= 0 ? 'arrow.up.circle.fill' : 'arrow.down.circle.fill'}
                size={24}
                color={deficit >= 0 ? '#10b981' : '#ef4444'}
              />
              <ThemedText style={styles.statValue}>{Math.abs(deficit).toFixed(0)}</ThemedText>
              <ThemedText style={styles.statLabel}>
                {deficit >= 0 ? 'Açık' : 'Fazla'}
              </ThemedText>
            </View>
          </View>
        </View>

        {/* Goal Card */}
        {goalCalculation && userProfile && (
          <View
            style={[
              styles.goalCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <View style={styles.goalHeader}>
              <IconSymbol name="target" size={28} color="#ec4899" />
              <ThemedText type="subtitle" style={styles.goalTitle}>
                Hedef Bilgisi
              </ThemedText>
            </View>
            <View style={styles.goalContent}>
              <View style={styles.goalRow}>
                <ThemedText style={styles.goalLabel}>Mevcut Kilo:</ThemedText>
                <ThemedText style={styles.goalValue}>{userProfile.currentWeight} kg</ThemedText>
              </View>
              <View style={styles.goalRow}>
                <ThemedText style={styles.goalLabel}>Hedef Kilo:</ThemedText>
                <ThemedText style={styles.goalValue}>{userProfile.targetWeight} kg</ThemedText>
              </View>
              <View style={styles.goalRow}>
                <ThemedText style={styles.goalLabel}>Hedef Süre:</ThemedText>
                <ThemedText style={styles.goalValue}>{daysToGoal} gün</ThemedText>
              </View>
              <View style={styles.goalRow}>
                <ThemedText style={styles.goalLabel}>Tahmini Tarih:</ThemedText>
                <ThemedText style={styles.goalValue}>
                  {targetDate?.toLocaleDateString('tr-TR')}
                </ThemedText>
              </View>
            </View>
          </View>
        )}

        {/* Macros Card */}
        {dailySummary && (
          <View
            style={[
              styles.macrosCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Makro Besinler
            </ThemedText>
            <View style={styles.macrosGrid}>
              <View style={styles.macroItem}>
                <View style={[styles.macroCircle, { backgroundColor: '#3b82f6' }]} />
                <ThemedText style={styles.macroValue}>
                  {dailySummary.protein.toFixed(0)}g
                </ThemedText>
                <ThemedText style={styles.macroLabel}>Protein</ThemedText>
              </View>
              <View style={styles.macroItem}>
                <View style={[styles.macroCircle, { backgroundColor: '#f59e0b' }]} />
                <ThemedText style={styles.macroValue}>{dailySummary.carbs.toFixed(0)}g</ThemedText>
                <ThemedText style={styles.macroLabel}>Karbonhidrat</ThemedText>
              </View>
              <View style={styles.macroItem}>
                <View style={[styles.macroCircle, { backgroundColor: '#ec4899' }]} />
                <ThemedText style={styles.macroValue}>{dailySummary.fat.toFixed(0)}g</ThemedText>
                <ThemedText style={styles.macroLabel}>Yağ</ThemedText>
              </View>
            </View>
          </View>
        )}

        {/* Add Meal Button */}
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.tint }]}
          onPress={() => setShowAddMeal(true)}>
          <IconSymbol name="plus.circle.fill" size={24} color="#fff" />
          <Text style={styles.addButtonText}>Yemek Ekle</Text>
        </TouchableOpacity>

        {/* Recent Meals */}
        {dailySummary?.meals && dailySummary.meals.length > 0 && (
          <View
            style={[
              styles.mealsCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Bugünkü Öğünler
            </ThemedText>
            {dailySummary.meals.map((meal) => (
              <View key={meal.id} style={styles.mealItem}>
                <View style={styles.mealInfo}>
                  <ThemedText style={styles.mealName}>{meal.food.name}</ThemedText>
                  <ThemedText style={styles.mealType}>
                    {meal.mealType === 'breakfast'
                      ? 'Kahvaltı'
                      : meal.mealType === 'lunch'
                        ? 'Öğle'
                        : meal.mealType === 'dinner'
                          ? 'Akşam'
                          : 'Atıştırmalık'}{' '}
                    • {meal.quantity} porsiyon
                  </ThemedText>
                </View>
                <ThemedText style={styles.mealCalories}>
                  {(meal.food.calories * meal.quantity).toFixed(0)} kcal
                </ThemedText>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Add Meal Modal */}
      <Modal visible={showAddMeal} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#ffffff' },
            ]}>
            <View style={styles.modalHeader}>
              <ThemedText type="subtitle">Yemek Ekle</ThemedText>
              <TouchableOpacity onPress={() => setShowAddMeal(false)}>
                <IconSymbol name="xmark.circle.fill" size={28} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ThemedText style={styles.modalLabel}>Öğün Tipi:</ThemedText>
            <View style={styles.mealTypeButtons}>
              {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.mealTypeButton,
                    selectedMealType === type && {
                      backgroundColor: colors.tint,
                    },
                  ]}
                  onPress={() => setSelectedMealType(type)}>
                  <Text
                    style={[
                      styles.mealTypeButtonText,
                      { color: selectedMealType === type ? '#fff' : colors.text },
                    ]}>
                    {type === 'breakfast'
                      ? 'Kahvaltı'
                      : type === 'lunch'
                        ? 'Öğle'
                        : type === 'dinner'
                          ? 'Akşam'
                          : 'Atıştırmalık'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <ThemedText style={styles.modalLabel}>Besin Seç:</ThemedText>
            <ScrollView style={styles.foodList} showsVerticalScrollIndicator={false}>
              {commonFoods.map((food) => (
                <TouchableOpacity
                  key={food.id}
                  style={[
                    styles.foodItem,
                    selectedFood?.id === food.id && {
                      backgroundColor: colorScheme === 'dark' ? '#334155' : '#e2e8f0',
                    },
                  ]}
                  onPress={() => setSelectedFood(food)}>
                  <View>
                    <ThemedText style={styles.foodName}>{food.name}</ThemedText>
                    <ThemedText style={styles.foodServing}>
                      {food.calories} kcal • {food.serving}
                    </ThemedText>
                  </View>
                  {selectedFood?.id === food.id && (
                    <IconSymbol name="checkmark.circle.fill" size={24} color={colors.tint} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <ThemedText style={styles.modalLabel}>Porsiyon:</ThemedText>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colorScheme === 'dark' ? '#334155' : '#f1f5f9',
                  color: colors.text,
                },
              ]}
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
              placeholder="1"
              placeholderTextColor={colors.icon}
            />

            <TouchableOpacity
              style={[
                styles.modalAddButton,
                { backgroundColor: selectedFood ? colors.tint : '#94a3b8' },
              ]}
              onPress={handleAddMeal}
              disabled={!selectedFood}>
              <Text style={styles.modalAddButtonText}>Ekle</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 24,
    marginTop: Platform.OS === 'ios' ? 50 : 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerDate: {
    fontSize: 14,
    opacity: 0.7,
  },
  mainCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  calorieCircle: {
    alignItems: 'center',
    marginBottom: 24,
  },
  circleContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  calorieNumber: {
    fontSize: 56,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  calorieLabel: {
    fontSize: 16,
    opacity: 0.7,
  },
  progressContainer: {
    marginBottom: 24,
  },
  progressBar: {
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressText: {
    fontSize: 14,
    opacity: 0.7,
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 4,
  },
  goalCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  goalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  goalContent: {
    gap: 12,
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalLabel: {
    fontSize: 16,
    opacity: 0.7,
  },
  goalValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  macrosCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  macrosGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  macroItem: {
    alignItems: 'center',
  },
  macroCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  macroValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  macroLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 16,
    marginBottom: 16,
    gap: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  mealsCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  mealItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  mealInfo: {
    flex: 1,
  },
  mealName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  mealType: {
    fontSize: 13,
    opacity: 0.6,
  },
  mealCalories: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  mealTypeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  mealTypeButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  mealTypeButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  foodList: {
    maxHeight: 300,
    marginBottom: 20,
  },
  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  foodName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  foodServing: {
    fontSize: 13,
    opacity: 0.6,
  },
  input: {
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  modalAddButton: {
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalAddButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
