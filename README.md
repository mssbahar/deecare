# Testicular Cancer Awareness Website

A modern, highly interactive one-page website built with **Next.js 14+ (App Router)** featuring sophisticated animations and comprehensive educational content about testicular cancer.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3+-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4+-38bdf8?style=flat-square&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11+-ff0055?style=flat-square&logo=framer)

## 🎯 Overview

This website serves as a comprehensive educational resource for testicular cancer, covering:

- **Definition & Types** - Understanding seminomas and NSGCTs
- **Pathophysiology** - Risk factors and molecular pathways
- **Clinical Manifestations** - Common and advanced symptoms
- **Diagnostic Tests** - Complete diagnostic journey
- **Treatment Options** - Stage-based treatment approaches
- **Nursing Care** - Comprehensive care plans
- **Health Education** - Self-examination guide and patient education
- **Surgery Management** - Pre/during/post-operative care

## ✨ Key Features

### Advanced Animations
- **Hero Section**: Animated gradient backgrounds, floating medical particles, parallax effects
- **Section Transitions**: Fade-in, slide-up, and staggered animations triggered by scroll
- **Interactive Cards**: Flip cards, 3D tilts, hover effects
- **Timeline Animations**: Animated progress indicators and sequential reveals
- **Micro-interactions**: Ripple effects, pulse animations, smooth transitions

### Interactive Elements
- **Flip Cards**: Learn about different tumor types
- **Expandable Sections**: Click to reveal detailed information
- **Interactive Flowcharts**: Visualize molecular pathways
- **Timeline Navigation**: Track diagnostic and surgical processes
- **Tabbed Interfaces**: Organized care plan information
- **Accordion Menus**: Collapsible content sections

### User Experience
- **Sticky Navigation**: Glass-morphism navbar with active section indicators
- **Mobile-First Design**: Fully responsive with hamburger menu
- **Progress Indicator**: Circular progress showing page completion
- **Dark Mode**: Smooth theme toggle with system preference detection
- **Floating Action Button**: Quick access to key sections
- **Accessibility**: WCAG AA compliant, keyboard navigation, screen reader optimized

### Premium Design
- **Glass-morphism Effects**: Modern frosted glass cards
- **Gradient Schemes**: Calming blues, purples, and teals
- **Professional Typography**: Clean, readable font hierarchy
- **Smooth Scrolling**: Seamless section transitions
- **Print-Friendly**: Optimized print styles

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd cancer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
cancer/
├── app/
│   ├── globals.css           # Global styles and animations
│   ├── layout.tsx             # Root layout with metadata
│   └── page.tsx               # Main page component
├── components/
│   ├── sections/              # Section components
│   │   ├── DefinitionSection.tsx
│   │   ├── PathophysiologySection.tsx
│   │   ├── SymptomsSection.tsx
│   │   ├── DiagnosisSection.tsx
│   │   ├── TreatmentSection.tsx
│   │   ├── NursingCareSection.tsx
│   │   ├── EducationSection.tsx
│   │   └── SurgerySection.tsx
│   ├── Navigation.tsx         # Sticky navbar
│   ├── Hero.tsx              # Hero section
│   ├── Footer.tsx            # Footer with sources
│   ├── FloatingActionButton.tsx
│   ├── ProgressIndicator.tsx
│   └── DarkModeToggle.tsx
├── lib/
│   ├── animations.ts         # Framer Motion variants
│   └── utils.ts              # Utility functions
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## 🎨 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Scroll Detection**: React Intersection Observer

## 🎭 Animation Features

### Scroll-Triggered Animations
All sections use `react-intersection-observer` to trigger animations when they enter the viewport:
- Fade-in effects
- Slide-up transitions
- Staggered list animations
- Scale and bounce effects

### Interactive Animations
- **Flip Cards**: 3D card flips on click (Definition section)
- **Hover Effects**: Scale, tilt, and glow on hover
- **Pulse Animations**: Attention-grabbing badges
- **Timeline Drawings**: Animated SVG path drawings
- **Modal Transitions**: Smooth scale and fade animations

### Performance Optimizations
- Respects `prefers-reduced-motion` for accessibility
- Lazy loading of heavy animations
- 60fps smooth animations
- Optimized bundle size

## 🎯 Sections Overview

### 1. Hero Section
- Animated gradient background
- Floating medical icons (heart, shield, activity)
- Statistics cards with hover effects
- Parallax scroll effects
- Wave separator animation

### 2. Definition
- Main definition card with gradient border
- Two flip cards for tumor types (Seminomas & NSGCTs)
- 3D tilt effects on hover
- Source citations with links

### 3. Pathophysiology
- Interactive risk factor cards with pulse animations
- Sequential molecular pathway diagram
- Comparison toggle (Seminomas vs NSGCTs)
- Expandable details on click

### 4. Symptoms
- Animated symptom cards with badges
- Warning boxes for metastasis symptoms
- Expandable accordion for details
- Color-coded severity indicators

### 5. Diagnostic Tests
- Vertical timeline with alternating sides
- Progress line with animated checkmarks
- Tumor markers modal with flip cards
- Interactive step selection

### 6. Treatment
- Primary treatment hero card
- Adjuvant therapy selection cards
- Stage-based treatment options (I, II, III)
- Success rate statistics

### 7. Nursing Care
- Four-quadrant diagnosis grid
- Expandable intervention lists
- Tabbed care plan interface
- Interactive checklist with progress

### 8. Education
- Featured self-examination guide
- Step-by-step instructions with icons
- Warning signs with visual alerts
- Fertility counseling information
- Post-operative care instructions

### 9. Surgery Management
- Three-column timeline (Pre/During/Post)
- Animated procedure steps
- Recovery phase tracking
- Warning signs alert box
- Emergency contact button

### 10. Footer
- Quick links with hover underlines
- Medical disclaimer accordion
- Trusted source badges
- Social sharing buttons
- Last updated information

## 🔧 Customization

### Colors
Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  primary: { /* blue shades */ },
  secondary: { /* purple shades */ },
  accent: { /* teal shades */ },
}
```

### Animations
Modify animation variants in `lib/animations.ts`:
```typescript
export const customAnimation: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}
```

### Content
Update section content directly in component files under `components/sections/`

## 📱 Responsive Design

- **Mobile (<640px)**: Single column, hamburger menu
- **Tablet (640-1024px)**: Two-column grids, adaptive layouts
- **Desktop (>1024px)**: Full multi-column layouts, side navigation

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader optimized
- High contrast mode support
- Text size adjustment
- Reduced motion respect

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 Medical Sources

Content sourced from:
- National Cancer Institute (NCI)
- Mayo Clinic
- American Cancer Society
- PubMed/NIH
- NCCN Guidelines
- CancerCare.org
- NursingCenter.com

## 🤝 Contributing

This is an educational project. If you find medical inaccuracies or want to improve the content:

1. Ensure changes are backed by reputable medical sources
2. Maintain the educational and professional tone
3. Test animations and responsive design
4. Follow the existing code style

## ⚠️ Medical Disclaimer

This website is for **educational purposes only**. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of qualified healthcare providers with questions regarding medical conditions.

## 📝 License

This project is created for educational purposes. Medical content is based on publicly available information from reputable medical sources.

## 🎓 Learning Resources

Built with modern web technologies:
- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion Guide](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📧 Contact

For questions about the implementation or to report issues, please open an issue in the project repository.

---

**Built with ❤️ for cancer awareness and education**

Last Updated: November 2024

