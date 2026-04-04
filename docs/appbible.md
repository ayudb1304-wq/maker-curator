# Curately App Bible

> Complete reference document for the Curately application — a link-in-bio / product recommendation platform for creators.

---

## 1. What Is Curately?

Curately lets creators build beautiful, shareable recommendation pages at `thecurately.com/{username}`. Creators organize their favorite products, tools, and resources into themed categories, attach affiliate links, and share a single URL with their audience.

**Core value prop**: Replace cluttered link-in-bio pages with focused, premium product recommendation pages that convert.

---

## 2. Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Bundler | Vite | 5.4.19 |
| Framework | React | 18.3.1 |
| Language | TypeScript | 5.x |
| Routing | React Router DOM | 6.30.1 |
| Server State | TanStack React Query | 5.83.0 |
| UI Components | shadcn/ui (Radix primitives) | - |
| Styling | Tailwind CSS | 3.4.17 |
| Icons | Lucide React | 0.462.0 |
| Backend | Supabase (Postgres, Auth, Storage, Edge Functions) | 2.57.0 |
| Forms | React Hook Form + Zod | 7.61.1 / 3.25.76 |
| File Upload | React Dropzone | 14.3.8 |
| Color Picker | react-colorful | 5.6.1 |
| Toasts | Sonner | 1.7.4 |
| Animations | Tailwind CSS Animate | 1.0.7 |

---

## 3. Project Structure

```
curately-app/
src/
  App.tsx                    # Root: providers, router, query client
  main.tsx                   # Vite entry point
  index.css                  # Design system (CSS vars, themes, typography)

  pages/
    Index.tsx                # Landing page (marketing)
    Auth.tsx                 # Sign in / sign up / password reset
    Dashboard.tsx            # Authenticated workspace (1000+ lines)
    PublicPage.tsx            # Public /:username page (500+ lines)
    NotFound.tsx             # 404 page

  components/
    # Landing page sections
    Header.tsx               # Fixed navbar (logo, nav, auth buttons)
    Hero.tsx                 # Username claiming + slideshow
    HeroSlideshow.tsx        # Auto-rotating demo carousel
    About.tsx                # "What Is Curately?" section
    Features.tsx             # 6-feature grid
    Hook.tsx                 # Problem/solution emotional appeal
    Pro.tsx                  # Pro plan pricing card ($9/mo, coming soon)
    Testimonials.tsx         # Creator testimonials
    CTA.tsx                  # Final call-to-action
    Footer.tsx               # Site footer

    # Dashboard components
    ProfileForm.tsx          # Profile editing (322 lines)
    RecommendationForm.tsx   # Multi-step rec form (274 lines)
    CategoryForm.tsx         # Category CRUD form
    ColorPicker.tsx          # Hex color picker with presets (172 lines)
    ImageUpload.tsx          # Basic image upload (160 lines)
    EnhancedImageUpload.tsx  # Drag & drop + compression

    # Public page components
    DemoPage.tsx             # Hardcoded demo page (300+ lines)
    PublicFloatingCTA.tsx    # "Claim your Username" floating bar
    RecommendationModal.tsx  # Rec detail modal (drawer on mobile)

    # shadcn/ui primitives
    ui/                      # button, card, dialog, drawer, input, etc.

  contexts/
    AuthContext.tsx           # Auth state + methods (103 lines)

  hooks/
    useUsernameCheck.ts      # Real-time username availability (76 lines)
    useAutoSave.ts           # localStorage draft auto-save (93 lines)
    use-toast.ts             # Toast notifications
    use-mobile.tsx           # Mobile viewport detection (<768px)

  integrations/
    supabase/
      client.ts              # Supabase client init
      types.ts               # Generated DB types

  lib/
    utils.ts                 # cn() - Tailwind class merging
    security.ts              # URL validation, text sanitization (107 lines)
    emoji.ts                 # Emoji preservation utilities (39 lines)
    textUtils.ts             # Word count, validation (23 lines)

public/
  lovable-uploads/           # Static assets (logo, demo avatar)

supabase/
  migrations/                # DB migration SQL files

docs/
  PRD.md                     # Product requirements document
```

---

## 4. Routing

| Path | Component | Auth Required | Purpose |
|------|-----------|---------------|---------|
| `/` | Index | No | Landing/marketing page |
| `/auth` | Auth | No | Sign in, sign up, password reset |
| `/dashboard` | Dashboard | Yes | User workspace |
| `/demo` | DemoPage | No | Example page with hardcoded data |
| `/:username` | PublicPage | No | Public recommendation page |
| `*` | NotFound | No | 404 |

---

## 5. Database Schema (Supabase)

### profiles
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK -> auth.users |
| username | text | Unique, 3-20 chars, alphanumeric + `_-` |
| display_name | text | Emoji-safe |
| page_title | text | Max 200 chars |
| page_description | text | Max 1000 chars |
| avatar_url | text | Supabase Storage URL |
| bio | text | |
| public_profile | boolean | Controls public visibility |
| use_avatar_background | boolean | Avatar as hero background |
| username_changed_at | timestamp | 30-day cooldown enforcement |
| display_name_color | text | Hex color |
| username_color | text | Hex color |
| page_title_color | text | Hex color |
| page_description_color | text | Hex color |
| youtube_url | text | |
| twitter_url | text | |
| linkedin_url | text | |
| tiktok_url | text | |
| instagram_url | text | |
| threads_url | text | |
| snapchat_url | text | |
| welcome_email_sent | boolean | |
| created_at | timestamp | |
| updated_at | timestamp | |

### categories
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK -> auth.users |
| name | text | Max 100 chars |
| description | text | Max 30 words |
| position | integer | Display order |
| is_active | boolean | Soft delete |
| created_at | timestamp | |
| updated_at | timestamp | |

### recommendations
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK -> auth.users |
| category_id | uuid | FK -> categories (nullable) |
| title | text | |
| description | text | Legacy field |
| short_description | text | Max 25 words |
| long_description | text | Max 100 words |
| image_url | text | Supabase Storage URL |
| target_url | text | Affiliate/product link |
| position | integer | Display order within category |
| is_active | boolean | Soft delete |
| created_at | timestamp | |
| updated_at | timestamp | |

### Database Functions
- `check_username_availability(check_username)` -> boolean
- `is_username_available(check_username)` -> boolean
- `update_username(user_id_param, new_username)` -> JSON `{success, message}`
- `can_change_username(user_id_param)` -> boolean
- `verify_user_data_isolation()` -> visibility check

---

## 6. Authentication Flow

**Provider**: Supabase Auth (email/password)

1. **Sign Up**: Email + password + username + optional metadata -> Supabase `auth.signUp()` -> email verification sent
2. **Email Verification**: User clicks link -> redirected to `/dashboard`
3. **Sign In**: Email + password -> `auth.signInWithPassword()` -> session stored
4. **Password Reset**: Email -> `auth.resetPasswordForEmail()` -> redirect to `/auth?reset=true`
5. **Session**: Managed by Supabase SDK, persisted in localStorage, auto-refreshed
6. **Sign Out**: `auth.signOut()` -> redirect to `/`

**Username system**:
- Checked in real-time via Edge Function `check-username`
- Debounced at 500ms (Hero) or 300ms
- 30-day cooldown on username changes
- 3-20 chars, lowercase alphanumeric + `_-`

---

## 7. Feature Map

### For Creators (Authenticated)

**Profile Management**
- Set username (unique URL slug, 30-day change cooldown)
- Display name with emoji support
- Avatar upload (drag & drop, 5MB limit, stored in Supabase Storage)
- Page title & description
- Toggle public/private visibility
- Toggle avatar as hero background
- Custom colors for: display name, username, page title, page description
- Social media links: YouTube, Twitter/X, Instagram, LinkedIn, TikTok, Threads, Snapchat

**Content Management**
- Create/edit/delete categories (name, description, position ordering)
- Create/edit/delete recommendations (title, short desc, long desc, image, URL, category assignment)
- Drag-free position ordering
- Auto-save drafts to localStorage
- Word count validation (25 words short, 100 words long, 30 words category desc)
- URL validation (HTTPS/HTTP only, no localhost/internal IPs)

**Dashboard UX**
- 3-tab layout: Profile | Recommendations | Categories
- Email verification reminder banner
- Copy public URL button
- View public page button
- Sticky category navigation in recommendations tab

### For Visitors (Public)

**Public Page** (`thecurately.com/{username}`)
- Full-bleed avatar background OR compact card layout
- Customized text colors
- Social media link icons
- Category navigation (sticky, auto-highlights on scroll)
- Recommendation cards with images
- Click-to-open modal with full description
- "Visit Link" button in modal
- Floating "Claim your Username" CTA bar
- "Powered by Curately" footer link

---

## 8. Design System

### Color Palette

**Light Mode (The Digital Curator Palette)**
| Token | HSL | Approx Hex | Role |
|-------|-----|------------|------|
| background | 220 14% 98% | #F7F8FA | Page background |
| foreground | 220 26% 14% | #1A202C | Primary text |
| primary | 219 29% 33% | #3B4A6A | Slate blue — buttons, links, branding |
| primary-glow | 219 29% 45% | - | Lighter primary for gradients |
| primary-deep | 219 32% 25% | #2C3A57 | Deeper navy |
| accent | 6 100% 69% | #FF6F61 | Muted coral — highlights, CTAs |
| muted | 220 14% 96% | #F5F5F5 | Subtle backgrounds |
| muted-foreground | 214 15% 52% | #718096 | Secondary text |
| destructive | 0 84% 60% | #E53E3E | Errors, delete actions |
| border | 214 32% 91% | #E2E8F0 | Borders |
| card | 0 0% 100% | #FFFFFF | Card surfaces |

**Dark Mode**
| Token | HSL | Approx Hex |
|-------|-----|------------|
| background | 220 26% 11% | #131823 |
| foreground | 214 32% 91% | #E2E8F0 |
| primary | 219 29% 45% | Lighter for contrast |
| card | 220 26% 14% | #1A202C |
| muted | 220 26% 17% | - |
| muted-foreground | 215 20% 65% | #A0AEC0 |

### Gradients
| Name | Definition |
|------|------------|
| gradient-primary | 135deg, primary -> primary-glow |
| gradient-hero | 135deg, primary -> primary-glow -> coral |
| gradient-card | 145deg, white -> off-white |
| gradient-section-1 | 135deg, primary blue |
| gradient-section-2 | 135deg, coral |
| gradient-section-3 | 135deg, deep navy |
| gradient-section-4 | 135deg, muted gray |

### Shadows
| Name | Value |
|------|-------|
| shadow-elegant | 0 10px 30px -10px primary/0.3 |
| shadow-card | 0 4px 20px -2px primary/0.1 |
| shadow-glow | 0 0 40px coral/0.3 |

### Typography
- No custom font loaded (system defaults / Tailwind defaults)
- Mobile-first responsive scaling: all heading sizes reduce by 1 step below 768px
- Emoji preservation: `font-variant-emoji: emoji` + `.emoji-native` utility class

### Spacing & Layout
- Border radius: 0.75rem (12px) default
- Container: centered, 2rem padding, max 1400px
- Mobile touch targets: min 48px
- Safe area support for notched devices

### Animations
| Name | Duration | Easing |
|------|----------|--------|
| fade-in | 0.3s | ease-out (opacity + translateY 10px) |
| scale-in | 0.2s | ease-out (scale 0.95 -> 1) |
| hover-scale | 0.2s | scale 1.05 on hover |

---

## 9. Security

- **URL validation**: Blocks `javascript:`, `data:`, `vbscript:` protocols; blocks localhost/internal IPs (SSRF prevention)
- **Text sanitization**: Strips `<>` characters from user input
- **Safe link opening**: `window.open()` with `noopener,noreferrer`
- **Word/length limits**: Prevents DoS via oversized input
- **CSP headers**: Set in `index.html` meta tags
- **Row Level Security**: Supabase RLS ensures users only access their own data
- **Data isolation verification**: `verify_user_data_isolation()` function
- **Soft deletes**: `is_active` flag instead of hard deletes

---

## 10. Image Handling

**Upload flow**:
1. User selects file (drag & drop or click)
2. Client validates: image/* type, max 5MB
3. Upload to Supabase Storage bucket `recommendation-images`
4. Path: `{user_id}/{timestamp}.{extension}`
5. Public URL generated and stored in `image_url` column

**Components**:
- `ImageUpload.tsx` — Simple upload with preview
- `EnhancedImageUpload.tsx` — Drag & drop + compression + progress

---

## 11. State Management

| Type | Mechanism | Scope |
|------|-----------|-------|
| Auth state | React Context (`AuthContext`) | Global |
| Server data | TanStack React Query + Supabase SDK | Per-query |
| Form drafts | localStorage via `useAutoSave` hook | Per-user, per-form |
| UI state | Component-local `useState` | Per-component |
| URL state | React Router `useSearchParams` | Per-page |

---

## 12. Key User Flows

### New User Onboarding
1. Visit landing page -> claim username
2. Redirect to `/auth?username=xxx&tab=signup`
3. Fill email + password + username pre-filled
4. Receive verification email -> click link
5. Redirected to `/dashboard` -> empty state
6. Create first category -> add first recommendation
7. Toggle profile to public -> share URL

### Returning Creator
1. Sign in at `/auth`
2. Dashboard opens to last tab
3. Add/edit recommendations
4. Copy public URL to share

### Visitor Browsing
1. Visit `thecurately.com/{username}`
2. See hero with avatar + social links
3. Browse categories via sticky nav
4. Click recommendation -> modal with details
5. Click "Visit Link" -> opens product page
6. See floating CTA -> click to create own page

---

## 13. Environment Variables

| Variable | Purpose |
|----------|---------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase anon/public key |
| `VITE_SUPABASE_PROJECT_ID` | Supabase project ID |

---

## 14. Deployment

- **Build**: `npm run build` -> outputs to `dist/`
- **Dev**: `npm run dev` -> Vite dev server (port 8080)
- **Preview**: `npm run preview`
- **Origin**: Built with Lovable.dev
- **Domain**: thecurately.com
- **Hosting**: Can be deployed anywhere (Vercel, Netlify, etc.)

---

## 15. Known Limitations & Technical Debt

1. **Dashboard.tsx is 1000+ lines** — should be split into sub-components
2. **DemoPage duplicates PublicPage layout** — should share components
3. **No analytics** — no click tracking, view counting, or conversion metrics
4. **No drag-and-drop reordering** — position managed via edit forms
5. **Pro plan disabled** — pricing card exists but button is disabled
6. **No search** — no way to search within recommendations
7. **No pagination** — all recs loaded at once (fine for now, won't scale)
8. **Mobile nav hidden** — no hamburger menu for mobile landing page
9. **No image optimization** — no lazy loading, no WebP conversion, no CDN resizing
10. **Single Supabase bucket** — all images in one bucket, no per-user isolation at storage level
