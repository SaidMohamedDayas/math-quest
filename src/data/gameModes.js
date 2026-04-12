export const gameModes = [
  {
    id: 'classic',
    icon: 'grid',
    label: 'Classic',
    description: 'Mix equilibre des 4 operations avec une progression reguliere.',
    initialLives: 3,
    totalTime: null,
    perQuestionTimer: null,
    operators: ['addition', 'subtraction', 'multiplication', 'division'],
    kidMode: false,
  },
  {
    id: 'timed',
    icon: 'clock',
    label: 'Timed',
    description: 'Chaque question est sous pression avec un rythme plus court.',
    initialLives: 3,
    totalTime: 75,
    perQuestionTimer: 10,
    operators: ['addition', 'subtraction', 'multiplication', 'division'],
    kidMode: false,
  },
  {
    id: 'survival',
    icon: 'pulse',
    label: 'Survival',
    description: 'Peu de marge d erreur et des questions qui montent vite.',
    initialLives: 1,
    totalTime: null,
    perQuestionTimer: 8,
    operators: ['addition', 'subtraction', 'multiplication', 'division'],
    kidMode: false,
  },
  {
    id: 'kids',
    icon: 'spark',
    label: 'Kids',
    description: 'Operations simples, nombres petits et progression douce.',
    initialLives: 5,
    totalTime: null,
    perQuestionTimer: null,
    operators: ['addition', 'subtraction', 'multiplication'],
    kidMode: true,
  },
]

export const gameModesById = Object.fromEntries(
  gameModes.map((mode) => [mode.id, mode]),
)

export default gameModes
