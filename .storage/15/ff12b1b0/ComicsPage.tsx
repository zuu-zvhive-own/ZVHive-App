import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { supabase, Comic } from '@/lib/supabase'
import { Search, BookOpen } from 'lucide-react'

interface ComicsPageProps {
  onComicSelect: (comic: Comic) => void
}

export function ComicsPage({ onComicSelect }: ComicsPageProps) {
  const [comics, setComics] = useState<Comic[]>([])
  const [filteredComics, setFilteredComics] = useState<Comic[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchComics()
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredComics(
        comics.filter(comic =>
          comic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          comic.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    } else {
      setFilteredComics(comics)
    }
  }, [searchQuery, comics])

  const fetchComics = async () => {
    try {
      const { data, error } = await supabase
        .from('comics')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setComics(data || [])
    } catch (error) {
      console.error('Error fetching comics:', error)
      // Mock data for demo
      setComics([
        {
          id: '1',
          title: 'One Piece',
          type: 'comic',
          cover_url: 'https://via.placeholder.com/300x400/6D28D9/FFFFFF?text=One+Piece',
          description: 'Petualangan Monkey D. Luffy mencari harta karun One Piece',
          chapters: Array.from({ length: 50 }, (_, i) => ({
            id: i + 1,
            title: `Chapter ${i + 1}`,
            pages: 20
          })),
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Solo Leveling',
          type: 'manhwa',
          cover_url: 'https://via.placeholder.com/300x400/3B82F6/FFFFFF?text=Solo+Leveling',
          description: 'Sung Jin-Woo, hunter terlemah yang menjadi yang terkuat',
          chapters: Array.from({ length: 30 }, (_, i) => ({
            id: i + 1,
            title: `Chapter ${i + 1}`,
            pages: 25
          })),
          created_at: new Date().toISOString()
        },
        {
          id: '3',
          title: 'Battle Through The Heavens',
          type: 'manhua',
          cover_url: 'https://via.placeholder.com/300x400/8B5CF6/FFFFFF?text=BTTH',
          description: 'Xiao Yan dalam perjalanan kultivasi untuk menjadi yang terkuat',
          chapters: Array.from({ length: 100 }, (_, i) => ({
            id: i + 1,
            title: `Chapter ${i + 1}`,
            pages: 15
          })),
          created_at: new Date().toISOString()
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'comic': return 'bg-blue-500'
      case 'manhwa': return 'bg-green-500'
      case 'manhua': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  if (loading) {
    return (
      <div className="p-4 space-y-4">
        <div className="animate-pulse space-y-4">
          {[...Array(6)].map((_, i) => (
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
          placeholder="Cari comics, manhwa, manhua..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filteredComics.map((comic) => (
          <Card 
            key={comic.id} 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onComicSelect(comic)}
          >
            <CardContent className="p-0">
              <div className="relative">
                <img
                  src={comic.cover_url}
                  alt={comic.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <Badge 
                  className={`absolute top-2 right-2 ${getTypeColor(comic.type)} text-white`}
                >
                  {comic.type.toUpperCase()}
                </Badge>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm mb-1 line-clamp-1">
                  {comic.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                  {comic.description}
                </p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <BookOpen className="w-3 h-3 mr-1" />
                  {comic.chapters.length} Chapter
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredComics.length === 0 && (
        <div className="text-center py-8">
          <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {searchQuery ? 'Tidak ada hasil ditemukan' : 'Belum ada comics tersedia'}
          </p>
        </div>
      )}
    </div>
  )
}