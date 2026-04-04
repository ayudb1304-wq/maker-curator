# Curately UI/UX Revamp Plan

> Transform Curately from a basic recommendation page builder into a **modern, premium link-in-bio tool** for creators.

---

## Vision

**Before**: A functional but generic recommendation page tool with a corporate slate-blue palette and basic card layouts.

**After**: A premium, creator-first platform that feels like Linktree meets Product Hunt — bold, expressive, and designed to make creators look professional.

---

## 1. Theme Overhaul — From Corporate to Creator

### New Color System (Green/Lime Primary from GSCdaddy)

The current slate-blue (#3B4A6A) palette feels corporate and muted. Shift to a vibrant green/lime primary that communicates energy, growth, and creator empowerment.

**New Light Mode**:
| Token | Current | New | Why |
|-------|---------|-----|-----|
| primary | hsl(219 29% 33%) #3B4A6A | oklch(0.648 0.2 131.684) ~#6ABE30 | Energetic, growth-oriented, stands out |
| primary-glow | hsl(219 29% 45%) | oklch(0.74 0.18 131) | Lighter green for gradients |
| primary-deep | hsl(219 32% 25%) | oklch(0.532 0.157 131) | Deeper green for contrast |
| accent | hsl(6 100% 69%) coral | Keep coral OR shift to warm amber | Coral works as a complement to green |
| background | hsl(220 14% 98%) | hsl(0 0% 100%) pure white | Cleaner, more premium base |
| foreground | hsl(220 26% 14%) | hsl(0 0% 10%) near-black | Stronger contrast |

**New Dark Mode**:
| Token | New |
|-------|-----|
| background | hsl(0 0% 7%) ~#121212 | True dark, OLED-friendly |
| card | hsl(0 0% 11%) ~#1C1C1C | Subtle elevation |
| primary | oklch(0.74 0.18 131) | Brighter green for dark surfaces |
| foreground | hsl(0 0% 95%) | Near-white |

**New Gradients**:
- `gradient-primary`: Green -> light green (monochromatic)
- `gradient-hero`: Green -> teal -> dark (premium feel)
- `gradient-card`: Subtle glass morphism (white/5% -> white/10%)

### Typography Upgrade

**Current**: System default fonts, no personality.

**Proposed**:
- **Headings**: `Oxanium` (geometric, tech-forward, same as GSCdaddy) or `Space Grotesk` (modern, clean)
- **Body**: `Geist Sans` (Vercel's font, optimized for readability)
- **Mono**: `Geist Mono` (for usernames, URLs)

Add `@fontsource/oxanium` and `@fontsource/geist-sans` packages.

### Border Radius

**Current**: 0.75rem (12px) — fine but generic.

**Proposed**: Increase to 1rem (16px) for cards, 1.5rem (24px) for hero sections. Rounder = friendlier = more creator-oriented.

---

## 2. Landing Page Redesign

### Header
**Current**: Basic fixed navbar with logo + text links.

**Revamp**:
- Add a mobile hamburger menu (currently nav is hidden on mobile)
- Glassmorphism effect: `backdrop-blur-xl bg-white/70 dark:bg-black/70`
- Subtle bottom border glow on scroll
- Animated logo mark on hover
- "Start Free" button should be high-contrast pill with glow effect

### Hero Section
**Current**: Username claiming input + static slideshow side-by-side.

**Revamp**:
- Full-viewport hero with animated gradient mesh background (CSS, no JS)
- Large, bold H1 with gradient text: "Your Picks. Your Page. Your Revenue."
- Username claiming input redesigned as a floating card with glassmorphism
- Replace static slideshow with an **interactive 3D phone mockup** showing a real Curately page (can use CSS perspective transforms)
- Add a subtle floating animation to the phone mockup
- Social proof bar below input: "500+ creators building their pages" with avatar stack
- Animated counters: "10K+ recommendations shared"

### Features Section
**Current**: 6 cards in a flat grid.

**Revamp**:
- Reduce to 3-4 core features (less is more for premium feel)
- Each feature gets a mini-animation or icon illustration
- Staggered reveal on scroll (Framer Motion, already installed)
- Use bento grid layout (varying card sizes) instead of uniform grid
- Feature cards with hover tilt effect (subtle 3D perspective)

### Testimonials
**Current**: Basic static cards.

**Revamp**:
- Auto-scrolling horizontal marquee (infinite loop)
- Larger avatar images, real-looking (use AI-generated portraits)
- Star ratings with subtle gold shimmer
- Add "Verified Creator" badges

### CTA Section
**Current**: Gradient background + text + button.

**Revamp**:
- Dark section with animated gradient border
- Prominent username input (repeat the claiming flow)
- Countdown or urgency element: "Early access — free forever for first 1000 creators"

### Pro Section
**Current**: Single pricing card, disabled button.

**Revamp**:
- If keeping Pro, make it a side-by-side comparison (Free vs Pro)
- Add feature comparison table
- "Coming Soon" should have a waitlist email capture
- OR remove Pro entirely until ready (reduces clutter)

---

## 3. Dashboard Overhaul

### Layout
**Current**: Single-page with 3 tabs (Profile, Recommendations, Categories). Dashboard.tsx is 1000+ lines.

**Revamp**:
- **Sidebar navigation** instead of tabs (standard for dashboards)
- Split into separate routes: `/dashboard/profile`, `/dashboard/recommendations`, `/dashboard/categories`, `/dashboard/settings`
- Each section becomes its own component file (break up the monolith)
- Add a **dashboard home** with quick stats and recent activity

### Dashboard Home (New)
- Card: "Your Page Views" (future: integrate analytics)
- Card: "Total Recommendations" count
- Card: "Total Clicks" (future)
- Quick action buttons: "Add Recommendation", "Share Page", "Edit Profile"
- Recent recommendations list (last 5 added)

### Profile Editor
**Current**: Form with basic inputs.

**Revamp**:
- **Live preview** panel on the right side (desktop) showing how the public page looks as you edit
- Drag-and-drop avatar upload with crop/resize modal
- Color picker should show live preview of text color changes
- Social links section with icon + verified indicator
- "Page Appearance" section with layout template choices (card vs. full-bleed vs. minimal)

### Recommendations Manager
**Current**: List of cards with edit/delete buttons.

**Revamp**:
- **Drag-and-drop reordering** (use `@dnd-kit/core` or similar)
- Kanban-style view option (cards grouped by category, draggable between)
- List view + Grid view toggle
- Bulk actions (select multiple, move to category, delete)
- Inline editing (click title to edit in-place)
- Image preview thumbnails in list view
- Import from URL (paste a product link, auto-fill title + image via OG tags)

### Categories Manager
**Current**: Simple grid of cards.

**Revamp**:
- Drag-and-drop reordering
- Category color/icon picker
- Expandable sections showing recommendations within each category
- Category cover image option

---

## 4. Public Page Premium Upgrade

### Profile Hero
**Current**: Avatar background OR compact card. Basic text display.

**Revamp**:
- **Multiple layout templates** creators can choose from:
  1. **Minimal**: Clean centered layout, small avatar, name + bio
  2. **Full Bleed**: Avatar as hero background with gradient overlay (current)
  3. **Split**: Left side profile info, right side featured recommendation
  4. **Magazine**: Large header image with overlay text
- Animated gradient border around avatar
- Verified badge option (for future Pro feature)
- Bio with markdown support (bold, italic, links)
- Social links as branded colored icons (YouTube red, Twitter blue, etc.)

### Recommendation Cards
**Current**: Basic card with image, title, description. All same size.

**Revamp**:
- **Featured recommendation** option (larger card at top, full-width)
- Card hover effects: subtle lift + shadow + image zoom
- Rating/popularity indicator (future: based on clicks)
- "New" badge for recently added items
- Compact card variant for lists with many items
- Image lazy loading with blur placeholder
- Card skeleton loading states (not just a spinner)

### Category Navigation
**Current**: Horizontal scrolling buttons, sticky.

**Revamp**:
- Pill-style tabs with count badges: "Tech (4)"
- Smooth animated underline on active tab
- Category emoji/icon support
- Collapse into a dropdown on mobile when >5 categories

### Recommendation Modal
**Current**: Basic dialog (desktop) / drawer (mobile) with image + description.

**Revamp**:
- Full-screen modal on mobile (immersive product view)
- Image gallery (support multiple images per recommendation — future)
- "Why I love this" quote section from the creator
- Related recommendations at bottom ("Others in this category")
- Share button for individual recommendations
- Animated open/close transitions

### Floating CTA
**Current**: "Claim your Username" bar at bottom.

**Revamp**:
- Smaller, more subtle pill: "Made with Curately" (like Linktree's badge)
- Appears only after scrolling past the hero
- Dismissible with cookie memory
- Animate in from bottom with spring physics

---

## 5. Mobile-First Improvements

### Current Issues
- Landing page nav is completely hidden on mobile (no hamburger)
- Typography scaling is aggressive (reduces everything by 1 step)
- No bottom sheet patterns for mobile interactions
- Touch targets exist but spacing could be better

### Fixes
- **Add hamburger menu** with slide-out drawer for mobile nav
- **Bottom sheet** for all modals on mobile (already using Drawer for RecommendationModal, extend to all)
- **Swipe gestures** for category navigation on public pages
- **Pull-to-refresh** pattern for dashboard (future)
- **App-like transitions** between pages (slide in/out)
- Increase spacing between interactive elements on mobile
- Make the username claiming input full-width on mobile with larger text

---

## 6. Micro-Interactions & Polish

### Scroll Animations
- Use Framer Motion (already installed) for:
  - Staggered card reveal on scroll
  - Section fade-in on viewport entry
  - Parallax effects on hero background
  - Number counter animations (stats)

### Loading States
- **Current**: Spinner + "Loading page..."
- **New**: Skeleton screens matching the actual layout
- Shimmer effect on skeleton cards
- Progressive image loading (blur -> sharp)

### Feedback
- Success animations (checkmark with green burst)
- Delete confirmations with undo option (not just confirm dialog)
- Copy-to-clipboard with animated tooltip: "Copied!"
- Form save indicator: "Saving..." -> "Saved" with checkmark

### Empty States
- Illustrated empty states for:
  - No recommendations yet (show illustration + clear CTA)
  - No categories yet
  - No profile photo yet
- Each empty state should have a single clear action button

---

## 7. New Features to Support Premium Feel

### Priority (MVP-next)
1. **Click analytics** — Track clicks per recommendation, show in dashboard
2. **Custom themes** — Let creators pick from 5-6 pre-made color themes for their public page
3. **URL auto-fill** — Paste a product URL, auto-extract title + image from OG tags
4. **Drag-and-drop ordering** — For both recommendations and categories
5. **Image lazy loading** — With blur-up placeholders

### Medium Priority
6. **Multiple page layouts** — Let creators choose their public page layout style
7. **Custom link button text** — Instead of always "Visit Link", let creators write "Buy on Amazon", "Read Review", etc.
8. **Category icons/emoji** — Visual markers for categories
9. **Import/export** — CSV export of all recommendations
10. **SEO per-page** — Custom meta title/description for each public page

### Future (Pro Features)
11. **Custom domains** — `picks.creatordomain.com`
12. **Remove Curately branding** — No floating CTA or footer badge
13. **Advanced analytics** — Views, clicks, CTR, top items, geographic data
14. **A/B testing** — Test different layouts or featured items
15. **Team/collab** — Multiple editors on one page
16. **Video embeds** — YouTube/TikTok embed support in recommendation cards
17. **API access** — Let creators programmatically manage their page

---

## 8. Technical Changes Required

### Code Refactoring
- [ ] Split `Dashboard.tsx` (1000+ lines) into `DashboardProfile.tsx`, `DashboardRecommendations.tsx`, `DashboardCategories.tsx`, `DashboardHome.tsx`
- [ ] Extract `DemoPage.tsx` and `PublicPage.tsx` shared layout into `PublicPageLayout.tsx`
- [ ] Create reusable `RecommendationCard.tsx` component (used in Public, Demo, Dashboard)
- [ ] Move inline Supabase queries into custom hooks (`useProfile`, `useRecommendations`, `useCategories`)

### New Dependencies
- `@dnd-kit/core` + `@dnd-kit/sortable` — Drag and drop
- `@fontsource/oxanium` — Heading font
- `geist` — Body font (Vercel's font package)
- `framer-motion` — Already installed, use more extensively
- `react-intersection-observer` — Scroll-triggered animations

### Performance
- [ ] Add `loading="lazy"` to all `<img>` tags
- [ ] Implement image blur-up placeholders
- [ ] Code-split dashboard routes with `React.lazy()`
- [ ] Add `<link rel="preload">` for fonts
- [ ] Optimize Supabase queries (select only needed columns)

### CSS Changes
- [ ] Update all CSS variables in `index.css` to new green palette
- [ ] Add Oxanium font-face declarations
- [ ] Add glassmorphism utility classes
- [ ] Add new gradient definitions
- [ ] Increase default border-radius
- [ ] Add new shadow definitions for elevated premium look

---

## 9. Implementation Phases

### Phase 1: Theme & Typography (1-2 days)
- Swap color palette to green/lime
- Install and configure Oxanium + Geist fonts
- Update gradients and shadows
- Increase border-radius
- Test dark mode compatibility

### Phase 2: Landing Page Redesign (2-3 days)
- Redesign hero with gradient mesh + 3D mockup
- Add mobile hamburger menu
- Bento grid features section
- Auto-scrolling testimonials
- Staggered scroll animations

### Phase 3: Dashboard Restructure (3-4 days)
- Split Dashboard.tsx into separate components/routes
- Add sidebar navigation
- Dashboard home with quick stats
- Live preview panel for profile editing
- Drag-and-drop recommendation ordering

### Phase 4: Public Page Polish (2-3 days)
- Multiple layout templates
- Card hover effects and animations
- Skeleton loading states
- Improved recommendation modal
- Image lazy loading

### Phase 5: Mobile & Polish (1-2 days)
- Mobile hamburger menu
- Bottom sheet patterns
- Micro-interactions (copy, save, delete)
- Empty state illustrations
- Final responsive testing

---

## 10. Competitive Reference

| Feature | Linktree | Stan Store | Curately (Current) | Curately (Revamp) |
|---------|----------|------------|-------------------|-------------------|
| Custom URL | Yes | Yes | Yes | Yes |
| Product cards | Basic | Yes (selling) | Yes (linking) | Yes (premium cards) |
| Categories | No | No | Yes | Yes (with icons) |
| Color themes | Yes (6+) | Limited | Custom colors | Custom themes + colors |
| Analytics | Pro only | Yes | No | Yes (Phase 2) |
| Custom domain | Pro only | Yes | No | Pro feature |
| Mobile-first | Yes | Yes | Partial | Yes |
| Drag-drop | Yes | Yes | No | Yes |
| Social links | Yes | Yes | Yes | Yes |
| Image support | No | Yes | Yes | Yes (enhanced) |
| Affiliate ready | No | Commission-based | Yes (any link) | Yes (any link) |

**Curately's differentiator**: Beautiful, image-rich recommendation pages with categories — not just a list of links, but a curated, visual collection. Think "Pinterest meets Linktree".

---

## Summary

The revamp focuses on three pillars:

1. **Visual identity** — Bold green palette, premium typography, glassmorphism effects
2. **Creator experience** — Live preview, drag-drop, auto-fill, better mobile
3. **Visitor experience** — Multiple layouts, smooth animations, image-first cards

The goal is to make every creator's page look like it was designed by a professional, while keeping the setup process under 5 minutes.
