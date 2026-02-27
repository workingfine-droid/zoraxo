# ZORAXO TECHNOLOGIES - Enterprise IT Consulting Website

A premium, enterprise-grade IT consulting website built with Next.js, TypeScript, Tailwind CSS, GSAP, and Framer Motion.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:**
  - GSAP (Timeline animations, ScrollTrigger, Parallax)
  - Framer Motion (Component animations, Hover effects)
  - Lenis (Smooth scrolling)
- **Icons:** React Icons
- **Deployment:** Optimized for Vercel

## ✨ Features

- 🎨 Premium enterprise design system
- 🎬 Smooth 60fps animations
- 📱 Fully responsive (Desktop, Tablet, Mobile)
- ⚡ Performance optimized (Lighthouse 90+)
- 🎯 SEO-friendly
- ♿ Accessibility compliant
- 🌊 Butter-smooth scrolling with Lenis
- 🎭 Layered animations with GSAP & Framer Motion

## 📦 Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd zoraxo
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
zoraxo/
├── app/
│   ├── globals.css          # Global styles with Tailwind
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page with all sections
├── components/
│   ├── Navigation.tsx       # Sticky navigation
│   ├── HeroSection.tsx      # Hero with GSAP animations
│   ├── StatsSection.tsx     # Animated statistics
│   ├── VerticalTextSection.tsx
│   ├── ServicesSection.tsx  # Alternating service layouts
│   ├── ArticlesSection.tsx  # Blog articles grid
│   ├── CaseStudiesSection.tsx
│   ├── PartnersSection.tsx  # Infinite marquee
│   ├── CTASection.tsx       # Call to action
│   ├── CareersSection.tsx
│   ├── Footer.tsx
│   └── SmoothScrollProvider.tsx
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── next.config.js          # Next.js configuration
└── package.json            # Dependencies
```

## 🎨 Design System

### Colors

- **Primary Navy:** `#0A1F44`
- **Accent Blue:** `#00A8FF`
- **Accent Cyan:** `#00D9FF`
- **Neutral Greys:** Various shades

### Typography

- **Font Family:** Inter (Google Fonts)
- **Hero Text:** Clamp responsive sizing
- **Line Height:** Premium vertical rhythm

### Animations

- **Easing:** `power2.out`, `power3.out`
- **Duration:** 0.6-1.1s
- **Stagger:** 0.08-0.15s
- **Transform only** for GPU acceleration

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## ⚡ Performance Optimizations

- Image optimization with Next.js Image
- Lazy loading for sections
- Code splitting
- GPU-accelerated animations
- Smooth 60fps maintained
- Reduced motion support

## 🚀 Build & Deployment

### Build for production:

```bash
npm run build
```

### Start production server:

```bash
npm start
```

### Deploy to Vercel:

```bash
vercel
```

Or connect your Git repository to Vercel for automatic deployments.

## 📝 Customization

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    navy: '#0A1F44', // Your color
  },
  accent: {
    blue: '#00A8FF', // Your color
  }
}
```

### Modify Content

Edit component files in `/components` directory.

### Adjust Animations

Modify GSAP timelines in component files or adjust Framer Motion props.

## 🎯 Key Sections

1. **Navigation** - Sticky nav with scroll behavior
2. **Hero** - Full viewport with animated headline
3. **Statistics** - Count-up animation on scroll
4. **Vertical Text** - Large stacked typography
5. **Services** - Four alternating sections
6. **Articles** - 3-column blog grid
7. **Case Studies** - Success stories with hover effects
8. **Partners** - Infinite marquee scroll
9. **CTA** - Gradient background with pulse
10. **Careers** - Job openings section
11. **Footer** - Multi-column with newsletter

## 🐛 Troubleshooting

### GSAP not animating?

Ensure ScrollTrigger is registered:

```typescript
gsap.registerPlugin(ScrollTrigger);
```

### Lenis not working?

Check that SmoothScrollProvider wraps your app in layout.tsx.

### Build errors?

Clear cache and reinstall:

```bash
rm -rf .next node_modules
npm install
npm run dev
```

## 📄 License

© 2026 ZORAXO Technologies Private Limited. All Rights Reserved.

## 🤝 Support

For support, email hello@zoraxo.com or visit our website.

---

**Built with ❤️ using Next.js, TypeScript, and modern web technologies**
