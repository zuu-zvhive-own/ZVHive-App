import { createClient } from '@supabase/supabase-js'

// Default values untuk development - ganti dengan values asli di production
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

// Cek apakah environment variables sudah diset
if (supabaseUrl === 'https://your-project.supabase.co' || supabaseAnonKey === 'your-anon-key') {
  console.warn('⚠️ Supabase belum dikonfigurasi! Silakan setup .env file dengan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce'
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