import { describe, it, expect } from 'vitest'
import { evaluateExpression, formatNumber, validateExpression, getCalculationSteps } from '../../server/src/utils/calculator'

describe('Calculator Utils', () => {
  describe('evaluateExpression', () => {
    it('should evaluate basic arithmetic', () => {
      expect(evaluateExpression('2 + 2')).toBe(4)
      expect(evaluateExpression('5 - 3')).toBe(2)
      expect(evaluateExpression('3 * 4')).toBe(12)
      expect(evaluateExpression('10 / 2')).toBe(5)
    })

    it('should handle complex expressions', () => {
      expect(evaluateExpression('(2 + 3) * 4')).toBe(20)
      expect(evaluateExpression('2 + 3 * 4')).toBe(14)
      expect(evaluateExpression('10 / (2 + 3)')).toBe(2)
    })

    it('should handle decimal numbers', () => {
      expect(evaluateExpression('2.5 + 1.5')).toBe(4)
      expect(evaluateExpression('3.14 * 2')).toBe(6.28)
    })

    it('should return null for invalid expressions', () => {
      expect(evaluateExpression('')).toBe(null)
      expect(evaluateExpression('abc')).toBe(null)
      expect(evaluateExpression('2 + ')).toBe(null)
      expect(evaluateExpression('10 / 0')).toBe(null)
    })
  })

  describe('formatNumber', () => {
    it('should format integers', () => {
      expect(formatNumber(42)).toBe('42')
      expect(formatNumber(1000)).toBe('1000')
    })

    it('should format decimals', () => {
      expect(formatNumber(3.14159)).toBe('3.14159')
      expect(formatNumber(2.5)).toBe('2.5')
    })

    it('should handle very small numbers', () => {
      expect(formatNumber(0.0001)).toBe('0.0001')
    })
  })

  describe('validateExpression', () => {
    it('should validate correct expressions', () => {
      expect(validateExpression('2 + 2')).toEqual({ isValid: true })
      expect(validateExpression('(1 + 2) * 3')).toEqual({ isValid: true })
    })

    it('should reject invalid expressions', () => {
      expect(validateExpression('')).toEqual({
        isValid: false,
        error: 'Expression cannot be empty'
      })
      expect(validateExpression('abc')).toEqual({
        isValid: false,
        error: 'Invalid characters in expression'
      })
      expect(validateExpression('(1 + 2')).toEqual({
        isValid: false,
        error: 'Unbalanced parentheses'
      })
    })
  })

  describe('getCalculationSteps', () => {
    it('should generate steps for simple expressions', () => {
      const steps = getCalculationSteps('2 + 2')
      expect(steps).toContain('Original expression: 2 + 2')
      expect(steps).toContain('Final result: 4')
    })

    it('should generate steps for complex expressions', () => {
      const steps = getCalculationSteps('(2 + 3) * 4')
      expect(steps).toContain('Original expression: (2 + 3) * 4')
      expect(steps).toContain('Step 1: Evaluate expressions inside parentheses')
      expect(steps).toContain('Final result: 20')
    })
  })
})
