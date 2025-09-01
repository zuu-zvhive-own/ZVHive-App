import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { supabase, Post } from '@/lib/supabase'
import { useAuth } from '@/hooks/useAuth'
import { Heart, MessageCircle, Share, Plus, User, Image } from 'lucide-react'
import { toast } from 'sonner'

export function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [newPost, setNewPost] = useState('')
  const [loading, setLoading] = useState(true)
  const [posting, setPosting] = useState(false)
  const [showCreatePost, setShowCreatePost] = useState(false)
  const { user, profile } = useAuth()

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          profiles (
            username,
            avatar
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error
      setPosts(data || [])
    } catch (error) {
      console.error('Error fetching posts:', error)
      // Mock data for demo
      setPosts([
        {
          id: '1',
          user_id: 'user1',
          content: 'Baru selesai baca One Piece chapter terbaru! Ceritanya makin seru nih 🔥',
          images: [],
          likes: 15,
          created_at: new Date(Date.now() - 3600000).toISOString(),
          profiles: {
            username: 'otaku_lover',
            avatar: 'https://via.placeholder.com/40x40/6D28D9/FFFFFF?text=OL'
          }
        },
        {
          id: '2',
          user_id: 'user2',
          content: 'Siapa yang udah nonton Attack on Titan season final? Ending-nya bikin nangis 😭',
          images: [],
          likes: 23,
          created_at: new Date(Date.now() - 7200000).toISOString(),
          profiles: {
            username: 'anime_watcher',
            avatar: 'https://via.placeholder.com/40x40/3B82F6/FFFFFF?text=AW'
          }
        },
        {
          id: '3',
          user_id: 'user3',
          content: 'Rekomendasi manhwa bagus dong! Lagi nyari yang genre action-romance',
          images: [],
          likes: 8,
          created_at: new Date(Date.now() - 10800000).toISOString(),
          profiles: {
            username: 'manhwa_reader',
            avatar: 'https://via.placeholder.com/40x40/8B5CF6/FFFFFF?text=MR'
          }
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePost = async () => {
    if (!newPost.trim() || !user) return

    setPosting(true)
    try {
      const { data, error } = await supabase
        .from('posts')
        .insert({
          user_id: user.id,
          content: newPost.trim(),
          images: [],
          likes: 0
        })
        .select(`
          *,
          profiles (
            username,
            avatar
          )
        `)
        .single()

      if (error) throw error

      setPosts([data, ...posts])
      setNewPost('')
      setShowCreatePost(false)
      toast.success('Post berhasil dibuat!')
    } catch (error) {
      console.error('Error creating post:', error)
      toast.error('Gagal membuat post')
    } finally {
      setPosting(false)
    }
  }

  const formatTimeAgo = (dateString: string) => {
    const now = new Date()
    const date = new Date(dateString)
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return 'Baru saja'
    if (diffInMinutes < 60) return `${diffInMinutes} menit yang lalu`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} jam yang lalu`
    return `${Math.floor(diffInMinutes / 1440)} hari yang lalu`
  }

  if (loading) {
    return (
      <div className="p-4 space-y-4">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-muted rounded-lg h-32" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4 pb-20">
      {/* Create Post Button */}
      <Button
        onClick={() => setShowCreatePost(!showCreatePost)}
        className="w-full"
        variant={showCreatePost ? "secondary" : "default"}
      >
        <Plus className="w-4 h-4 mr-2" />
        {showCreatePost ? 'Batal' : 'Buat Post'}
      </Button>

      {/* Create Post Form */}
      {showCreatePost && (
        <Card>
          <CardContent className="p-4 space-y-4">
            <div className="flex items-start space-x-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={profile?.avatar} />
                <AvatarFallback>
                  <User className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-3">
                <Textarea
                  placeholder="Apa yang sedang kamu pikirkan?"
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  className="resize-none"
                  rows={3}
                />
                <div className="flex items-center justify-between">
                  <Button variant="ghost" size="sm">
                    <Image className="w-4 h-4 mr-2" />
                    Foto
                  </Button>
                  <Button 
                    onClick={handleCreatePost}
                    disabled={!newPost.trim() || posting}
                    size="sm"
                  >
                    {posting ? 'Memposting...' : 'Post'}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={post.profiles?.avatar} />
                  <AvatarFallback>
                    <User className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold text-sm">
                    {post.profiles?.username || 'Anonymous'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatTimeAgo(post.created_at)}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm mb-4 whitespace-pre-wrap">
                {post.content}
              </p>
              
              {/* Post Actions */}
              <div className="flex items-center justify-between pt-3 border-t">
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <Heart className="w-4 h-4 mr-2" />
                  {post.likes}
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Komentar
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <Share className="w-4 h-4 mr-2" />
                  Bagikan
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-8">
          <MessageCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            Belum ada post di komunitas
          </p>
        </div>
      )}
    </div>
  )
}