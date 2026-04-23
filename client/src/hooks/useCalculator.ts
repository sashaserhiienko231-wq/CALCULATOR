import { useState, useCallback, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Calculation } from '@/types'
import { evaluateExpression, generateId } from '@/lib/utils'
import { calculationService } from '@/services/calculationService'
import { socketService } from '@/services/socketService'

export function useCalculator() {
  const { user, isAuthenticated } = useAuth()
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState('')
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)
  const [history, setHistory] = useState<Calculation[]>([])
  const [voiceInput, setVoiceInput] = useState(false)
  const [isRecording, setIsRecording] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      loadHistory()
      setupSocketListeners()
    }
  }, [isAuthenticated])

  const loadHistory = async () => {
    try {
      const calculations = await calculationService.getHistory()
      setHistory(calculations)
    } catch (error) {
      console.error('Failed to load history:', error)
    }
  }

  const setupSocketListeners = () => {
    socketService.on('calculation_sync', (data) => {
      setHistory(prev => [data, ...prev.slice(0, 49)])
    })

    socketService.on('history_cleared', () => {
      setHistory([])
    })

    socketService.on('favorite_sync', (data) => {
      setHistory(prev => prev.map(calc => 
        calc.id === data.id ? { ...calc, isFavorite: data.isFavorite } : calc
      ))
    })
  }

  const handleNumber = useCallback((num: string) => {
    if (waitingForNewValue) {
      setDisplay(num)
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }, [display, waitingForNewValue])

  const handleOperator = useCallback((op: string) => {
    const inputValue = parseFloat(display)

    if (previousValue === '') {
      setPreviousValue(display)
      setOperation(op)
      setWaitingForNewValue(true)
    } else if (operation) {
      const currentValue = parseFloat(previousValue)
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(String(newValue))
      setOperation(op)
      setWaitingForNewValue(true)
    }
  }, [display, previousValue, operation])

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '*':
        return firstValue * secondValue
      case '/':
        return secondValue !== 0 ? firstValue / secondValue : 0
      default:
        return secondValue
    }
  }

  const handleEquals = useCallback(() => {
    const inputValue = parseFloat(display)

    if (previousValue !== '' && operation) {
      const currentValue = parseFloat(previousValue)
      const newValue = calculate(currentValue, inputValue, operation)
      const expression = `${previousValue} ${operation} ${display}`
      
      setDisplay(String(newValue))
      setPreviousValue('')
      setOperation(null)
      setWaitingForNewValue(true)

      addToHistory(expression, newValue)
    }
  }, [display, previousValue, operation])

  const handleClear = useCallback(() => {
    setDisplay('0')
    setPreviousValue('')
    setOperation(null)
    setWaitingForNewValue(false)
  }, [])

  const handleDecimal = useCallback(() => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }, [display, waitingForNewValue])

  const handleBackspace = useCallback(() => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1))
    } else {
      setDisplay('0')
    }
  }, [display])

  const addToHistory = async (expression: string, result: number, explanation?: string) => {
    const calculation: Calculation = {
      id: generateId(),
      expression,
      result,
      timestamp: new Date().toISOString(),
      userId: user?.id,
      isFavorite: false,
      explanation
    }

    setHistory(prev => [calculation, ...prev.slice(0, 49)])

    if (isAuthenticated) {
      try {
        await calculationService.saveCalculation(calculation)
        socketService.emit('calculation', calculation)
      } catch (error) {
        console.error('Failed to save calculation:', error)
      }
    }
  }

  const toggleVoiceInput = () => {
    setVoiceInput(!voiceInput)
    if (!voiceInput) {
      startVoiceRecording()
    } else {
      stopVoiceRecording()
    }
  }

  const startVoiceRecording = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = 'en-US'

      recognition.onstart = () => {
        setIsRecording(true)
      }

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        handleVoiceInput(transcript)
      }

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        setIsRecording(false)
        setVoiceInput(false)
      }

      recognition.onend = () => {
        setIsRecording(false)
        setVoiceInput(false)
      }

      recognition.start()
    } else {
      alert('Speech recognition is not supported in your browser')
      setVoiceInput(false)
    }
  }

  const stopVoiceRecording = () => {
    setIsRecording(false)
  }

  const handleVoiceInput = async (transcript: string) => {
    try {
      const response = await fetch('/api/calculations/parse-voice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ transcript }),
      })

      const data = await response.json()
      
      if (data.success && data.expression) {
        const result = evaluateExpression(data.expression)
        if (result !== null) {
          setDisplay(data.expression)
          setTimeout(() => {
            handleEquals()
          }, 500)
        }
      }
    } catch (error) {
      console.error('Failed to process voice input:', error)
    }
  }

  const clearHistory = async () => {
    setHistory([])
    
    if (isAuthenticated) {
      try {
        await calculationService.clearHistory()
        socketService.emit('history_clear')
      } catch (error) {
        console.error('Failed to clear history:', error)
      }
    }
  }

  const toggleFavorite = async (calculationId: string) => {
    setHistory(prev => prev.map(calc => 
      calc.id === calculationId ? { ...calc, isFavorite: !calc.isFavorite } : calc
    ))

    if (isAuthenticated) {
      try {
        const calculation = history.find(calc => calc.id === calculationId)
        if (calculation) {
          await calculationService.updateCalculation(calculationId, {
            isFavorite: !calculation.isFavorite
          })
          socketService.emit('favorite_toggle', {
            id: calculationId,
            isFavorite: !calculation.isFavorite
          })
        }
      } catch (error) {
        console.error('Failed to toggle favorite:', error)
      }
    }
  }

  return {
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
    toggleFavorite
  }
}
