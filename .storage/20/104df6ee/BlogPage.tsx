import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { supabase, Blog } from '@/lib/supabase'
import { Search, Calendar, Clock, FileText } from 'lucide-react'

interface BlogPageProps {
  onBlogSelect: (blog: Blog) => void
}

export function BlogPage({ onBlogSelect }: BlogPageProps) {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [filteredBlogs, setFilteredBlogs] = useState<Blog[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBlogs()
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredBlogs(
        blogs.filter(blog =>
          blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          blog.content.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    } else {
      setFilteredBlogs(blogs)
    }
  }, [searchQuery, blogs])

  const fetchBlogs = async () => {
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setBlogs(data || [])
    } catch (error) {
      console.error('Error fetching blogs:', error)
      // Mock data for demo
      setBlogs([
        {
          id: '1',
          title: 'Tips Membaca Manga untuk Pemula',
          content: `# Tips Membaca Manga untuk Pemula

Manga adalah komik asal Jepang yang memiliki ciri khas tersendiri. Bagi pemula, berikut beberapa tips untuk menikmati manga:

## 1. Mulai dari Genre yang Disukai
- **Shonen**: Action, petualangan (One Piece, Naruto)
- **Shoujo**: Romance, drama (Fruits Basket)
- **Seinen**: Dewasa, kompleks (Attack on Titan)

## 2. Cara Membaca yang Benar
Manga dibaca dari kanan ke kiri, berbeda dengan komik barat.

## 3. Rekomendasi Manga Pemula
- Death Note
- My Hero Academia  
- Demon Slayer
- One Punch Man

Selamat membaca!`,
          created_at: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: '2',
          title: 'Perbedaan Anime, Manga, dan Light Novel',
          content: `# Perbedaan Anime, Manga, dan Light Novel

Sering bingung dengan istilah-istilah ini? Mari kita bahas perbedaannya:

## Anime
- Format video/animasi
- Biasanya adaptasi dari manga atau light novel
- Durasi terbatas per episode

## Manga
- Komik Jepang dalam format cetak/digital
- Dibaca dari kanan ke kiri
- Lebih detail daripada anime

## Light Novel
- Novel ringan dengan ilustrasi
- Target remaja dan dewasa muda
- Sering diadaptasi menjadi anime/manga

Masing-masing memiliki keunikan tersendiri!`,
          created_at: new Date(Date.now() - 172800000).toISOString()
        },
        {
          id: '3',
          title: 'Rekomendasi Manhwa Terbaik 2024',
          content: `# Rekomendasi Manhwa Terbaik 2024

Manhwa (komik Korea) semakin populer. Berikut rekomendasi terbaik:

## Action/Fantasy
1. **Solo Leveling** - Hunter terlemah jadi terkuat
2. **Tower of God** - Petualangan menaiki menara
3. **The God of High School** - Turnamen pertarungan

## Romance
1. **True Beauty** - Tentang kecantikan dan kepercayaan diri
2. **My ID is Gangnam Beauty** - Drama kampus
3. **Cheese in the Trap** - Romance kompleks

## Slice of Life
1. **Yumi's Cells** - Kehidupan dari sudut pandang sel
2. **Age Matters** - Romance lintas generasi

Semua tersedia di platform legal!`,
          created_at: new Date(Date.now() - 259200000).toISOString()
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200
    const wordCount = content.split(' ').length
    const minutes = Math.ceil(wordCount / wordsPerMinute)
    return `${minutes} menit baca`
  }

  const getExcerpt = (content: string, maxLength: number = 150) => {
    const plainText = content.replace(/[#*`]/g, '').trim()
    return plainText.length > maxLength 
      ? plainText.substring(0, maxLength) + '...'
      : plainText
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
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Cari artikel blog..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-4">
        {filteredBlogs.map((blog) => (
          <Card 
            key={blog.id} 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onBlogSelect(blog)}
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-lg line-clamp-2">
                {blog.title}
              </CardTitle>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {formatDate(blog.created_at)}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {getReadingTime(blog.content)}
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                {getExcerpt(blog.content)}
              </p>
              <Badge variant="secondary" className="text-xs">
                <FileText className="w-3 h-3 mr-1" />
                Artikel
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBlogs.length === 0 && (
        <div className="text-center py-8">
          <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {searchQuery ? 'Tidak ada artikel ditemukan' : 'Belum ada artikel tersedia'}
          </p>
        </div>
      )}
    </div>
  )
}