import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'
import { Github, Mail } from 'lucide-react'

interface RegisterFormProps {
  onToggleMode: () => void
  onRegisterSuccess: () => void
}

export function RegisterForm({ onToggleMode, onRegisterSuccess }: RegisterFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp, signInWithProvider } = useAuth()

  const handleEmailRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password || !confirmPassword) return

    if (password !== confirmPassword) {
      toast.error('Password tidak cocok')
      return
    }

    if (password.length < 6) {
      toast.error('Password minimal 6 karakter')
      return
    }

    setLoading(true)
    const { error } = await signUp(email, password)
    
    if (error) {
      toast.error('Registrasi gagal: ' + error.message)
    } else {
      toast.success('Registrasi berhasil! Silakan cek email untuk verifikasi.')
      onRegisterSuccess()
    }
    setLoading(false)
  }

  const handleProviderRegister = async (provider: 'google' | 'github') => {
    setLoading(true)
    const { error } = await signInWithProvider(provider)
    
    if (error) {
      toast.error('Registrasi gagal: ' + error.message)
    }
    setLoading(false)
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          ZVHive
        </CardTitle>
        <CardDescription>
          Buat akun baru
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleEmailRegister} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Memuat...' : 'Daftar'}
          </Button>
        </form>

        <Separator />

        <div className="space-y-2">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => handleProviderRegister('google')}
            disabled={loading}
          >
            <Mail className="w-4 h-4 mr-2" />
            Daftar dengan Google
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => handleProviderRegister('github')}
            disabled={loading}
          >
            <Github className="w-4 h-4 mr-2" />
            Daftar dengan GitHub
          </Button>
        </div>

        <div className="text-center text-sm">
          <span className="text-muted-foreground">Sudah punya akun? </span>
          <button
            onClick={onToggleMode}
            className="text-purple-400 hover:text-purple-300 font-medium underline"
          >
            Masuk
          </button>
        </div>
      </CardContent>
    </Card>
  )
}