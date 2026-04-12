import { getRandomInt } from './gameHelpers.js'

function computeAnswer(left, right, operation) {
  if (operation === '-') {
    return left - right
  }

  if (operation === 'x') {
    return left * right
  }

  return left + right
}

export function generateQuestion(mode, questionIndex = 0) {
  const operations = mode?.operations?.length ? mode.operations : ['+']
  const operation = operations[questionIndex % operations.length]
  const left = getRandomInt(3 + questionIndex, 9 + questionIndex)
  const right = getRandomInt(1, 6 + questionIndex)
  const answer = computeAnswer(left, right, operation)

  return {
    id: `${mode?.id ?? 'mode'}-${questionIndex}-${operation}`,
    prompt: `${left} ${operation} ${right}`,
    hint: `Reponse attendue : ${answer}. Placeholder temporaire.`,
    answer,
  }
}

export default generateQuestion
