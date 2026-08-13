import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useWorkout } from '../context/WorkoutContext';

export default function ProgressModal({ visible, onClose }) {
  const { bodyMeasurements, progressPhotos, addBodyMeasurement, addProgressPhoto } = useWorkout();

  const [activeSubTab, setActiveSubTab] = useState('measurements'); // 'measurements', 'analytics', 'photos'

  // Measurement Form State
  const [newWeight, setNewWeight] = useState('78.5');
  const [newFat, setNewFat] = useState('14.2');
  const [newWaist, setNewWaist] = useState('82');
  const [newChest, setNewChest] = useState('104');
  const [newArms, setNewArms] = useState('38');

  // 1RM Calculator State
  const [calcWeight, setCalcWeight] = useState('100');
  const [calcReps, setCalcReps] = useState('5');

  // Photo Upload State
  const [isPhotoFormOpen, setIsPhotoFormOpen] = useState(false);
  const [photoTag, setPhotoTag] = useState('Week 5 - Progress');
  const [photoNote, setPhotoNote] = useState('Feeling stronger and leaner!');
  const [photoUri, setPhotoUri] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80');

  // Calculate 1RM with Epley Formula
  const compute1RM = (w, r) => {
    const weight = parseFloat(w) || 0;
    const reps = parseInt(r, 10) || 0;
    if (weight <= 0 || reps <= 0) return 0;
    if (reps === 1) return weight;
    return Math.round(weight * (1 + reps / 30));
  };

  const calculated1RM = compute1RM(calcWeight, calcReps);

  const handleSaveMeasurement = () => {
    if (newWeight) {
      addBodyMeasurement({
        weight: newWeight,
        bodyFat: newFat,
        waist: newWaist,
        chest: newChest,
        arms: newArms,
      });
      alert('Body measurements recorded successfully!');
    }
  };

  const handleSavePhoto = () => {
    addProgressPhoto({
      tag: photoTag || 'Progress Snapshot',
      note: photoNote || 'Progress entry',
      uri: photoUri,
    });
    setIsPhotoFormOpen(false);
    alert('Progress photo saved to vault!');
  };

  const currentMeasurement = bodyMeasurements[0] || { weight: 78.5, bodyFat: 14.2, waist: 82, chest: 104, arms: 38 };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          
          {/* MODAL HEADER */}
          <View style={styles.modalHeader}>
            <View style={styles.titleGroup}>
              <View style={styles.headerIconBg}>
                <Ionicons name="stats-chart" size={20} color={COLORS.primary} />
              </View>
              <View>
                <Text style={styles.modalTitle}>Personal Progress & Analytics</Text>
                <Text style={styles.modalSubTitle}>Track measurements, 1RM estimates & progress photos</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Ionicons name="close" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          {/* SUB TAB NAVIGATOR */}
          <View style={styles.tabBar}>
            <TouchableOpacity
              style={[styles.tabItem, activeSubTab === 'measurements' && styles.activeTabItem]}
              onPress={() => setActiveSubTab('measurements')}
            >
              <Ionicons name="body" size={14} color={activeSubTab === 'measurements' ? '#000' : COLORS.textMuted} />
              <Text style={[styles.tabText, activeSubTab === 'measurements' && styles.activeTabText]}>
                Body Measurements
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tabItem, activeSubTab === 'analytics' && styles.activeTabItem]}
              onPress={() => setActiveSubTab('analytics')}
            >
              <Ionicons name="analytics" size={14} color={activeSubTab === 'analytics' ? '#000' : COLORS.textMuted} />
              <Text style={[styles.tabText, activeSubTab === 'analytics' && styles.activeTabText]}>
                1RM & Analytics
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tabItem, activeSubTab === 'photos' && styles.activeTabItem]}
              onPress={() => setActiveSubTab('photos')}
            >
              <Ionicons name="camera" size={14} color={activeSubTab === 'photos' ? '#000' : COLORS.textMuted} />
              <Text style={[styles.tabText, activeSubTab === 'photos' && styles.activeTabText]}>
                Photos Vault ({progressPhotos.length})
              </Text>
            </TouchableOpacity>
          </View>

          {/* TAB CONTENTS */}
          <ScrollView style={styles.bodyScroll} contentContainerStyle={styles.bodyContent}>

            {/* ========================================================================= */}
            {/* SUB-TAB 1: BODY MEASUREMENTS & TREND CHART */}
            {/* ========================================================================= */}
            {activeSubTab === 'measurements' && (
              <>
                {/* CURRENT STATS ROW */}
                <View style={styles.metricsRow}>
                  <View style={styles.mCard}>
                    <Text style={styles.mVal}>{currentMeasurement.weight} kg</Text>
                    <Text style={styles.mLabel}>Body Weight</Text>
                  </View>
                  <View style={styles.mCard}>
                    <Text style={styles.mVal}>{currentMeasurement.bodyFat}%</Text>
                    <Text style={styles.mLabel}>Body Fat</Text>
                  </View>
                  <View style={styles.mCard}>
                    <Text style={styles.mVal}>{currentMeasurement.waist} cm</Text>
                    <Text style={styles.mLabel}>Waist Size</Text>
                  </View>
                  <View style={styles.mCard}>
                    <Text style={styles.mVal}>{currentMeasurement.chest} cm</Text>
                    <Text style={styles.mLabel}>Chest Size</Text>
                  </View>
                </View>

                {/* WEIGHT TREND VISUAL BAR CHART */}
                <View style={styles.sectionCard}>
                  <Text style={styles.sectionTitle}>Body Weight Trend Visualizer</Text>
                  <View style={styles.chartContainer}>
                    {bodyMeasurements.slice(0, 5).reverse().map((entry, idx) => {
                      const maxW = 90;
                      const heightPct = Math.min(100, Math.max(30, ((entry.weight - 70) / 20) * 100));
                      return (
                        <View key={entry.id || idx} style={styles.chartCol}>
                          <Text style={styles.chartValText}>{entry.weight}kg</Text>
                          <View style={styles.chartBarBg}>
                            <View style={[styles.chartBarFill, { height: `${heightPct}%` }]} />
                          </View>
                          <Text style={styles.chartDateLabel}>{entry.date.split(',')[0]}</Text>
                        </View>
                      );
                    })}
                  </View>
                </View>

                {/* LOG NEW MEASUREMENT FORM */}
                <View style={styles.sectionCard}>
                  <Text style={styles.sectionTitle}>+ Log Today's Measurements</Text>

                  <View style={styles.formGrid}>
                    <View style={styles.formField}>
                      <Text style={styles.formLabel}>Weight (kg)</Text>
                      <TextInput
                        style={styles.formInput}
                        value={newWeight}
                        onChangeText={setNewWeight}
                        keyboardType="numeric"
                      />
                    </View>
                    <View style={styles.formField}>
                      <Text style={styles.formLabel}>Body Fat (%)</Text>
                      <TextInput
                        style={styles.formInput}
                        value={newFat}
                        onChangeText={setNewFat}
                        keyboardType="numeric"
                      />
                    </View>
                    <View style={styles.formField}>
                      <Text style={styles.formLabel}>Waist (cm)</Text>
                      <TextInput
                        style={styles.formInput}
                        value={newWaist}
                        onChangeText={setNewWaist}
                        keyboardType="numeric"
                      />
                    </View>
                    <View style={styles.formField}>
                      <Text style={styles.formLabel}>Chest (cm)</Text>
                      <TextInput
                        style={styles.formInput}
                        value={newChest}
                        onChangeText={setNewChest}
                        keyboardType="numeric"
                      />
                    </View>
                    <View style={styles.formField}>
                      <Text style={styles.formLabel}>Arms (cm)</Text>
                      <TextInput
                        style={styles.formInput}
                        value={newArms}
                        onChangeText={setNewArms}
                        keyboardType="numeric"
                      />
                    </View>
                  </View>

                  <TouchableOpacity style={styles.saveBtn} onPress={handleSaveMeasurement}>
                    <Ionicons name="checkmark-circle" size={18} color="#000" />
                    <Text style={styles.saveBtnText}>Save Body Measurements</Text>
                  </TouchableOpacity>
                </View>

                {/* HISTORY LOG TABLE */}
                <View style={styles.sectionCard}>
                  <Text style={styles.sectionTitle}>Measurements Log History</Text>
                  {bodyMeasurements.map((m) => (
                    <View key={m.id} style={styles.logRow}>
                      <View>
                        <Text style={styles.logDate}>{m.date}</Text>
                        <Text style={styles.logDetails}>
                          Fat: {m.bodyFat}% • Waist: {m.waist}cm • Chest: {m.chest}cm
                        </Text>
                      </View>
                      <View style={styles.logRight}>
                        <Text style={styles.logWeight}>{m.weight} kg</Text>
                        <View style={styles.deltaBadge}>
                          <Text style={styles.deltaText}>{m.delta}</Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
              </>
            )}

            {/* ========================================================================= */}
            {/* SUB-TAB 2: ADVANCED ANALYTICS & 1RM ESTIMATES */}
            {/* ========================================================================= */}
            {activeSubTab === 'analytics' && (
              <>
                {/* 1RM ESTIMATES SUMMARY SHELF */}
                <View style={styles.sectionCard}>
                  <Text style={styles.sectionTitle}>Estimated 1-Rep Max (1RM) Benchmarks</Text>
                  <Text style={styles.sectionSub}>Calculated based on your best heavy lifts</Text>

                  <View style={styles.oneRmGrid}>
                    <View style={styles.oneRmCard}>
                      <Ionicons name="barbell" size={20} color={COLORS.primary} />
                      <Text style={styles.oneRmVal}>115 kg</Text>
                      <Text style={styles.oneRmLabel}>Bench Press 1RM</Text>
                      <Text style={styles.oneRmSub}>3RM: 102kg • 5RM: 95kg</Text>
                    </View>

                    <View style={styles.oneRmCard}>
                      <Ionicons name="fitness" size={20} color={COLORS.success} />
                      <Text style={styles.oneRmVal}>155 kg</Text>
                      <Text style={styles.oneRmLabel}>Back Squat 1RM</Text>
                      <Text style={styles.oneRmSub}>3RM: 138kg • 5RM: 128kg</Text>
                    </View>

                    <View style={styles.oneRmCard}>
                      <Ionicons name="trophy" size={20} color="#FFD700" />
                      <Text style={styles.oneRmVal}>185 kg</Text>
                      <Text style={styles.oneRmLabel}>Deadlift 1RM</Text>
                      <Text style={styles.oneRmSub}>3RM: 164kg • 5RM: 152kg</Text>
                    </View>

                    <View style={styles.oneRmCard}>
                      <Ionicons name="flash" size={20} color={COLORS.secondary} />
                      <Text style={styles.oneRmVal}>75 kg</Text>
                      <Text style={styles.oneRmLabel}>Overhead Press 1RM</Text>
                      <Text style={styles.oneRmSub}>3RM: 66kg • 5RM: 62kg</Text>
                    </View>
                  </View>
                </View>

                {/* INTERACTIVE 1RM CALCULATOR TOOL */}
                <View style={styles.sectionCard}>
                  <Text style={styles.sectionTitle}>🧮 Interactive 1RM Estimator Tool</Text>

                  <View style={styles.calcInputRow}>
                    <View style={styles.calcField}>
                      <Text style={styles.formLabel}>Weight Lifted (kg)</Text>
                      <TextInput
                        style={styles.formInput}
                        value={calcWeight}
                        onChangeText={setCalcWeight}
                        keyboardType="numeric"
                      />
                    </View>

                    <View style={styles.calcField}>
                      <Text style={styles.formLabel}>Reps Performed</Text>
                      <TextInput
                        style={styles.formInput}
                        value={calcReps}
                        onChangeText={setCalcReps}
                        keyboardType="numeric"
                      />
                    </View>
                  </View>

                  <View style={styles.calcResultBox}>
                    <Text style={styles.calcResultLabel}>ESTIMATED 1-REP MAX</Text>
                    <Text style={styles.calcResultVal}>{calculated1RM} kg</Text>
                    
                    <View style={styles.repMaxStrip}>
                      <View style={styles.repMaxChip}>
                        <Text style={styles.repMaxLabel}>3RM (90%)</Text>
                        <Text style={styles.repMaxVal}>{Math.round(calculated1RM * 0.9)} kg</Text>
                      </View>
                      <View style={styles.repMaxChip}>
                        <Text style={styles.repMaxLabel}>5RM (85%)</Text>
                        <Text style={styles.repMaxVal}>{Math.round(calculated1RM * 0.85)} kg</Text>
                      </View>
                      <View style={styles.repMaxChip}>
                        <Text style={styles.repMaxLabel}>8RM (80%)</Text>
                        <Text style={styles.repMaxVal}>{Math.round(calculated1RM * 0.8)} kg</Text>
                      </View>
                      <View style={styles.repMaxChip}>
                        <Text style={styles.repMaxLabel}>10RM (75%)</Text>
                        <Text style={styles.repMaxVal}>{Math.round(calculated1RM * 0.75)} kg</Text>
                      </View>
                    </View>
                  </View>
                </View>

                {/* MUSCLE VOLUME DISTRIBUTION CHART */}
                <View style={styles.sectionCard}>
                  <Text style={styles.sectionTitle}>Muscle Volume Distribution %</Text>
                  
                  {[
                    { muscle: 'Chest', pct: 28, color: COLORS.primary },
                    { muscle: 'Legs', pct: 26, color: COLORS.success },
                    { muscle: 'Back', pct: 24, color: COLORS.secondary },
                    { muscle: 'Shoulders', pct: 14, color: COLORS.accent },
                    { muscle: 'Arms', pct: 8, color: COLORS.warning },
                  ].map((m) => (
                    <View key={m.muscle} style={styles.volumeRow}>
                      <Text style={styles.volLabel}>{m.muscle}</Text>
                      <View style={styles.volBarBg}>
                        <View style={[styles.volBarFill, { width: `${m.pct}%`, backgroundColor: m.color }]} />
                      </View>
                      <Text style={styles.volPctText}>{m.pct}%</Text>
                    </View>
                  ))}
                </View>
              </>
            )}

            {/* ========================================================================= */}
            {/* SUB-TAB 3: PROGRESS PHOTOS VAULT & UPLOAD */}
            {/* ========================================================================= */}
            {activeSubTab === 'photos' && (
              <>
                <View style={styles.vaultHeaderRow}>
                  <Text style={styles.sectionTitle}>Progress Photos Vault</Text>
                  <TouchableOpacity
                    style={styles.uploadPhotoBtn}
                    onPress={() => setIsPhotoFormOpen(!isPhotoFormOpen)}
                  >
                    <Ionicons name="camera-outline" size={16} color="#000" />
                    <Text style={styles.uploadPhotoBtnText}>+ Upload Photo</Text>
                  </TouchableOpacity>
                </View>

                {/* PHOTO UPLOAD FORM MODAL / BOX */}
                {isPhotoFormOpen && (
                  <View style={styles.sectionCard}>
                    <Text style={styles.formHeaderTitle}>Add New Progress Photo</Text>
                    
                    <Text style={styles.formLabel}>Phase Tag / Milestone:</Text>
                    <TextInput
                      style={styles.formInput}
                      value={photoTag}
                      onChangeText={setPhotoTag}
                      placeholder="e.g., Week 5 - Front View"
                      placeholderTextColor={COLORS.textMuted}
                    />

                    <Text style={styles.formLabel}>Photo Image URL / Asset:</Text>
                    <TextInput
                      style={styles.formInput}
                      value={photoUri}
                      onChangeText={setPhotoUri}
                      placeholder="https://images.unsplash.com/..."
                      placeholderTextColor={COLORS.textMuted}
                    />

                    <Text style={styles.formLabel}>Notes & Observations:</Text>
                    <TextInput
                      style={styles.formInput}
                      value={photoNote}
                      onChangeText={setPhotoNote}
                      placeholder="e.g., Vascularity showing in abs"
                      placeholderTextColor={COLORS.textMuted}
                    />

                    <TouchableOpacity style={styles.saveBtn} onPress={handleSavePhoto}>
                      <Ionicons name="cloud-upload" size={18} color="#000" />
                      <Text style={styles.saveBtnText}>Save to Photos Vault</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* SIDE-BY-SIDE BEFORE & AFTER COMPARISON */}
                {progressPhotos.length >= 2 && (
                  <View style={styles.sectionCard}>
                    <Text style={styles.sectionTitle}>Side-by-Side Before & After</Text>
                    <View style={styles.comparisonRow}>
                      <View style={styles.compCard}>
                        <Image source={{ uri: progressPhotos[progressPhotos.length - 1].uri }} style={styles.compImg} />
                        <View style={styles.compTag}>
                          <Text style={styles.compTagText}>BEFORE ({progressPhotos[progressPhotos.length - 1].date})</Text>
                        </View>
                      </View>

                      <View style={styles.compCard}>
                        <Image source={{ uri: progressPhotos[0].uri }} style={styles.compImg} />
                        <View style={[styles.compTag, { backgroundColor: COLORS.success }]}>
                          <Text style={[styles.compTagText, { color: '#000' }]}>CURRENT ({progressPhotos[0].date})</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                )}

                {/* PHOTO GALLERY GRID */}
                <View style={styles.photoGrid}>
                  {progressPhotos.map((p) => (
                    <View key={p.id} style={styles.photoCard}>
                      <Image source={{ uri: p.uri }} style={styles.photoImg} />
                      <View style={styles.photoOverlay} />

                      <View style={styles.photoTagBadge}>
                        <Text style={styles.photoTagText}>{p.tag}</Text>
                      </View>

                      <View style={styles.photoInfoBox}>
                        <Text style={styles.photoDateText}>{p.date}</Text>
                        <Text style={styles.photoNoteText} numberOfLines={2}>{p.note}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </>
            )}

          </ScrollView>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
  },
  modalContainer: {
    width: '100%',
    maxHeight: '92%',
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceBorder,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  headerIconBg: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 242, 254, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  modalSubTitle: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  closeBtn: {
    padding: 4,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceLight,
    padding: 4,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: 8,
  },
  activeTabItem: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  activeTabText: {
    color: '#000',
  },
  bodyScroll: {},
  bodyContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 30,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  mCard: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  mVal: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  mLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  sectionCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  sectionSub: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: -6,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 120,
    paddingTop: 10,
  },
  chartCol: {
    alignItems: 'center',
    gap: 4,
  },
  chartValText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  chartBarBg: {
    width: 24,
    height: 70,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  chartBarFill: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
  },
  chartDateLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
  },
  formGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  formField: {
    width: '47%',
  },
  formLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginBottom: 4,
  },
  formInput: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    color: COLORS.textPrimary,
    fontSize: 13,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  saveBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#000',
  },
  logRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceBorder,
  },
  logDate: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  logDetails: {
    fontSize: 10,
    color: COLORS.textMuted,
  },
  logRight: {
    alignItems: 'flex-end',
  },
  logWeight: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  deltaBadge: {
    backgroundColor: 'rgba(0, 230, 118, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 2,
  },
  deltaText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.success,
  },

  // 1RM Styles
  oneRmGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  oneRmCard: {
    width: '47%',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  oneRmVal: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginVertical: 2,
  },
  oneRmLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  oneRmSub: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  calcInputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  calcField: {
    flex: 1,
  },
  calcResultBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginTop: 6,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  calcResultLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  calcResultVal: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginVertical: 4,
  },
  repMaxStrip: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
    width: '100%',
  },
  repMaxChip: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    padding: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  repMaxLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
  },
  repMaxVal: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  volumeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 4,
  },
  volLabel: {
    width: 64,
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  volBarBg: {
    flex: 1,
    height: 10,
    backgroundColor: COLORS.surface,
    borderRadius: 5,
    overflow: 'hidden',
  },
  volBarFill: {
    height: '100%',
    borderRadius: 5,
  },
  volPctText: {
    width: 32,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'right',
  },

  // Vault Styles
  vaultHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  uploadPhotoBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  uploadPhotoBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#000',
  },
  formHeaderTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  comparisonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  compCard: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    height: 160,
    position: 'relative',
  },
  compImg: {
    width: '100%',
    height: '100%',
  },
  compTag: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    right: 6,
    backgroundColor: 'rgba(0,0,0,0.75)',
    paddingVertical: 3,
    borderRadius: 6,
    alignItems: 'center',
  },
  compTagText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#FFF',
  },
  photoGrid: {
    gap: 14,
  },
  photoCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    height: 180,
    position: 'relative',
  },
  photoImg: {
    width: '100%',
    height: '100%',
  },
  photoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(9,13,22,0.3)',
  },
  photoTagBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  photoTagText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#000',
  },
  photoInfoBox: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(19, 28, 46, 0.85)',
    padding: 8,
    borderRadius: 8,
  },
  photoDateText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  photoNoteText: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 2,
  },
});
