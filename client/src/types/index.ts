export interface User {
  id: string
  email: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
}

export interface CalculatorState {
  display: string
  previousValue: string
  operation: string | null
  waitingForNewValue: boolean
  history: Calculation[]
  voiceInput: boolean
  isRecording: boolean
}

export interface Calculation {
  id: string
  expression: string
  result: number
  timestamp: string
  userId?: string
  isFavorite: boolean
  explanation?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name: string
}

export interface VoiceRecognitionResult {
  transcript: string
  confidence: number
  isFinal: boolean
}

export interface MathExpression {
  expression: string
  result: number
  steps: string[]
  isValid: boolean
  error?: string
}

export interface SyncStatus {
  isOnline: boolean
  lastSync: string | null
  pendingSync: number
}
