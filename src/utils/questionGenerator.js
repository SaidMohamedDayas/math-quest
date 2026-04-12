import { gameModesById } from '../data/gameModes.js'
import { getLevel, randomInt, shuffle } from './gameHelpers.js'

const fallbackMode = gameModesById.classic

const modeDifficultyBoost = {
  classic: 0,
  timed: 1,
  survival: 2,
  kids: -1,
}

function getMode(modeKey) {
  return gameModesById[modeKey] ?? fallbackMode
}

function getDifficulty(mode, score) {
  const baseLevel = getLevel(score)
  const boost = modeDifficultyBoost[mode.id] ?? 0
  const adjustedLevel = Math.max(1, baseLevel + boost)

  if (mode.kidMode) {
    return {
      level: adjustedLevel,
      additionMax: Math.min(20, 6 + adjustedLevel * 2),
      subtractionMax: Math.min(18, 7 + adjustedLevel * 2),
      multiplicationMax: Math.min(6, 2 + adjustedLevel),
      divisionMax: Math.min(5, 2 + adjustedLevel),
    }
  }

  return {
    level: adjustedLevel,
    additionMax: 12 + adjustedLevel * 6,
    subtractionMax: 14 + adjustedLevel * 6,
    multiplicationMax: 4 + adjustedLevel * 3,
    divisionMax: 3 + adjustedLevel * 3,
  }
}

function pickOperator(mode) {
  const availableOperators = mode.operators?.length
    ? mode.operators
    : fallbackMode.operators

  return availableOperators[randomInt(0, availableOperators.length - 1)]
}

function buildAdditionQuestion(profile) {
  const left = randomInt(1, profile.additionMax)
  const right = randomInt(1, profile.additionMax)

  return {
    left,
    right,
    answer: left + right,
    symbol: '+',
    operator: 'addition',
  }
}

function buildSubtractionQuestion(profile) {
  const left = randomInt(4, profile.subtractionMax)
  const right = randomInt(1, left - 1)

  return {
    left,
    right,
    answer: left - right,
    symbol: '-',
    operator: 'subtraction',
  }
}

function buildMultiplicationQuestion(profile) {
  const left = randomInt(2, profile.multiplicationMax)
  const right = randomInt(2, profile.multiplicationMax)

  return {
    left,
    right,
    answer: left * right,
    symbol: 'x',
    operator: 'multiplication',
  }
}

function buildDivisionQuestion(profile) {
  const divisor = randomInt(2, profile.divisionMax)
  const quotient = randomInt(2, profile.divisionMax + 2)
  const dividend = divisor * quotient

  return {
    left: dividend,
    right: divisor,
    answer: quotient,
    symbol: '/',
    operator: 'division',
  }
}

function buildOperationPayload(operator, profile) {
  if (operator === 'subtraction') {
    return buildSubtractionQuestion(profile)
  }

  if (operator === 'multiplication') {
    return buildMultiplicationQuestion(profile)
  }

  if (operator === 'division') {
    return buildDivisionQuestion(profile)
  }

  return buildAdditionQuestion(profile)
}

function normalizeCandidate(candidate, answer, kidMode) {
  if (!Number.isInteger(candidate) || candidate === answer) {
    return null
  }

  if (kidMode && candidate < 0) {
    return null
  }

  return candidate
}

function getDistractorCandidates(payload, kidMode) {
  const { answer, left, right, operator } = payload

  if (operator === 'subtraction') {
    return [
      answer - 1,
      answer + 1,
      answer + right,
      left + right,
      answer + 2,
    ]
  }

  if (operator === 'multiplication') {
    return [
      answer - right,
      answer + left,
      left + right,
      answer - 1,
      answer + 2,
    ]
  }

  if (operator === 'division') {
    return [
      answer - 1,
      answer + 1,
      right,
      left - right,
      answer + 2,
    ]
  }

  const commonGap = Math.max(1, Math.round(Math.abs(answer) * 0.1))

  return [
    answer - 1,
    answer + 1,
    answer - commonGap,
    answer + commonGap,
    Math.abs(left - right),
    answer + 2,
    answer - 2,
  ].filter((candidate) => !(kidMode && candidate < 0))
}

function buildOptions(payload, kidMode) {
  const candidates = getDistractorCandidates(payload, kidMode)
  const distractors = []
  const usedAnswers = new Set([payload.answer])

  for (const candidate of candidates) {
    const normalizedCandidate = normalizeCandidate(
      candidate,
      payload.answer,
      kidMode,
    )

    if (normalizedCandidate === null || usedAnswers.has(normalizedCandidate)) {
      continue
    }

    usedAnswers.add(normalizedCandidate)
    distractors.push(normalizedCandidate)

    if (distractors.length === 3) {
      return shuffle([payload.answer, ...distractors])
    }
  }

  let offset = 1

  while (distractors.length < 3) {
    const candidate = payload.answer + (offset % 2 === 0 ? offset : -offset)
    const normalizedCandidate = normalizeCandidate(
      candidate,
      payload.answer,
      kidMode,
    )

    offset += 1

    if (normalizedCandidate === null || usedAnswers.has(normalizedCandidate)) {
      continue
    }

    usedAnswers.add(normalizedCandidate)
    distractors.push(normalizedCandidate)
  }

  return shuffle([payload.answer, ...distractors])
}

export function buildQuestion(modeKey, score = 0) {
  const mode = getMode(modeKey)
  const difficulty = getDifficulty(mode, score)
  const operator = pickOperator(mode)
  const payload = buildOperationPayload(operator, difficulty)

  return {
    id: [
      mode.id,
      difficulty.level,
      operator,
      payload.left,
      payload.right,
      payload.answer,
    ].join('-'),
    text: `${payload.left} ${payload.symbol} ${payload.right}`,
    answer: payload.answer,
    options: buildOptions(payload, mode.kidMode),
  }
}

export default buildQuestion
