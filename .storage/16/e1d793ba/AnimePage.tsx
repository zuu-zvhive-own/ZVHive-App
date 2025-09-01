import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { supabase, Anime } from '@/lib/supabase'
import { Search, Play } from 'lucide-react'

interface AnimePageProps {
  onAnimeSelect: (anime: Anime) => void
}

export function AnimePage({ onAnimeSelect }: AnimePageProps) {
  const [animes, setAnimes] = useState<Anime[]>([])
  const [filteredAnimes, setFilteredAnimes] = useState<Anime[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnimes()
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredAnimes(
        animes.filter(anime =>
          anime.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          anime.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    } else {
      setFilteredAnimes(animes)
    }
  }, [searchQuery, animes])

  const fetchAnimes = async () => {
    try {
      const { data, error } = await supabase
        .from('anime')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setAnimes(data || [])
    } catch (error) {
      console.error('Error fetching animes:', error)
      // Mock data for demo
      setAnimes([
        {
          id: '1',
          title: 'Attack on Titan',
          type: 'anime',
          cover_url: 'https://via.placeholder.com/300x400/6D28D9/FFFFFF?text=AOT',
          description: 'Manusia melawan titan raksasa untuk bertahan hidup',
          episodes: Array.from({ length: 25 }, (_, i) => ({
            id: i + 1,
            title: `Episode ${i + 1}`,
            duration: '24:00'
          })),
          created_at: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Demon Slayer',
          type: 'anime',
          cover_url: 'https://via.placeholder.com/300x400/3B82F6/FFFFFF?text=Demon+Slayer',
          description: 'Tanjiro berjuang melawan iblis untuk menyelamatkan adiknya',
          episodes: Array.from({ length: 22 }, (_, i) => ({
            id: i + 1,
            title: `Episode ${i + 1}`,
            duration: '24:00'
          })),
          created_at: new Date().toISOString()
        },
        {
          id: '3',
          title: 'Battle Through The Heavens',
          type: 'donghua',
          cover_url: 'https://via.placeholder.com/300x400/8B5CF6/FFFFFF?text=BTTH+Donghua',
          description: 'Adaptasi donghua dari novel terkenal tentang kultivasi',
          episodes: Array.from({ length: 36 }, (_, i) => ({
            id: i + 1,
            title: `Episode ${i + 1}`,
            duration: '20:00'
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
      case 'anime': return 'bg-blue-500'
      case 'donghua': return 'bg-red-500'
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
          placeholder="Cari anime, donghua..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filteredAnimes.map((anime) => (
          <Card 
            key={anime.id} 
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onAnimeSelect(anime)}
          >
            <CardContent className="p-0">
              <div className="relative">
                <img
                  src={anime.cover_url}
                  alt={anime.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <Badge 
                  className={`absolute top-2 right-2 ${getTypeColor(anime.type)} text-white`}
                >
                  {anime.type.toUpperCase()}
                </Badge>
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-t-lg">
                  <Play className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm mb-1 line-clamp-1">
                  {anime.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                  {anime.description}
                </p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Play className="w-3 h-3 mr-1" />
                  {anime.episodes.length} Episode
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAnimes.length === 0 && (
        <div className="text-center py-8">
          <Play className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {searchQuery ? 'Tidak ada hasil ditemukan' : 'Belum ada anime tersedia'}
          </p>
        </div>
      )}
    </div>
  )
}