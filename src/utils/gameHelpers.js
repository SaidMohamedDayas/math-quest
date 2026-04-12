export function getModeById(modes, modeId) {
  return modes.find((mode) => mode.id === modeId) ?? modes[0]
}

export function getQuestionCountForMode(mode) {
  if (!mode?.totalTime || !mode?.perQuestionTimer) {
    return 6
  }

  return Math.max(5, Math.floor(mode.totalTime / mode.perQuestionTimer))
}

export function buildHighScoreKey(modeId) {
  return `math-quest:high-score:${modeId ?? 'default'}`
}

export function randomInt(min, max) {
  const lowerBound = Math.ceil(Math.min(min, max))
  const upperBound = Math.floor(Math.max(min, max))

  return (
    Math.floor(Math.random() * (upperBound - lowerBound + 1)) + lowerBound
  )
}

export function shuffle(values) {
  const result = [...values]

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(0, index)
    const temporaryValue = result[index]

    result[index] = result[swapIndex]
    result[swapIndex] = temporaryValue
  }

  return result
}

export function getLevel(score = 0) {
  return Math.max(1, Math.floor(Math.max(0, score) / 30) + 1)
}
