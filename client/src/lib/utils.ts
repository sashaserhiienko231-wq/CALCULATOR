import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number): string {
  if (Number.isInteger(num)) {
    return num.toString()
  }
  return parseFloat(num.toPrecision(12)).toString()
}

export function evaluateExpression(expression: string): number | null {
  try {
    // Remove spaces and validate expression
    const cleanExpression = expression.replace(/\s+/g, '')
    
    // Basic validation - only allow numbers, operators, and parentheses
    if (!/^[0-9+\-*/().\s]+$/.test(cleanExpression)) {
      return null
    }
    
    // Use Function constructor for safe evaluation
    const result = new Function('return ' + cleanExpression)()
    
    if (typeof result === 'number' && !isNaN(result)) {
      return result
    }
    
    return null
  } catch (error) {
    return null
  }
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text)
}

export function downloadAsFile(content: string, filename: string, type = 'text/plain') {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
