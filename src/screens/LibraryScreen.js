import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { COMPREHENSIVE_EXERCISE_LIBRARY, TRAINING_PROGRAMS, MUSCLE_GROUPS } from '../data/exerciseData';
import { useWorkout } from '../context/WorkoutContext';

export default function LibraryScreen({ onNavigate }) {
  const { addExercise, isSessionActive, startWorkout } = useWorkout();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState('All Muscles');
  const [selectedProgram, setSelectedProgram] = useState('All Programs');
  const [selectedExercise, setSelectedExercise] = useState(null);

  // Filter logic
  const filteredExercises = COMPREHENSIVE_EXERCISE_LIBRARY.filter((ex) => {
    const matchesSearch =
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.primaryMuscle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.equipment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.program.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesMuscle =
      selectedMuscle === 'All Muscles' || ex.category === selectedMuscle;

    const matchesProgram =
      selectedProgram === 'All Programs' || ex.program === selectedProgram;

    return matchesSearch && matchesMuscle && matchesProgram;
  });

  const handleAddToTracker = (ex) => {
    if (!isSessionActive) {
      startWorkout('Custom Workout', [
        {
          id: 'ex_' + Date.now(),
          name: ex.name,
          target: ex.category,
          sets: [
            { id: 's1', setNum: 1, weight: '60', reps: '10', completed: false },
            { id: 's2', setNum: 2, weight: '70', reps: '8', completed: false },
          ],
        },
      ]);
    } else {
      addExercise(ex.name, ex.category);
    }
    setSelectedExercise(null);
    if (onNavigate) onNavigate('track');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* SEARCH BAR */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color={COLORS.primary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search 20+ exercises, muscles, programs..."
          placeholderTextColor={COLORS.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* MUSCLE GROUP CHIPS */}
      <View>
        <Text style={styles.filterLabel}>Filter by Muscle Group:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {MUSCLE_GROUPS.map((m) => (
            <TouchableOpacity
              key={m}
              style={[styles.chip, selectedMuscle === m && styles.activeChip]}
              onPress={() => setSelectedMuscle(m)}
            >
              <Text style={[styles.chipText, selectedMuscle === m && styles.activeChipText]}>
                {m}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* TRAINING PROGRAM CHIPS */}
      <View>
        <Text style={styles.filterLabel}>Filter by Training Program:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {TRAINING_PROGRAMS.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.chip, selectedProgram === p && styles.activeProgramChip]}
              onPress={() => setSelectedProgram(p)}
            >
              <Text style={[styles.chipText, selectedProgram === p && styles.activeProgramChipText]}>
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* RESULTS COUNT & LIST */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsText}>
          Showing {filteredExercises.length} Exercises
        </Text>
        {(selectedMuscle !== 'All Muscles' || selectedProgram !== 'All Programs' || searchQuery !== '') && (
          <TouchableOpacity
            onPress={() => {
              setSelectedMuscle('All Muscles');
              setSelectedProgram('All Programs');
              setSearchQuery('');
            }}
          >
            <Text style={styles.resetFilterText}>Reset Filters</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* EXERCISES GRID */}
      <View style={styles.exercisesGrid}>
        {filteredExercises.map((ex) => (
          <TouchableOpacity
            key={ex.id}
            style={styles.exCard}
            onPress={() => setSelectedExercise(ex)}
            activeOpacity={0.85}
          >
            <Image source={{ uri: ex.image }} style={styles.exImage} />
            <View style={styles.exCardOverlay} />

            {/* Badges on Image */}
            <View style={styles.exBadgesRow}>
              <View style={styles.programBadge}>
                <Text style={styles.programBadgeText}>{ex.program}</Text>
              </View>
              <View style={styles.diffBadge}>
                <Text style={styles.diffBadgeText}>{ex.difficulty}</Text>
              </View>
            </View>

            {/* Card Body */}
            <View style={styles.exCardBody}>
              <View style={styles.cardTitleRow}>
                <Text style={styles.exTitle}>{ex.name}</Text>
                <View style={styles.equipmentBadge}>
                  <Text style={styles.equipmentText}>{ex.equipment}</Text>
                </View>
              </View>

              <Text style={styles.exMuscleTag}>Target: {ex.primaryMuscle}</Text>

              {/* Key Benefits Preview Box */}
              <View style={styles.benefitPreviewBox}>
                <Ionicons name="sparkles-outline" size={14} color={COLORS.primary} />
                <Text style={styles.benefitPreviewText} numberOfLines={2}>
                  {ex.benefits[0]}
                </Text>
              </View>

              <View style={styles.cardFooterRow}>
                <TouchableOpacity
                  style={styles.viewGuideBtn}
                  onPress={() => setSelectedExercise(ex)}
                >
                  <Text style={styles.viewGuideText}>View Benefits & Form Guide</Text>
                  <Ionicons name="arrow-forward" size={14} color={COLORS.primary} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.quickAddBtn}
                  onPress={() => handleAddToTracker(ex)}
                >
                  <Ionicons name="add" size={16} color="#000" />
                  <Text style={styles.quickAddText}>Log</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* DETAILED EXERCISE MODAL */}
      {selectedExercise && (
        <Modal transparent animationType="slide" visible={!!selectedExercise}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              
              <TouchableOpacity
                style={styles.modalCloseBtn}
                onPress={() => setSelectedExercise(null)}
              >
                <Ionicons name="close" size={20} color="#FFF" />
              </TouchableOpacity>

              <Image source={{ uri: selectedExercise.image }} style={styles.modalImage} />

              <ScrollView style={styles.modalBody} contentContainerStyle={{ padding: 18, gap: 14 }}>
                
                {/* Badges Row */}
                <View style={styles.modalTagRow}>
                  <View style={styles.modalProgBadge}>
                    <Text style={styles.modalProgBadgeText}>{selectedExercise.program}</Text>
                  </View>
                  <View style={styles.modalTag}>
                    <Text style={styles.modalTagText}>{selectedExercise.category}</Text>
                  </View>
                  <View style={styles.modalTagSecondary}>
                    <Text style={styles.modalTagSecText}>{selectedExercise.equipment}</Text>
                  </View>
                </View>

                {/* Title & Muscle */}
                <View>
                  <Text style={styles.modalTitle}>{selectedExercise.name}</Text>
                  <Text style={styles.modalPrimaryMuscle}>
                    Primary Target: {selectedExercise.primaryMuscle}
                  </Text>
                </View>

                {/* Muscle Groups Box */}
                <View style={styles.infoBox}>
                  <View style={styles.infoBoxHeader}>
                    <Ionicons name="body-outline" size={16} color={COLORS.primary} />
                    <Text style={styles.infoBoxTitle}>Anatomical Muscle Targets:</Text>
                  </View>
                  <Text style={styles.infoBoxText}>• Primary: {selectedExercise.primaryMuscle}</Text>
                  <Text style={styles.infoBoxText}>
                    • Secondary: {selectedExercise.secondaryMuscles.join(', ')}
                  </Text>
                </View>

                {/* Key Benefits Box */}
                <View style={[styles.infoBox, { borderColor: 'rgba(0, 242, 254, 0.3)' }]}>
                  <View style={styles.infoBoxHeader}>
                    <Ionicons name="sparkles" size={16} color={COLORS.primary} />
                    <Text style={[styles.infoBoxTitle, { color: COLORS.primary }]}>Key Physiological & Athletic Benefits:</Text>
                  </View>
                  {selectedExercise.benefits.map((b, bIdx) => (
                    <Text key={bIdx} style={styles.benefitText}>
                      ✓ {b}
                    </Text>
                  ))}
                </View>

                {/* Form Instructions */}
                <View>
                  <Text style={styles.stepTitle}>Step-by-Step Form & Execution:</Text>
                  {selectedExercise.instructions.map((step, sIdx) => (
                    <View key={sIdx} style={styles.stepRow}>
                      <View style={styles.stepNum}>
                        <Text style={styles.stepNumText}>{sIdx + 1}</Text>
                      </View>
                      <Text style={styles.stepText}>{step}</Text>
                    </View>
                  ))}
                </View>

                {/* Pro Tips & Form Cues */}
                {selectedExercise.proTips && selectedExercise.proTips.length > 0 && (
                  <View style={styles.proTipsBox}>
                    <View style={styles.infoBoxHeader}>
                      <Ionicons name="bulb-outline" size={16} color={COLORS.warning} />
                      <Text style={styles.proTipsTitle}>Pro Tips & Common Mistakes:</Text>
                    </View>
                    {selectedExercise.proTips.map((tip, tIdx) => (
                      <Text key={tIdx} style={styles.proTipText}>
                        💡 {tip}
                      </Text>
                    ))}
                  </View>
                )}

                {/* Add to Tracker CTA Button */}
                <TouchableOpacity
                  style={styles.modalAddBtn}
                  onPress={() => handleAddToTracker(selectedExercise)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="add-circle" size={20} color="#000" />
                  <Text style={styles.modalAddBtnText}>+ Add to Workout Tracker</Text>
                </TouchableOpacity>

              </ScrollView>
            </View>
          </View>
        </Modal>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    gap: 14,
    paddingBottom: 35,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  filterLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  chipRow: {
    flexDirection: 'row',
  },
  chip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  activeChip: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  activeProgramChip: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.secondary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  activeChipText: {
    color: '#000',
    fontWeight: '800',
  },
  activeProgramChipText: {
    color: '#FFF',
    fontWeight: '800',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultsText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  resetFilterText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  exercisesGrid: {
    gap: 14,
  },
  exCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  exImage: {
    width: '100%',
    height: 150,
  },
  exCardOverlay: {
    ...StyleSheet.absoluteFillObject,
    height: 150,
    backgroundColor: 'rgba(9, 13, 22, 0.35)',
  },
  exBadgesRow: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  programBadge: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  programBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFF',
  },
  diffBadge: {
    backgroundColor: 'rgba(19, 28, 46, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  diffBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  exCardBody: {
    padding: 14,
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  exTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    flex: 1,
  },
  equipmentBadge: {
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  equipmentText: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  exMuscleTag: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '700',
    marginBottom: 8,
  },
  benefitPreviewBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surfaceLight,
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  benefitPreviewText: {
    flex: 1,
    fontSize: 11,
    color: COLORS.textSecondary,
    lineHeight: 15,
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewGuideBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewGuideText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  quickAddBtn: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  quickAddText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#000',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
  },
  modalContent: {
    width: '100%',
    maxHeight: '90%',
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    position: 'relative',
  },
  modalCloseBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    width: '100%',
    height: 180,
  },
  modalBody: {},
  modalTagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  modalProgBadge: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  modalProgBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFF',
  },
  modalTag: {
    backgroundColor: 'rgba(0, 242, 254, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  modalTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  modalTagSecondary: {
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  modalTagSecText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  modalPrimaryMuscle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 2,
  },
  infoBox: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    padding: 12,
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  infoBoxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  infoBoxTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  infoBoxText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  benefitText: {
    fontSize: 12,
    color: COLORS.textPrimary,
    lineHeight: 18,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  stepRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8,
  },
  stepNum: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#000',
  },
  stepText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  proTipsBox: {
    backgroundColor: 'rgba(255, 215, 0, 0.08)',
    borderRadius: 12,
    padding: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  proTipsTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.warning,
  },
  proTipText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  modalAddBtn: {
    backgroundColor: COLORS.success,
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  modalAddBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#000',
  },
});
