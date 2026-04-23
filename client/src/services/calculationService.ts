import axios from 'axios'
import { Calculation } from '@/types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('calculator_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const calculationService = {
  async evaluateExpression(expression: string) {
    try {
      const response = await api.post('/calculations/evaluate', { expression })
      return response.data
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Failed to evaluate expression')
    }
  },

  async saveCalculation(calculation: Omit<Calculation, 'id' | 'timestamp'>) {
    try {
      const response = await api.post('/calculations', calculation)
      return response.data.data
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Failed to save calculation')
    }
  },

  async getHistory(page = 1, limit = 20, favorite?: boolean) {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      })
      
      if (favorite !== undefined) {
        params.append('favorite', favorite.toString())
      }

      const response = await api.get(`/calculations?${params}`)
      return response.data.data.calculations
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Failed to get history')
    }
  },

  async getCalculation(id: string) {
    try {
      const response = await api.get(`/calculations/${id}`)
      return response.data.data
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Failed to get calculation')
    }
  },

  async updateCalculation(id: string, updates: Partial<Calculation>) {
    try {
      const response = await api.put(`/calculations/${id}`, updates)
      return response.data.data
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Failed to update calculation')
    }
  },

  async deleteCalculation(id: string) {
    try {
      await api.delete(`/calculations/${id}`)
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Failed to delete calculation')
    }
  },

  async clearHistory() {
    try {
      await api.delete('/calculations')
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Failed to clear history')
    }
  },

  async getExplanation(expression: string) {
    try {
      const response = await api.post('/calculations/explain', { expression })
      return response.data.data.explanation
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Failed to get explanation')
    }
  },

  async parseVoiceInput(transcript: string) {
    try {
      const response = await api.post('/calculations/parse-voice', { transcript })
      return response.data.data.expression
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Failed to parse voice input')
    }
  }
}
