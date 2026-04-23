import React from 'react'
import { Calculation } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Star, Trash2, Copy } from 'lucide-react'
import { formatNumber, copyToClipboard } from '@/lib/utils'

interface HistoryPanelProps {
  history: Calculation[]
  onClear: () => void
  onSelect: (calculation: Calculation) => void
}

export function HistoryPanel({ history, onClear, onSelect }: HistoryPanelProps) {
  const handleCopy = async (text: string) => {
    try {
      await copyToClipboard(text)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          History
        </h3>
        {history.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClear}
            className="text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-8 text-slate-500 dark:text-slate-400">
          <p>No calculations yet</p>
          <p className="text-sm mt-1">Start calculating to see your history</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {history.map((calculation) => (
            <Card
              key={calculation.id}
              className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              onClick={() => onSelect(calculation)}
            >
              <CardContent className="p-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-sm text-slate-900 dark:text-slate-100 break-all">
                      {calculation.expression}
                    </div>
                    <div className="font-mono text-lg font-semibold text-blue-600 dark:text-blue-400 mt-1">
                      = {formatNumber(calculation.result)}
                    </div>
                    {calculation.explanation && (
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                        {calculation.explanation}
                      </div>
                    )}
                    <div className="text-xs text-slate-500 dark:text-slate-500 mt-2">
                      {new Date(calculation.timestamp).toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 ml-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCopy(`${calculation.expression} = ${calculation.result}`)
                      }}
                      className="h-8 w-8 p-0"
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                      className={`h-8 w-8 p-0 ${
                        calculation.isFavorite
                          ? 'text-yellow-500 hover:text-yellow-600'
                          : 'text-slate-400 hover:text-slate-500'
                      }`}
                    >
                      <Star className="h-3 w-3 fill-current" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
