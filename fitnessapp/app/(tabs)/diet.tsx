import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { recipes } from '@/data/recipes';
import { Recipe, DietType } from '@/types';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function DietScreen() {
  const colorScheme = useColorScheme();
  const { userProfile, setUserProfile } = useApp();
  const [selectedDietType, setSelectedDietType] = useState<DietType | 'all'>(
    userProfile?.dietType || 'all'
  );
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showRecipeModal, setShowRecipeModal] = useState(false);

  const colors = Colors[colorScheme ?? 'light'];

  const filteredRecipes =
    selectedDietType === 'all'
      ? recipes
      : recipes.filter((recipe) => recipe.dietType.includes(selectedDietType));

  const handleDietTypeChange = (type: DietType) => {
    setSelectedDietType(type);
    if (userProfile) {
      setUserProfile({ ...userProfile, dietType: type });
    }
  };

  const getDietTypeIcon = (type: DietType | 'all') => {
    switch (type) {
      case 'balanced':
        return 'scale.3d';
      case 'ketogenic':
        return 'bolt.fill';
      case 'vegan':
        return 'leaf.fill';
      case 'vegetarian':
        return 'carrot.fill';
      case 'paleo':
        return 'fossil.shell.fill';
      case 'mediterranean':
        return 'wind';
      default:
        return 'square.grid.2x2';
    }
  };

  const getDietTypeName = (type: DietType | 'all') => {
    switch (type) {
      case 'balanced':
        return 'Dengeli';
      case 'ketogenic':
        return 'Ketojenik';
      case 'vegan':
        return 'Vegan';
      case 'vegetarian':
        return 'Vejetaryen';
      case 'paleo':
        return 'Paleo';
      case 'mediterranean':
        return 'Akdeniz';
      default:
        return 'Tümü';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '#10b981';
      case 'medium':
        return '#f59e0b';
      case 'hard':
        return '#ef4444';
      default:
        return colors.icon;
    }
  };

  const openRecipeModal = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setShowRecipeModal(true);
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
            Diyet & Tarifler
          </ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            Sağlıklı beslenme için lezzetli tarifler
          </ThemedText>
        </View>

        {/* Diet Type Selection */}
        <View
          style={[
            styles.dietTypeCard,
            { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
          ]}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Beslenme Türü
          </ThemedText>
          <View style={styles.dietTypeGrid}>
            {(['all', 'balanced', 'ketogenic', 'vegan', 'vegetarian', 'paleo', 'mediterranean'] as const).map(
              (type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.dietTypeButton,
                    {
                      backgroundColor:
                        selectedDietType === type
                          ? colors.tint
                          : colorScheme === 'dark'
                            ? '#0f172a'
                            : '#ffffff',
                      borderColor: selectedDietType === type ? colors.tint : '#cbd5e1',
                    },
                  ]}
                  onPress={() => {
                    if (type === 'all') {
                      setSelectedDietType('all');
                    } else {
                      handleDietTypeChange(type);
                    }
                  }}>
                  <IconSymbol
                    name={getDietTypeIcon(type)}
                    size={24}
                    color={selectedDietType === type ? '#fff' : colors.text}
                  />
                  <Text
                    style={[
                      styles.dietTypeText,
                      { color: selectedDietType === type ? '#fff' : colors.text },
                    ]}>
                    {getDietTypeName(type)}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>
        </View>

        {/* Recipe Stats */}
        <View style={styles.statsContainer}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <IconSymbol name="book.fill" size={28} color="#3b82f6" />
            <ThemedText style={styles.statValue}>{filteredRecipes.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Tarif</ThemedText>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <IconSymbol name="clock.fill" size={28} color="#f59e0b" />
            <ThemedText style={styles.statValue}>
              {filteredRecipes.length > 0
                ? Math.round(
                    filteredRecipes.reduce((sum, r) => sum + r.cookTime, 0) /
                      filteredRecipes.length
                  )
                : 0}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Ort. Süre (dk)</ThemedText>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
            ]}>
            <IconSymbol name="flame.fill" size={28} color="#ef4444" />
            <ThemedText style={styles.statValue}>
              {filteredRecipes.length > 0
                ? Math.round(
                    filteredRecipes.reduce((sum, r) => sum + r.calories, 0) /
                      filteredRecipes.length
                  )
                : 0}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Ort. Kalori</ThemedText>
          </View>
        </View>

        {/* Recipes */}
        <View
          style={[
            styles.recipesCard,
            { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#f8fafc' },
          ]}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Tarifler
          </ThemedText>

          {filteredRecipes.length === 0 ? (
            <View style={styles.emptyState}>
              <IconSymbol name="tray" size={48} color={colors.icon} />
              <ThemedText style={styles.emptyText}>
                Bu kategoride tarif bulunamadı
              </ThemedText>
            </View>
          ) : (
            <View style={styles.recipeList}>
              {filteredRecipes.map((recipe) => (
                <TouchableOpacity
                  key={recipe.id}
                  style={[
                    styles.recipeItem,
                    { backgroundColor: colorScheme === 'dark' ? '#0f172a' : '#ffffff' },
                  ]}
                  onPress={() => openRecipeModal(recipe)}>
                  <View style={styles.recipeHeader}>
                    <View style={styles.recipeIconContainer}>
                      <IconSymbol name="fork.knife" size={28} color={colors.tint} />
                    </View>
                    <View style={styles.recipeTitleContainer}>
                      <ThemedText style={styles.recipeName}>{recipe.name}</ThemedText>
                      <View style={styles.recipeTags}>
                        <View
                          style={[
                            styles.difficultyBadge,
                            { backgroundColor: getDifficultyColor(recipe.difficulty) + '20' },
                          ]}>
                          <Text
                            style={[
                              styles.difficultyText,
                              { color: getDifficultyColor(recipe.difficulty) },
                            ]}>
                            {recipe.difficulty === 'easy'
                              ? 'Kolay'
                              : recipe.difficulty === 'medium'
                                ? 'Orta'
                                : 'Zor'}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View style={styles.recipeInfo}>
                    <View style={styles.recipeInfoItem}>
                      <IconSymbol name="clock" size={16} color={colors.icon} />
                      <ThemedText style={styles.recipeInfoText}>
                        {recipe.cookTime} dk
                      </ThemedText>
                    </View>
                    <View style={styles.recipeInfoItem}>
                      <IconSymbol name="flame" size={16} color={colors.icon} />
                      <ThemedText style={styles.recipeInfoText}>
                        {recipe.calories} kcal
                      </ThemedText>
                    </View>
                    <View style={styles.recipeInfoItem}>
                      <IconSymbol name="person.2" size={16} color={colors.icon} />
                      <ThemedText style={styles.recipeInfoText}>
                        {recipe.servings} kişi
                      </ThemedText>
                    </View>
                  </View>

                  <View style={styles.macroRow}>
                    <View style={styles.macroItem}>
                      <View style={[styles.macroDot, { backgroundColor: '#3b82f6' }]} />
                      <ThemedText style={styles.macroText}>P: {recipe.protein}g</ThemedText>
                    </View>
                    <View style={styles.macroItem}>
                      <View style={[styles.macroDot, { backgroundColor: '#f59e0b' }]} />
                      <ThemedText style={styles.macroText}>K: {recipe.carbs}g</ThemedText>
                    </View>
                    <View style={styles.macroItem}>
                      <View style={[styles.macroDot, { backgroundColor: '#ec4899' }]} />
                      <ThemedText style={styles.macroText}>Y: {recipe.fat}g</ThemedText>
                    </View>
                  </View>

                  <View style={styles.dietTypeBadges}>
                    {recipe.dietType.map((type, idx) => (
                      <View
                        key={idx}
                        style={[
                          styles.dietTypeBadge,
                          { backgroundColor: colorScheme === 'dark' ? '#334155' : '#e2e8f0' },
                        ]}>
                        <ThemedText style={styles.dietTypeBadgeText}>
                          {getDietTypeName(type)}
                        </ThemedText>
                      </View>
                    ))}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Recipe Detail Modal */}
      <Modal visible={showRecipeModal} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: colorScheme === 'dark' ? '#1e293b' : '#ffffff' },
            ]}>
            <View style={styles.modalHeader}>
              <ThemedText type="subtitle" style={styles.modalTitle}>
                {selectedRecipe?.name}
              </ThemedText>
              <TouchableOpacity onPress={() => setShowRecipeModal(false)}>
                <IconSymbol name="xmark.circle.fill" size={28} color={colors.text} />
              </TouchableOpacity>
            </View>

            {selectedRecipe && (
              <ScrollView
                style={styles.modalScrollView}
                showsVerticalScrollIndicator={false}>
                {/* Recipe Info */}
                <View style={styles.recipeDetailInfo}>
                  <View style={styles.recipeDetailInfoItem}>
                    <IconSymbol name="clock.fill" size={20} color="#f59e0b" />
                    <ThemedText style={styles.recipeDetailInfoText}>
                      {selectedRecipe.cookTime} dakika
                    </ThemedText>
                  </View>
                  <View style={styles.recipeDetailInfoItem}>
                    <IconSymbol name="flame.fill" size={20} color="#ef4444" />
                    <ThemedText style={styles.recipeDetailInfoText}>
                      {selectedRecipe.calories} kcal
                    </ThemedText>
                  </View>
                  <View style={styles.recipeDetailInfoItem}>
                    <IconSymbol name="person.2.fill" size={20} color="#3b82f6" />
                    <ThemedText style={styles.recipeDetailInfoText}>
                      {selectedRecipe.servings} kişilik
                    </ThemedText>
                  </View>
                </View>

                {/* Macros */}
                <View style={styles.macrosSection}>
                  <ThemedText style={styles.modalSectionTitle}>Besin Değerleri</ThemedText>
                  <View style={styles.macrosDetailGrid}>
                    <View style={styles.macroDetailItem}>
                      <ThemedText style={styles.macroDetailValue}>
                        {selectedRecipe.protein}g
                      </ThemedText>
                      <ThemedText style={styles.macroDetailLabel}>Protein</ThemedText>
                    </View>
                    <View style={styles.macroDetailItem}>
                      <ThemedText style={styles.macroDetailValue}>
                        {selectedRecipe.carbs}g
                      </ThemedText>
                      <ThemedText style={styles.macroDetailLabel}>Karbonhidrat</ThemedText>
                    </View>
                    <View style={styles.macroDetailItem}>
                      <ThemedText style={styles.macroDetailValue}>
                        {selectedRecipe.fat}g
                      </ThemedText>
                      <ThemedText style={styles.macroDetailLabel}>Yağ</ThemedText>
                    </View>
                  </View>
                </View>

                {/* Ingredients */}
                <View style={styles.ingredientsSection}>
                  <ThemedText style={styles.modalSectionTitle}>Malzemeler</ThemedText>
                  {selectedRecipe.ingredients.map((ingredient, idx) => (
                    <View key={idx} style={styles.ingredientItem}>
                      <View
                        style={[
                          styles.ingredientBullet,
                          { backgroundColor: colors.tint + '40' },
                        ]}>
                        <IconSymbol name="checkmark" size={12} color={colors.tint} />
                      </View>
                      <ThemedText style={styles.ingredientText}>{ingredient}</ThemedText>
                    </View>
                  ))}
                </View>

                {/* Instructions */}
                <View style={styles.instructionsSection}>
                  <ThemedText style={styles.modalSectionTitle}>Yapılışı</ThemedText>
                  {selectedRecipe.instructions.map((instruction, idx) => (
                    <View key={idx} style={styles.instructionItem}>
                      <View style={[styles.stepNumber, { backgroundColor: colors.tint }]}>
                        <Text style={styles.stepNumberText}>{idx + 1}</Text>
                      </View>
                      <ThemedText style={styles.instructionText}>{instruction}</ThemedText>
                    </View>
                  ))}
                </View>
              </ScrollView>
            )}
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
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  dietTypeCard: {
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
  dietTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  dietTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  dietTypeText: {
    fontSize: 14,
    fontWeight: '600',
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
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    opacity: 0.7,
    textAlign: 'center',
  },
  recipesCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    marginTop: 12,
    opacity: 0.6,
  },
  recipeList: {
    gap: 12,
  },
  recipeItem: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  recipeHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  recipeIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  recipeTitleContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  recipeName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  recipeTags: {
    flexDirection: 'row',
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
  recipeInfo: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  recipeInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  recipeInfoText: {
    fontSize: 13,
    opacity: 0.7,
  },
  macroRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  macroItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  macroDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  macroText: {
    fontSize: 13,
    fontWeight: '500',
  },
  dietTypeBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  dietTypeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  dietTypeBadgeText: {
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
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 12,
  },
  modalScrollView: {
    flex: 1,
  },
  recipeDetailInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  recipeDetailInfoItem: {
    alignItems: 'center',
    gap: 6,
  },
  recipeDetailInfoText: {
    fontSize: 13,
    fontWeight: '600',
  },
  macrosSection: {
    marginBottom: 24,
  },
  modalSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  macrosDetailGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 12,
  },
  macroDetailItem: {
    alignItems: 'center',
  },
  macroDetailValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  macroDetailLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  ingredientsSection: {
    marginBottom: 24,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 12,
  },
  ingredientBullet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ingredientText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },
  instructionsSection: {
    marginBottom: 24,
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  instructionText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },
});
