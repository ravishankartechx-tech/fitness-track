import React, { useState, useEffect, useRef } from 'react';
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

export default function TimerScreen() {
  const [activeMode, setActiveMode] = useState('rest'); // 'rest', 'hiit', 'stopwatch'

  // Settings
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);

  // ==========================================
  // 1. REST TIMER STATE & LOGIC
  // ==========================================
  const [restTargetSec, setRestTargetSec] = useState(90);
  const [restCurrentSec, setRestCurrentSec] = useState(90);
  const [isRestRunning, setIsRestRunning] = useState(false);

  const restPresets = [
    { label: '30s', value: 30 },
    { label: '45s', value: 45 },
    { label: '60s', value: 60 },
    { label: '90s', value: 90 },
    { label: '2m', value: 120 },
    { label: '3m', value: 180 },
    { label: '5m', value: 300 },
  ];

  useEffect(() => {
    let interval = null;
    if (isRestRunning && restCurrentSec > 0) {
      interval = setInterval(() => {
        setRestCurrentSec((prev) => prev - 1);
      }, 1000);
    } else if (restCurrentSec === 0 && isRestRunning) {
      setIsRestRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRestRunning, restCurrentSec]);

  const selectRestPreset = (val) => {
    setRestTargetSec(val);
    setRestCurrentSec(val);
    setIsRestRunning(false);
  };

  const adjustRestTime = (delta) => {
    setRestCurrentSec((prev) => {
      const next = Math.max(5, prev + delta);
      setRestTargetSec(next);
      return next;
    });
  };

  const resetRestTimer = () => {
    setIsRestRunning(false);
    setRestCurrentSec(restTargetSec);
  };

  const formatSecToMinSec = (totalSec) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // ==========================================
  // 2. HIIT / TABATA INTERVAL STATE & LOGIC
  // ==========================================
  const [hiitWorkSec, setHiitWorkSec] = useState(20);
  const [hiitRestSec, setHiitRestSec] = useState(10);
  const [hiitTotalRounds, setHiitTotalRounds] = useState(8);

  const [isHiitRunning, setIsHiitRunning] = useState(false);
  const [hiitPhase, setHiitPhase] = useState('ready'); // 'ready', 'work', 'rest', 'completed'
  const [currentRound, setCurrentRound] = useState(1);
  const [phaseTimeLeft, setPhaseTimeLeft] = useState(3); // 3s get ready

  const hiitTemplates = [
    { name: 'Classic Tabata', work: 20, rest: 10, rounds: 8, icon: 'flame' },
    { name: 'Boxing Rounds', work: 180, rest: 60, rounds: 5, icon: 'fitness' },
    { name: 'Cardio Shred', work: 40, rest: 20, rounds: 10, icon: 'flash' },
    { name: 'EMOM 10 Mins', work: 60, rest: 0, rounds: 10, icon: 'stopwatch' },
  ];

  useEffect(() => {
    let interval = null;
    if (isHiitRunning) {
      interval = setInterval(() => {
        setPhaseTimeLeft((prev) => {
          if (prev > 1) return prev - 1;

          // Phase transition logic
          if (hiitPhase === 'ready') {
            setHiitPhase('work');
            return hiitWorkSec;
          } else if (hiitPhase === 'work') {
            if (hiitRestSec > 0) {
              setHiitPhase('rest');
              return hiitRestSec;
            } else {
              if (currentRound < hiitTotalRounds) {
                setCurrentRound((r) => r + 1);
                setHiitPhase('work');
                return hiitWorkSec;
              } else {
                setHiitPhase('completed');
                setIsHiitRunning(false);
                return 0;
              }
            }
          } else if (hiitPhase === 'rest') {
            if (currentRound < hiitTotalRounds) {
              setCurrentRound((r) => r + 1);
              setHiitPhase('work');
              return hiitWorkSec;
            } else {
              setHiitPhase('completed');
              setIsHiitRunning(false);
              return 0;
            }
          }
          return 0;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isHiitRunning, hiitPhase, currentRound, hiitWorkSec, hiitRestSec, hiitTotalRounds]);

  const applyHiitTemplate = (tmpl) => {
    setHiitWorkSec(tmpl.work);
    setHiitRestSec(tmpl.rest);
    setHiitTotalRounds(tmpl.rounds);
    resetHiit();
  };

  const resetHiit = () => {
    setIsHiitRunning(false);
    setHiitPhase('ready');
    setCurrentRound(1);
    setPhaseTimeLeft(3);
  };

  // ==========================================
  // 3. STOPWATCH & LAP LOGGER STATE & LOGIC
  // ==========================================
  const [swTimeMs, setSwTimeMs] = useState(0);
  const [isSwRunning, setIsSwRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const lastLapTimeRef = useRef(0);

  useEffect(() => {
    let interval = null;
    if (isSwRunning) {
      interval = setInterval(() => {
        setSwTimeMs((prev) => prev + 50);
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isSwRunning]);

  const formatStopwatch = (totalMs) => {
    const mins = Math.floor(totalMs / 60000);
    const secs = Math.floor((totalMs % 60000) / 1000);
    const ms = Math.floor((totalMs % 1000) / 10);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const addLap = () => {
    if (!isSwRunning) return;
    const splitMs = swTimeMs - lastLapTimeRef.current;
    lastLapTimeRef.current = swTimeMs;
    const newLap = {
      id: 'lap_' + Date.now(),
      lapNum: laps.length + 1,
      split: formatStopwatch(splitMs),
      total: formatStopwatch(swTimeMs),
    };
    setLaps((prev) => [newLap, ...prev]);
  };

  const resetStopwatch = () => {
    setIsSwRunning(false);
    setSwTimeMs(0);
    setLaps([]);
    lastLapTimeRef.current = 0;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* MODE TABS SELECTOR */}
      <View style={styles.modeTabs}>
        <TouchableOpacity
          style={[styles.modeTab, activeMode === 'rest' && styles.activeModeTab]}
          onPress={() => setActiveMode('rest')}
        >
          <Ionicons name="hourglass-outline" size={16} color={activeMode === 'rest' ? '#000' : COLORS.textMuted} />
          <Text style={[styles.modeTabText, activeMode === 'rest' && styles.activeModeTabText]}>Rest Timer</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeTab, activeMode === 'hiit' && styles.activeModeTab]}
          onPress={() => setActiveMode('hiit')}
        >
          <Ionicons name="flash-outline" size={16} color={activeMode === 'hiit' ? '#000' : COLORS.textMuted} />
          <Text style={[styles.modeTabText, activeMode === 'hiit' && styles.activeModeTabText]}>HIIT / Tabata</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeTab, activeMode === 'stopwatch' && styles.activeModeTab]}
          onPress={() => setActiveMode('stopwatch')}
        >
          <Ionicons name="stopwatch-outline" size={16} color={activeMode === 'stopwatch' ? '#000' : COLORS.textMuted} />
          <Text style={[styles.modeTabText, activeMode === 'stopwatch' && styles.activeModeTabText]}>Stopwatch</Text>
        </TouchableOpacity>
      </View>

      {/* ========================================================================= */}
      {/* MODE 1: REST TIMER DISPLAY */}
      {/* ========================================================================= */}
      {activeMode === 'rest' && (
        <>
          <View style={styles.timerDisplayCard}>
            <View style={[styles.timerDialOuter, { borderColor: isRestRunning ? COLORS.primary : COLORS.surfaceBorder }]}>
              <View style={styles.timerDialInner}>
                <Text style={styles.timerTag}>REST COUNTDOWN</Text>
                <Text style={styles.timerNumbers}>{formatSecToMinSec(restCurrentSec)}</Text>
                <Text style={styles.timerTargetText}>
                  {restCurrentSec === 0 ? '🎉 Rest Complete! Take Your Set!' : `Target: ${formatSecToMinSec(restTargetSec)}`}
                </Text>
              </View>
            </View>

            {/* Quick Adjust Buttons */}
            <View style={styles.adjustRow}>
              <TouchableOpacity style={styles.adjustBtn} onPress={() => adjustRestTime(-15)}>
                <Text style={styles.adjustBtnText}>- 15s</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.adjustBtn} onPress={() => adjustRestTime(15)}>
                <Text style={styles.adjustBtnText}>+ 15s</Text>
              </TouchableOpacity>
            </View>

            {/* Play / Pause / Reset */}
            <View style={styles.controlsRow}>
              <TouchableOpacity style={styles.controlBtnSecondary} onPress={resetRestTimer}>
                <Ionicons name="refresh" size={22} color={COLORS.textPrimary} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.controlBtnMain, isRestRunning && styles.controlBtnMainActive]}
                onPress={() => setIsRestRunning(!isRestRunning)}
                activeOpacity={0.8}
              >
                <Ionicons name={isRestRunning ? 'pause' : 'play'} size={28} color="#000" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.controlBtnSecondary}
                onPress={() => setSoundEnabled(!soundEnabled)}
              >
                <Ionicons
                  name={soundEnabled ? 'volume-high' : 'volume-mute'}
                  size={22}
                  color={soundEnabled ? COLORS.primary : COLORS.textMuted}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Quick Presets Grid */}
          <View style={styles.presetsCard}>
            <Text style={styles.cardSectionTitle}>Select Rest Preset</Text>
            <View style={styles.presetGrid}>
              {restPresets.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={[
                    styles.presetButton,
                    restTargetSec === item.value && styles.activePresetButton,
                  ]}
                  onPress={() => selectRestPreset(item.value)}
                >
                  <Text
                    style={[
                      styles.presetText,
                      restTargetSec === item.value && styles.activePresetText,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </>
      )}

      {/* ========================================================================= */}
      {/* MODE 2: HIIT / TABATA INTERVAL DISPLAY */}
      {/* ========================================================================= */}
      {activeMode === 'hiit' && (
        <>
          <View style={styles.timerDisplayCard}>
            <View
              style={[
                styles.timerDialOuter,
                {
                  borderColor:
                    hiitPhase === 'work'
                      ? COLORS.success
                      : hiitPhase === 'rest'
                      ? COLORS.accent
                      : hiitPhase === 'completed'
                      ? COLORS.warning
                      : COLORS.primary,
                },
              ]}
            >
              <View style={styles.timerDialInner}>
                <Text
                  style={[
                    styles.timerTag,
                    {
                      color:
                        hiitPhase === 'work'
                          ? COLORS.success
                          : hiitPhase === 'rest'
                          ? COLORS.accent
                          : hiitPhase === 'completed'
                          ? COLORS.warning
                          : COLORS.primary,
                    },
                  ]}
                >
                  {hiitPhase === 'ready'
                    ? 'GET READY'
                    : hiitPhase === 'work'
                    ? '🔥 WORK HARD!'
                    : hiitPhase === 'rest'
                    ? '💧 REST'
                    : '🏆 COMPLETE!'}
                </Text>

                <Text style={styles.timerNumbers}>
                  {hiitPhase === 'completed' ? '00:00' : formatSecToMinSec(phaseTimeLeft)}
                </Text>

                <Text style={styles.timerTargetText}>
                  {hiitPhase === 'completed'
                    ? 'Great Workout Session!'
                    : `Round ${currentRound} of ${hiitTotalRounds}`}
                </Text>
              </View>
            </View>

            {/* Controls */}
            <View style={styles.controlsRow}>
              <TouchableOpacity style={styles.controlBtnSecondary} onPress={resetHiit}>
                <Ionicons name="refresh" size={22} color={COLORS.textPrimary} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.controlBtnMain, isHiitRunning && styles.controlBtnMainActive]}
                onPress={() => setIsHiitRunning(!isHiitRunning)}
                activeOpacity={0.8}
              >
                <Ionicons name={isHiitRunning ? 'pause' : 'play'} size={28} color="#000" />
              </TouchableOpacity>
            </View>
          </View>

          {/* HIIT Custom Configurator */}
          <View style={styles.presetsCard}>
            <Text style={styles.cardSectionTitle}>Customize Interval Routine</Text>

            <View style={styles.customConfigRow}>
              <View style={styles.configItem}>
                <Text style={styles.configLabel}>Work (s)</Text>
                <View style={styles.configCounter}>
                  <TouchableOpacity onPress={() => setHiitWorkSec((s) => Math.max(5, s - 5))}>
                    <Ionicons name="remove-circle-outline" size={22} color={COLORS.primary} />
                  </TouchableOpacity>
                  <Text style={styles.configValText}>{hiitWorkSec}s</Text>
                  <TouchableOpacity onPress={() => setHiitWorkSec((s) => s + 5)}>
                    <Ionicons name="add-circle-outline" size={22} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.configItem}>
                <Text style={styles.configLabel}>Rest (s)</Text>
                <View style={styles.configCounter}>
                  <TouchableOpacity onPress={() => setHiitRestSec((s) => Math.max(0, s - 5))}>
                    <Ionicons name="remove-circle-outline" size={22} color={COLORS.accent} />
                  </TouchableOpacity>
                  <Text style={styles.configValText}>{hiitRestSec}s</Text>
                  <TouchableOpacity onPress={() => setHiitRestSec((s) => s + 5)}>
                    <Ionicons name="add-circle-outline" size={22} color={COLORS.accent} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.configItem}>
                <Text style={styles.configLabel}>Rounds</Text>
                <View style={styles.configCounter}>
                  <TouchableOpacity onPress={() => setHiitTotalRounds((r) => Math.max(1, r - 1))}>
                    <Ionicons name="remove-circle-outline" size={22} color={COLORS.warning} />
                  </TouchableOpacity>
                  <Text style={styles.configValText}>{hiitTotalRounds}</Text>
                  <TouchableOpacity onPress={() => setHiitTotalRounds((r) => r + 1)}>
                    <Ionicons name="add-circle-outline" size={22} color={COLORS.warning} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Preset Templates */}
          <View style={styles.presetsCard}>
            <Text style={styles.cardSectionTitle}>Or Select HIIT Template</Text>
            <View style={styles.hiitProtocols}>
              {hiitTemplates.map((tmpl, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.protocolCard}
                  onPress={() => applyHiitTemplate(tmpl)}
                >
                  <View style={styles.protocolLeft}>
                    <Ionicons name={tmpl.icon} size={20} color={COLORS.primary} />
                    <View>
                      <Text style={styles.protocolTitle}>{tmpl.name}</Text>
                      <Text style={styles.protocolSub}>
                        {tmpl.work}s Work / {tmpl.rest}s Rest • {tmpl.rounds} Rounds
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="play-circle-outline" size={22} color={COLORS.primary} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </>
      )}

      {/* ========================================================================= */}
      {/* MODE 3: STOPWATCH & LAP LOGGER */}
      {/* ========================================================================= */}
      {activeMode === 'stopwatch' && (
        <>
          <View style={styles.timerDisplayCard}>
            <View style={[styles.timerDialOuter, { borderColor: isSwRunning ? COLORS.success : COLORS.surfaceBorder }]}>
              <View style={styles.timerDialInner}>
                <Text style={styles.timerTag}>STOPWATCH</Text>
                <Text style={styles.timerNumbers}>{formatStopwatch(swTimeMs)}</Text>
                <Text style={styles.timerTargetText}>{laps.length} Laps Recorded</Text>
              </View>
            </View>

            {/* Controls: Reset, Play/Pause, Lap */}
            <View style={styles.controlsRow}>
              <TouchableOpacity style={styles.controlBtnSecondary} onPress={resetStopwatch}>
                <Ionicons name="refresh" size={22} color={COLORS.textPrimary} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.controlBtnMain, isSwRunning && styles.controlBtnMainActive]}
                onPress={() => setIsSwRunning(!isSwRunning)}
                activeOpacity={0.8}
              >
                <Ionicons name={isSwRunning ? 'pause' : 'play'} size={28} color="#000" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.controlBtnSecondary} onPress={addLap}>
                <Ionicons name="flag-outline" size={22} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Lap Splits History Table */}
          <View style={styles.presetsCard}>
            <Text style={styles.cardSectionTitle}>Lap Splits ({laps.length})</Text>

            {laps.length === 0 ? (
              <Text style={styles.noLapsText}>Tap the flag icon while running to log split times.</Text>
            ) : (
              laps.map((lap) => (
                <View key={lap.id} style={styles.lapRow}>
                  <Text style={styles.lapNumText}>Lap {lap.lapNum}</Text>
                  <Text style={styles.lapSplitText}>Split: {lap.split}</Text>
                  <Text style={styles.lapTotalText}>Total: {lap.total}</Text>
                </View>
              ))
            )}
          </View>
        </>
      )}

      {/* AUDIO & HAPTICS SETTINGS */}
      <View style={styles.settingsCard}>
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Ionicons name="notifications" size={18} color={COLORS.primary} />
            <Text style={styles.settingText}>Audio Alerts on Rest/Interval Change</Text>
          </View>
          <TouchableOpacity onPress={() => setSoundEnabled(!soundEnabled)}>
            <Ionicons
              name={soundEnabled ? 'toggle' : 'toggle-outline'}
              size={28}
              color={soundEnabled ? COLORS.primary : COLORS.textMuted}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Ionicons name="phone-portrait" size={18} color={COLORS.secondary} />
            <Text style={styles.settingText}>Haptic Countdown Vibrations</Text>
          </View>
          <TouchableOpacity onPress={() => setHapticsEnabled(!hapticsEnabled)}>
            <Ionicons
              name={hapticsEnabled ? 'toggle' : 'toggle-outline'}
              size={28}
              color={hapticsEnabled ? COLORS.secondary : COLORS.textMuted}
            />
          </TouchableOpacity>
        </View>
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
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    padding: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  modeTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
  },
  activeModeTab: {
    backgroundColor: COLORS.primary,
  },
  modeTabText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  activeModeTabText: {
    color: '#000',
  },
  timerDisplayCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  timerDialOuter: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 6,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  timerDialInner: {
    width: 196,
    height: 196,
    borderRadius: 98,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  timerTag: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  timerNumbers: {
    fontSize: 38,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginVertical: 4,
  },
  timerTargetText: {
    fontSize: 11,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  adjustRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  adjustBtn: {
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  adjustBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  controlBtnSecondary: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  controlBtnMain: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlBtnMainActive: {
    backgroundColor: COLORS.accent,
  },
  presetsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  cardSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  presetButton: {
    width: '22%',
    backgroundColor: COLORS.surfaceLight,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  activePresetButton: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(0, 242, 254, 0.15)',
  },
  presetText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  activePresetText: {
    color: COLORS.primary,
  },
  customConfigRow: {
    flexDirection: 'row',
    gap: 10,
  },
  configItem: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
  },
  configLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  configCounter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  configValText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  hiitProtocols: {
    gap: 10,
  },
  protocolCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  protocolLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  protocolTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  protocolSub: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  noLapsText: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
    paddingVertical: 10,
  },
  lapRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceBorder,
  },
  lapNumText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  lapSplitText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  lapTotalText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  settingsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    gap: 14,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  settingText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
});
