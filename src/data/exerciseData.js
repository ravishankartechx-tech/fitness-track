export const TRAINING_PROGRAMS = [
  'All Programs',
  'Hypertrophy',
  'Strength & Powerlifting',
  'Calisthenics',
  'HIIT & Cardio',
  'Functional Core',
];

export const MUSCLE_GROUPS = [
  'All Muscles',
  'Chest',
  'Back',
  'Legs',
  'Shoulders',
  'Arms',
  'Core',
  'Cardio',
];

export const COMPREHENSIVE_EXERCISE_LIBRARY = [
  // ==========================================
  // CHEST EXERCISES
  // ==========================================
  {
    id: 'ex_bench_press',
    name: 'Barbell Bench Press',
    category: 'Chest',
    program: 'Strength & Powerlifting',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    primaryMuscle: 'Pectoralis Major',
    secondaryMuscles: ['Triceps Brachii', 'Anterior Deltoids'],
    benefits: [
      'Gold standard upper body pushing exercise for raw bench power',
      'Stimulates high motor-unit recruitment in total chest muscle fibers',
      'Strengthens shoulder girdle and bone density under heavy loads'
    ],
    instructions: [
      'Lie flat on bench with feet planted firm on floor.',
      'Grip the barbell slightly wider than shoulder-width.',
      'Unrack bar, inhale deeply, and pull shoulders down and back into bench.',
      'Lower bar with control until touching mid-chest (sternum).',
      'Drive feet into floor and press bar explosively back to starting position.'
    ],
    proTips: [
      'Keep elbows tucked at roughly 45 degrees to avoid shoulder impingement.',
      'Never bounce the bar off your chest at heavy weights.'
    ],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_incline_db_press',
    name: 'Incline Dumbbell Press',
    category: 'Chest',
    program: 'Hypertrophy',
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    primaryMuscle: 'Upper Pectoralis (Clavicular Head)',
    secondaryMuscles: ['Front Deltoids', 'Triceps'],
    benefits: [
      'Isolates upper chest for full 3D chest aesthetic density',
      'Allows natural wrist rotation and greater range of motion than barbells',
      'Corrects left-to-right strength imbalances'
    ],
    instructions: [
      'Set incline bench angle between 30 and 45 degrees.',
      'Kick dumbbells up with knees into starting position above shoulders.',
      'Lower dumbbells slowly until thumbs align with upper chest level.',
      'Press dumbbells up and slightly inward without clacking them at the top.'
    ],
    proTips: [
      'Do not set incline too steep (above 45° shifts load to shoulders).',
      'Squeeze chest hard for 1 second at full lock.'
    ],
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_cable_flyes',
    name: 'Standing Cable Crossover',
    category: 'Chest',
    program: 'Hypertrophy',
    equipment: 'Cable Machine',
    difficulty: 'Beginner',
    primaryMuscle: 'Inner Pectoralis',
    secondaryMuscles: ['Anterior Deltoids'],
    benefits: [
      'Maintains continuous tension on chest fibers throughout full arc of motion',
      'Provides peak contraction at inner chest squeeze',
      'Low joint stress on wrists and elbows'
    ],
    instructions: [
      'Set pulleys at upper height. Grab handles and step forward into staggered stance.',
      'Keep slight bend in elbows and brace core.',
      'Bring handles down and together in front of waist, crossing hands slightly.',
      'Slowly return to full stretch position feeling chest open.'
    ],
    proTips: [
      'Focus on hugging a wide barrel rather than pressing forward.',
      'Control the eccentric negative phase for 3 seconds.'
    ],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_chest_dips',
    name: 'Chest Dips',
    category: 'Chest',
    program: 'Calisthenics',
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    primaryMuscle: 'Lower Pectoralis & Triceps',
    secondaryMuscles: ['Front Deltoids', 'Core'],
    benefits: [
      'High bodyweight overload exercise for lower chest shelf',
      'Builds functional pressing power and core stabilization',
      'Can be weighted with a dip belt as strength progresses'
    ],
    instructions: [
      'Grip parallel bars and lock out arms.',
      'Lean torso forward 30 degrees and flare elbows slightly out.',
      'Lower body until shoulders are below elbows.',
      'Push forcefully up to starting position while maintaining forward lean.'
    ],
    proTips: [
      'Leaning forward hits chest; upright stance shifts load to triceps.',
      'Do not go past shoulder flexibility limits to protect AC joint.'
    ],
    image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&auto=format&fit=crop&q=80'
  },

  // ==========================================
  // BACK EXERCISES
  // ==========================================
  {
    id: 'ex_deadlift',
    name: 'Barbell Conventional Deadlift',
    category: 'Back',
    program: 'Strength & Powerlifting',
    equipment: 'Barbell',
    difficulty: 'Advanced',
    primaryMuscle: 'Erector Spinae & Latissimus Dorsi',
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Trapezius', 'Forearms'],
    benefits: [
      'The ultimate total-body strength builder for posterior chain power',
      'Increases spinal erect strength, grip strength, and core rigidity',
      'Stimulates high growth hormone & testosterone response'
    ],
    instructions: [
      'Stand over bar with feet hip-width, shin 1 inch from bar.',
      'Bend at hips and grip bar just outside knees with overhand grip.',
      'Lower hips, chest up, pull shoulder blades back to wedge lats tight.',
      'Drive feet through floor, extending hips and knees simultaneously.',
      'Lock out hips at top without hyperextending lower back.'
    ],
    proTips: [
      'Drag the bar up against your shins and thighs throughout lift.',
      'Never round your lower back under heavy loads.'
    ],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_lat_pulldown',
    name: 'Wide-Grip Lat Pulldown',
    category: 'Back',
    program: 'Hypertrophy',
    equipment: 'Cable Machine',
    difficulty: 'Beginner',
    primaryMuscle: 'Latissimus Dorsi (V-Taper)',
    secondaryMuscles: ['Biceps', 'Rhomboids', 'Rear Delts'],
    benefits: [
      'Builds upper back width for iconic V-Taper silhouette',
      'Safely targets lats with adjustable resistance',
      'Enhances pull-up strength and shoulder health'
    ],
    instructions: [
      'Grip bar wide overhand and sit under thigh pads.',
      'Lean slightly back (15 degrees) and pull bar down to upper chest.',
      'Drive elbows down toward hip pockets while squeezing lats.',
      'Control bar on return stretch without shrugging shoulders.'
    ],
    proTips: [
      'Pull with your elbows, not your hands or biceps.',
      'Avoid swinging torso backward to jerk heavy weight.'
    ],
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_barbell_row',
    name: 'Bent-Over Barbell Row',
    category: 'Back',
    program: 'Hypertrophy',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    primaryMuscle: 'Rhomboids & Middle Trapezius',
    secondaryMuscles: ['Lats', 'Biceps', 'Lower Back'],
    benefits: [
      'Develops thick mid-back muscularity and spinal posture',
      'Strengthens static hip hinge endurance',
      'Balances heavy pressing work to prevent hunching'
    ],
    instructions: [
      'Hinge at hips to 45 degree torso angle with knees slightly flexed.',
      'Grip bar shoulder-width overhand.',
      'Pull bar towards lower abdomen while driving elbows back.',
      'Squeeze shoulder blades together at top for 1 second before lowering.'
    ],
    proTips: [
      'Keep core braced and spine neutral throughout row.',
      'Use lifting straps if grip fails before back muscles fatigue.'
    ],
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_pullups',
    name: 'Overhand Pull-Ups',
    category: 'Back',
    program: 'Calisthenics',
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    primaryMuscle: 'Latissimus Dorsi & Upper Back',
    secondaryMuscles: ['Biceps Brachii', 'Core'],
    benefits: [
      'Gold standard bodyweight pulling exercise for vertical pull strength',
      'Enhances grip endurance and abdominal bracing',
      'Decompresses spine while strengthening lat attachments'
    ],
    instructions: [
      'Hang from bar with overhand grip wider than shoulders.',
      'Depress shoulder blades down before bending elbows.',
      'Pull chest up to touch or clear the bar with chin.',
      'Lower smoothly to full bottom dead-hang stretch.'
    ],
    proTips: [
      'Avoid kicking legs or swinging (kipping) for strict muscle building.',
      'Think about driving elbows into side ribs.'
    ],
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&auto=format&fit=crop&q=80'
  },

  // ==========================================
  // LEGS EXERCISES
  // ==========================================
  {
    id: 'ex_back_squat',
    name: 'Barbell Back Squat',
    category: 'Legs',
    program: 'Strength & Powerlifting',
    equipment: 'Barbell',
    difficulty: 'Advanced',
    primaryMuscle: 'Quadriceps & Gluteus Maximus',
    secondaryMuscles: ['Hamstrings', 'Calves', 'Core', 'Erector Spinae'],
    benefits: [
      'The King of exercises for leg mass, sprint power, and vertical jump',
      'Increases bone mineral density in hips and spine',
      'Builds mental resilience and core intra-abdominal pressure'
    ],
    instructions: [
      'Set bar high across traps. Unrack and step back into shoulder-width stance.',
      'Inhale deep into belly and brace core tight.',
      'Sit back and down, pushing knees outward inline with toes.',
      'Squat below parallel (hip crease below knee top).',
      'Drive through mid-foot to explode back up.'
    ],
    proTips: [
      'Keep heels glued to floor; do not let knees cave inward (valgus collapse).',
      'Use weightlifting shoes if ankle mobility limits depth.'
    ],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_romanian_deadlift',
    name: 'Barbell Romanian Deadlift (RDL)',
    category: 'Legs',
    program: 'Hypertrophy',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    primaryMuscle: 'Hamstrings & Glutes',
    secondaryMuscles: ['Lower Back', 'Forearms'],
    benefits: [
      'Directly targets hamstring loaded stretch for sprint speed and knee protection',
      'Sculpts glute-hamstring tie-in definition',
      'Teaches proper hip hinge mechanics for heavy deadlifting'
    ],
    instructions: [
      'Stand upright holding bar at thighs with soft knees.',
      'Push hips straight back while lowering bar along shins.',
      'Stop when feeling deep hamstring stretch (around mid-shin height).',
      'Drive hips forward and squeeze glutes hard to stand tall.'
    ],
    proTips: [
      'Do not bend knees like a conventional squat.',
      'Keep bar hugging legs throughout the entire movement.'
    ],
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_leg_press',
    name: '45-Degree Leg Press',
    category: 'Legs',
    program: 'Hypertrophy',
    equipment: 'Machine',
    difficulty: 'Beginner',
    primaryMuscle: 'Quadriceps',
    secondaryMuscles: ['Glutes', 'Adductors'],
    benefits: [
      'Safely overloads quadriceps without spinal axial loading',
      'Foot placement variations target specific quad sweeps or glutes',
      'Ideal for taking quad hypertrophy to absolute failure safely'
    ],
    instructions: [
      'Sit in machine with back flat against pad. Place feet shoulder-width on sled.',
      'Unlatch safety handles and lower sled until knees form 90 degree angle.',
      'Press sled up through mid-foot until legs are extended.'
    ],
    proTips: [
      'NEVER lock out knees forcefully at top.',
      'Do not allow lower back to peel off seat at bottom of press.'
    ],
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_bulgarian_split_squat',
    name: 'Bulgarian Split Squat',
    category: 'Legs',
    program: 'Functional Core',
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    primaryMuscle: 'Quadriceps & Gluteus Medius',
    secondaryMuscles: ['Hamstrings', 'Core Balance'],
    benefits: [
      'Fixes unilateral leg strength imbalances and hip instability',
      'Massive glute stretch and quad teardrop activation',
      'Improves balance and athletic agility'
    ],
    instructions: [
      'Place rear foot flat on bench behind you. Step forward into lunge stance.',
      'Hold dumbbells at sides with tall posture.',
      'Lower hips down until front thigh is parallel to floor.',
      'Drive through front heel to return to top.'
    ],
    proTips: [
      'Lean torso slightly forward to bias glutes; upright stance biases quads.',
      'Focus gaze on fixed point ahead for balance.'
    ],
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&auto=format&fit=crop&q=80'
  },

  // ==========================================
  // SHOULDERS EXERCISES
  // ==========================================
  {
    id: 'ex_overhead_press',
    name: 'Standing Overhead Military Press',
    category: 'Shoulders',
    program: 'Strength & Powerlifting',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    primaryMuscle: 'Anterior & Lateral Deltoids',
    secondaryMuscles: ['Triceps', 'Upper Chest', 'Core'],
    benefits: [
      'The foundational vertical overhead strength test for shoulders',
      'Builds 3D boulder shoulders and upper chest collar strength',
      'Requires total core and glute bracing'
    ],
    instructions: [
      'Clean bar to collarbone resting on front delts.',
      'Brace core and squeeze glutes tight.',
      'Press bar straight up clearing face, locking out overhead.',
      'Push head slightly forward under bar at top lockout.',
      'Lower bar controlled back to clavicle.'
    ],
    proTips: [
      'Do not arch lower back excessively (use weight belt if heavy).',
      'Keep forearms vertical under bar.'
    ],
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_lateral_raise',
    name: 'Dumbbell Lateral Raise',
    category: 'Shoulders',
    program: 'Hypertrophy',
    equipment: 'Dumbbell',
    difficulty: 'Beginner',
    primaryMuscle: 'Lateral Deltoids (Side Shoulder)',
    secondaryMuscles: ['Trapezius'],
    benefits: [
      'Isolates side delt head to broaden waist-to-shoulder V-taper ratio',
      'Creates capped shoulder aesthetic look',
      'Low joint impact when executed with strict form'
    ],
    instructions: [
      'Stand holding dumbbells at sides with slight elbow bend.',
      'Raise arms laterally out to sides until parallel to floor.',
      'Lead with elbows and pour imaginary water pitchers at top.',
      'Lower dumbbells slowly over 2 seconds.'
    ],
    proTips: [
      'Avoid swinging torso or shrugging traps to lift weights.',
      'Use moderate weight with high reps (12-15 reps).'
    ],
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_face_pulls',
    name: 'Cable Face Pulls',
    category: 'Shoulders',
    program: 'Functional Core',
    equipment: 'Cable Machine',
    difficulty: 'Beginner',
    primaryMuscle: 'Rear Deltoids & Infraspinatus',
    secondaryMuscles: ['Rhomboids', 'Trapezius'],
    benefits: [
      'Essential bulletproofing exercise for rotator cuff and rear delt health',
      'Corrects rounded shoulder posture from bench pressing and desk sitting',
      'Enhances upper back density and shoulder stability'
    ],
    instructions: [
      'Set rope attachment at eye height on cable tower.',
      'Grip rope with thumbs pointing back.',
      'Step back, pull rope directly towards face while separating hands.',
      'External rotate shoulders to finish with hands beside ears in double-bicep pose.'
    ],
    proTips: [
      'Hold the contraction for 2 seconds on every single rep.',
      'Do not use excessive weight that pulls your body forward.'
    ],
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400&auto=format&fit=crop&q=80'
  },

  // ==========================================
  // ARMS (BICEPS & TRICEPS) EXERCISES
  // ==========================================
  {
    id: 'ex_barbell_curl',
    name: 'Standing Barbell Bicep Curl',
    category: 'Arms',
    program: 'Hypertrophy',
    equipment: 'Barbell',
    difficulty: 'Beginner',
    primaryMuscle: 'Biceps Brachii',
    secondaryMuscles: ['Brachialis', 'Forearms'],
    benefits: [
      'Mass building staple for bicep thickness and peak height',
      'Allows heavy mechanical overload on arm flexors',
      'Improves grip and wrist flexion strength'
    ],
    instructions: [
      'Stand tall holding EZ-bar or straight bar with underhand grip.',
      'Pin elbows to sides of ribs.',
      'Curl bar up toward shoulders while contracting biceps.',
      'Pause at top, then lower bar smoothly under control.'
    ],
    proTips: [
      'Keep upper arms stationary; do not swing hips for momentum.',
      'Squeeze biceps hard at top of contraction.'
    ],
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_triceps_pushdown',
    name: 'Triceps Rope Pushdown',
    category: 'Arms',
    program: 'Hypertrophy',
    equipment: 'Cable Machine',
    difficulty: 'Beginner',
    primaryMuscle: 'Triceps Brachii (Lateral & Medial Head)',
    secondaryMuscles: ['Forearms'],
    benefits: [
      'Isolates triceps horse-shoe shape with constant cable tension',
      'Rope attachment allows spreading hands at bottom for peak contraction',
      'Low wrist strain compared to straight bars'
    ],
    instructions: [
      'Attach rope to high pulley. Grip rope ends with palms facing each other.',
      'Tuck elbows tight to sides.',
      'Push rope down until arms are fully extended.',
      'Spread rope ends outward at bottom for extra triceps contraction.',
      'Return to 90 degree elbow bend.'
    ],
    proTips: [
      'Do not allow elbows to flare forward or lift toward shoulders during return.',
      'Squeeze triceps for 1 full second at full extension.'
    ],
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&auto=format&fit=crop&q=80'
  },

  // ==========================================
  // CORE & ABS EXERCISES
  // ==========================================
  {
    id: 'ex_hanging_leg_raise',
    name: 'Hanging Straight Leg Raise',
    category: 'Core',
    program: 'Calisthenics',
    equipment: 'Bodyweight',
    difficulty: 'Advanced',
    primaryMuscle: 'Rectus Abdominis & Lower Abs',
    secondaryMuscles: ['Hip Flexors', 'Grip Strength'],
    benefits: [
      'Targets stubborn lower abs and deep core flexor strength',
      'Decompresses spine while building shoulder hang endurance',
      'Improves pelvic tilt control and lumbar health'
    ],
    instructions: [
      'Hang from pull-up bar with overhand grip.',
      'Tilt pelvis backward slightly to engage abs.',
      'Raise straight legs smoothly until parallel to floor or higher.',
      'Lower legs under control without swinging back and forth.'
    ],
    proTips: [
      'If straight legs are too hard, bend knees to 90 degrees first (Hanging Knee Raise).',
      'Avoid using momentum or swinging legs.'
    ],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_ab_wheel',
    name: 'Ab Wheel Rollout',
    category: 'Core',
    program: 'Functional Core',
    equipment: 'Bodyweight',
    difficulty: 'Advanced',
    primaryMuscle: 'Transverse Abdominis & Rectus Abdominis',
    secondaryMuscles: ['Lats', 'Shoulders', 'Lower Back'],
    benefits: [
      'Highest abdominal EMG muscle activation of any core exercise',
      'Builds anti-extension core stability to protect spine during heavy lifts',
      'Strengthens serratus and lat tie-ins'
    ],
    instructions: [
      'Kneel on pad holding ab wheel handles below shoulders.',
      'Brace core and tuck chin.',
      'Roll wheel forward slowly until body is extended near floor.',
      'Pull back using abdominal contraction to return to start.'
    ],
    proTips: [
      'Do not let your lower back sag into hyperextension.',
      'Squeeze glutes tight throughout rollout.'
    ],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&auto=format&fit=crop&q=80'
  },

  // ==========================================
  // CARDIO & HIIT EXERCISES
  // ==========================================
  {
    id: 'ex_kettlebell_swings',
    name: 'Kettlebell Russian Swings',
    category: 'Cardio',
    program: 'HIIT & Cardio',
    equipment: 'Kettlebell',
    difficulty: 'Intermediate',
    primaryMuscle: 'Glutes & Hamstrings (Explosive Hip Hinge)',
    secondaryMuscles: ['Core', 'Shoulders', 'Cardiovascular System'],
    benefits: [
      'Combines explosive posterior chain strength with high aerobic calorie burn',
      'Increases hip snap speed for athletics',
      'Low joint impact high-intensity conditioning'
    ],
    instructions: [
      'Stand over kettlebell with feet shoulder-width.',
      'Hinge at hips, grab kettlebell with both hands, and tilt it back.',
      'Hike kettlebell between legs, then snap hips forward explosively.',
      'Float kettlebell to chest height before guiding it back into hinge.'
    ],
    proTips: [
      'It is a hip hinge pop, NOT a front delt raise or squat!',
      'Keep spine flat throughout swing.'
    ],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'ex_burpees',
    name: 'Full Chest-to-Floor Burpees',
    category: 'Cardio',
    program: 'HIIT & Cardio',
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    primaryMuscle: 'Full Body Conditioning & Heart Rate',
    secondaryMuscles: ['Chest', 'Quads', 'Triceps', 'Core'],
    benefits: [
      'Massive metabolic calorie burn and VO2 max improvement',
      'Requires zero equipment for rapid HIIT workouts anywhere',
      'Builds bodyweight stamina and athletic agility'
    ],
    instructions: [
      'Stand tall, drop into squat, and place hands on floor.',
      'Jump feet back into plank and lower chest to floor.',
      'Push up, jump feet forward toward hands.',
      'Jump explosively into air clapping hands overhead.'
    ],
    proTips: [
      'Pace yourself steadily during long interval rounds.',
      'Land softly on balls of feet.'
    ],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&auto=format&fit=crop&q=80'
  }
];
