import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'
import { Upload, User } from 'lucide-react'

interface ProfileSetupProps {
  onComplete: () => void
}

export function ProfileSetup({ onComplete }: ProfileSetupProps) {
  const [username, setUsername] = useState('')
  const [avatar, setAvatar] = useState('')
  const [loading, setLoading] = useState(false)
  const { user, updateProfile } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!username.trim()) {
      toast.error('Username wajib diisi')
      return
    }

    if (!user) return

    setLoading(true)
    const { error } = await updateProfile({
      id: user.id,
      email: user.email || '',
      username: username.trim(),
      avatar: avatar || undefined
    })

    if (error) {
      toast.error('Gagal menyimpan profil: ' + error.message)
    } else {
      toast.success('Profil berhasil disimpan!')
      onComplete()
    }
    setLoading(false)
  }

  const handleSkip = () => {
    if (!user) return
    
    setLoading(true)
    updateProfile({
      id: user.id,
      email: user.email || '',
      username: `user_${user.id.slice(0, 8)}`,
      avatar: undefined
    }).then(({ error }) => {
      if (error) {
        toast.error('Gagal menyimpan profil: ' + error.message)
      } else {
        onComplete()
      }
      setLoading(false)
    })
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Selamat Datang!</CardTitle>
        <CardDescription>
          Lengkapi profil Anda untuk melanjutkan
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src={avatar} />
              <AvatarFallback>
                <User className="w-8 h-8" />
              </AvatarFallback>
            </Avatar>
            <div className="space-y-2 w-full">
              <Label htmlFor="avatar">URL Avatar (Opsional)</Label>
              <div className="flex space-x-2">
                <Input
                  id="avatar"
                  type="url"
                  placeholder="https://example.com/avatar.jpg"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                />
                <Button type="button" variant="outline" size="icon">
                  <Upload className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="username">Username *</Label>
            <Input
              id="username"
              type="text"
              placeholder="username_anda"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="flex space-x-2">
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? 'Menyimpan...' : 'Simpan'}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleSkip}
              disabled={loading}
            >
              Lewati
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}