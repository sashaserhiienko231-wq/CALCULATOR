import { evaluate, format } from 'mathjs'

export function evaluateExpression(expression: string): number | null {
  try {
    const cleanExpression = expression.replace(/\s+/g, '')
    
    if (!/^[0-9+\-*/().\s]+$/.test(cleanExpression)) {
      return null
    }
    
    const result = evaluate(cleanExpression)
    
    if (typeof result === 'number' && !isNaN(result) && isFinite(result)) {
      return result
    }
    
    return null
  } catch (error) {
    return null
  }
}

export function formatNumber(num: number): string {
  try {
    return format(num, { precision: 12 })
  } catch {
    return num.toString()
  }
}

export function validateExpression(expression: string): {
  isValid: boolean
  error?: string
} {
  if (!expression || expression.trim() === '') {
    return { isValid: false, error: 'Expression cannot be empty' }
  }

  const cleanExpression = expression.replace(/\s+/g, '')
  
  if (!/^[0-9+\-*/().\s]+$/.test(cleanExpression)) {
    return { isValid: false, error: 'Invalid characters in expression' }
  }

  const parentheses = cleanExpression.split('').reduce((acc, char) => {
    if (char === '(') acc++
    if (char === ')') acc--
    return acc
  }, 0)

  if (parentheses !== 0) {
    return { isValid: false, error: 'Unbalanced parentheses' }
  }

  try {
    const result = evaluate(cleanExpression)
    if (typeof result !== 'number' || isNaN(result) || !isFinite(result)) {
      return { isValid: false, error: 'Invalid mathematical expression' }
    }
    return { isValid: true }
  } catch (error) {
    return { isValid: false, error: 'Invalid mathematical expression' }
  }
}

export function getCalculationSteps(expression: string): string[] {
  const steps: string[] = []
  
  try {
    const cleanExpression = expression.replace(/\s+/g, '')
    
    steps.push(`Original expression: ${expression}`)
    
    if (cleanExpression.includes('(')) {
      steps.push('Step 1: Evaluate expressions inside parentheses')
    }
    
    if (cleanExpression.includes('*') || cleanExpression.includes('/')) {
      steps.push('Step 2: Perform multiplication and division')
    }
    
    if (cleanExpression.includes('+') || cleanExpression.includes('-')) {
      steps.push('Step 3: Perform addition and subtraction')
    }
    
    const result = evaluate(cleanExpression)
    steps.push(`Final result: ${formatNumber(result)}`)
    
    return steps
  } catch {
    return ['Unable to generate steps for this expression']
  }
}
