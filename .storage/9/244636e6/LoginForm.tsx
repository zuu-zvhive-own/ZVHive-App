import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'
import { Github, Mail } from 'lucide-react'

interface LoginFormProps {
  onToggleMode: () => void
}

export function LoginForm({ onToggleMode }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, signInWithProvider } = useAuth()

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) return

    setLoading(true)
    const { error } = await signIn(email, password)
    
    if (error) {
      toast.error('Login gagal: ' + error.message)
    } else {
      toast.success('Login berhasil!')
    }
    setLoading(false)
  }

  const handleProviderLogin = async (provider: 'google' | 'github') => {
    setLoading(true)
    const { error } = await signInWithProvider(provider)
    
    if (error) {
      toast.error('Login gagal: ' + error.message)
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
          Masuk ke akun Anda
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleEmailLogin} className="space-y-4">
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
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Memuat...' : 'Masuk'}
          </Button>
        </form>

        <Separator />

        <div className="space-y-2">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => handleProviderLogin('google')}
            disabled={loading}
          >
            <Mail className="w-4 h-4 mr-2" />
            Masuk dengan Google
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => handleProviderLogin('github')}
            disabled={loading}
          >
            <Github className="w-4 h-4 mr-2" />
            Masuk dengan GitHub
          </Button>
        </div>

        <div className="text-center text-sm">
          <span className="text-muted-foreground">Belum punya akun? </span>
          <button
            onClick={onToggleMode}
            className="text-purple-400 hover:text-purple-300 font-medium underline"
          >
            Registrasi
          </button>
        </div>
      </CardContent>
    </Card>
  )
}