# 🎵 Pulse Of The Lake — Setup Guide

## Prerequisites
- Node.js 18.17+ installed ([nodejs.org](https://nodejs.org))
- npm or yarn package manager
- VS Code (recommended)

---

## Step-by-Step Setup

### Step 1: Open the project in VS Code

```bash
# Navigate to the project folder
cd pulse-of-the-lake

# Open in VS Code
code .
```

### Step 2: Install dependencies

```bash
npm install
```

> This installs Next.js 15, Framer Motion, Lucide icons, Tailwind CSS, and all other packages.

### Step 3: Start the development server

```bash
npm run dev
```

### Step 4: Open in your browser

Visit: [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
pulse-of-the-lake/
├── app/
│   ├── globals.css          # Global styles, fonts, animations
│   ├── layout.tsx           # Root layout (Navbar, Footer, Cursor)
│   ├── page.tsx             # Homepage
│   ├── events/page.tsx      # Events page
│   ├── gallery/page.tsx     # Gallery page
│   ├── booking/page.tsx     # Booking page
│   ├── dashboard/page.tsx   # Client dashboard
│   ├── about/page.tsx       # About page
│   └── contact/page.tsx     # Contact page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky navbar with mobile menu
│   │   └── Footer.tsx       # Full footer
│   ├── sections/
│   │   ├── HeroSection.tsx          # Cinematic hero with slideshow
│   │   ├── CinematicIntro.tsx       # Storytelling intro
│   │   ├── EventCategories.tsx      # 6 event type cards
│   │   ├── StatsSection.tsx         # Animated counter stats
│   │   ├── GallerySection.tsx       # Masonry gallery with lightbox
│   │   ├── MusicGenres.tsx          # Scrolling genre marquee
│   │   ├── TestimonialsSection.tsx  # Client testimonials slider
│   │   ├── BookingSection.tsx       # 4-step booking form
│   │   ├── SocialFeed.tsx           # Instagram-style posts
│   │   └── CTASection.tsx           # Call-to-action
│   └── ui/
│       ├── CustomCursor.tsx         # Gold dot + ring cursor
│       ├── GrainOverlay.tsx         # Film grain effect
│       └── useScrollReveal.ts       # Scroll animation hook
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Customization

### Brand Colors
Edit in `tailwind.config.js`:
- `gold` — the primary gold tones
- `lake` — the blue lake tones
- `cream` — text color `#f0ead8`
- `obsidian` — background `#0a0a0a`

### Brand Content
- **Logo**: Edit in `components/layout/Navbar.tsx`
- **Hero text**: Edit in `components/sections/HeroSection.tsx`
- **Event types**: Edit in `components/sections/EventCategories.tsx`
- **Gallery images**: Replace Unsplash URLs in `components/sections/GallerySection.tsx`
- **Contact info**: Edit in `components/layout/Footer.tsx` and `app/contact/page.tsx`

### Adding Real Images
Replace any `https://images.unsplash.com/...` URL with:
1. Your own images placed in `/public/images/`
2. Reference them as `/images/your-image.jpg`

### Real Payment Integration (M-Pesa)
1. Sign up at [developer.safaricom.co.ke](https://developer.safaricom.co.ke)
2. Get your Daraja API credentials
3. Add to `.env.local`:
   ```
   MPESA_CONSUMER_KEY=your_key
   MPESA_CONSUMER_SECRET=your_secret
   MPESA_SHORTCODE=your_shortcode
   ```

---

## Deployment

### Deploy to Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `Module not found` | Run `npm install` again |
| Port 3000 in use | Run `npm run dev -- -p 3001` |
| Images not loading | Check internet connection (images load from Unsplash) |
| Fonts not rendering | Check internet connection (Google Fonts) |
| TypeScript errors | Run `npm run lint` to see details |
