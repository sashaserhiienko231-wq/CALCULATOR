import { getCalculationSteps } from '@/utils/calculator'

export async function generateExplanation(expression: string, result: number): Promise<string> {
  const steps = getCalculationSteps(expression)
  
  const explanation = `
**Mathematical Explanation for: ${expression}**

**Solution Steps:**
${steps.map((step, index) => `${index + 1}. ${step}`).join('\n')}

**Final Answer:**
The expression "${expression}" evaluates to **${result}**.

**Method Used:**
This calculation follows the standard order of operations (PEMDAS/BODMAS):
- Parentheses/Brackets first
- Exponents/Orders
- Multiplication and Division (left to right)
- Addition and Subtraction (left to right)

**Verification:**
You can verify this result by:
1. Using a scientific calculator
2. Breaking down the expression step by step
3. Checking with online calculation tools

**Real-world Application:**
This type of calculation is commonly used in:
- Engineering problems
- Financial calculations
- Scientific computations
- Statistical analysis
  `.trim()

  return explanation
}

export function parseVoiceInput(transcript: string): string | null {
  const cleaned = transcript.toLowerCase().replace(/\s+/g, ' ').trim()
  
  const replacements: { [key: string]: string } = {
    'plus': '+',
    'add': '+',
    'minus': '-',
    'subtract': '-',
    'times': '*',
    'multiplied by': '*',
    'x': '*',
    'divided by': '/',
    'over': '/',
    'equals': '=',
    'is': '=',
    'point': '.',
    'decimal': '.',
    'zero': '0',
    'one': '1',
    'two': '2',
    'three': '3',
    'four': '4',
    'five': '5',
    'six': '6',
    'seven': '7',
    'eight': '8',
    'nine': '9',
    'ten': '10',
    'hundred': '100',
    'thousand': '1000',
    'million': '1000000',
    'billion': '1000000000',
    'pi': '3.14159',
    'e': '2.71828',
    'square': '^2',
    'cubed': '^3',
    'to the power of': '^',
    'root': 'sqrt',
    'square root': 'sqrt',
    'cube root': 'cbrt',
    'absolute': 'abs',
    'factorial': '!',
    'percent': '%',
    'mod': '%',
    'open parenthesis': '(',
    'close parenthesis': ')',
    'left parenthesis': '(',
    'right parenthesis': ')'
  }

  let expression = cleaned
  
  for (const [word, symbol] of Object.entries(replacements)) {
    const regex = new RegExp(`\\b${word}\\b`, 'g')
    expression = expression.replace(regex, symbol)
  }

  expression = expression.replace(/\s+/g, '')
  
  if (/^[0-9+\-*/().^%!\s]+$/.test(expression)) {
    return expression
  }

  return null
}
