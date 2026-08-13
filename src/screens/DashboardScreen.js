import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useWorkout } from '../context/WorkoutContext';
import { COMPREHENSIVE_EXERCISE_LIBRARY, TRAINING_PROGRAMS } from '../data/exerciseData';
import ProgressModal from '../components/ProgressModal';

export default function DashboardScreen({ onNavigate }) {
  const {
    workoutHistory,
    isSessionActive,
    workoutTitle,
    elapsedSeconds,
    getLiveVolume,
    getCompletedSetsCount,
    exercises,
    startWorkout,
    bodyMeasurements,
    progressPhotos,
  } = useWorkout();

  const [progressModalVisible, setProgressModalVisible] = useState(false);

  const recentHistory = workoutHistory[0] || null;

  const formatTimer = (totalSec) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Compute lifetime metrics dynamically
  const totalLifetimeVolume = workoutHistory.reduce(
    (acc, curr) => acc + (curr.numericVolume || 0),
    0
  );

  const totalCaloriesBurned = workoutHistory.reduce((acc, curr) => {
    const cal = parseInt(curr.calories, 10) || 0;
    return acc + cal;
  }, 0);

  const totalActiveMinutes = workoutHistory.reduce((acc, curr) => {
    const mins = parseInt(curr.duration, 10) || 0;
    return acc + mins;
  }, 0);

  // Featured exercises for library widget
  const featuredExercises = COMPREHENSIVE_EXERCISE_LIBRARY.slice(0, 3);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      {/* 1. TOP DYNAMIC METRICS SUMMARY BAR */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Ionicons name="barbell-outline" size={18} color={COLORS.primary} />
          <Text style={styles.statValue}>
            {(getLiveVolume() + totalLifetimeVolume).toLocaleString()}
          </Text>
          <Text style={styles.statLabel}>Vol (kg)</Text>
        </View>

        <View style={styles.statBox}>
          <Ionicons name="flame-outline" size={18} color={COLORS.accent} />
          <Text style={styles.statValue}>{totalCaloriesBurned}</Text>
          <Text style={styles.statLabel}>Kcal Burned</Text>
        </View>

        <View style={styles.statBox}>
          <Ionicons name="time-outline" size={18} color={COLORS.success} />
          <Text style={styles.statValue}>{totalActiveMinutes}m</Text>
          <Text style={styles.statLabel}>Active Time</Text>
        </View>

        <View style={styles.statBox}>
          <Ionicons name="trophy-outline" size={18} color={COLORS.warning} />
          <Text style={styles.statValue}>{workoutHistory.length}</Text>
          <Text style={styles.statLabel}>Workouts</Text>
        </View>
      </View>

      {/* ========================================================================= */}
      {/* WIDGET 1: TRACK SECTION WIDGET (LINKED TO TRACKER STATE) */}
      {/* ========================================================================= */}
      <View style={styles.widgetCard}>
        <View style={styles.widgetHeader}>
          <View style={styles.widgetTitleGroup}>
            <View style={[styles.widgetIconBg, { backgroundColor: 'rgba(0, 242, 254, 0.15)' }]}>
              <Ionicons name="fitness" size={18} color={COLORS.primary} />
            </View>
            <Text style={styles.widgetTitle}>Track Session Widget</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigate('track')} style={styles.badgeBtn}>
            <Text style={styles.badgeBtnText}>Open Track</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {isSessionActive ? (
          /* ACTIVE WORKOUT IN PROGRESS */
          <View style={styles.activeWorkoutBox}>
            <View style={styles.activeTopRow}>
              <View>
                <View style={styles.liveTagRow}>
                  <View style={styles.livePulseDot} />
                  <Text style={styles.activeTag}>SESSION IN PROGRESS</Text>
                </View>
                <Text style={styles.workoutName}>{workoutTitle}</Text>
              </View>
              <View style={styles.timerBadge}>
                <Ionicons name="stopwatch-outline" size={14} color={COLORS.primary} />
                <Text style={styles.timerBadgeText}>{formatTimer(elapsedSeconds)}</Text>
              </View>
            </View>

            <View style={styles.workoutDetailsRow}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Exercises</Text>
                <Text style={styles.detailValue}>{exercises.length}</Text>
              </View>
              <View style={styles.detailDivider} />
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Sets Done</Text>
                <Text style={styles.detailValue}>{getCompletedSetsCount()}</Text>
              </View>
              <View style={styles.detailDivider} />
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Live Volume</Text>
                <Text style={styles.detailValue}>{getLiveVolume().toLocaleString()} kg</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.actionBtnPrimary}
              onPress={() => onNavigate('track')}
              activeOpacity={0.8}
            >
              <Ionicons name="play" size={16} color="#000" />
              <Text style={styles.actionBtnTextPrimary}>Resume Active Workout Tracker</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* INACTIVE WORKOUT LAUNCHER */
          <View style={styles.activeWorkoutBox}>
            <View style={{ marginBottom: 10 }}>
              <Text style={styles.inactiveTag}>NO WORKOUT ACTIVE</Text>
              <Text style={styles.workoutName}>Ready for your next session?</Text>
              <Text style={styles.inactiveSubText}>Pick a template routine or start a blank workout.</Text>
            </View>

            <View style={styles.templateShortcutsRow}>
              <TouchableOpacity
                style={styles.templateShortcutChip}
                onPress={() => {
                  startWorkout('Push Power & Chest');
                  onNavigate('track');
                }}
              >
                <Text style={styles.templateShortcutText}>⚡ Push Routine</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.templateShortcutChip}
                onPress={() => {
                  startWorkout('Pull & Biceps');
                  onNavigate('track');
                }}
              >
                <Text style={styles.templateShortcutText}>💪 Pull Routine</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.templateShortcutChip}
                onPress={() => {
                  startWorkout('Legs & Core');
                  onNavigate('track');
                }}
              >
                <Text style={styles.templateShortcutText}>🦵 Leg Routine</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.actionBtnPrimary}
              onPress={() => onNavigate('track')}
              activeOpacity={0.8}
            >
              <Ionicons name="add-circle" size={18} color="#000" />
              <Text style={styles.actionBtnTextPrimary}>+ Start Blank Workout</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* ========================================================================= */}
      {/* WIDGET 2: WORKOUT HISTORY WIDGET (LINKED TO HISTORY STATE) */}
      {/* ========================================================================= */}
      <View style={styles.widgetCard}>
        <View style={styles.widgetHeader}>
          <View style={styles.widgetTitleGroup}>
            <View style={[styles.widgetIconBg, { backgroundColor: 'rgba(138, 43, 226, 0.15)' }]}>
              <Ionicons name="calendar" size={18} color={COLORS.secondary} />
            </View>
            <Text style={styles.widgetTitle}>History Widget</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigate('history')} style={styles.badgeBtn}>
            <Text style={[styles.badgeBtnText, { color: COLORS.secondary }]}>
              View History ({workoutHistory.length})
            </Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.secondary} />
          </TouchableOpacity>
        </View>

        {recentHistory ? (
          /* LATEST WORKOUT LOGGED */
          <View style={styles.historyPreviewBox}>
            <View style={styles.historyTopRow}>
              <View>
                <Text style={styles.historyTitle}>{recentHistory.title}</Text>
                <Text style={styles.historyDate}>
                  {recentHistory.date} • {recentHistory.time}
                </Text>
              </View>
              {recentHistory.prs && recentHistory.prs.length > 0 && (
                <View style={styles.prBadge}>
                  <Ionicons name="trophy" size={12} color="#FFD700" />
                  <Text style={styles.prBadgeText}>PR Set</Text>
                </View>
              )}
            </View>

            <View style={styles.historyStatsGrid}>
              <View style={styles.hStatChip}>
                <Text style={styles.hStatValue}>{recentHistory.duration}</Text>
                <Text style={styles.hStatLabel}>Duration</Text>
              </View>
              <View style={styles.hStatChip}>
                <Text style={styles.hStatValue}>{recentHistory.totalVolume}</Text>
                <Text style={styles.hStatLabel}>Volume</Text>
              </View>
              <View style={styles.hStatChip}>
                <Text style={styles.hStatValue}>{recentHistory.calories}</Text>
                <Text style={styles.hStatLabel}>Burned</Text>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.actionBtnSecondary, { marginTop: 10 }]}
              onPress={() => onNavigate('history')}
            >
              <Text style={styles.actionBtnTextSecondary}>View Full History Log →</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* EMPTY HISTORY CARD */
          <View style={styles.historyPreviewBox}>
            <Text style={styles.historyTitle}>No Workouts Logged Yet</Text>
            <Text style={styles.historyDate}>
              Complete a workout in the Tracker to start building your workout history & stats!
            </Text>
            <TouchableOpacity
              style={[styles.actionBtnPrimary, { marginTop: 12, backgroundColor: COLORS.secondary }]}
              onPress={() => onNavigate('track')}
            >
              <Ionicons name="add-circle" size={16} color="#FFF" />
              <Text style={[styles.actionBtnTextPrimary, { color: '#FFF' }]}>
                Log First Workout Now
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* ========================================================================= */}
      {/* WIDGET 3: REST & INTERVAL TIMER WIDGET (LINKED TO TIMER SECTION) */}
      {/* ========================================================================= */}
      <View style={styles.widgetCard}>
        <View style={styles.widgetHeader}>
          <View style={styles.widgetTitleGroup}>
            <View style={[styles.widgetIconBg, { backgroundColor: 'rgba(255, 94, 98, 0.15)' }]}>
              <Ionicons name="timer" size={18} color={COLORS.accent} />
            </View>
            <Text style={styles.widgetTitle}>Timer Widget</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigate('timer')} style={styles.badgeBtn}>
            <Text style={[styles.badgeBtnText, { color: COLORS.accent }]}>Timer Hub</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.accent} />
          </TouchableOpacity>
        </View>

        <View style={styles.timerWidgetContent}>
          <View style={styles.timerDialBox}>
            <Text style={styles.timerModeLabel}>REST TIMER READY</Text>
            <Text style={styles.timerCountdown}>01:30</Text>
            <Text style={styles.timerSubText}>Recommended Target: Heavy Compound Lifts</Text>
          </View>

          <Text style={styles.presetRowLabel}>Quick Launch Preset:</Text>
          <View style={styles.timerPresetsRow}>
            {[30, 60, 90, 120].map((seconds) => (
              <TouchableOpacity
                key={seconds}
                style={styles.presetChip}
                onPress={() => onNavigate('timer')}
              >
                <Text style={styles.presetChipText}>{seconds}s</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.actionBtnSecondary, { marginTop: 12, width: '100%' }]}
            onPress={() => onNavigate('timer')}
          >
            <Text style={[styles.actionBtnTextSecondary, { color: COLORS.accent }]}>
              Open Interval & Rest Timer Hub →
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ========================================================================= */}
      {/* WIDGET 4: EXERCISE LIBRARY WIDGET (LINKED TO EXERCISE DATABASE) */}
      {/* ========================================================================= */}
      <View style={styles.widgetCard}>
        <View style={styles.widgetHeader}>
          <View style={styles.widgetTitleGroup}>
            <View style={[styles.widgetIconBg, { backgroundColor: 'rgba(0, 230, 118, 0.15)' }]}>
              <Ionicons name="barbell" size={18} color={COLORS.success} />
            </View>
            <Text style={styles.widgetTitle}>Library Widget</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigate('library')} style={styles.badgeBtn}>
            <Text style={[styles.badgeBtnText, { color: COLORS.success }]}>
              Explore ({COMPREHENSIVE_EXERCISE_LIBRARY.length}+)
            </Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.success} />
          </TouchableOpacity>
        </View>

        <View style={styles.librarySpotlightBox}>
          
          {/* Mock Search Bar -> Opens Library */}
          <TouchableOpacity
            style={styles.searchMockInput}
            onPress={() => onNavigate('library')}
            activeOpacity={0.8}
          >
            <Ionicons name="search" size={16} color={COLORS.primary} />
            <Text style={styles.searchMockText}>Search 20+ exercises, equipment, muscles...</Text>
          </TouchableOpacity>

          {/* Program Shortcut Chips */}
          <View style={styles.programChipsRow}>
            {TRAINING_PROGRAMS.slice(1, 5).map((prog) => (
              <TouchableOpacity
                key={prog}
                style={styles.progChip}
                onPress={() => onNavigate('library')}
              >
                <Text style={styles.progChipText}>{prog}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Featured Exercises Spotlights */}
          {featuredExercises.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.recItemRow}
              onPress={() => onNavigate('library')}
            >
              <View style={styles.recItemLeft}>
                <Ionicons name="fitness-outline" size={18} color={COLORS.success} />
                <View>
                  <Text style={styles.recItemName}>{item.name}</Text>
                  <Text style={styles.recItemSub}>
                    {item.category} • {item.program}
                  </Text>
                </View>
              </View>
              <View style={styles.ratingBadge}>
                <Text style={styles.diffText}>{item.difficulty}</Text>
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[styles.actionBtnSecondary, { marginTop: 6 }]}
            onPress={() => onNavigate('library')}
          >
            <Text style={[styles.actionBtnTextSecondary, { color: COLORS.success }]}>
              View All Exercises & Form Guides →
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ========================================================================= */}
      {/* WIDGET 5: PERSONAL PROGRESS & ADVANCED ANALYTICS */}
      {/* ========================================================================= */}
      <View style={styles.widgetCard}>
        <View style={styles.widgetHeader}>
          <View style={styles.widgetTitleGroup}>
            <View style={[styles.widgetIconBg, { backgroundColor: 'rgba(255, 215, 0, 0.15)' }]}>
              <Ionicons name="stats-chart" size={18} color={COLORS.warning} />
            </View>
            <Text style={styles.widgetTitle}>Personal Progress</Text>
          </View>
          <TouchableOpacity onPress={() => setProgressModalVisible(true)} style={styles.badgeBtn}>
            <Text style={[styles.badgeBtnText, { color: COLORS.warning }]}>Open Hub</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.warning} />
          </TouchableOpacity>
        </View>

        <View style={styles.progressWidgetContent}>
          {/* Metric Cards Row */}
          <View style={styles.progressMetricsRow}>
            <View style={styles.progressMetricCard}>
              <View style={[styles.progressMetricIcon, { backgroundColor: 'rgba(0, 242, 254, 0.12)' }]}>
                <Ionicons name="scale" size={16} color={COLORS.primary} />
              </View>
              <Text style={styles.progressMetricVal}>
                {bodyMeasurements[0] ? `${bodyMeasurements[0].weight} kg` : '-- kg'}
              </Text>
              <Text style={styles.progressMetricLabel}>Body Weight</Text>
              {bodyMeasurements.length >= 2 && (
                <View style={styles.progressDeltaPill}>
                  <Ionicons
                    name={bodyMeasurements[0].weight <= bodyMeasurements[1].weight ? 'trending-down' : 'trending-up'}
                    size={10}
                    color={bodyMeasurements[0].weight <= bodyMeasurements[1].weight ? COLORS.success : COLORS.accent}
                  />
                  <Text style={[
                    styles.progressDeltaText,
                    { color: bodyMeasurements[0].weight <= bodyMeasurements[1].weight ? COLORS.success : COLORS.accent }
                  ]}>
                    {(bodyMeasurements[0].weight - bodyMeasurements[1].weight).toFixed(1)} kg
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.progressMetricCard}>
              <View style={[styles.progressMetricIcon, { backgroundColor: 'rgba(138, 43, 226, 0.12)' }]}>
                <Ionicons name="barbell" size={16} color={COLORS.secondary} />
              </View>
              <Text style={styles.progressMetricVal}>115 kg</Text>
              <Text style={styles.progressMetricLabel}>Bench 1RM</Text>
              <View style={[styles.progressDeltaPill, { backgroundColor: 'rgba(138, 43, 226, 0.12)' }]}>
                <Ionicons name="arrow-up" size={10} color={COLORS.secondary} />
                <Text style={[styles.progressDeltaText, { color: COLORS.secondary }]}>+5 kg</Text>
              </View>
            </View>

            <View style={styles.progressMetricCard}>
              <View style={[styles.progressMetricIcon, { backgroundColor: 'rgba(0, 230, 118, 0.12)' }]}>
                <Ionicons name="camera" size={16} color={COLORS.success} />
              </View>
              <Text style={styles.progressMetricVal}>{progressPhotos.length}</Text>
              <Text style={styles.progressMetricLabel}>Progress Photos</Text>
              <View style={[styles.progressDeltaPill, { backgroundColor: 'rgba(0, 230, 118, 0.12)' }]}>
                <Ionicons name="images" size={10} color={COLORS.success} />
                <Text style={[styles.progressDeltaText, { color: COLORS.success }]}>Vault</Text>
              </View>
            </View>
          </View>

          {/* Body Measurement Mini Trend */}
          <View style={styles.progressTrendBox}>
            <Text style={styles.progressTrendTitle}>Recent Measurement Trend</Text>
            <View style={styles.miniBarRow}>
              {bodyMeasurements.slice(0, 4).reverse().map((m, idx) => {
                const heightPct = Math.min(100, Math.max(25, ((m.weight - 70) / 20) * 100));
                return (
                  <View key={m.id || idx} style={styles.miniBarCol}>
                    <Text style={styles.miniBarVal}>{m.weight}</Text>
                    <View style={styles.miniBarBg}>
                      <View style={[styles.miniBarFill, { height: `${heightPct}%` }]} />
                    </View>
                    <Text style={styles.miniBarDate}>{m.date.split(' ').slice(0, 2).join(' ')}</Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* 1RM Highlights Strip */}
          <View style={styles.oneRmStripRow}>
            <View style={styles.oneRmStripItem}>
              <Ionicons name="trophy" size={12} color="#FFD700" />
              <Text style={styles.oneRmStripLabel}>Squat</Text>
              <Text style={styles.oneRmStripVal}>155 kg</Text>
            </View>
            <View style={styles.oneRmStripDivider} />
            <View style={styles.oneRmStripItem}>
              <Ionicons name="trophy" size={12} color="#FFD700" />
              <Text style={styles.oneRmStripLabel}>Deadlift</Text>
              <Text style={styles.oneRmStripVal}>185 kg</Text>
            </View>
            <View style={styles.oneRmStripDivider} />
            <View style={styles.oneRmStripItem}>
              <Ionicons name="trophy" size={12} color="#FFD700" />
              <Text style={styles.oneRmStripLabel}>OHP</Text>
              <Text style={styles.oneRmStripVal}>75 kg</Text>
            </View>
          </View>

          {/* Open Full Hub CTA */}
          <TouchableOpacity
            style={styles.progressHubBtn}
            onPress={() => setProgressModalVisible(true)}
            activeOpacity={0.8}
          >
            <Ionicons name="analytics" size={16} color="#000" />
            <Text style={styles.progressHubBtnText}>Open Personal Progress Hub & Analytics →</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* PROGRESS MODAL */}
      <ProgressModal
        visible={progressModalVisible}
        onClose={() => setProgressModalVisible(false)}
      />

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
    paddingBottom: 35,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 2,
    fontWeight: '600',
  },
  widgetCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  widgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  widgetTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  widgetIconBg: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  widgetTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  badgeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  badgeBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  activeWorkoutBox: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(0, 242, 254, 0.2)',
  },
  activeTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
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
  activeTag: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 0.8,
  },
  inactiveTag: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 0.8,
  },
  inactiveSubText: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  timerBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  templateShortcutsRow: {
    flexDirection: 'row',
    gap: 6,
    marginVertical: 10,
  },
  templateShortcutChip: {
    flex: 1,
    backgroundColor: COLORS.surface,
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  templateShortcutText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  workoutDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 10,
    marginBottom: 14,
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  detailDivider: {
    width: 1,
    height: 20,
    backgroundColor: COLORS.surfaceBorder,
  },
  actionBtnPrimary: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 10,
  },
  actionBtnTextPrimary: {
    fontSize: 13,
    fontWeight: '800',
    color: '#000',
  },
  actionBtnSecondary: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  actionBtnTextSecondary: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  historyPreviewBox: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 14,
    padding: 14,
  },
  historyTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  historyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  historyDate: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  prBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  prBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFD700',
  },
  historyStatsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  hStatChip: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  hStatValue: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  hStatLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  timerWidgetContent: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  timerDialBox: {
    alignItems: 'center',
    marginBottom: 12,
  },
  timerModeLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.accent,
    letterSpacing: 1,
  },
  timerCountdown: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginVertical: 4,
  },
  timerSubText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  presetRowLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  timerPresetsRow: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  presetChip: {
    flex: 1,
    backgroundColor: COLORS.surface,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  presetChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.accent,
  },
  librarySpotlightBox: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 14,
    padding: 12,
    gap: 10,
  },
  searchMockInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  searchMockText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  programChipsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  progChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  progChipText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary,
  },
  recItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  recItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  recItemName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  recItemSub: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  ratingBadge: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  diffText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },

  // ===== PROGRESS WIDGET STYLES =====
  progressWidgetContent: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 14,
    padding: 14,
    gap: 12,
  },
  progressMetricsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  progressMetricCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  progressMetricIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressMetricVal: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  progressMetricLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 1,
    fontWeight: '600',
  },
  progressDeltaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(0, 242, 254, 0.12)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 4,
  },
  progressDeltaText: {
    fontSize: 9,
    fontWeight: '700',
  },
  progressTrendBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  progressTrendTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  miniBarRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 70,
  },
  miniBarCol: {
    alignItems: 'center',
    gap: 3,
  },
  miniBarVal: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.primary,
  },
  miniBarBg: {
    width: 18,
    height: 45,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 9,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  miniBarFill: {
    backgroundColor: COLORS.warning,
    borderRadius: 9,
  },
  miniBarDate: {
    fontSize: 8,
    color: COLORS.textMuted,
  },
  oneRmStripRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    alignItems: 'center',
  },
  oneRmStripItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  oneRmStripLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  oneRmStripVal: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  oneRmStripDivider: {
    width: 1,
    height: 24,
    backgroundColor: COLORS.surfaceBorder,
  },
  progressHubBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.warning,
    paddingVertical: 12,
    borderRadius: 10,
  },
  progressHubBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#000',
  },
});
