import { useState } from 'react'
import { LoginForm } from '@/components/auth/LoginForm'
import { RegisterForm } from '@/components/auth/RegisterForm'
import { ProfileSetup } from '@/components/auth/ProfileSetup'

interface AuthPageProps {
  onAuthComplete: () => void
}

export function AuthPage({ onAuthComplete }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'setup'>('login')

  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login')
  }

  const handleRegisterSuccess = () => {
    setMode('setup')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="w-full max-w-md">
        {mode === 'login' && (
          <LoginForm onToggleMode={toggleMode} />
        )}
        {mode === 'register' && (
          <RegisterForm 
            onToggleMode={toggleMode} 
            onRegisterSuccess={handleRegisterSuccess}
          />
        )}
        {mode === 'setup' && (
          <ProfileSetup onComplete={onAuthComplete} />
        )}
      </div>
    </div>
  )
}