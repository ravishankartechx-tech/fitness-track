import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useWorkout } from '../context/WorkoutContext';
import { EXERCISE_LIBRARY, WORKOUT_PRESETS } from '../data/mockData';

export default function TrackScreen({ onNavigate }) {
  const {
    isSessionActive,
    workoutTitle,
    elapsedSeconds,
    exercises,
    isTimerPaused,
    setIsTimerPaused,
    startWorkout,
    addExercise,
    removeExercise,
    addSet,
    updateSet,
    toggleSetComplete,
    deleteSet,
    getLiveVolume,
    getCompletedSetsCount,
    finishWorkout,
    cancelWorkout,
  } = useWorkout();

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [customExerciseName, setCustomExerciseName] = useState('');
  const [customTarget, setCustomTarget] = useState('General');
  const [presetDetailModal, setPresetDetailModal] = useState(null); // holds a preset object or null
  const [selectedCategory, setSelectedCategory] = useState('All');

  const formatTimer = (totalSec) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectFromLibrary = (ex) => {
    addExercise(ex.name, ex.category);
    setIsAddModalVisible(false);
  };

  const handleAddCustomExercise = () => {
    if (customExerciseName.trim()) {
      addExercise(customExerciseName.trim(), customTarget.trim() || 'General');
      setCustomExerciseName('');
      setIsAddModalVisible(false);
    }
  };

  // Build exercises array from preset template data for startWorkout
  const buildPresetExercises = (preset) => {
    return preset.exercises.map((ex, idx) => ({
      id: 'ex_' + Date.now() + '_' + idx,
      name: ex.name,
      target: ex.target,
      sets: ex.sets.map((s, sIdx) => ({
        id: 's_' + Date.now() + '_' + idx + '_' + sIdx,
        setNum: sIdx + 1,
        weight: s.weight,
        reps: s.reps,
        completed: false,
      })),
    }));
  };

  const handleStartPreset = (preset) => {
    const builtExercises = buildPresetExercises(preset);
    startWorkout(preset.name, builtExercises);
    setPresetDetailModal(null);
  };

  // Compute unique categories for filter chips
  const allCategories = ['All', ...new Set(WORKOUT_PRESETS.map((p) => p.category))];

  const filteredPresets =
    selectedCategory === 'All'
      ? WORKOUT_PRESETS
      : WORKOUT_PRESETS.filter((p) => p.category === selectedCategory);

  // ========== NOT ACTIVE: SHOW PRESET SELECTION HUB ==========
  if (!isSessionActive) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>

        {/* START BLANK WORKOUT CARD */}
        <View style={styles.startCardPrimary}>
          <View style={styles.startCardHeader}>
            <View style={styles.startIconBg}>
              <Ionicons name="play" size={24} color="#000" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.startCardTitle}>Start Empty Workout</Text>
              <Text style={styles.startCardSub}>Log exercises, sets, reps & weight as you go</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.startPrimaryBtn}
            onPress={() => startWorkout('Custom Workout')}
            activeOpacity={0.8}
          >
            <Ionicons name="add-circle" size={20} color="#000" />
            <Text style={styles.startPrimaryBtnText}>Start Blank Workout</Text>
          </TouchableOpacity>
        </View>

        {/* ================================================================= */}
        {/* CURATED WORKOUT PRESETS SECTION */}
        {/* ================================================================= */}
        <View style={styles.presetsSection}>
          <View style={styles.presetsSectionHeader}>
            <View style={styles.presetsTitleGroup}>
              <View style={styles.presetsIconBg}>
                <Ionicons name="layers" size={18} color={COLORS.primary} />
              </View>
              <View>
                <Text style={styles.presetsSectionTitle}>Workout Presets</Text>
                <Text style={styles.presetsSectionSub}>
                  {WORKOUT_PRESETS.length} curated routines ready to go
                </Text>
              </View>
            </View>
          </View>

          {/* CATEGORY FILTER CHIPS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryChipsRow}
          >
            {allCategories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryChip,
                  selectedCategory === cat && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    selectedCategory === cat && styles.categoryChipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* PRESET CARDS GRID */}
          <View style={styles.presetGrid}>
            {filteredPresets.map((preset) => (
              <TouchableOpacity
                key={preset.id}
                style={styles.presetCard}
                onPress={() => setPresetDetailModal(preset)}
                activeOpacity={0.7}
              >
                {/* Colored Top Accent */}
                <View style={[styles.presetAccent, { backgroundColor: preset.color }]} />

                <View style={styles.presetCardBody}>
                  {/* Icon + Difficulty */}
                  <View style={styles.presetTopRow}>
                    <View style={[styles.presetIconCircle, { backgroundColor: preset.color + '22' }]}>
                      <Ionicons name={preset.icon} size={18} color={preset.color} />
                    </View>
                    <View style={styles.diffBadge}>
                      <Text style={styles.diffBadgeText}>{preset.difficulty}</Text>
                    </View>
                  </View>

                  {/* Name */}
                  <Text style={styles.presetName}>{preset.name}</Text>
                  <Text style={styles.presetCategory}>{preset.category}</Text>

                  {/* Meta Strip */}
                  <View style={styles.presetMetaRow}>
                    <View style={styles.presetMetaItem}>
                      <Ionicons name="barbell-outline" size={11} color={COLORS.textMuted} />
                      <Text style={styles.presetMetaText}>{preset.exercises.length} exercises</Text>
                    </View>
                    <View style={styles.presetMetaItem}>
                      <Ionicons name="time-outline" size={11} color={COLORS.textMuted} />
                      <Text style={styles.presetMetaText}>{preset.estimatedTime}</Text>
                    </View>
                  </View>

                  {/* Muscle Tags */}
                  <View style={styles.muscleTagsRow}>
                    {preset.muscles.slice(0, 3).map((m) => (
                      <View key={m} style={[styles.muscleTag, { borderColor: preset.color + '44' }]}>
                        <Text style={[styles.muscleTagText, { color: preset.color }]}>{m}</Text>
                      </View>
                    ))}
                  </View>

                  {/* Quick Start */}
                  <TouchableOpacity
                    style={[styles.presetStartBtn, { backgroundColor: preset.color }]}
                    onPress={() => handleStartPreset(preset)}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="play" size={14} color="#000" />
                    <Text style={styles.presetStartBtnText}>Start Workout</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* FEATURE HIGHLIGHTS */}
        <View style={styles.infoBanner}>
          <Ionicons name="flash" size={18} color={COLORS.warning} />
          <View style={{ flex: 1 }}>
            <Text style={styles.infoTitle}>Real-Time Tracking Features</Text>
            <Text style={styles.infoSub}>
              • Preset workouts load with suggested weights & reps{'\n'}
              • Add/remove sets and exercises on the fly{'\n'}
              • Completed presets save directly to Workout History
            </Text>
          </View>
        </View>

        {/* ======== PRESET DETAIL MODAL ======== */}
        <Modal
          visible={presetDetailModal !== null}
          transparent
          animationType="slide"
          onRequestClose={() => setPresetDetailModal(null)}
        >
          <View style={styles.detailModalOverlay}>
            <View style={styles.detailModalContent}>
              {presetDetailModal && (
                <>
                  {/* Header */}
                  <View style={styles.detailHeader}>
                    <View style={styles.detailTitleGroup}>
                      <View
                        style={[
                          styles.detailIconBg,
                          { backgroundColor: presetDetailModal.color + '22' },
                        ]}
                      >
                        <Ionicons
                          name={presetDetailModal.icon}
                          size={22}
                          color={presetDetailModal.color}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.detailTitle}>{presetDetailModal.name}</Text>
                        <Text style={styles.detailSubTitle}>
                          {presetDetailModal.category} • {presetDetailModal.difficulty} •{' '}
                          {presetDetailModal.estimatedTime}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity onPress={() => setPresetDetailModal(null)}>
                      <Ionicons name="close" size={22} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                  </View>

                  {/* Description */}
                  <View style={styles.detailDescBox}>
                    <Text style={styles.detailDescText}>{presetDetailModal.description}</Text>
                  </View>

                  {/* Muscle Targets */}
                  <View style={styles.detailMusclesRow}>
                    {presetDetailModal.muscles.map((m) => (
                      <View
                        key={m}
                        style={[
                          styles.detailMuscleChip,
                          { backgroundColor: presetDetailModal.color + '18' },
                        ]}
                      >
                        <Text style={[styles.detailMuscleText, { color: presetDetailModal.color }]}>
                          {m}
                        </Text>
                      </View>
                    ))}
                  </View>

                  {/* Exercise Breakdown */}
                  <Text style={styles.detailExHeader}>
                    Exercise Breakdown ({presetDetailModal.exercises.length})
                  </Text>

                  <ScrollView style={{ maxHeight: 280 }}>
                    {presetDetailModal.exercises.map((ex, idx) => (
                      <View key={idx} style={styles.detailExRow}>
                        <View style={styles.detailExLeft}>
                          <View style={styles.detailExNum}>
                            <Text style={styles.detailExNumText}>{idx + 1}</Text>
                          </View>
                          <View style={{ flex: 1 }}>
                            <Text style={styles.detailExName}>{ex.name}</Text>
                            <Text style={styles.detailExTarget}>{ex.target}</Text>
                          </View>
                        </View>
                        <View style={styles.detailExRight}>
                          <Text style={styles.detailExSets}>{ex.sets.length} sets</Text>
                          <Text style={styles.detailExWeight}>
                            {ex.sets[0].weight > 0
                              ? `${ex.sets[0].weight}-${ex.sets[ex.sets.length - 1].weight} kg`
                              : 'Bodyweight'}
                          </Text>
                        </View>
                      </View>
                    ))}
                  </ScrollView>

                  {/* Total Volume Preview */}
                  <View style={styles.detailStatsStrip}>
                    <View style={styles.detailStatItem}>
                      <Text style={styles.detailStatVal}>
                        {presetDetailModal.exercises.reduce(
                          (acc, ex) =>
                            acc + ex.sets.reduce((a, s) => a + (parseFloat(s.weight) || 0) * (parseInt(s.reps) || 0), 0),
                          0
                        ).toLocaleString()}{' '}
                        kg
                      </Text>
                      <Text style={styles.detailStatLabel}>Total Volume</Text>
                    </View>
                    <View style={styles.detailStatDivider} />
                    <View style={styles.detailStatItem}>
                      <Text style={styles.detailStatVal}>
                        {presetDetailModal.exercises.reduce((a, e) => a + e.sets.length, 0)}
                      </Text>
                      <Text style={styles.detailStatLabel}>Total Sets</Text>
                    </View>
                    <View style={styles.detailStatDivider} />
                    <View style={styles.detailStatItem}>
                      <Text style={styles.detailStatVal}>{presetDetailModal.estimatedTime}</Text>
                      <Text style={styles.detailStatLabel}>Est. Duration</Text>
                    </View>
                  </View>

                  {/* Start Button */}
                  <TouchableOpacity
                    style={[styles.detailStartBtn, { backgroundColor: presetDetailModal.color }]}
                    onPress={() => handleStartPreset(presetDetailModal)}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="play-circle" size={20} color="#000" />
                    <Text style={styles.detailStartBtnText}>
                      Start {presetDetailModal.name}
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </Modal>

      </ScrollView>
    );
  }

  // ========== ACTIVE WORKOUT: INTERACTIVE LOGGER ==========
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* LIVE SESSION METRICS BAR */}
      <View style={styles.activeSessionBanner}>
        <View style={styles.sessionHeaderRow}>
          <View>
            <View style={styles.liveTagRow}>
              <View style={styles.livePulseDot} />
              <Text style={styles.liveTagText}>LOGGING IN PROGRESS</Text>
            </View>
            <Text style={styles.sessionTitle}>{workoutTitle}</Text>
          </View>

          <TouchableOpacity
            style={styles.pauseBtn}
            onPress={() => setIsTimerPaused(!isTimerPaused)}
          >
            <Ionicons name={isTimerPaused ? 'play' : 'pause'} size={16} color={COLORS.primary} />
            <Text style={styles.pauseBtnText}>{isTimerPaused ? 'Resume' : 'Pause'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sessionMetricsRow}>
          <View style={styles.sessionMetricBox}>
            <Ionicons name="time" size={16} color={COLORS.primary} />
            <Text style={styles.metricBigText}>{formatTimer(elapsedSeconds)}</Text>
            <Text style={styles.metricSubText}>Elapsed Time</Text>
          </View>

          <View style={styles.sessionMetricBox}>
            <Ionicons name="barbell" size={16} color={COLORS.secondary} />
            <Text style={styles.metricBigText}>{getLiveVolume().toLocaleString()} kg</Text>
            <Text style={styles.metricSubText}>Total Volume</Text>
          </View>

          <View style={styles.sessionMetricBox}>
            <Ionicons name="checkmark-done-circle" size={16} color={COLORS.success} />
            <Text style={styles.metricBigText}>{getCompletedSetsCount()}</Text>
            <Text style={styles.metricSubText}>Sets Done</Text>
          </View>
        </View>
      </View>

      {/* DYNAMIC EXERCISES LIST */}
      {exercises.length === 0 ? (
        <View style={styles.emptyExerciseCard}>
          <Ionicons name="barbell-outline" size={36} color={COLORS.textMuted} />
          <Text style={styles.emptyTitle}>No Exercises Added Yet</Text>
          <Text style={styles.emptySub}>Tap "+ Add Exercise to Workout" below to start logging sets.</Text>
        </View>
      ) : (
        exercises.map((ex, exIndex) => (
          <View key={ex.id} style={styles.exerciseCard}>
            
            {/* Exercise Header */}
            <View style={styles.exCardHeader}>
              <View style={styles.exIndexBadge}>
                <Text style={styles.exIndexText}>{exIndex + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.exCardTitle}>{ex.name}</Text>
                <Text style={styles.exCardTarget}>{ex.target}</Text>
              </View>

              <TouchableOpacity
                style={styles.deleteExBtn}
                onPress={() => removeExercise(ex.id)}
              >
                <Ionicons name="trash-outline" size={18} color={COLORS.accent} />
              </TouchableOpacity>
            </View>

            {/* Table Column Headers */}
            <View style={styles.tableHeader}>
              <Text style={[styles.thCell, { width: 36 }]}>SET</Text>
              <Text style={[styles.thCell, { flex: 1 }]}>WEIGHT (KG)</Text>
              <Text style={[styles.thCell, { flex: 1 }]}>REPS</Text>
              <Text style={[styles.thCell, { width: 50 }]}>DONE</Text>
              <Text style={[styles.thCell, { width: 36 }]}>DEL</Text>
            </View>

            {/* Set Rows */}
            {ex.sets.map((s) => (
              <View key={s.id} style={[styles.setRow, s.completed && styles.setRowCompleted]}>
                <Text style={styles.setNumText}>{s.setNum}</Text>

                {/* Weight TextInput */}
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.setNumInput}
                    value={s.weight}
                    onChangeText={(text) => updateSet(ex.id, s.id, 'weight', text)}
                    keyboardType="numeric"
                    placeholder="0"
                    placeholderTextColor={COLORS.textMuted}
                  />
                  <Text style={styles.unitText}>kg</Text>
                </View>

                {/* Reps TextInput */}
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.setNumInput}
                    value={s.reps}
                    onChangeText={(text) => updateSet(ex.id, s.id, 'reps', text)}
                    keyboardType="numeric"
                    placeholder="0"
                    placeholderTextColor={COLORS.textMuted}
                  />
                  <Text style={styles.unitText}>reps</Text>
                </View>

                {/* Complete Checkbox */}
                <TouchableOpacity
                  style={[styles.checkbox, s.completed && styles.checkboxDone]}
                  onPress={() => toggleSetComplete(ex.id, s.id)}
                  activeOpacity={0.7}
                >
                  {s.completed && <Ionicons name="checkmark" size={16} color="#000" />}
                </TouchableOpacity>

                {/* Delete Set Button */}
                <TouchableOpacity
                  style={styles.deleteSetBtn}
                  onPress={() => deleteSet(ex.id, s.id)}
                >
                  <Ionicons name="close-circle-outline" size={18} color={COLORS.textMuted} />
                </TouchableOpacity>
              </View>
            ))}

            {/* Add Set Button */}
            <TouchableOpacity style={styles.addSetBtn} onPress={() => addSet(ex.id)}>
              <Ionicons name="add-circle" size={16} color={COLORS.primary} />
              <Text style={styles.addSetBtnText}>Add Set</Text>
            </TouchableOpacity>

          </View>
        ))
      )}

      {/* ADD EXERCISE BUTTON */}
      <TouchableOpacity
        style={styles.addExerciseBtn}
        onPress={() => setIsAddModalVisible(true)}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={20} color={COLORS.primary} />
        <Text style={styles.addExerciseBtnText}>+ Add Exercise to Workout</Text>
      </TouchableOpacity>

      {/* FINISH & CANCEL ACTION BAR */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.cancelBtn} onPress={cancelWorkout}>
          <Text style={styles.cancelBtnText}>Discard Workout</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.finishBtn}
          onPress={() => {
            finishWorkout();
            if (onNavigate) onNavigate('history');
          }}
          activeOpacity={0.8}
        >
          <Ionicons name="checkmark-circle" size={20} color="#000" />
          <Text style={styles.finishBtnText}>Finish & Save Workout</Text>
        </TouchableOpacity>
      </View>

      {/* ADD EXERCISE MODAL */}
      <Modal visible={isAddModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select or Create Exercise</Text>
              <TouchableOpacity onPress={() => setIsAddModalVisible(false)}>
                <Ionicons name="close" size={22} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            {/* Custom Input */}
            <View style={styles.customExBox}>
              <Text style={styles.customExLabel}>Create Custom Exercise:</Text>
              <TextInput
                style={styles.customInput}
                placeholder="e.g., Incline Cable Flyes"
                placeholderTextColor={COLORS.textMuted}
                value={customExerciseName}
                onChangeText={setCustomExerciseName}
              />
              <TouchableOpacity style={styles.createCustomBtn} onPress={handleAddCustomExercise}>
                <Text style={styles.createCustomBtnText}>Add Custom Exercise</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.libraryHeaderTitle}>Or Pick from Exercise Library:</Text>
            <ScrollView style={{ maxHeight: 260 }}>
              {EXERCISE_LIBRARY.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.libraryItemRow}
                  onPress={() => handleSelectFromLibrary(item)}
                >
                  <View style={styles.libraryItemLeft}>
                    <Ionicons name="barbell" size={16} color={COLORS.primary} />
                    <View>
                      <Text style={styles.libraryItemName}>{item.name}</Text>
                      <Text style={styles.libraryItemSub}>{item.category} • {item.equipment}</Text>
                    </View>
                  </View>
                  <Ionicons name="add-circle-outline" size={20} color={COLORS.primary} />
                </TouchableOpacity>
              ))}
            </ScrollView>

          </View>
        </View>
      </Modal>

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
    gap: 16,
    paddingBottom: 40,
  },
  startCardPrimary: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(0, 242, 254, 0.3)',
    gap: 16,
  },
  startCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  startIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startCardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  startCardSub: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  startPrimaryBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  startPrimaryBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#000',
  },

  // Presets Section
  presetsSection: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    gap: 14,
  },
  presetsSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  presetsTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  presetsIconBg: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 242, 254, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  presetsSectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  presetsSectionSub: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  categoryChipsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 2,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  categoryChipTextActive: {
    color: '#000',
  },
  presetGrid: {
    gap: 12,
  },
  presetCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  presetAccent: {
    height: 4,
    width: '100%',
  },
  presetCardBody: {
    padding: 14,
    gap: 8,
  },
  presetTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  presetIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  diffBadge: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  diffBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  presetName: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  presetCategory: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: -4,
  },
  presetMetaRow: {
    flexDirection: 'row',
    gap: 16,
  },
  presetMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  presetMetaText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  muscleTagsRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  muscleTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  muscleTagText: {
    fontSize: 10,
    fontWeight: '700',
  },
  presetStartBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 4,
  },
  presetStartBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#000',
  },

  infoBanner: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: 'rgba(255, 215, 0, 0.08)',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.warning,
    marginBottom: 2,
  },
  infoSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },

  // Detail Modal
  detailModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  detailModalContent: {
    width: '100%',
    maxHeight: '90%',
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  detailTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  detailIconBg: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  detailSubTitle: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  detailDescBox: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 10,
    padding: 12,
  },
  detailDescText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  detailMusclesRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  detailMuscleChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  detailMuscleText: {
    fontSize: 11,
    fontWeight: '700',
  },
  detailExHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  detailExRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceBorder,
  },
  detailExLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  detailExNum: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 242, 254, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailExNumText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  detailExName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  detailExTarget: {
    fontSize: 10,
    color: COLORS.textMuted,
  },
  detailExRight: {
    alignItems: 'flex-end',
  },
  detailExSets: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  detailExWeight: {
    fontSize: 10,
    color: COLORS.textMuted,
  },
  detailStatsStrip: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  detailStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  detailStatVal: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  detailStatLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  detailStatDivider: {
    width: 1,
    height: 22,
    backgroundColor: COLORS.surfaceBorder,
  },
  detailStartBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  detailStartBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#000',
  },

  // Active Session Styles
  activeSessionBanner: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 242, 254, 0.3)',
    gap: 14,
  },
  sessionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  liveTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  livePulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  liveTagText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  sessionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  pauseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  pauseBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  sessionMetricsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  sessionMetricBox: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    padding: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  metricBigText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: 4,
  },
  metricSubText: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  emptyExerciseCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  emptySub: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  exerciseCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  exCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  exIndexBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 242, 254, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exIndexText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primary,
  },
  exCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  exCardTarget: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  deleteExBtn: {
    padding: 4,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceBorder,
    marginBottom: 6,
  },
  thCell: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 6,
  },
  setRowCompleted: {
    backgroundColor: 'rgba(0, 230, 118, 0.05)',
    borderRadius: 8,
  },
  setNumText: {
    width: 30,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 8,
    paddingHorizontal: 8,
    height: 36,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  setNumInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    padding: 0,
    textAlign: 'center',
  },
  unitText: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginLeft: 2,
  },
  checkbox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  checkboxDone: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  deleteSetBtn: {
    width: 30,
    alignItems: 'center',
  },
  addSetBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceBorder,
  },
  addSetBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  addExerciseBtn: {
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  addExerciseBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  cancelBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.accent,
  },
  finishBtn: {
    flex: 2,
    backgroundColor: COLORS.success,
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  finishBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#000',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '80%',
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  customExBox: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  customExLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  customInput: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: COLORS.textPrimary,
    fontSize: 13,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  createCustomBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  createCustomBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#000',
  },
  libraryHeaderTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  libraryItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceBorder,
  },
  libraryItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  libraryItemName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  libraryItemSub: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
});
