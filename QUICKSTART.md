# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to: **http://localhost:3000**

---

## 📋 Available Scripts

```bash
# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

---

## 🎯 Key Features to Explore

### Navigation
- **Sticky navbar** that changes on scroll
- **Active section indicator** shows current position
- **Mobile menu** with smooth animations

### Sections to Check Out

1. **Hero Section** - Animated gradient background with floating particles
2. **Definition** - Flip cards that rotate on click (try clicking them!)
3. **Pathophysiology** - Interactive risk factors and comparison toggle
4. **Symptoms** - Expandable symptom cards with detailed information
5. **Diagnostic Tests** - Timeline with clickable steps
6. **Treatment** - Select tumor type to see specific treatment options
7. **Nursing Care** - Click diagnoses to see interventions
8. **Education** - Complete self-examination guide with step tracker
9. **Surgery** - Three-column surgical timeline
10. **Footer** - Source badges, social sharing, and disclaimer

### Interactive Elements

- **Flip Cards**: Click on Definition section tumor type cards
- **Expandables**: Click any section card to reveal more details
- **Timeline**: Click dots on diagnostic timeline
- **Tabs**: Switch between care plan tabs in Nursing section
- **Checklists**: Click items in Education/Nursing sections
- **Dark Mode**: Toggle in top-right corner
- **Progress Indicator**: Bottom-left shows page completion
- **FAB**: Bottom-right for quick actions

---

## 🎨 Customization Quick Tips

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: { 500: '#YOUR_COLOR' },
  secondary: { 500: '#YOUR_COLOR' },
}
```

### Modify Content
All content is in `components/sections/` - just edit the text in the component files.

### Adjust Animations
Edit `lib/animations.ts` to change animation timings and effects.

---

## 🐛 Common Issues

### Port 3000 Already in Use
```bash
# Use a different port
npm run dev -- -p 3001
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Styles Not Loading
```bash
# Rebuild Tailwind
npm run dev
# Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
```

---

## 📱 Testing Responsiveness

- **Desktop**: Full experience with all animations
- **Tablet**: Adapt layouts, hamburger menu appears
- **Mobile**: Optimized touch interactions, simplified animations

Test by:
1. Opening DevTools (F12)
2. Click device toolbar icon
3. Select different device sizes

---

## 🎭 Animation Performance

If animations are slow:
1. Check if "Reduce Motion" is enabled in your OS
2. Try in production mode (`npm run build && npm run start`)
3. Test in different browsers

---

## ✅ Checklist Before Deployment

- [ ] Update medical disclaimer if needed
- [ ] Verify all external links work
- [ ] Test on mobile devices
- [ ] Check dark mode in all sections
- [ ] Run production build (`npm run build`)
- [ ] Test production build (`npm run start`)
- [ ] Check accessibility with screen reader
- [ ] Verify print styles (Ctrl+P)

---

## 🆘 Need Help?

1. Check the main [README.md](./README.md) for detailed documentation
2. Review component files in `components/sections/`
3. Check Next.js docs: https://nextjs.org/docs
4. Framer Motion docs: https://www.framer.com/motion/

---

**Ready to go! Run `npm run dev` and open http://localhost:3000** 🎉

