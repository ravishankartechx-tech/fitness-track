import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useWorkout } from '../context/WorkoutContext';

export default function HistoryScreen({ onNavigate }) {
  const { workoutHistory, clearWorkoutHistory } = useWorkout();
  const [expandedId, setExpandedId] = useState(null);

  // Compute lifetime metrics dynamically
  const totalVolumeLifted = workoutHistory.reduce((acc, curr) => acc + (curr.numericVolume || 0), 0);
  const totalCaloriesBurned = workoutHistory.reduce((acc, curr) => {
    const cal = parseInt(curr.calories, 10) || 0;
    return acc + cal;
  }, 0);

  // Derive PRs from actual logged workout history
  const derivedPRs = [];
  const exerciseMaxMap = {};

  workoutHistory.forEach(log => {
    log.exercises.forEach(ex => {
      if (ex.bestSet) {
        const match = ex.bestSet.match(/([\d\.]+)\s*kg/i);
        if (match) {
          const weight = parseFloat(match[1]);
          if (!exerciseMaxMap[ex.name] || weight > exerciseMaxMap[ex.name].weight) {
            exerciseMaxMap[ex.name] = {
              exercise: ex.name,
              weight: `${weight} kg`,
              reps: ex.bestSet.split('×')[1] || 'reps',
              date: log.date,
            };
          }
        }
      }
    });
  });

  Object.values(exerciseMaxMap).forEach(item => {
    derivedPRs.push(item);
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* DYNAMIC SUMMARY STATS & CONSISTENCY CARD */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.titleGroup}>
            <Ionicons name="flame" size={20} color="#FF6B00" />
            <Text style={styles.cardTitle}>Activity Heatmap & Stats</Text>
          </View>
          <Text style={styles.streakBadgeText}>{workoutHistory.length} Sessions Logged</Text>
        </View>

        <View style={styles.calendarRow}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
            const hasWorkout = workoutHistory.length > 0 && idx < workoutHistory.length;
            return (
              <View key={idx} style={styles.calDayCol}>
                <Text style={styles.calDayLabel}>{day}</Text>
                <View
                  style={[
                    styles.calDot,
                    hasWorkout && styles.calDotCompleted,
                  ]}
                >
                  {hasWorkout && <Ionicons name="checkmark" size={12} color="#000" />}
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.statsSummaryRow}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryVal}>{workoutHistory.length}</Text>
            <Text style={styles.summarySub}>Logged Workouts</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryVal}>{totalVolumeLifted.toLocaleString()} kg</Text>
            <Text style={styles.summarySub}>Total Volume</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryVal}>{totalCaloriesBurned} kcal</Text>
            <Text style={styles.summarySub}>Est. Calories</Text>
          </View>
        </View>
      </View>

      {/* PERSONAL RECORDS (PR) TROPHY SHELF */}
      {derivedPRs.length > 0 && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.titleGroup}>
              <Ionicons name="trophy" size={20} color="#FFD700" />
              <Text style={styles.cardTitle}>Personal Records (PRs)</Text>
            </View>
            <Text style={styles.prCountText}>{derivedPRs.length} Achieved</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.prShelf}>
            {derivedPRs.map((pr, index) => (
              <View key={index} style={styles.prCard}>
                <View style={styles.prIconBox}>
                  <Ionicons name="trophy" size={16} color="#FFD700" />
                </View>
                <Text style={styles.prWeight}>{pr.weight}</Text>
                <Text style={styles.prReps}>{pr.reps}</Text>
                <Text style={styles.prExName} numberOfLines={1}>{pr.exercise}</Text>
                <Text style={styles.prDate}>{pr.date}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {/* WORKOUT HISTORY FEED OR EMPTY STATE */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.titleGroup}>
            <Ionicons name="time" size={20} color={COLORS.secondary} />
            <Text style={styles.cardTitle}>Logged Workout Sessions</Text>
          </View>
          {workoutHistory.length > 0 && (
            <TouchableOpacity onPress={clearWorkoutHistory}>
              <Text style={styles.clearBtnText}>Clear History</Text>
            </TouchableOpacity>
          )}
        </View>

        {workoutHistory.length === 0 ? (
          /* EMPTY STATE CARD */
          <View style={styles.emptyHistoryBox}>
            <View style={styles.emptyIconBg}>
              <Ionicons name="calendar-outline" size={32} color={COLORS.primary} />
            </View>
            <Text style={styles.emptyTitle}>No Workout History Yet</Text>
            <Text style={styles.emptySub}>
              You haven't logged any workouts yet. Start a session in the Workout Tracker to build your history!
            </Text>

            <TouchableOpacity
              style={styles.startWorkoutBtn}
              onPress={() => onNavigate && onNavigate('track')}
              activeOpacity={0.8}
            >
              <Ionicons name="add-circle" size={18} color="#000" />
              <Text style={styles.startWorkoutBtnText}>+ Start a Workout Now</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* LOGGED WORKOUT CARDS LIST */
          workoutHistory.map((item) => {
            const isExpanded = expandedId === item.id || workoutHistory.length === 1;
            return (
              <View key={item.id} style={styles.historyLogCard}>
                <TouchableOpacity
                  style={styles.historyLogHeader}
                  onPress={() => setExpandedId(isExpanded ? null : item.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.logHeaderLeft}>
                    <Text style={styles.logTitle}>{item.title}</Text>
                    <Text style={styles.logSub}>{item.date} • {item.time}</Text>
                  </View>
                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={COLORS.textMuted}
                  />
                </TouchableOpacity>

                <View style={styles.logMetricsStrip}>
                  <View style={styles.stripChip}>
                    <Ionicons name="stopwatch-outline" size={12} color={COLORS.primary} />
                    <Text style={styles.stripText}>{item.duration}</Text>
                  </View>
                  <View style={styles.stripChip}>
                    <Ionicons name="barbell-outline" size={12} color={COLORS.secondary} />
                    <Text style={styles.stripText}>{item.totalVolume}</Text>
                  </View>
                  <View style={styles.stripChip}>
                    <Ionicons name="flame-outline" size={12} color={COLORS.accent} />
                    <Text style={styles.stripText}>{item.calories}</Text>
                  </View>
                </View>

                {/* Expanded Exercises Detail */}
                {isExpanded && (
                  <View style={styles.expandedContent}>
                    {item.prs && item.prs.length > 0 && (
                      <View style={styles.prsNotice}>
                        <Ionicons name="trophy" size={14} color="#FFD700" />
                        <Text style={styles.prsNoticeText}>PR Achieved: {item.prs.join(', ')}</Text>
                      </View>
                    )}

                    <Text style={styles.exSectionTitle}>Logged Exercises ({item.exercises.length}):</Text>
                    {item.exercises.map((ex, exIdx) => (
                      <View key={exIdx} style={styles.historyExRow}>
                        <View style={styles.exRowLeft}>
                          <Text style={styles.historyExName}>{ex.name}</Text>
                          <Text style={styles.historyExSub}>{ex.setsCount} sets completed</Text>
                        </View>
                        <View style={styles.bestSetBadge}>
                          <Text style={styles.bestSetText}>Best: {ex.bestSet}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })
        )}
      </View>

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
    paddingBottom: 30,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  streakBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FF8C38',
  },
  clearBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.accent,
  },
  calendarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  calDayCol: {
    alignItems: 'center',
    gap: 6,
  },
  calDayLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  calDot: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  calDotCompleted: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  statsSummaryRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    padding: 12,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryVal: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  summarySub: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  summaryDivider: {
    width: 1,
    height: 24,
    backgroundColor: COLORS.surfaceBorder,
  },
  prCountText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFD700',
  },
  prShelf: {
    flexDirection: 'row',
  },
  prCard: {
    backgroundColor: COLORS.surfaceLight,
    width: 120,
    borderRadius: 14,
    padding: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.2)',
    alignItems: 'center',
  },
  prIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  prWeight: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  prReps: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  prExName: {
    fontSize: 10,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  prDate: {
    fontSize: 9,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  emptyHistoryBox: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  emptyIconBg: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(0, 242, 254, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  emptySub: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 10,
  },
  startWorkoutBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  startWorkoutBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#000',
  },
  historyLogCard: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  historyLogHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  logHeaderLeft: {
    flex: 1,
  },
  logTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  logSub: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  logMetricsStrip: {
    flexDirection: 'row',
    gap: 8,
  },
  stripChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  stripText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  expandedContent: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceBorder,
    gap: 8,
  },
  prsNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    padding: 8,
    borderRadius: 8,
  },
  prsNoticeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFD700',
  },
  exSectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  historyExRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  exRowLeft: {},
  historyExName: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  historyExSub: {
    fontSize: 10,
    color: COLORS.textMuted,
  },
  bestSetBadge: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  bestSetText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
