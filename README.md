# Rolando Cepeda - Portfolio Website

A modern, premium personal portfolio built with Next.js, featuring Vercel's signature black, white, and gray aesthetic with bold typography and minimal design.

## 🚀 Features

- **Vercel Aesthetic**: Bold black background with clean white text and gray accents
- **Premium Design**: Minimal design with generous whitespace and modern typography
- **Smooth Animations**: Powered by Framer Motion with intersection observers for performance
- **Responsive**: Mobile-first design that works seamlessly across all devices
- **Fast Performance**: Built with Next.js 15 and optimized for Core Web Vitals
- **Type Safety**: Full TypeScript implementation
- **Accessible**: Follows WCAG guidelines with proper focus management
- **High Contrast**: Optimized for readability with stark black and white contrast

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4 with custom design system
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Font**: Inter (via Google Fonts)
- **Icons**: Custom SVG illustrations

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/rolandocepeda/rolandocepeda.dev.git
   cd rolandocepeda.dev/rolandocepeda-nextjs
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Add your profile image:
   - Replace `public/profile.png` with your professional headshot
   - Recommended size: 800x800px or larger (square aspect ratio)
   - Format: PNG or JPG with good quality

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
app/
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── ProjectCard.tsx
│       └── SkillPill.tsx
├── projects/
│   ├── portfolio/
│   ├── collide/
│   ├── ccat/
│   └── aceios/
├── globals.css
├── layout.tsx
└── page.tsx
```

## 🎨 Design System & Theming

### Theme Architecture
The portfolio uses a flexible CSS custom properties-based theme system that allows for easy theme switching and customization.

### Current Theme: Vercel Dark
- **Background**: #000000 (pure black)
- **Surface**: #ffffff (white cards and sections)
- **Primary Text**: #ffffff (white)
- **Secondary Text**: ds-gray-300 (light gray)
- **Accent**: ds-gray-700 (medium gray for buttons)
- **Borders**: ds-gray-800 (dark gray borders)

### Vercel Design System Grays
```css
--ds-gray-1000: hsl(0, 0%, 6%)   /* Darkest */
--ds-gray-900:  hsl(0, 0%, 9%)
--ds-gray-800:  hsl(0, 0%, 12%)
--ds-gray-700:  hsl(0, 0%, 15%)
--ds-gray-600:  hsl(0, 0%, 21%)
--ds-gray-500:  hsl(0, 0%, 39%)
--ds-gray-400:  hsl(0, 0%, 52%)
--ds-gray-300:  hsl(0, 0%, 71%)
--ds-gray-200:  hsl(0, 0%, 89%)
--ds-gray-100:  hsl(0, 0%, 96%)
--ds-gray-50:   hsl(0, 0%, 98%)  /* Lightest */
```

### Theme Variables
All colors are defined as CSS custom properties in `globals.css`:
```css
/* Semantic colors */
--background: #000000
--foreground: #ffffff
--text-primary: #ffffff
--text-secondary: var(--ds-gray-300)
--text-muted: var(--ds-gray-400)
--accent: var(--ds-gray-700)
--border-subtle: var(--ds-gray-800)
```

### Typography
- **Display**: 4xl-6xl (72-96px) for hero headlines
- **Headline**: 2xl-3xl (32-48px) for section titles
- **Body**: base (16px) for content
- **Caption**: sm (14px) for metadata

### Spacing
- **Sections**: 120px (desktop) / 80px (mobile)
- **Components**: 48px-64px
- **Elements**: 16px-32px

## 🔧 Customization

### Adding New Projects

1. Add project data to `app/components/sections/ProjectsSection.tsx`:
   ```tsx
   {
     title: 'Your Project',
     description: 'Project description...',
     image: '/projects/your-project.svg',
     href: '/projects/your-project',
     techStack: ['Tech1', 'Tech2', 'Tech3']
   }
   ```

2. Create project page at `app/projects/your-project/page.tsx`
3. Add project image to `public/projects/your-project.svg`

### Updating Skills

Edit the `skills` array in `app/components/sections/SkillsSection.tsx`:

```tsx
const skills = [
  'Your Skill',
  'Another Skill',
  // ... more skills
];
```

### Customizing Content

- **Hero Section**: Update content in `HeroSection.tsx`
- **Contact Info**: Modify email and social links in `ContactSection.tsx`
- **Metadata**: Update SEO data in `app/layout.tsx`

### Theme Customization

#### Switching Themes
Two themes are available:
- **Vercel Dark** (default): Black background with white text
- **Vercel Light**: White background with black text

#### Creating Custom Themes
1. Define your theme in `app/lib/theme.ts`:
```typescript
export const customTheme: Theme = {
  name: 'Custom Theme',
  colors: {
    background: '#your-bg-color',
    foreground: '#your-text-color',
    // ... other colors
  },
  grays: vercelGrays, // Or your custom gray scale
};
```

2. Add to available themes:
```typescript
export const availableThemes = [vercelDarkTheme, vercelLightTheme, customTheme];
```

#### Theme Structure
Components use semantic color classes instead of hardcoded values:
- `bg-background` instead of `bg-black`
- `text-text-primary` instead of `text-white`
- `border-border-subtle` instead of `border-gray-800`

This ensures consistent theming across all components.

## 🎭 Animations

The site uses Framer Motion for smooth animations:

- **Page Load**: Staggered fade-in animations
- **Scroll Triggers**: Intersection observer-based animations
- **Hover States**: Subtle scale and shadow effects
- **Button Interactions**: Spring-based press animations

## 📱 Responsive Design

Breakpoints:
- **Mobile**: < 768px (single column, larger touch targets)
- **Tablet**: 768px - 1023px (adjusted spacing)
- **Desktop**: 1024px+ (full multi-column layout)

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Deploy automatically on every push

### Manual Build

```bash
npm run build
npm start
```

## 🔍 SEO & Performance

- **Meta Tags**: Complete OpenGraph and Twitter Card setup
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Image Optimization**: Next.js Image component with proper sizing
- **Font Loading**: Inter font with `display: swap`
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **High Contrast**: WCAG AAA compliant with black/white color scheme

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/rolandocepeda/rolandocepeda.dev/issues).

## 📞 Contact

- **Email**: hello@rolandocepeda.dev
- **LinkedIn**: [linkedin.com/in/rolandocepeda](https://linkedin.com/in/rolandocepeda)
- **GitHub**: [github.com/rolandocepeda](https://github.com/rolandocepeda)

---

Built with ❤️ by Rolando Cepeda using Vercel's design principles