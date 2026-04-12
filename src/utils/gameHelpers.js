export function getModeById(modes, modeId) {
  return modes.find((mode) => mode.id === modeId) ?? modes[0]
}

export function getQuestionCountForMode(mode) {
  return mode?.rounds ?? 3
}

export function buildHighScoreKey(modeId) {
  return `math-quest:high-score:${modeId ?? 'default'}`
}

export function getRandomInt(min, max) {
  const lowerBound = Math.ceil(min)
  const upperBound = Math.floor(max)

  return (
    Math.floor(Math.random() * (upperBound - lowerBound + 1)) + lowerBound
  )
}
