import React, { useState, useEffect } from 'react'
import { CalculatorDisplay } from './CalculatorDisplay'
import { CalculatorButtons } from './CalculatorButtons'
import { VoiceInput } from './VoiceInput'
import { HistoryPanel } from './HistoryPanel'
import { AIExplanation } from './AIExplanation'
import { useCalculator } from '@/hooks/useCalculator'
import { useAuth } from '@/contexts/AuthContext'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Mic, History, Brain, LogOut, User } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Calculator() {
  const { user, logout } = useAuth()
  const {
    display,
    history,
    voiceInput,
    isRecording,
    handleNumber,
    handleOperator,
    handleClear,
    handleEquals,
    handleDecimal,
    handleBackspace,
    handleVoiceInput,
    toggleVoiceInput,
    addToHistory,
    clearHistory,
  } = useCalculator()

  const [showHistory, setShowHistory] = useState(false)
  const [showAI, setShowAI] = useState(false)

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handleNumber(e.key)
      } else if (e.key === '.') {
        handleDecimal()
      } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        handleOperator(e.key)
      } else if (e.key === 'Enter' || e.key === '=') {
        handleEquals()
      } else if (e.key === 'Escape' || e.key === 'c') {
        handleClear()
      } else if (e.key === 'Backspace') {
        handleBackspace()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [display])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              Calculator Pro
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Advanced math with AI assistance
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {user.name}
                  </span>
                </div>
                <Button variant="outline" size="sm" onClick={logout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="text-sm text-slate-600 dark:text-slate-400">
                Guest mode - <a href="/login" className="text-blue-600 hover:underline">Login</a> for sync
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Calculator */}
        <div className="lg:col-span-2">
          <Card className="p-6 shadow-xl">
            <div className="space-y-6">
              {/* Voice Input */}
              <div className="flex justify-center">
                <Button
                  variant={voiceInput ? "destructive" : "outline"}
                  size="lg"
                  onClick={toggleVoiceInput}
                  className={cn(
                    "voice-button",
                    isRecording && "recording"
                  )}
                >
                  <Mic className="h-5 w-5 mr-2" />
                  {isRecording ? "Recording..." : "Voice Input"}
                </Button>
              </div>

              {voiceInput && (
                <VoiceInput
                  onResult={handleVoiceInput}
                  isRecording={isRecording}
                />
              )}

              {/* Display */}
              <CalculatorDisplay value={display} />

              {/* Buttons */}
              <CalculatorButtons
                onNumber={handleNumber}
                onOperator={handleOperator}
                onClear={handleClear}
                onEquals={handleEquals}
                onDecimal={handleDecimal}
                onBackspace={handleBackspace}
              />

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowHistory(!showHistory)}
                  className="flex-1"
                >
                  <History className="h-4 w-4 mr-2" />
                  History ({history.length})
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowAI(!showAI)}
                  className="flex-1"
                >
                  <Brain className="h-4 w-4 mr-2" />
                  AI Assistant
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Side Panels */}
        <div className="space-y-6">
          {showHistory && (
            <Card className="p-4 shadow-lg">
              <HistoryPanel
                history={history}
                onClear={clearHistory}
                onSelect={(calc) => {
                  // Load calculation into display
                  handleClear()
                  calc.expression.split('').forEach(char => {
                    if (char >= '0' && char <= '9') handleNumber(char)
                    else if (['+', '-', '*', '/'].includes(char)) handleOperator(char)
                    else if (char === '.') handleDecimal()
                  })
                }}
              />
            </Card>
          )}

          {showAI && (
            <Card className="p-4 shadow-lg">
              <AIExplanation
                expression={display}
                onExplanation={(explanation) => {
                  // Add to history with explanation
                  if (display && display !== '0') {
                    const result = evaluateExpression(display)
                    if (result !== null) {
                      addToHistory(display, result, explanation)
                    }
                  }
                }}
              />
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function evaluateExpression(expression: string): number | null {
  try {
    const cleanExpression = expression.replace(/\s+/g, '')
    if (!/^[0-9+\-*/().\s]+$/.test(cleanExpression)) {
      return null
    }
    const result = new Function('return ' + cleanExpression)()
    return typeof result === 'number' && !isNaN(result) ? result : null
  } catch (error) {
    return null
  }
}
