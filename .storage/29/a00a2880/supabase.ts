import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Database types
export interface Profile {
  id: string
  email: string
  username: string
  avatar?: string
  created_at: string
}

export interface Chapter {
  id: number
  title: string
  pages: number
}

export interface Episode {
  id: number
  title: string
  duration: string
}

export interface Comic {
  id: string
  title: string
  type: 'comic' | 'manhwa' | 'manhua'
  cover_url: string
  description: string
  chapters: Chapter[]
  created_at: string
}

export interface Anime {
  id: string
  title: string
  type: 'anime' | 'donghua'
  cover_url: string
  description: string
  episodes: Episode[]
  created_at: string
}

export interface Post {
  id: string
  user_id: string
  content: string
  images: string[]
  likes: number
  created_at: string
  profiles?: Profile
}

export interface Blog {
  id: string
  title: string
  content: string
  created_at: string
}