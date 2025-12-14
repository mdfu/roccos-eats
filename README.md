# Rocco's Eats Website

Modern, elegant website for Rocco's Eats - Downtown Fresno's premier breakfast & lunch spot.

## Features

- **Hero Section** - Eye-catching introduction with key information and CTAs
- **Full Menu Preview** - Organized by categories with descriptions and ordering links
- **Our Story** - Restaurant background and community connection
- **Customer Reviews** - Integration with Yelp and Google reviews
- **Catering Section** - Information for large orders and events
- **FAQ Section** - Static FAQs with future AI assistant integration (Gemini API)
- **Contact & Location** - Embedded map, hours, and contact information
- **Social Media Integration** - Instagram and TikTok feed placeholders
- **SEO Optimized** - Schema.org markup, meta tags, sitemap, robots.txt
- **VividPOS Integration** - Deep linking to online ordering system

## Technology Stack

- React 19+ with TypeScript
- Vite 7+ for build tooling
- TailwindCSS for styling
- Lucide React for icons
- Google Gemini API (future) for FAQ assistant

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional):
```env
VITE_VIVIDPOS_URL=https://order.vividpos.com/roccos-eats
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## Project Structure

```
roccos-eats/
├── src/
│   ├── components/      # React components
│   ├── data/           # Menu items, reviews, constants
│   ├── services/       # VividPOS and Gemini integrations
│   ├── types.ts        # TypeScript interfaces
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
└── index.html          # HTML template
```

## Environment Variables

- `VITE_VIVIDPOS_URL` - VividPOS ordering system URL
- `VITE_GEMINI_API_KEY` - Google Gemini API key (for FAQ assistant)
- `VITE_GOOGLE_MAPS_API_KEY` - Google Maps API key (for embedded map)

## Features in Development

- [ ] Gemini API integration for FAQ assistant
- [ ] Instagram Basic Display API integration
- [ ] TikTok feed integration
- [ ] Image optimization and lazy loading
- [ ] Analytics setup

## License

Private and proprietary.

