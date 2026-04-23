import React from 'react'
import { Calculator } from './components/Calculator'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './components/ThemeProvider'
import { Toaster } from './components/ui/toaster'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen bg-background">
          <Calculator />
          <Toaster />
        </div>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
