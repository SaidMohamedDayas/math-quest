export const gameModes = [
  {
    id: 'classic',
    label: 'Classic',
    description: 'Une base equilibree pour la boucle principale.',
    operations: ['+', '-'],
    rounds: 3,
    pointsPerRound: 10,
  },
  {
    id: 'speed',
    label: 'Speed',
    description: 'Une variante plus nerveuse avec des gains rapides.',
    operations: ['+', 'x'],
    rounds: 4,
    pointsPerRound: 12,
  },
  {
    id: 'logic',
    label: 'Logic',
    description: 'Un squelette pour les variantes plus puzzly.',
    operations: ['-', 'x'],
    rounds: 3,
    pointsPerRound: 15,
  },
]

export default gameModes
