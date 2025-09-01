# ZVHive - Progressive Web App Development Plan

## MVP Features to Implement

### 1. Core Setup & Configuration
- [x] Setup shadcn-ui template
- [ ] Configure PWA manifest for mobile installation
- [ ] Setup environment variables (.env.example)
- [ ] Configure Supabase client
- [ ] Setup dark theme with purple/blue accents

### 2. Authentication System
- [ ] Login page (main entry point)
- [ ] Register page
- [ ] Profile setup page (username + avatar)
- [ ] Auth state management
- [ ] Supabase auth integration (Email, Google, GitHub)

### 3. Main Navigation & Layout
- [ ] Bottom navigation for mobile
- [ ] Main layout with tabs: Comics, Anime, Community, Blog, Chat
- [ ] Settings/Profile page

### 4. Comics Feature
- [ ] Comics list page with grid layout
- [ ] Comic detail page
- [ ] Chapter reader (simplified scroll view)

### 5. Anime Feature
- [ ] Anime list page
- [ ] Anime detail page
- [ ] Episode player (basic video/iframe)

### 6. Community Feature
- [ ] Posts feed
- [ ] Create post functionality
- [ ] Like system (basic)

### 7. Blog Feature
- [ ] Blog list page
- [ ] Blog detail page with markdown

### 8. Downloader Feature
- [ ] URL input form
- [ ] API integration for download services
- [ ] Results display

## File Structure
```
src/
├── components/
│   ├── ui/ (shadcn components)
│   ├── auth/
│   ├── navigation/
│   └── common/
├── pages/
│   ├── auth/
│   ├── comics/
│   ├── anime/
│   ├── community/
│   ├── blog/
│   ├── chat/
│   ├── downloader/
│   └── settings/
├── lib/
│   ├── supabase.ts
│   ├── auth.ts
│   └── utils.ts
├── hooks/
├── types/
└── styles/
```

## Database Tables (Supabase SQL)
- profiles
- comics
- anime
- posts
- blogs
- messages
- plans
- updates
- bug_reports

## Priority: Focus on Authentication + Comics + Basic Navigation first