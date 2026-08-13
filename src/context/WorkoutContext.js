import React, { createContext, useState, useEffect, useContext } from 'react';

const WorkoutContext = createContext();

export function WorkoutProvider({ children }) {
  // History state
  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [workoutTitle, setWorkoutTitle] = useState('Custom Workout');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [exercises, setExercises] = useState([]);
  const [isTimerPaused, setIsTimerPaused] = useState(false);

  // Body Measurements State
  const [bodyMeasurements, setBodyMeasurements] = useState([
    { id: 'm1', date: 'Aug 10, 2026', weight: 78.5, bodyFat: 14.2, waist: 82, chest: 104, arms: 38, delta: '-0.5 kg' },
    { id: 'm2', date: 'Aug 03, 2026', weight: 79.0, bodyFat: 14.6, waist: 83, chest: 104, arms: 38, delta: '-0.8 kg' },
    { id: 'm3', date: 'Jul 27, 2026', weight: 79.8, bodyFat: 15.0, waist: 84, chest: 103, arms: 37.5, delta: '-1.0 kg' },
  ]);

  // Progress Photos State
  const [progressPhotos, setProgressPhotos] = useState([
    {
      id: 'p1',
      date: 'Aug 10, 2026',
      tag: 'Week 4 - Current',
      uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      note: 'Noticeable abdominal definition and chest vascularity',
    },
    {
      id: 'p2',
      date: 'Jul 27, 2026',
      tag: 'Week 2 - Midway',
      uri: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&auto=format&fit=crop&q=80',
      note: 'Deltoid striations showing under lighting',
    },
    {
      id: 'p3',
      date: 'Jul 13, 2026',
      tag: 'Day 1 - Baseline',
      uri: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop&q=80',
      note: 'Baseline starting photo before cutting phase',
    },
  ]);

  // Live timer tick effect
  useEffect(() => {
    let interval = null;
    if (isSessionActive && !isTimerPaused) {
      interval = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isSessionActive, isTimerPaused]);

  // Start a new workout
  const startWorkout = (title = 'Custom Workout', initialExercises = []) => {
    setWorkoutTitle(title);
    setElapsedSeconds(0);
    setIsTimerPaused(false);
    
    if (initialExercises && initialExercises.length > 0) {
      setExercises(initialExercises);
    } else {
      setExercises([
        {
          id: 'ex_' + Date.now() + '_1',
          name: 'Barbell Bench Press',
          target: 'Chest',
          sets: [
            { id: 'set_1', setNum: 1, weight: '60', reps: '10', completed: false },
            { id: 'set_2', setNum: 2, weight: '70', reps: '8', completed: false },
            { id: 'set_3', setNum: 3, weight: '80', reps: '6', completed: false },
          ],
        },
      ]);
    }
    setIsSessionActive(true);
  };

  // Add exercise to active session
  const addExercise = (exerciseName, target = 'General') => {
    const newEx = {
      id: 'ex_' + Date.now(),
      name: exerciseName,
      target: target,
      sets: [
        { id: 's_' + Date.now() + '_1', setNum: 1, weight: '20', reps: '10', completed: false },
      ],
    };
    setExercises((prev) => [...prev, newEx]);
  };

  // Remove exercise from active session
  const removeExercise = (exerciseId) => {
    setExercises((prev) => prev.filter((ex) => ex.id !== exerciseId));
  };

  // Add a set to an exercise
  const addSet = (exerciseId) => {
    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id === exerciseId) {
          const nextSetNum = ex.sets.length + 1;
          const lastSet = ex.sets[ex.sets.length - 1];
          const newSet = {
            id: 's_' + Date.now() + '_' + nextSetNum,
            setNum: nextSetNum,
            weight: lastSet ? lastSet.weight : '20',
            reps: lastSet ? lastSet.reps : '10',
            completed: false,
          };
          return { ...ex, sets: [...ex.sets, newSet] };
        }
        return ex;
      })
    );
  };

  // Update set details (weight, reps)
  const updateSet = (exerciseId, setId, field, value) => {
    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id === exerciseId) {
          return {
            ...ex,
            sets: ex.sets.map((s) => (s.id === setId ? { ...s, [field]: value } : s)),
          };
        }
        return ex;
      })
    );
  };

  // Toggle set completion
  const toggleSetComplete = (exerciseId, setId) => {
    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id === exerciseId) {
          return {
            ...ex,
            sets: ex.sets.map((s) => (s.id === setId ? { ...s, completed: !s.completed } : s)),
          };
        }
        return ex;
      })
    );
  };

  // Delete a set from an exercise
  const deleteSet = (exerciseId, setId) => {
    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id === exerciseId) {
          const filteredSets = ex.sets.filter((s) => s.id !== setId);
          const reindexedSets = filteredSets.map((s, idx) => ({ ...s, setNum: idx + 1 }));
          return { ...ex, sets: reindexedSets };
        }
        return ex;
      })
    );
  };

  // Calculate live volume
  const getLiveVolume = () => {
    let totalVol = 0;
    exercises.forEach((ex) => {
      ex.sets.forEach((s) => {
        if (s.completed) {
          const w = parseFloat(s.weight) || 0;
          const r = parseInt(s.reps, 10) || 0;
          totalVol += w * r;
        }
      });
    });
    return totalVol;
  };

  // Get total completed sets count
  const getCompletedSetsCount = () => {
    let count = 0;
    exercises.forEach((ex) => {
      ex.sets.forEach((s) => {
        if (s.completed) count++;
      });
    });
    return count;
  };

  // Finish and save current workout
  const finishWorkout = () => {
    const mins = Math.max(1, Math.round(elapsedSeconds / 60));
    const volume = getLiveVolume();
    const estCalories = Math.round(mins * 9.5);

    const completedExercises = exercises.map((ex) => {
      const completedSets = ex.sets.filter((s) => s.completed);
      const best = completedSets.reduce(
        (max, s) => {
          const val = (parseFloat(s.weight) || 0) * (parseInt(s.reps, 10) || 0);
          return val > max.val ? { s, val } : max;
        },
        { s: completedSets[0] || ex.sets[0], val: 0 }
      );

      const bestText = best.s
        ? `${best.s.weight} kg × ${best.s.reps} reps`
        : '0 kg × 0 reps';

      return {
        name: ex.name,
        bestSet: bestText,
        setsCount: ex.sets.length,
        weightNum: best.s ? parseFloat(best.s.weight) || 0 : 0,
      };
    });

    const prs = [];
    completedExercises.forEach(e => {
      if (e.weightNum >= 100) {
        prs.push(`${e.name} ${e.bestSet}`);
      }
    });

    const newLog = {
      id: 'h_' + Date.now(),
      title: workoutTitle,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      duration: `${mins} min`,
      numericVolume: volume,
      totalVolume: `${volume.toLocaleString()} kg`,
      calories: `${estCalories} kcal`,
      prs: prs,
      exercises: completedExercises,
    };

    setWorkoutHistory((prev) => [newLog, ...prev]);
    setIsSessionActive(false);
    setElapsedSeconds(0);
    setExercises([]);
  };

  // Cancel current workout
  const cancelWorkout = () => {
    setIsSessionActive(false);
    setElapsedSeconds(0);
    setExercises([]);
  };

  // Clear all workout history
  const clearWorkoutHistory = () => {
    setWorkoutHistory([]);
  };

  // Add Body Measurement Entry
  const addBodyMeasurement = (data) => {
    const prevWeight = bodyMeasurements[0] ? bodyMeasurements[0].weight : data.weight;
    const diff = (data.weight - prevWeight).toFixed(1);
    const deltaStr = diff > 0 ? `+${diff} kg` : `${diff} kg`;

    const newEntry = {
      id: 'm_' + Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      weight: parseFloat(data.weight) || 78.5,
      bodyFat: parseFloat(data.bodyFat) || 14.2,
      waist: parseFloat(data.waist) || 82,
      chest: parseFloat(data.chest) || 104,
      arms: parseFloat(data.arms) || 38,
      delta: deltaStr,
    };

    setBodyMeasurements((prev) => [newEntry, ...prev]);
  };

  // Add Progress Photo Entry
  const addProgressPhoto = (photoObj) => {
    const newPhoto = {
      id: 'p_' + Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      tag: photoObj.tag || 'Progress Entry',
      uri: photoObj.uri || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      note: photoObj.note || 'New progress snapshot logged',
    };
    setProgressPhotos((prev) => [newPhoto, ...prev]);
  };

  return (
    <WorkoutContext.Provider
      value={{
        workoutHistory,
        isSessionActive,
        workoutTitle,
        elapsedSeconds,
        exercises,
        isTimerPaused,
        bodyMeasurements,
        progressPhotos,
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
        clearWorkoutHistory,
        addBodyMeasurement,
        addProgressPhoto,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
}

export function useWorkout() {
  return useContext(WorkoutContext);
}
