import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Brain, Lightbulb } from 'lucide-react'
import { calculationService } from '@/services/calculationService'

interface AIExplanationProps {
  expression: string
  onExplanation: (explanation: string) => void
}

export function AIExplanation({ expression, onExplanation }: AIExplanationProps) {
  const [explanation, setExplanation] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  const handleGenerateExplanation = async () => {
    if (!expression || expression === '0') return

    setIsLoading(true)
    try {
      const explanationText = await calculationService.getExplanation(expression)
      setExplanation(explanationText)
      onExplanation(explanationText)
    } catch (error) {
      setExplanation('Failed to generate explanation. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Brain className="h-5 w-5 text-purple-600" />
          AI Assistant
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
            Get step-by-step explanations for your calculations
          </p>
          <Button
            onClick={handleGenerateExplanation}
            disabled={!expression || expression === '0' || isLoading}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Lightbulb className="h-4 w-4 mr-2" />
                Explain This Calculation
              </>
            )}
          </Button>
        </div>

        {explanation && (
          <Card className="bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
            <CardContent className="p-4">
              <div className="prose prose-sm max-w-none dark:prose-invert">
                {explanation.split('\n').map((line, index) => (
                  <p key={index} className="mb-2 last:mb-0">
                    {line.startsWith('**') ? (
                      <strong>{line.replace(/\*\*/g, '')}</strong>
                    ) : line.startsWith('*') ? (
                      <em>{line.replace(/\*/g, '')}</em>
                    ) : (
                      line
                    )}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {!expression || expression === '0' ? (
          <div className="text-center py-4 text-slate-500 dark:text-slate-400">
            <Brain className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Enter a calculation to get AI explanation</p>
          </div>
        ) : null}
      </CardContent>
    </div>
  )
}
