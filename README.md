# berghoffer.dev

Professional portfolio website for Connor Berghoffer - Multi-disciplinary developer building what businesses actually need.

## 🚀 Tech Stack

- **Astro** - Static site generation with blog functionality
- **TypeScript** - Strict type safety
- **Tailwind CSS** - Custom design system with brand colors
- **Radix UI** - Accessible component primitives
- **ESLint** - Strict linting rules
- **Prettier** - Code formatting

## 🎨 Design System

### Brand Colors

- `warmBrown: '#8B4513'` - Primary brand color
- `champagneGold: '#D4AF37'` - Luxury accent
- `warmBeige: '#F5F5DC'` - Soft neutral
- `charcoal: '#36454F'` - Professional depth
- `creamWhite: '#FEFDF0'` - Warm white
- `cognac: '#9F4A2A'` - Highlight accent

### Typography

- **Headers**: Inter (clean sans-serif)
- **Body**: Crimson Text (readable serif)

## 📁 Project Structure

```
src/
├── pages/
│   ├── index.astro              # Homepage
│   ├── work/
│   │   ├── index.astro         # Case studies hub
│   │   └── propel-music.astro  # Individual case study
│   ├── services/
│   │   └── index.astro         # Brand development packages
│   ├── products/
│   │   └── index.astro         # Developer tools/automations
│   ├── blog/
│   │   └── index.astro         # Thought leadership
│   ├── about.astro             # About page
│   └── contact.astro           # Contact form
├── components/
│   ├── Header.astro            # Navigation
│   ├── Footer.astro            # Site footer
│   ├── BlogCard.astro          # Blog post card
│   ├── CaseStudyCard.astro     # Case study card
│   └── ContactForm.astro       # Contact form with validation
├── layouts/
│   └── Layout.astro            # Base layout with SEO
├── content/
│   └── config.ts               # Content collections
├── types/
│   └── index.ts                # TypeScript interfaces
└── styles/
    └── global.css              # Global styles
```

## 🛠️ Development Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd berghoffer-dev
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:4321
   ```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format with Prettier
npm run check        # Type check with TypeScript
```

## 📝 Content Management

### Blog Posts

Create new blog posts in `src/content/blog/`:

```markdown
---
title: 'Your Blog Post Title'
description: 'Brief description for SEO'
pubDate: 2024-01-01
heroImage: '/images/your-image.jpg'
tags: ['tag1', 'tag2']
author: 'Connor Berghoffer'
---

Your blog post content here...
```

### Case Studies

Add case studies in `src/content/caseStudies/`:

```markdown
---
title: 'Project Name'
description: 'Project description'
client: 'Client Name'
techStack: ['Next.js', 'TypeScript']
results: ['Result 1', 'Result 2']
heroImage: '/images/project-hero.jpg'
featured: true
completedDate: 2024-01-01
---

Case study content...
```

## 🎯 SEO & Performance

### SEO Features

- Meta tags for all pages
- Open Graph and Twitter cards
- Structured data (JSON-LD)
- Canonical URLs
- Sitemap generation

### Performance Optimizations

- Image optimization with Astro
- Lazy loading for images
- Minimal JavaScript
- CSS optimization
- Font optimization

### Analytics Setup

Add your Google Analytics 4 tracking ID to the Layout component:

```typescript
// In src/layouts/Layout.astro
<script>
  // Google Analytics 4
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🎨 Customization

### Brand Colors

Update colors in `tailwind.config.mjs`:

```javascript
colors: {
  warmBrown: '#8B4513',
  champagneGold: '#D4AF37',
  // ... other colors
}
```

### Typography

Modify fonts in `tailwind.config.mjs`:

```javascript
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  serif: ['Crimson Text', 'Georgia', 'serif'],
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect Astro
3. Deploy with zero configuration

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Deploy

### Manual Deployment

```bash
npm run build
# Upload dist/ folder to your hosting provider
```

## 📱 Responsive Design

The site is built mobile-first with breakpoints:

- Mobile: 320px+
- Tablet: 768px+
- Desktop: 1024px+
- Large: 1280px+

## 🔧 Configuration Files

### TypeScript

- `tsconfig.json` - Strict TypeScript configuration
- No `any` types allowed
- Strict null checks enabled

### ESLint

- `.eslintrc.cjs` - Strict linting rules
- TypeScript-specific rules
- Astro integration

### Prettier

- `.prettierrc` - Code formatting
- Consistent style across the project

## 📊 Performance Targets

- **Lighthouse Score**: 95+
- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **Cumulative Layout Shift**: <0.1
- **Time to Interactive**: <3s

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is private and proprietary. All rights reserved.

## 📞 Support

For questions or support, contact:

- Email: hello@berghoffer.dev
- Website: https://berghoffer.dev

---

Built with ❤️ by Connor Berghoffer
