import React, { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Mic, MicOff, Loader2 } from 'lucide-react'

interface VoiceInputProps {
  onResult: (transcript: string) => void
  isRecording: boolean
}

export function VoiceInput({ onResult, isRecording }: VoiceInputProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [transcript, setTranscript] = useState('')

  useEffect(() => {
    if (!isRecording) {
      setTranscript('')
    }
  }, [isRecording])

  const handleVoiceResult = (event: any) => {
    const currentTranscript = event.results[0][0].transcript
    setTranscript(currentTranscript)
    
    if (event.results[0].isFinal) {
      setIsProcessing(true)
      onResult(currentTranscript)
      
      setTimeout(() => {
        setIsProcessing(false)
        setTranscript('')
      }, 1000)
    }
  }

  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div className="flex items-center justify-center">
          <div className="relative">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
              isRecording 
                ? 'bg-red-500 animate-pulse' 
                : 'bg-slate-200 dark:bg-slate-700'
            }`}>
              {isRecording ? (
                <MicOff className="h-8 w-8 text-white" />
              ) : (
                <Mic className="h-8 w-8 text-slate-600 dark:text-slate-300" />
              )}
            </div>
            {isRecording && (
              <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping" />
            )}
          </div>
        </div>

        {isRecording && (
          <div className="text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Listening... Speak clearly
            </p>
          </div>
        )}

        {transcript && (
          <div className="text-center">
            <p className="text-lg font-medium text-slate-900 dark:text-slate-100">
              "{transcript}"
            </p>
          </div>
        )}

        {isProcessing && (
          <div className="flex items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
            <span className="ml-2 text-sm text-slate-600 dark:text-slate-400">
              Processing...
            </span>
          </div>
        )}

        <div className="text-center">
          <p className="text-xs text-slate-500 dark:text-slate-500">
            Say expressions like "two plus three" or "ten divided by two"
          </p>
        </div>
      </div>
    </Card>
  )
}
