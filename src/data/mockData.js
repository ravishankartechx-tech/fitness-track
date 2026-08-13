export const USER_PROFILE = {
  name: 'Alex Rivera',
  level: 'Pro Athlete',
  streakDays: 14,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  weeklyTargetWorkouts: 5,
  completedThisWeek: 4,
  totalVolumeKg: 14250,
  caloriesBurned: 3450,
  activeMinutes: 285
};

export const DASHBOARD_WIDGETS_DATA = {
  activeWorkout: {
    title: 'Push Power & Hypertrophy',
    status: 'In Progress',
    progress: 0.65,
    elapsedMinutes: 38,
    estimatedMinutes: 55,
    completedSets: 12,
    totalSets: 18,
    currentExercise: 'Incline Dumbbell Press',
    nextExercise: 'Cable Chest Flyes',
    currentVolume: '4,850 kg'
  },
  weeklySummary: {
    days: [
      { day: 'Mon', volume: 3200, calories: 520, status: 'completed' },
      { day: 'Tue', volume: 2800, calories: 480, status: 'completed' },
      { day: 'Wed', volume: 0, calories: 150, status: 'rest' },
      { day: 'Thu', volume: 4150, calories: 610, status: 'completed' },
      { day: 'Fri', volume: 4100, calories: 590, status: 'completed' },
      { day: 'Sat', volume: 0, calories: 0, status: 'planned' },
      { day: 'Sun', volume: 0, calories: 0, status: 'planned' }
    ]
  },
  recentHistory: {
    title: 'Leg Day & Calves Annihilation',
    date: 'Yesterday, 6:30 PM',
    duration: '52 min',
    calories: '540 kcal',
    prsAchieved: 2,
    exercisesCount: 6,
    totalVolume: '5,200 kg'
  },
  restTimer: {
    activeTimer: '01:30',
    mode: 'Rest Countdown',
    recommendedRest: '90 Sec',
    targetExercise: 'Barbell Back Squat',
    presets: [30, 60, 90, 120, 180]
  },
  librarySpotlight: {
    totalExercises: 240,
    featuredCategory: 'Chest & Triceps',
    recommended: [
      { id: 'ex_1', name: 'Barbell Bench Press', muscle: 'Chest', difficulty: 'Intermediate', rating: 4.9 },
      { id: 'ex_2', name: 'Incline Dumbbell Flyes', muscle: 'Upper Chest', difficulty: 'Beginner', rating: 4.8 },
      { id: 'ex_3', name: 'Triceps Rope Pushdown', muscle: 'Triceps', difficulty: 'Beginner', rating: 4.7 }
    ]
  }
};

// ============================================================================
// WORKOUT PRESET TEMPLATES — comprehensive, curated routines
// ============================================================================
const ts = () => Date.now() + Math.floor(Math.random() * 100000);

export const WORKOUT_PRESETS = [
  // ---------- PUSH ----------
  {
    id: 'preset_push',
    name: 'Push Power & Chest',
    category: 'Push / Pull / Legs',
    difficulty: 'Intermediate',
    estimatedTime: '55 min',
    icon: 'barbell',
    color: '#00F2FE',
    muscles: ['Chest', 'Shoulders', 'Triceps'],
    description: 'Compound pressing movements followed by isolation work for chest, delts & triceps.',
    exercises: [
      {
        name: 'Barbell Bench Press',
        target: 'Chest',
        sets: [
          { weight: '80', reps: '10' },
          { weight: '85', reps: '8' },
          { weight: '90', reps: '6' },
          { weight: '95', reps: '5' },
        ],
      },
      {
        name: 'Incline Dumbbell Press',
        target: 'Upper Chest',
        sets: [
          { weight: '32', reps: '10' },
          { weight: '34', reps: '8' },
          { weight: '36', reps: '8' },
        ],
      },
      {
        name: 'Standing Cable Flyes',
        target: 'Inner Chest',
        sets: [
          { weight: '18', reps: '12' },
          { weight: '20', reps: '12' },
          { weight: '22', reps: '10' },
        ],
      },
      {
        name: 'Overhead Tricep Extension',
        target: 'Triceps',
        sets: [
          { weight: '25', reps: '12' },
          { weight: '28', reps: '10' },
          { weight: '30', reps: '8' },
        ],
      },
      {
        name: 'Lateral Raises',
        target: 'Shoulders',
        sets: [
          { weight: '12', reps: '15' },
          { weight: '14', reps: '12' },
          { weight: '14', reps: '12' },
        ],
      },
    ],
  },

  // ---------- PULL ----------
  {
    id: 'preset_pull',
    name: 'Pull & Back Builder',
    category: 'Push / Pull / Legs',
    difficulty: 'Intermediate',
    estimatedTime: '60 min',
    icon: 'fitness',
    color: '#8A2BE2',
    muscles: ['Back', 'Biceps', 'Rear Delts'],
    description: 'Heavy pulling compounds plus bicep and rear delt isolations for a thick back.',
    exercises: [
      {
        name: 'Barbell Deadlift',
        target: 'Back / Hamstrings',
        sets: [
          { weight: '120', reps: '6' },
          { weight: '130', reps: '5' },
          { weight: '140', reps: '4' },
          { weight: '150', reps: '3' },
        ],
      },
      {
        name: 'Lat Pulldown',
        target: 'Lats',
        sets: [
          { weight: '65', reps: '10' },
          { weight: '70', reps: '8' },
          { weight: '75', reps: '8' },
        ],
      },
      {
        name: 'Seated Cable Row',
        target: 'Mid Back',
        sets: [
          { weight: '60', reps: '10' },
          { weight: '65', reps: '10' },
          { weight: '70', reps: '8' },
        ],
      },
      {
        name: 'Face Pulls',
        target: 'Rear Delts',
        sets: [
          { weight: '20', reps: '15' },
          { weight: '22', reps: '15' },
          { weight: '25', reps: '12' },
        ],
      },
      {
        name: 'Barbell Bicep Curl',
        target: 'Biceps',
        sets: [
          { weight: '30', reps: '10' },
          { weight: '35', reps: '8' },
          { weight: '35', reps: '8' },
        ],
      },
    ],
  },

  // ---------- LEGS ----------
  {
    id: 'preset_legs',
    name: 'Legs & Glute Destroyer',
    category: 'Push / Pull / Legs',
    difficulty: 'Advanced',
    estimatedTime: '65 min',
    icon: 'walk',
    color: '#00E676',
    muscles: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
    description: 'Squat-focused lower body session with accessory work for complete leg development.',
    exercises: [
      {
        name: 'Barbell Back Squat',
        target: 'Quads / Glutes',
        sets: [
          { weight: '100', reps: '8' },
          { weight: '110', reps: '6' },
          { weight: '120', reps: '5' },
          { weight: '130', reps: '4' },
        ],
      },
      {
        name: 'Romanian Deadlift',
        target: 'Hamstrings',
        sets: [
          { weight: '80', reps: '10' },
          { weight: '90', reps: '8' },
          { weight: '100', reps: '8' },
        ],
      },
      {
        name: 'Leg Press',
        target: 'Quads',
        sets: [
          { weight: '200', reps: '12' },
          { weight: '220', reps: '10' },
          { weight: '240', reps: '8' },
        ],
      },
      {
        name: 'Walking Lunges',
        target: 'Glutes / Quads',
        sets: [
          { weight: '20', reps: '12' },
          { weight: '24', reps: '10' },
          { weight: '24', reps: '10' },
        ],
      },
      {
        name: 'Seated Calf Raises',
        target: 'Calves',
        sets: [
          { weight: '50', reps: '15' },
          { weight: '55', reps: '12' },
          { weight: '60', reps: '12' },
        ],
      },
    ],
  },

  // ---------- UPPER BODY ----------
  {
    id: 'preset_upper',
    name: 'Upper Body Powerhouse',
    category: 'Upper / Lower Split',
    difficulty: 'Intermediate',
    estimatedTime: '50 min',
    icon: 'body',
    color: '#FF5E62',
    muscles: ['Chest', 'Back', 'Shoulders', 'Arms'],
    description: 'Balanced upper body session hitting all major pushing and pulling muscle groups.',
    exercises: [
      {
        name: 'Barbell Bench Press',
        target: 'Chest',
        sets: [
          { weight: '75', reps: '10' },
          { weight: '80', reps: '8' },
          { weight: '85', reps: '6' },
        ],
      },
      {
        name: 'Bent-Over Barbell Row',
        target: 'Back',
        sets: [
          { weight: '70', reps: '10' },
          { weight: '75', reps: '8' },
          { weight: '80', reps: '8' },
        ],
      },
      {
        name: 'Overhead Military Press',
        target: 'Shoulders',
        sets: [
          { weight: '45', reps: '10' },
          { weight: '50', reps: '8' },
          { weight: '55', reps: '6' },
        ],
      },
      {
        name: 'Dumbbell Bicep Curl',
        target: 'Biceps',
        sets: [
          { weight: '14', reps: '12' },
          { weight: '16', reps: '10' },
        ],
      },
      {
        name: 'Tricep Rope Pushdown',
        target: 'Triceps',
        sets: [
          { weight: '25', reps: '12' },
          { weight: '28', reps: '10' },
        ],
      },
    ],
  },

  // ---------- FULL BODY ----------
  {
    id: 'preset_fullbody',
    name: 'Full Body Blitz',
    category: 'Full Body',
    difficulty: 'Beginner',
    estimatedTime: '45 min',
    icon: 'flash',
    color: '#FFD700',
    muscles: ['Full Body'],
    description: 'Efficient full-body compound workout ideal for beginners or time-crunched sessions.',
    exercises: [
      {
        name: 'Barbell Back Squat',
        target: 'Quads / Glutes',
        sets: [
          { weight: '60', reps: '10' },
          { weight: '70', reps: '8' },
          { weight: '80', reps: '6' },
        ],
      },
      {
        name: 'Barbell Bench Press',
        target: 'Chest',
        sets: [
          { weight: '50', reps: '10' },
          { weight: '60', reps: '8' },
          { weight: '65', reps: '6' },
        ],
      },
      {
        name: 'Bent-Over Barbell Row',
        target: 'Back',
        sets: [
          { weight: '50', reps: '10' },
          { weight: '55', reps: '8' },
          { weight: '60', reps: '8' },
        ],
      },
      {
        name: 'Overhead Military Press',
        target: 'Shoulders',
        sets: [
          { weight: '30', reps: '10' },
          { weight: '35', reps: '8' },
        ],
      },
      {
        name: 'Plank Hold',
        target: 'Core',
        sets: [
          { weight: '0', reps: '60' },
          { weight: '0', reps: '45' },
        ],
      },
    ],
  },

  // ---------- STRENGTH ----------
  {
    id: 'preset_strength',
    name: 'Strength: Big 3 Focus',
    category: 'Powerlifting',
    difficulty: 'Advanced',
    estimatedTime: '70 min',
    icon: 'trophy',
    color: '#E040FB',
    muscles: ['Chest', 'Back', 'Legs'],
    description: 'Squat, bench, deadlift focused session with heavy loads and low reps for max strength.',
    exercises: [
      {
        name: 'Barbell Back Squat',
        target: 'Quads / Glutes',
        sets: [
          { weight: '120', reps: '5' },
          { weight: '130', reps: '3' },
          { weight: '140', reps: '2' },
          { weight: '145', reps: '1' },
          { weight: '130', reps: '3' },
        ],
      },
      {
        name: 'Barbell Bench Press',
        target: 'Chest / Triceps',
        sets: [
          { weight: '90', reps: '5' },
          { weight: '100', reps: '3' },
          { weight: '105', reps: '2' },
          { weight: '110', reps: '1' },
          { weight: '100', reps: '3' },
        ],
      },
      {
        name: 'Barbell Deadlift',
        target: 'Back / Posterior Chain',
        sets: [
          { weight: '140', reps: '5' },
          { weight: '155', reps: '3' },
          { weight: '165', reps: '2' },
          { weight: '175', reps: '1' },
        ],
      },
    ],
  },

  // ---------- HIIT CIRCUIT ----------
  {
    id: 'preset_hiit',
    name: 'HIIT Burn Circuit',
    category: 'HIIT / Cardio',
    difficulty: 'Intermediate',
    estimatedTime: '30 min',
    icon: 'flame',
    color: '#FF6D00',
    muscles: ['Full Body', 'Cardio'],
    description: 'High-intensity circuit with minimal rest for maximum calorie burn and conditioning.',
    exercises: [
      {
        name: 'Burpees',
        target: 'Full Body',
        sets: [
          { weight: '0', reps: '15' },
          { weight: '0', reps: '12' },
          { weight: '0', reps: '10' },
        ],
      },
      {
        name: 'Kettlebell Swings',
        target: 'Posterior Chain',
        sets: [
          { weight: '16', reps: '20' },
          { weight: '20', reps: '15' },
          { weight: '20', reps: '15' },
        ],
      },
      {
        name: 'Box Jumps',
        target: 'Legs / Explosive',
        sets: [
          { weight: '0', reps: '12' },
          { weight: '0', reps: '10' },
          { weight: '0', reps: '10' },
        ],
      },
      {
        name: 'Battle Ropes',
        target: 'Arms / Cardio',
        sets: [
          { weight: '0', reps: '30' },
          { weight: '0', reps: '30' },
        ],
      },
      {
        name: 'Mountain Climbers',
        target: 'Core / Cardio',
        sets: [
          { weight: '0', reps: '30' },
          { weight: '0', reps: '25' },
        ],
      },
    ],
  },

  // ---------- CORE & ABS ----------
  {
    id: 'preset_core',
    name: 'Core & Ab Sculptor',
    category: 'Core / Functional',
    difficulty: 'Beginner',
    estimatedTime: '25 min',
    icon: 'diamond',
    color: '#26C6DA',
    muscles: ['Core', 'Obliques', 'Lower Back'],
    description: 'Targeted core session for abdominal definition and midline stability.',
    exercises: [
      {
        name: 'Hanging Leg Raises',
        target: 'Lower Abs',
        sets: [
          { weight: '0', reps: '15' },
          { weight: '0', reps: '12' },
          { weight: '0', reps: '12' },
        ],
      },
      {
        name: 'Cable Woodchoppers',
        target: 'Obliques',
        sets: [
          { weight: '15', reps: '12' },
          { weight: '18', reps: '10' },
          { weight: '18', reps: '10' },
        ],
      },
      {
        name: 'Ab Wheel Rollout',
        target: 'Core',
        sets: [
          { weight: '0', reps: '10' },
          { weight: '0', reps: '8' },
          { weight: '0', reps: '8' },
        ],
      },
      {
        name: 'Plank Hold',
        target: 'Core / Stability',
        sets: [
          { weight: '0', reps: '60' },
          { weight: '0', reps: '45' },
          { weight: '0', reps: '45' },
        ],
      },
    ],
  },
];

// Keep legacy export for backward compatibility
export const TRACK_ROUTINES = WORKOUT_PRESETS.slice(0, 3).map((p) => ({
  id: p.id,
  name: p.name,
  category: p.category,
  estimatedTime: p.estimatedTime,
  exercisesCount: p.exercises.length,
  exercises: [],
}));

export const WORKOUT_HISTORY_DATA = [
  {
    id: 'h1',
    title: 'Leg Day & Calves Annihilation',
    date: 'Aug 09, 2026',
    time: '06:30 PM',
    duration: '52 min',
    totalVolume: '5,200 kg',
    calories: '540 kcal',
    prs: ['Squat 140kg x 5', 'Leg Press 280kg x 8'],
    exercises: [
      { name: 'Barbell Back Squat', bestSet: '140 kg × 5 reps', setsCount: 4 },
      { name: 'Romanian Deadlift', bestSet: '110 kg × 8 reps', setsCount: 3 },
      { name: 'Leg Press', bestSet: '280 kg × 8 reps', setsCount: 4 },
      { name: 'Seated Calf Raises', bestSet: '60 kg × 15 reps', setsCount: 4 }
    ]
  },
  {
    id: 'h2',
    title: 'Pull & Back Thickening',
    date: 'Aug 08, 2026',
    time: '07:15 AM',
    duration: '48 min',
    totalVolume: '4,650 kg',
    calories: '490 kcal',
    prs: ['Lat Pulldown 85kg x 8'],
    exercises: [
      { name: 'Deadlift', bestSet: '160 kg × 4 reps', setsCount: 4 },
      { name: 'Lat Pulldown', bestSet: '85 kg × 8 reps', setsCount: 4 },
      { name: 'Seated Cable Row', bestSet: '75 kg × 10 reps', setsCount: 3 }
    ]
  },
  {
    id: 'h3',
    title: 'Shoulders & Arms Pump',
    date: 'Aug 06, 2026',
    time: '05:45 PM',
    duration: '45 min',
    totalVolume: '3,800 kg',
    calories: '420 kcal',
    prs: [],
    exercises: [
      { name: 'Overhead Military Press', bestSet: '65 kg × 6 reps', setsCount: 4 },
      { name: 'Lateral Raises', bestSet: '14 kg × 12 reps', setsCount: 4 },
      { name: 'Barbell Bicep Curl', bestSet: '40 kg × 8 reps', setsCount: 3 }
    ]
  }
];

export const PERSONAL_RECORDS = [
  { exercise: 'Barbell Deadlift', weight: '160 kg', reps: '4 reps', date: 'Aug 08, 2026', icon: 'trophy' },
  { exercise: 'Barbell Back Squat', weight: '140 kg', reps: '5 reps', date: 'Aug 09, 2026', icon: 'award' },
  { exercise: 'Barbell Bench Press', weight: '100 kg', reps: '5 reps', date: 'Jul 28, 2026', icon: 'zap' },
  { exercise: 'Overhead Press', weight: '65 kg', reps: '6 reps', date: 'Aug 06, 2026', icon: 'star' }
];

import { COMPREHENSIVE_EXERCISE_LIBRARY } from './exerciseData';

export const EXERCISE_LIBRARY = COMPREHENSIVE_EXERCISE_LIBRARY;
