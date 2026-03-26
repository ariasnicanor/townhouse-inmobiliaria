<!-- Townhouse Inmobiliaria - Landing Page Project Instructions -->

## Project Overview
A luxury real estate landing page for Townhouse, built with Next.js, React, Tailwind CSS, and Framer Motion. Corporate minimalist aesthetic with high visual impact.

## Technology Stack
- Framework: Next.js (App Router)
- Styling: Tailwind CSS
- Animations: Framer Motion
- Icons: Lucide React
- Node Package Manager: npm

## Development Commands
- `npm install` - Install dependencies
- `npm run dev` - Start development server (runs on http://localhost:3000)
- `npm run build` - Create production build
- `npm start` - Start production server

## Project Structure
```
├── app/
│   ├── layout.jsx          # Root layout with metadata and global providers
│   ├── page.jsx            # Main landing page component
│   └── globals.css         # Global Tailwind styles
├── components/
│   ├── Navbar.jsx          # Navigation bar with scroll effect
│   ├── Hero.jsx            # Hero section with video background
│   ├── Metrics.jsx         # Estadísticas y construcción section
│   ├── Desarrollos.jsx     # Projects showcase section
│   ├── Testimonios.jsx     # Social proof / Testimonials section
│   ├── Contacto.jsx        # Contact form section
│   └── Footer.jsx          # Footer component
├── public/                 # Static assets (videos, images)
└── tailwind.config.js      # Tailwind configuration
```

## Design Specifications
- **Color Palette:**
  - Primary Black: `#0a0a0a` (deep black)
  - Off White: `#f5f5f5` (broken white)
  - Accent Gold/Cement: `#8b8680` or `#a89f9a` (muted gold/cement gray)
  - Secondary: `rgba(0,0,0,0.4)` for overlays

- **Typography:**
  - Headings: Serif font (elegant, luxury feel)
  - Body: Clean sans-serif

- **Responsive Design Breakpoints:**
  - Mobile: 320px - 768px
  - Tablet: 769px - 1024px
  - Desktop: 1025px+

## Key Features
1. **Navbar**: Transparent → solid on scroll with smooth transition
2. **Hero Section**: Video background with dark overlay, potent H1 in serif
3. **Metrics Grid**: 4 key statistics with Lucide icons
4. **Projects Showcase**: Carousel/grid of property cards
5. **Testimonials**: Bento-grid layout with interior photos
6. **Contact Form**: Two-column layout with business info and contact fields
7. **Animations**: Framer Motion fade-ins on scroll
8. **Mobile-First**: Fully responsive design

## Important Notes
- Use placeholder video from Pexels or similar for hero section
- Property images should be high-quality real estate photos
- Form validation should be implemented (can use React Hook Form if needed)
- All section animations use Intersection Observer for performance
