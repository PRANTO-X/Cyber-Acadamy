# Cyber Academy - Futuristic Coaching Center

## Overview

Cyber Academy is a cutting-edge 6-page website designed to showcase futuristic coaching and educational services. The project features a complete dark theme with neon accents, glassmorphism effects, and advanced animation systems. Built with modern web technologies, the website delivers an immersive cyber-themed experience with smooth scroll animations that re-trigger on every viewport entry. All pages maintain consistent branding and responsive design across the complete multi-page application.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Multi-Page Structure**: 6 complete pages (Home, About, Services, Courses, Testimonials, Contact) with semantic HTML5
- **CSS Framework**: Tailwind CSS via CDN for rapid styling and responsive design
- **Typography**: Orbitron (futuristic headings) and Inter (body text) from Google Fonts
- **Icons**: Font Awesome 6.0 for scalable vector icons with cyber theme integration
- **Animation System**: Advanced IntersectionObserver-based engine with re-triggering scroll animations
- **Layout Strategy**: Mobile-first responsive design with fixed navigation and scroll progress indicators
- **Shared Components**: Header/footer partials loaded dynamically across all pages

### Design Patterns
- **Futuristic Theme**: Dark color scheme with neon cyan (#00e5ff), violet (#7c3aed), and magenta (#ff2d95) accents
- **Glassmorphism Effects**: Backdrop blur with semi-transparent cards and components
- **Animated Grid Background**: CSS-based cyber grid pattern with neon glow effects
- **Re-triggering Animations**: Scroll animations reset and replay each time elements enter viewport
- **Interactive Elements**: Magnetic hover effects, glitch text, typewriter effects, and neon flickers
- **Visual Hierarchy**: Holographic text effects and gradient overlays for immersive experience

### Performance Optimizations
- **CDN Dependencies**: External resources loaded from CDNs for faster delivery
- **Hardware-Accelerated Animations**: CSS transforms and opacity changes for smooth 60fps performance
- **Responsive Design**: Tailwind breakpoints ensuring optimal experience across all devices
- **Modular Architecture**: Separate CSS/JS files for animations, theme, and components
- **IntersectionObserver**: Efficient viewport detection for animation triggering without scroll event listeners

## External Dependencies

### CDN Services
- **Tailwind CSS**: `https://cdn.tailwindcss.com` - Utility-first CSS framework
- **Font Awesome**: `https://cdnjs.cloudflare.com` - Icon library for UI elements
- **Google Fonts**: `https://fonts.googleapis.com` - Orbitron and Inter font families for futuristic typography

### Browser APIs
- **Intersection Observer**: Advanced scroll animation detection and re-triggering system
- **CSS Transform API**: Hardware-accelerated animation effects and magnetic hover states
- **Fetch API**: Dynamic loading of shared header/footer components
- **Viewport API**: Responsive design breakpoints and mobile optimization

## File Structure

```
/
├── index.html              # Home page
├── about.html             # About page
├── services.html          # Services page
├── courses.html           # Courses page
├── testimonials.html      # Testimonials page
├── contact.html           # Contact page
├── assets/
│   ├── css/
│   │   ├── theme.css      # Futuristic theme variables and components
│   │   └── animations.css # Scroll animation definitions
│   └── js/
│       ├── components.js  # Shared header/footer loader
│       └── animations.js  # Animation engine with IntersectionObserver
└── partials/
    ├── header.html        # Shared navigation header
    └── footer.html        # Shared footer with links
```

## Key Features Implemented

### Animation System
- **Re-triggering Scroll Animations**: IntersectionObserver removes/adds .animated class on viewport exit/entry
- **Special Effects**: Typewriter, glitch text, counters, neon flicker effects
- **Performance Optimized**: Hardware-accelerated CSS transforms with proper timing functions

### Futuristic Design Elements  
- **Neon Color Palette**: Consistent cyan, violet, and magenta neon accents
- **Glassmorphism UI**: Backdrop blur effects on cards and navigation
- **Animated Grid Background**: CSS-only cyber grid with pulsing neon effects
- **Holographic Text**: CSS text-shadow effects for futuristic typography

### Interactive Components
- **Shared Navigation**: Dynamic header/footer loading across all pages
- **Responsive Mobile Menu**: Collapsible navigation for mobile devices
- **Scroll Progress Indicator**: Visual feedback showing page scroll position
- **Magnetic Hover Effects**: Elements respond to mouse movement with smooth transitions