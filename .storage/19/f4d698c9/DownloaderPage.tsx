import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Download, Link, Play, Image, Music } from 'lucide-react'
import { toast } from 'sonner'

interface DownloadResult {
  title: string
  thumbnail: string
  url: string
  quality: string
  size: string
  type: 'video' | 'audio' | 'image'
}

export function DownloaderPage() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<DownloadResult | null>(null)
  const [activeTab, setActiveTab] = useState('youtube')

  const handleDownload = async () => {
    if (!url.trim()) {
      toast.error('Masukkan URL terlebih dahulu')
      return
    }

    setLoading(true)
    try {
      // Mock API call - replace with actual API
      const apiUrl = import.meta.env.VITE_DOWNLOADER_API_URL || 'https://api.vreden.my.id'
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock result based on platform
      let mockResult: DownloadResult
      
      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        mockResult = {
          title: 'Sample YouTube Video',
          thumbnail: 'https://via.placeholder.com/320x180/6D28D9/FFFFFF?text=YouTube',
          url: '#',
          quality: '720p',
          size: '25.4 MB',
          type: 'video'
        }
      } else if (url.includes('tiktok.com')) {
        mockResult = {
          title: 'Sample TikTok Video',
          thumbnail: 'https://via.placeholder.com/320x180/3B82F6/FFFFFF?text=TikTok',
          url: '#',
          quality: '720p',
          size: '12.8 MB',
          type: 'video'
        }
      } else if (url.includes('instagram.com')) {
        mockResult = {
          title: 'Sample Instagram Post',
          thumbnail: 'https://via.placeholder.com/320x180/8B5CF6/FFFFFF?text=Instagram',
          url: '#',
          quality: '1080p',
          size: '8.2 MB',
          type: 'image'
        }
      } else {
        mockResult = {
          title: 'Sample Media File',
          thumbnail: 'https://via.placeholder.com/320x180/10B981/FFFFFF?text=Media',
          url: '#',
          quality: 'HD',
          size: '15.6 MB',
          type: 'video'
        }
      }
      
      setResult(mockResult)
      toast.success('Berhasil menganalisis URL!')
    } catch (error) {
      console.error('Download error:', error)
      toast.error('Gagal menganalisis URL')
    } finally {
      setLoading(false)
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />
      case 'audio': return <Music className="w-4 h-4" />
      case 'image': return <Image className="w-4 h-4" />
      default: return <Download className="w-4 h-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-blue-500'
      case 'audio': return 'bg-green-500'
      case 'image': return 'bg-purple-500'
      default: return 'bg-gray-500'
    }
  }

  const TabContent = ({ platform, placeholder }: { platform: string, placeholder: string }) => (
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Masukkan URL {platform} yang ingin didownload
        </p>
        <div className="flex space-x-2">
          <Input
            placeholder={placeholder}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1"
          />
          <Button onClick={handleDownload} disabled={loading}>
            {loading ? 'Memproses...' : 'Analisis'}
          </Button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="p-4 space-y-6 pb-20">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Download className="w-5 h-5 mr-2" />
            Media Downloader
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="youtube">YouTube</TabsTrigger>
              <TabsTrigger value="tiktok">TikTok</TabsTrigger>
              <TabsTrigger value="instagram">Instagram</TabsTrigger>
              <TabsTrigger value="others">Lainnya</TabsTrigger>
            </TabsList>
            
            <TabsContent value="youtube">
              <TabContent 
                platform="YouTube video" 
                placeholder="https://youtube.com/watch?v=..." 
              />
            </TabsContent>
            
            <TabsContent value="tiktok">
              <TabContent 
                platform="TikTok video" 
                placeholder="https://tiktok.com/@user/video/..." 
              />
            </TabsContent>
            
            <TabsContent value="instagram">
              <TabContent 
                platform="Instagram post" 
                placeholder="https://instagram.com/p/..." 
              />
            </TabsContent>
            
            <TabsContent value="others">
              <TabContent 
                platform="media" 
                placeholder="https://example.com/media..." 
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Download Result */}
      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Hasil Analisis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-4">
              <img
                src={result.thumbnail}
                alt={result.title}
                className="w-32 h-18 object-cover rounded-lg"
              />
              <div className="flex-1 space-y-2">
                <h3 className="font-semibold line-clamp-2">{result.title}</h3>
                <div className="flex items-center space-x-2">
                  <Badge className={`${getTypeColor(result.type)} text-white`}>
                    {getIcon(result.type)}
                    <span className="ml-1">{result.type.toUpperCase()}</span>
                  </Badge>
                  <Badge variant="outline">{result.quality}</Badge>
                  <Badge variant="outline">{result.size}</Badge>
                </div>
                <Button className="w-full mt-3">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Cara Menggunakan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">1</div>
            <p className="text-sm">Pilih platform yang sesuai (YouTube, TikTok, Instagram, atau Lainnya)</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">2</div>
            <p className="text-sm">Paste URL media yang ingin didownload</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">3</div>
            <p className="text-sm">Klik tombol "Analisis" untuk memproses URL</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">4</div>
            <p className="text-sm">Klik tombol "Download" untuk mengunduh media</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}