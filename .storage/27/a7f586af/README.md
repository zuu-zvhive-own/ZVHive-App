# ZVHive - Progressive Web App

ZVHive adalah platform web modern untuk membaca comics, menonton anime, dan berinteraksi dengan komunitas. Aplikasi ini dibangun sebagai Progressive Web App (PWA) yang dapat di-install di perangkat mobile seperti aplikasi native.

## ✨ Fitur Utama

- 🔐 **Authentication**: Login/Register dengan Email, Google, dan GitHub OAuth
- 📚 **Comics Management**: Baca comics, manhwa, dan manhua
- 🎬 **Anime Streaming**: Tonton anime dan donghua
- 👥 **Community**: Feed sosial dengan posts, likes, dan komentar
- 📝 **Blog System**: Artikel dan tutorial
- 💬 **Private Chat**: Chat realtime 1-on-1
- 📥 **Media Downloader**: Download dari YouTube, TikTok, Instagram
- 📱 **PWA Support**: Install di mobile seperti app native
- 🌙 **Dark Theme**: Tema gelap dengan aksen ungu/biru

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI Components**: shadcn/ui + Tailwind CSS
- **Backend**: Supabase (Auth, Database, Storage, Realtime)
- **State Management**: React Hooks + Context
- **Icons**: Lucide React
- **Notifications**: Sonner

## 🚀 Quick Start

### 1. Clone Repository

```bash
git clone <repository-url>
cd zvhive
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Setup Environment Variables

Copy `.env.example` to `.env` dan isi dengan konfigurasi Anda:

```bash
cp .env.example .env
```

Edit file `.env`:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key

# API Configuration
VITE_DOWNLOADER_API_URL=https://api.vreden.my.id

# App Configuration
VITE_APP_NAME=ZVHive
VITE_APP_VERSION=1.0.0
```

### 4. Setup Supabase

#### A. Create Supabase Project
1. Buka [supabase.com](https://supabase.com)
2. Create new project
3. Copy Project URL dan Anon Key ke `.env`

#### B. Setup Database
1. Buka Supabase Dashboard → SQL Editor
2. Copy dan jalankan script dari `supabase_schema.sql`

#### C. Setup Authentication Providers

**Google OAuth:**
1. Buka [Google Cloud Console](https://console.cloud.google.com)
2. Create OAuth 2.0 credentials
3. Add authorized redirect URIs:
   - `https://your-project.supabase.co/auth/v1/callback`
   - `http://localhost:5173/auth/callback` (untuk development)
4. Copy Client ID dan Client Secret
5. Di Supabase Dashboard → Authentication → Providers → Google:
   - Enable Google provider
   - Paste Client ID dan Client Secret

**GitHub OAuth:**
1. Buka GitHub → Settings → Developer settings → OAuth Apps
2. Create new OAuth App dengan:
   - Authorization callback URL: `https://your-project.supabase.co/auth/v1/callback`
3. Copy Client ID dan Client Secret
4. Di Supabase Dashboard → Authentication → Providers → GitHub:
   - Enable GitHub provider
   - Paste Client ID dan Client Secret

### 5. Run Development Server

```bash
pnpm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### 6. Build for Production

```bash
pnpm run build
```

## 📱 PWA Installation

### Di Mobile Browser:
1. Buka aplikasi di browser mobile
2. Tap menu browser (3 titik)
3. Pilih "Add to Home Screen" atau "Install App"
4. Aplikasi akan muncul di home screen seperti app native

### Di Desktop:
1. Buka aplikasi di Chrome/Edge
2. Klik icon install di address bar
3. Atau gunakan menu → Install ZVHive

## 🗄️ Database Schema

Aplikasi menggunakan tabel-tabel berikut di Supabase:

- `profiles` - Data profil pengguna
- `comics` - Data comics/manhwa/manhua
- `anime` - Data anime/donghua  
- `posts` - Post komunitas
- `blogs` - Artikel blog
- `messages` - Chat messages
- `plans` - Subscription plans
- `updates` - App updates
- `bug_reports` - Laporan bug

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Supabase project URL | ✅ |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | ✅ |
| `VITE_DOWNLOADER_API_URL` | Media downloader API URL | ❌ |
| `VITE_APP_NAME` | Application name | ❌ |
| `VITE_APP_VERSION` | Application version | ❌ |

### Supabase RLS Policies

Aplikasi menggunakan Row Level Security (RLS) untuk keamanan data:

- **Public read**: Comics, anime, blogs, plans dapat dibaca semua orang
- **Authenticated write**: Posts, messages, bug reports hanya bisa dibuat user login
- **Owner only**: Profil dan posts hanya bisa diupdate oleh pemilik

## 🎨 Customization

### Theme Colors

Edit `src/index.css` untuk mengubah tema:

```css
:root {
  --primary: 262 83% 58%; /* Purple */
  --secondary: 217 91% 60%; /* Blue */
  --background: 224 71% 4%; /* Dark */
  --foreground: 213 31% 91%; /* Light text */
}
```

### PWA Manifest

Edit `public/manifest.json` untuk kustomisasi PWA:

```json
{
  "name": "Your App Name",
  "short_name": "YourApp",
  "theme_color": "#6D28D9",
  "background_color": "#0B0F1A"
}
```

## 📦 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Netlify

```bash
# Build
pnpm run build

# Deploy dist folder to Netlify
```

### Manual Deployment

1. Run `pnpm run build`
2. Upload `dist` folder ke web server
3. Configure server untuk SPA routing

## 🔒 Security

- Semua API keys disimpan di environment variables
- Supabase RLS policies mengamankan data access
- Authentication state tersimpan secure di browser
- HTTPS required untuk PWA features

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear cache dan reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Check TypeScript errors
pnpm run type-check
```

### Supabase Connection Issues

1. Pastikan URL dan keys benar di `.env`
2. Check network connection
3. Verify RLS policies di Supabase dashboard

### PWA Installation Issues

1. Pastikan HTTPS enabled
2. Check manifest.json valid
3. Verify service worker registered

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License - lihat file LICENSE untuk detail.

## 📞 Support

- Email: support@zvhive.com
- Telegram: @zvhive_support
- WhatsApp: +62xxx-xxxx-xxxx

---

**ZVHive** - Platform terbaik untuk komunitas otaku Indonesia! 🇮🇩