import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/hooks/useAuth'
import { Search, MessageCircle, Send, User, Plus } from 'lucide-react'

interface ChatUser {
  id: string
  username: string
  avatar?: string
  lastMessage?: string
  lastMessageTime?: string
  unreadCount?: number
  isOnline?: boolean
}

interface ChatPageProps {
  onChatSelect: (user: ChatUser) => void
}

export function ChatPage({ onChatSelect }: ChatPageProps) {
  const [chatUsers, setChatUsers] = useState<ChatUser[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredUsers, setFilteredUsers] = useState<ChatUser[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    fetchChatUsers()
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredUsers(
        chatUsers.filter(chatUser =>
          chatUser.username.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    } else {
      setFilteredUsers(chatUsers)
    }
  }, [searchQuery, chatUsers])

  const fetchChatUsers = async () => {
    try {
      // In real app, fetch from messages table with joins
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .neq('id', user?.id)
        .limit(20)

      if (error) throw error
      
      const users: ChatUser[] = (data || []).map(profile => ({
        id: profile.id,
        username: profile.username,
        avatar: profile.avatar,
        lastMessage: 'Tap untuk mulai chat',
        lastMessageTime: '',
        unreadCount: 0,
        isOnline: Math.random() > 0.5 // Random online status for demo
      }))
      
      setChatUsers(users)
    } catch (error) {
      console.error('Error fetching chat users:', error)
      // Mock data for demo
      setChatUsers([
        {
          id: '1',
          username: 'otaku_lover',
          avatar: 'https://via.placeholder.com/40x40/6D28D9/FFFFFF?text=OL',
          lastMessage: 'Udah baca One Piece chapter terbaru?',
          lastMessageTime: '2 menit',
          unreadCount: 2,
          isOnline: true
        },
        {
          id: '2',
          username: 'anime_watcher',
          avatar: 'https://via.placeholder.com/40x40/3B82F6/FFFFFF?text=AW',
          lastMessage: 'Rekomendasi anime bagus dong',
          lastMessageTime: '1 jam',
          unreadCount: 0,
          isOnline: true
        },
        {
          id: '3',
          username: 'manhwa_reader',
          avatar: 'https://via.placeholder.com/40x40/8B5CF6/FFFFFF?text=MR',
          lastMessage: 'Solo Leveling keren banget!',
          lastMessageTime: '3 jam',
          unreadCount: 1,
          isOnline: false
        },
        {
          id: '4',
          username: 'manga_collector',
          avatar: 'https://via.placeholder.com/40x40/10B981/FFFFFF?text=MC',
          lastMessage: 'Koleksi manga baru datang nih',
          lastMessageTime: '1 hari',
          unreadCount: 0,
          isOnline: false
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (timeString: string) => {
    if (!timeString) return ''
    return timeString
  }

  if (loading) {
    return (
      <div className="p-4 space-y-4">
        <div className="animate-pulse space-y-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-muted rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded w-1/3" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Cari pengguna..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button size="icon" variant="outline">
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-2">
        {filteredUsers.map((chatUser) => (
          <Card 
            key={chatUser.id}
            className="cursor-pointer hover:bg-accent transition-colors"
            onClick={() => onChatSelect(chatUser)}
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={chatUser.avatar} />
                    <AvatarFallback>
                      <User className="w-6 h-6" />
                    </AvatarFallback>
                  </Avatar>
                  {chatUser.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-sm truncate">
                      {chatUser.username}
                    </h3>
                    <div className="flex items-center space-x-2">
                      {chatUser.lastMessageTime && (
                        <span className="text-xs text-muted-foreground">
                          {formatTime(chatUser.lastMessageTime)}
                        </span>
                      )}
                      {chatUser.unreadCount && chatUser.unreadCount > 0 && (
                        <Badge className="bg-purple-500 text-white text-xs min-w-[20px] h-5 flex items-center justify-center">
                          {chatUser.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    {chatUser.lastMessage}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-8">
          <MessageCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {searchQuery ? 'Tidak ada pengguna ditemukan' : 'Belum ada chat tersedia'}
          </p>
        </div>
      )}
    </div>
  )
}