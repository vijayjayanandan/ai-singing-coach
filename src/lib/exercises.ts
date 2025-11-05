// Vocal exercises and song library for practice

export interface Exercise {
  id: string;
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in seconds
  targetNotes: string[];
  instructions: string[];
  benefits: string[];
}

export const VOCAL_EXERCISES: Exercise[] = [
  {
    id: 'warmup-scales',
    name: 'Basic Scales (Do-Re-Mi)',
    description: 'Simple ascending and descending scale to warm up your voice',
    difficulty: 'beginner',
    duration: 60,
    targetNotes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
    instructions: [
      'Start with C4 (middle C)',
      'Sing each note clearly: Do, Re, Mi, Fa, Sol, La, Ti, Do',
      'Go up and then come back down',
      'Focus on smooth transitions between notes',
    ],
    benefits: [
      'Warms up vocal cords',
      'Improves pitch accuracy',
      'Develops muscle memory for scales',
    ],
  },
  {
    id: 'sustained-notes',
    name: 'Sustained Note Practice',
    description: 'Hold single notes to develop breath control and pitch stability',
    difficulty: 'beginner',
    duration: 45,
    targetNotes: ['A3', 'C4', 'E4', 'G4'],
    instructions: [
      'Take a deep breath from your diaphragm',
      'Sing "Aaaa" on the target note',
      'Hold the note steady for 5-10 seconds',
      'Keep your jaw relaxed and mouth open',
    ],
    benefits: [
      'Builds breath control',
      'Improves pitch stability',
      'Strengthens vocal stamina',
    ],
  },
  {
    id: 'intervals-thirds',
    name: 'Interval Training (Thirds)',
    description: 'Practice jumping between notes a third apart',
    difficulty: 'intermediate',
    duration: 90,
    targetNotes: ['C4', 'E4', 'D4', 'F4', 'E4', 'G4'],
    instructions: [
      'Sing the first note clearly',
      'Jump to the note a third higher',
      'Go back down to the first note',
      'Keep both notes in tune',
    ],
    benefits: [
      'Develops interval recognition',
      'Improves pitch accuracy on jumps',
      'Builds musical ear',
    ],
  },
  {
    id: 'arpeggios',
    name: 'Arpeggio Practice',
    description: 'Sing broken chords to improve agility and range',
    difficulty: 'intermediate',
    duration: 75,
    targetNotes: ['C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'C4'],
    instructions: [
      'Start on the root note',
      'Jump through the notes of the chord',
      'Reach up to the octave',
      'Come back down smoothly',
    ],
    benefits: [
      'Expands vocal range',
      'Improves agility',
      'Develops chord awareness',
    ],
  },
  {
    id: 'lip-trills',
    name: 'Lip Trills on Scale',
    description: 'Buzzing your lips while singing scales - great for warming up!',
    difficulty: 'beginner',
    duration: 60,
    targetNotes: ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4'],
    instructions: [
      'Buzz your lips together (like a motorboat)',
      'Sing the scale while keeping the buzz going',
      'Keep your face and jaw relaxed',
      'Use steady breath support',
    ],
    benefits: [
      'Releases tension in face and lips',
      'Warms up vocal folds safely',
      'Improves breath control',
    ],
  },
  {
    id: 'sirens',
    name: 'Vocal Sirens',
    description: 'Glide smoothly from low to high and back - like a siren!',
    difficulty: 'beginner',
    duration: 45,
    targetNotes: ['G3', 'C5'],
    instructions: [
      'Start on a comfortable low note',
      'Glide smoothly up to a high note on "Ooo"',
      'Don\'t stop at any particular pitch',
      'Come back down just as smoothly',
    ],
    benefits: [
      'Develops smooth pitch transitions',
      'Expands vocal range',
      'Releases vocal tension',
    ],
  },
  {
    id: 'staccato',
    name: 'Staccato Exercises',
    description: 'Quick, bouncy notes to develop agility and control',
    difficulty: 'advanced',
    duration: 60,
    targetNotes: ['C4', 'E4', 'G4', 'E4', 'C4'],
    instructions: [
      'Sing short, detached notes',
      'Use your diaphragm for each "Ha"',
      'Keep notes crisp and clear',
      'Maintain pitch accuracy despite speed',
    ],
    benefits: [
      'Develops vocal agility',
      'Strengthens diaphragm control',
      'Improves articulation',
    ],
  },
  {
    id: 'octave-jumps',
    name: 'Octave Jumps',
    description: 'Practice large interval jumps to expand range',
    difficulty: 'advanced',
    duration: 90,
    targetNotes: ['C4', 'C5', 'C4'],
    instructions: [
      'Start on middle C',
      'Jump up a full octave',
      'Come back down',
      'Keep both notes clear and in tune',
    ],
    benefits: [
      'Expands vocal range',
      'Develops control over large intervals',
      'Builds confidence in high notes',
    ],
  },
];

export const POPULAR_SONGS = [
  {
    id: 'happy-birthday',
    name: 'Happy Birthday',
    artist: 'Traditional',
    difficulty: 'beginner',
    keyNotes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4'],
  },
  {
    id: 'twinkle-twinkle',
    name: 'Twinkle Twinkle Little Star',
    artist: 'Traditional',
    difficulty: 'beginner',
    keyNotes: ['C4', 'F4', 'G4', 'A4'],
  },
  {
    id: 'amazing-grace',
    name: 'Amazing Grace',
    artist: 'Traditional',
    difficulty: 'intermediate',
    keyNotes: ['C4', 'E4', 'F4', 'G4', 'A4', 'C5'],
  },
];

export function getExercisesByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): Exercise[] {
  return VOCAL_EXERCISES.filter(ex => ex.difficulty === difficulty);
}

export function getRecommendedExercise(userLevel: 'beginner' | 'intermediate' | 'advanced', lastExerciseId?: string): Exercise {
  const exercises = getExercisesByDifficulty(userLevel);

  // If user just completed an exercise, recommend a different one
  if (lastExerciseId) {
    const others = exercises.filter(ex => ex.id !== lastExerciseId);
    if (others.length > 0) {
      return others[Math.floor(Math.random() * others.length)];
    }
  }

  return exercises[Math.floor(Math.random() * exercises.length)];
}
