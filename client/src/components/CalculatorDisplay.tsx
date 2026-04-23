import React from 'react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface CalculatorDisplayProps {
  value: string
}

export function CalculatorDisplay({ value }: CalculatorDisplayProps) {
  return (
    <Card className="p-6 bg-slate-900 dark:bg-slate-950 border-slate-800">
      <div className="text-right">
        <div className="calculator-display text-4xl font-mono text-white break-all min-h-[3rem] flex items-center justify-end">
          {value || '0'}
        </div>
      </div>
    </Card>
  )
}
