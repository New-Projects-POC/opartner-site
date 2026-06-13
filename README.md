# Opartner Website

A complete React.js introduction website for the Opartner hyperlocal community app.

## Tech Stack
- React 18
- React Router v6
- Pure CSS (no UI library)
- Google Fonts (Plus Jakarta Sans)

## Project Structure

```
opartner/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js / Navbar.css       ← 3D sticky navbar with mobile menu
│   │   ├── Footer.js / Footer.css       ← Full footer with links & socials
│   │   ├── PhoneSwiper.js / .css        ← Auto-swapping phone mockup component
│   │   └── AnimOnScroll.js              ← Scroll-triggered animation wrapper
│   ├── pages/
│   │   ├── HomePage.js / .css           ← Hero + 6 alternating feature sections
│   │   ├── AboutPage.js / .css          ← About, problems, free promise, values
│   │   ├── FeaturesPage.js / .css       ← All 8 features in card grid
│   │   ├── PostsPage.js / .css          ← Posts with YouTube embeds + images
│   │   └── ContactPage.js / .css        ← Contact form + info panel
│   ├── styles/
│   │   └── global.css                   ← Design tokens & shared utilities
│   ├── App.js                           ← Router setup
│   └── index.js                         ← React entry point
└── package.json
```

## Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start
# Opens at http://localhost:3000

# 3. Build for production
npm run build
# Output in /build folder — deploy to any static host
```

## Deployment

### Netlify (easiest)
1. Run `npm run build`
2. Drag the `/build` folder to netlify.com/drop

### Vercel
```bash
npm install -g vercel
vercel
```

### Firebase / GitHub Pages
```bash
npm run build
# Deploy the /build folder to your host
```

## Customisation

| What to change | File |
|---|---|
| App name / logo | `src/components/Navbar.js`, `Footer.js` |
| Hero text & stats | `src/pages/HomePage.js` |
| Feature sections (text, images) | `src/pages/HomePage.js` — `featureSections` array |
| About copy | `src/pages/AboutPage.js` |
| Posts / videos | `src/pages/PostsPage.js` — `posts` array |
| Contact emails | `src/pages/ContactPage.js` |
| Play Store link | Search `play.google.com/store` — replace with your real link |
| Colors | `src/styles/global.css` — `:root` variables |

## Color Palette
- Primary blue: `#1A56DB`
- Accent orange: `#FF6B35`
- Background: `#FFFFFF` / `#F8FAFC`
- Text: `#0F172A` / `#64748B`

---
Built for Opartner — hyperlocal community platform, India 🇮🇳
