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
import { exercises } from '@/data/exercises';
import { WorkoutEntry, Exercise } from '@/types';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function WorkoutScreen() {
  const colorScheme = useColorScheme();
  const { dailySummary, addWorkoutEntry } = useApp();
  const [showAddWorkout, setShowAddWorkout] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [duration, setDuration] = useState('30');
  const [filterType, setFilterType] = useState<'all' | 'cardio' | 'strength' | 'flexibility' | 'sports'>('all');

  const colors = Colors[colorScheme ?? 'light'];

  const handleAddWorkout = () => {
    if (!selectedExercise || !duration) return;

    const durationNum = parseInt(duration);
    const caloriesBurned = selectedExercise.caloriesPerMinute * durationNum;

    const entry: WorkoutEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      exercise: selectedExercise,
      duration: durationNum,
      caloriesBurned,
      timestamp: new Date(),
    };

    addWorkoutEntry(entry);
    setShowAddWorkout(false);
    setSelectedExercise(null);
    setDuration('30');
  };

  const filteredExercises = filterType === 'all' 
    ? exercises 
    : exercises.filter(ex => ex.type === filterType);

  const todayWorkouts = dailySummary?.workouts || [];
  const totalCaloriesBurned = todayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const totalDuration = todayWorkouts.reduce((sum, w) => sum + w.duration, 0);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'cardio':
        return 'heart.fill';
      case 'strength':
        return 'dumbbell.fill';
      case 'flexibility':
        return 'figure.yoga';
      case 'sports':
        return 'sportscourt.fill';
      default:
        return 'figure.run';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'cardio':
        return '#ef4444';
      case 'strength':
        return '#3b82f6';
      case 'flexibility':
        return '#8b5cf6';
      case 'sports':
        return '#f59e0b';
      default:
        return colors.tint;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return '#10b981';
      case 'intermediate':
        return '#f59e0b';
      case 'advanced':
        return '#ef4444';
      default:
        return colors.icon;
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>
            Antrenman
          </ThemedText>
          <ThemedText style={styles.headerDate}>
            {new Date().toLocaleDateString('tr-TR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </ThemedText>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <View style={[styles.statIconContainer, { backgroundColor: '#ef444420' }]}>
              <IconSymbol name="flame.fill" size={32} color="#ef4444" />
            </View>
            <ThemedText style={styles.statValue}>{totalCaloriesBurned.toFixed(0)}</ThemedText>
            <ThemedText style={styles.statLabel}>Yakılan Kalori</ThemedText>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <View style={[styles.statIconContainer, { backgroundColor: '#3b82f620' }]}>
              <IconSymbol name="clock.fill" size={32} color="#3b82f6" />
            </View>
            <ThemedText style={styles.statValue}>{totalDuration}</ThemedText>
            <ThemedText style={styles.statLabel}>Dakika</ThemedText>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <View style={[styles.statIconContainer, { backgroundColor: '#10b98120' }]}>
              <IconSymbol name="checkmark.circle.fill" size={32} color="#10b981" />
            </View>
            <ThemedText style={styles.statValue}>{todayWorkouts.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Egzersiz</ThemedText>
          </View>
        </View>

        {/* Today's Workouts */}
        {todayWorkouts.length > 0 && (
          <View
            style={[
              styles.workoutCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Bugünkü Antrenmanlar
            </ThemedText>
            {todayWorkouts.map((workout) => (
              <View key={workout.id} style={styles.workoutItem}>
                <View style={styles.workoutIconContainer}>
                  <IconSymbol
                    name={getTypeIcon(workout.exercise.type)}
                    size={24}
                    color={getTypeColor(workout.exercise.type)}
                  />
                </View>
                <View style={styles.workoutInfo}>
                  <ThemedText style={styles.workoutName}>{workout.exercise.name}</ThemedText>
                  <ThemedText style={styles.workoutDetails}>
                    {workout.duration} dakika • {workout.caloriesBurned.toFixed(0)} kcal
                  </ThemedText>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Add Workout Button */}
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.tint }]}
          onPress={() => setShowAddWorkout(true)}>
          <IconSymbol name="plus.circle.fill" size={24} color="#fff" />
          <Text style={styles.addButtonText}>Antrenman Ekle</Text>
        </TouchableOpacity>

        {/* Exercise Library */}
        <View
          style={[
            styles.libraryCard,
            { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
          ]}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Egzersiz Kütüphanesi
          </ThemedText>

          {/* Filter Buttons */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
            contentContainerStyle={styles.filterContainer}>
            {(['all', 'cardio', 'strength', 'flexibility', 'sports'] as const).map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.filterButton,
                  filterType === type && {
                    backgroundColor: colors.tint,
                  },
                ]}
                onPress={() => setFilterType(type)}>
                <Text
                  style={[
                    styles.filterButtonText,
                    { color: filterType === type ? '#fff' : colors.text },
                  ]}>
                  {type === 'all'
                    ? 'Tümü'
                    : type === 'cardio'
                      ? 'Kardio'
                      : type === 'strength'
                        ? 'Kuvvet'
                        : type === 'flexibility'
                          ? 'Esneklik'
                          : 'Spor'}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Exercise List */}
          <View style={styles.exerciseList}>
            {filteredExercises.map((exercise) => (
              <View
                key={exercise.id}
                style={[
                  styles.exerciseItem,
                  { backgroundColor: colorScheme === 'dark' ? '#0f172a' : '#ffffff' },
                ]}>
                <View style={styles.exerciseHeader}>
                  <View style={styles.exerciseIconContainer}>
                    <IconSymbol
                      name={getTypeIcon(exercise.type)}
                      size={28}
                      color={getTypeColor(exercise.type)}
                    />
                  </View>
                  <View style={styles.exerciseTitleContainer}>
                    <ThemedText style={styles.exerciseName}>{exercise.name}</ThemedText>
                    <View style={styles.exerciseTags}>
                      <View
                        style={[
                          styles.difficultyBadge,
                          { backgroundColor: getDifficultyColor(exercise.difficulty) + '20' },
                        ]}>
                        <Text
                          style={[
                            styles.difficultyText,
                            { color: getDifficultyColor(exercise.difficulty) },
                          ]}>
                          {exercise.difficulty === 'beginner'
                            ? 'Başlangıç'
                            : exercise.difficulty === 'intermediate'
                              ? 'Orta'
                              : 'İleri'}
                        </Text>
                      </View>
                      <ThemedText style={styles.caloriesText}>
                        ~{exercise.caloriesPerMinute} kcal/dk
                      </ThemedText>
                    </View>
                  </View>
                </View>
                <ThemedText style={styles.exerciseDescription}>
                  {exercise.description}
                </ThemedText>
                {exercise.muscleGroups && (
                  <View style={styles.muscleGroups}>
                    {exercise.muscleGroups.map((muscle, idx) => (
                      <View
                        key={idx}
                        style={[
                          styles.muscleTag,
                          { backgroundColor: colorScheme === 'dark' ? '#334155' : '#e2e8f0' },
                        ]}>
                        <ThemedText style={styles.muscleText}>{muscle}</ThemedText>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Add Workout Modal */}
      <Modal visible={showAddWorkout} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#ffffff' },
            ]}>
            <View style={styles.modalHeader}>
              <ThemedText type="subtitle">Antrenman Ekle</ThemedText>
              <TouchableOpacity onPress={() => setShowAddWorkout(false)}>
                <IconSymbol name="xmark.circle.fill" size={28} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ThemedText style={styles.modalLabel}>Egzersiz Seç:</ThemedText>
            <ScrollView style={styles.exerciseSelectList} showsVerticalScrollIndicator={false}>
              {exercises.map((exercise) => (
                <TouchableOpacity
                  key={exercise.id}
                  style={[
                    styles.exerciseSelectItem,
                    selectedExercise?.id === exercise.id && {
                      backgroundColor: colorScheme === 'dark' ? '#334155' : '#e2e8f0',
                    },
                  ]}
                  onPress={() => setSelectedExercise(exercise)}>
                  <View style={styles.exerciseSelectInfo}>
                    <IconSymbol
                      name={getTypeIcon(exercise.type)}
                      size={24}
                      color={getTypeColor(exercise.type)}
                    />
                    <View style={{ marginLeft: 12, flex: 1 }}>
                      <ThemedText style={styles.exerciseSelectName}>{exercise.name}</ThemedText>
                      <ThemedText style={styles.exerciseSelectCalories}>
                        {exercise.caloriesPerMinute} kcal/dakika
                      </ThemedText>
                    </View>
                  </View>
                  {selectedExercise?.id === exercise.id && (
                    <IconSymbol name="checkmark.circle.fill" size={24} color={colors.tint} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <ThemedText style={styles.modalLabel}>Süre (dakika):</ThemedText>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colorScheme === 'dark' ? '#334155' : '#f1f5f9',
                  color: colors.text,
                },
              ]}
              value={duration}
              onChangeText={setDuration}
              keyboardType="numeric"
              placeholder="30"
              placeholderTextColor={colors.icon}
            />

            {selectedExercise && duration && (
              <View style={styles.caloriePreview}>
                <ThemedText style={styles.caloriePreviewText}>
                  Tahmini Kalori: ~
                  {(selectedExercise.caloriesPerMinute * parseInt(duration || '0')).toFixed(0)} kcal
                </ThemedText>
              </View>
            )}

            <TouchableOpacity
              style={[
                styles.modalAddButton,
                { backgroundColor: selectedExercise ? colors.tint : '#94a3b8' },
              ]}
              onPress={handleAddWorkout}
              disabled={!selectedExercise}>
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
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
  },
  workoutCard: {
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
  workoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  workoutIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  workoutDetails: {
    fontSize: 13,
    opacity: 0.6,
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
  libraryCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  filterScroll: {
    marginBottom: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  exerciseList: {
    gap: 12,
  },
  exerciseItem: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  exerciseHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  exerciseIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exerciseTitleContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  exerciseTags: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '600',
  },
  caloriesText: {
    fontSize: 12,
    opacity: 0.7,
  },
  exerciseDescription: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 12,
    lineHeight: 20,
  },
  muscleGroups: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  muscleTag: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  muscleText: {
    fontSize: 12,
    fontWeight: '500',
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
  exerciseSelectList: {
    maxHeight: 300,
    marginBottom: 20,
  },
  exerciseSelectItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  exerciseSelectInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  exerciseSelectName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  exerciseSelectCalories: {
    fontSize: 13,
    opacity: 0.6,
  },
  input: {
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  caloriePreview: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    marginBottom: 20,
    alignItems: 'center',
  },
  caloriePreviewText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10b981',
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
