import { useState, useEffect } from 'react'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useAuth } from '@/hooks/useAuth'
import { AuthPage } from '@/pages/AuthPage'
import { ComicsPage } from '@/pages/comics/ComicsPage'
import { AnimePage } from '@/pages/anime/AnimePage'
import { CommunityPage } from '@/pages/community/CommunityPage'
import { BlogPage } from '@/pages/blog/BlogPage'
import { ChatPage } from '@/pages/chat/ChatPage'
import { DownloaderPage } from '@/pages/downloader/DownloaderPage'
import { TopBar } from '@/components/navigation/TopBar'
import { BottomNav } from '@/components/navigation/BottomNav'
import { Comic, Anime, Blog } from '@/lib/supabase'

interface ChatUser {
  id: string
  username: string
  avatar?: string
  lastMessage?: string
  lastMessageTime?: string
  unreadCount?: number
  isOnline?: boolean
}

const App = () => {
  const { user, profile, loading } = useAuth()
  const [activeTab, setActiveTab] = useState('comics')
  const [showDownloader, setShowDownloader] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  // Check if user needs profile setup
  const needsProfileSetup = user && (!profile || !profile.username)

  const getPageTitle = () => {
    if (showDownloader) return 'Downloader'
    if (showSettings) return 'Pengaturan'
    
    switch (activeTab) {
      case 'comics': return 'Comics'
      case 'anime': return 'Anime' 
      case 'community': return 'Community'
      case 'blog': return 'Blog'
      case 'chat': return 'Chat'
      default: return 'ZVHive'
    }
  }

  const handleComicSelect = (comic: Comic) => {
    // Navigate to comic detail - implement later
    console.log('Selected comic:', comic)
  }

  const handleAnimeSelect = (anime: Anime) => {
    // Navigate to anime detail - implement later
    console.log('Selected anime:', anime)
  }

  const handleBlogSelect = (blog: Blog) => {
    // Navigate to blog detail - implement later
    console.log('Selected blog:', blog)
  }

  const handleChatSelect = (user: ChatUser) => {
    // Navigate to chat room - implement later
    console.log('Selected chat user:', user)
  }

  const handleSettingsClick = () => {
    setShowSettings(true)
    setShowDownloader(false)
  }

  const handleDownloaderClick = () => {
    setShowDownloader(true)
    setShowSettings(false)
  }

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    setShowDownloader(false)
    setShowSettings(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-white">Memuat...</p>
        </div>
      </div>
    )
  }

  // Show auth page if not logged in or needs profile setup
  if (!user || needsProfileSetup) {
    return (
      <TooltipProvider>
        <Toaster />
        <AuthPage onAuthComplete={() => window.location.reload()} />
      </TooltipProvider>
    )
  }

  const renderCurrentPage = () => {
    if (showDownloader) {
      return <DownloaderPage />
    }

    if (showSettings) {
      return (
        <div className="p-4 pb-20">
          <div className="text-center py-8">
            <h2 className="text-xl font-semibold mb-4">Pengaturan</h2>
            <p className="text-muted-foreground">Halaman pengaturan akan segera hadir</p>
          </div>
        </div>
      )
    }

    switch (activeTab) {
      case 'comics':
        return <ComicsPage onComicSelect={handleComicSelect} />
      case 'anime':
        return <AnimePage onAnimeSelect={handleAnimeSelect} />
      case 'community':
        return <CommunityPage />
      case 'blog':
        return <BlogPage onBlogSelect={handleBlogSelect} />
      case 'chat':
        return <ChatPage onChatSelect={handleChatSelect} />
      default:
        return <ComicsPage onComicSelect={handleComicSelect} />
    }
  }

  return (
    <TooltipProvider>
      <Toaster />
      <div className="min-h-screen bg-background">
        <TopBar 
          title={getPageTitle()}
          onSettingsClick={handleSettingsClick}
          onDownloaderClick={handleDownloaderClick}
        />
        
        <main className="pt-14">
          {renderCurrentPage()}
        </main>

        <BottomNav 
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    </TooltipProvider>
  )
}

export default App