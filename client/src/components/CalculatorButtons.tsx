import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Minus, X, Divide, Equal, Delete, Backspace, Dot } from 'lucide-react'

interface CalculatorButtonsProps {
  onNumber: (num: string) => void
  onOperator: (op: string) => void
  onClear: () => void
  onEquals: () => void
  onDecimal: () => void
  onBackspace: () => void
}

export function CalculatorButtons({
  onNumber,
  onOperator,
  onClear,
  onEquals,
  onDecimal,
  onBackspace
}: CalculatorButtonsProps) {
  const buttons = [
    { value: '7', action: () => onNumber('7'), variant: 'default' as const },
    { value: '8', action: () => onNumber('8'), variant: 'default' as const },
    { value: '9', action: () => onNumber('9'), variant: 'default' as const },
    { value: '÷', action: () => onOperator('/'), variant: 'operator' as const, icon: Divide },
    { value: '4', action: () => onNumber('4'), variant: 'default' as const },
    { value: '5', action: () => onNumber('5'), variant: 'default' as const },
    { value: '6', action: () => onNumber('6'), variant: 'default' as const },
    { value: '×', action: () => onOperator('*'), variant: 'operator' as const, icon: X },
    { value: '1', action: () => onNumber('1'), variant: 'default' as const },
    { value: '2', action: () => onNumber('2'), variant: 'default' as const },
    { value: '3', action: () => onNumber('3'), variant: 'default' as const },
    { value: '-', action: () => onOperator('-'), variant: 'operator' as const, icon: Minus },
    { value: '0', action: () => onNumber('0'), variant: 'default' as const, span: 2 },
    { value: '.', action: onDecimal, variant: 'default' as const, icon: Dot },
    { value: '+', action: () => onOperator('+'), variant: 'operator' as const, icon: Plus },
  ]

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-3">
        <Button
          variant="destructive"
          onClick={onClear}
          className="col-span-2 h-14 text-lg font-semibold"
        >
          Clear
        </Button>
        <Button
          variant="outline"
          onClick={onBackspace}
          className="h-14 text-lg"
        >
          <Backspace className="h-5 w-5" />
        </Button>
        <Button
          variant="operator"
          onClick={onEquals}
          className="h-14 text-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white"
        >
          <Equal className="h-5 w-5" />
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {buttons.map((button) => (
          <Button
            key={button.value}
            variant={button.variant === 'operator' ? 'default' : 'secondary'}
            onClick={button.action}
            className={`h-14 text-lg font-semibold ${
              button.span === 2 ? 'col-span-2' : ''
            } ${
              button.variant === 'operator'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-900 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100'
            }`}
          >
            {button.icon ? <button.icon className="h-5 w-5" /> : button.value}
          </Button>
        ))}
      </div>
    </div>
  )
}
