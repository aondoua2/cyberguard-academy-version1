# Figma Export Guide for CyberShield Website

This guide will help you recreate the CyberShield cybersecurity education website design in Figma using the provided design tokens and component specifications.

## 🎨 Design System Overview

### Color Palette
The design uses a futuristic cyberpunk color scheme with cyan/blue as primary colors, complemented by green, purple, and accent colors.

**Primary Colors:**
- Cyan 400: `#22d3ee` (Light cyan for highlights)
- Cyan 500: `#06b6d4` (Main cyan)
- Cyan 600: `#0891b2` (Dark cyan)
- Blue 400: `#60a5fa` (Light blue)
- Blue 500: `#3b82f6` (Main blue)
- Blue 600: `#2563eb` (Dark blue)

**Secondary Colors:**
- Green 400: `#4ade80` (Success states)
- Green 500: `#22c55e` (Main green)
- Purple 400: `#a855f7` (Accent purple)
- Purple 500: `#9333ea` (Main purple)

**Neutral Colors:**
- White: `#ffffff`
- Gray 300: `#d1d5db` (Light text)
- Gray 400: `#9ca3af` (Muted text)
- Gray 700: `#374151` (Dark text)
- Slate 800: `#1e293b` (Card backgrounds)
- Slate 900: `#0f172a` (Dark backgrounds)
- Black: `#000000`

### Typography
- **Primary Font:** Inter (Google Fonts)
- **Monospace Font:** JetBrains Mono (for code/technical content)

### Gradients
- **Primary Gradient:** `linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)`
- **Background Gradient:** `linear-gradient(135deg, #0b1220 0%, #0a0f1b 50%, #070b14 100%)`
- **Card Gradient:** `linear-gradient(135deg, #1e293b 0%, #334155 100%)`

## 🧩 Component Specifications

### 1. Header Component
```
- Background: rgba(0, 0, 0, 0.2) with backdrop blur
- Border: 1px solid rgba(6, 182, 212, 0.2)
- Logo: 48x48px with cyan-to-blue gradient
- Navigation: Inter Medium, 16px, Gray 300
- CTA Button: Primary gradient, 12px padding, 8px border radius
```

### 2. Hero Section
```
- Background: Dark gradient with animated elements
- Title: 72px, Bold, Gradient text (cyan to blue)
- Subtitle: 24px, Gray 300, 400 weight
- CTA Buttons: Primary and secondary styles
- Stats: 48px, Bold, Colored numbers
```

### 3. Features Section
```
- Background: Slate 900 to Slate 800 gradient
- Cards: Slate 800/50 background, 1px Slate 700 border
- Icons: 64x64px with gradient backgrounds
- Hover States: Cyan glow effect
```

### 4. Challenges Section
```
- Interactive Cards: Slate 800/50 background
- Difficulty Badges: Colored backgrounds (green, yellow, orange, red)
- Progress Indicators: Cyan accent colors
- Scenario Boxes: Slate 900/50 background
```

### 5. Education Section
```
- Module Cards: Slate 800/50 with hover effects
- Lesson Items: Expandable with cyan accents
- Difficulty Indicators: Color-coded badges
- Action Buttons: Gradient backgrounds
```

### 6. Stats Section
```
- Stat Cards: Slate 800/50 with colored icons
- Progress Bars: Gradient fills
- Animated Numbers: Large, bold typography
- Impact Metrics: Green accent colors
```

### 7. CTA Section
```
- Background: Cyan/blue gradient with opacity
- Form Inputs: Slate 800/50 background
- Trust Indicators: Green checkmarks
- Testimonial Cards: Slate 800/50 with star ratings
```

### 8. Footer
```
- Background: Black with Slate 800 border
- Social Icons: 40x40px with hover effects
- Link Colors: Gray 400 with cyan hover
- Certification Badges: Rounded pills
```

## 🎯 Figma Setup Instructions

### 1. Create Color Styles
1. Go to **Design > Colors** in Figma
2. Create color styles for each color in the palette
3. Use the exact hex values provided in the design tokens

### 2. Create Text Styles
1. Go to **Design > Text** in Figma
2. Create text styles for:
   - Headings (H1-H6)
   - Body text (small, medium, large)
   - Captions and labels
   - Button text

### 3. Create Component Library
1. Create a new page called "Components"
2. Build each component as a master component
3. Use auto-layout for responsive behavior
4. Apply the color and text styles

### 4. Create Gradients
1. Create gradient styles for:
   - Primary gradient (cyan to blue)
   - Background gradient (dark slate)
   - Card gradient (slate variations)

### 5. Add Effects
1. Create effect styles for:
   - Drop shadows
   - Glow effects (cyan)
   - Backdrop blur
   - Border effects

## 📐 Layout Specifications

### Grid System
- **Desktop:** 1440px max width, 24px margins
- **Tablet:** 768px max width, 16px margins
- **Mobile:** 375px max width, 16px margins

### Spacing Scale
- **XS:** 4px
- **SM:** 8px
- **MD:** 16px
- **LG:** 24px
- **XL:** 32px
- **2XL:** 48px
- **3XL:** 64px

### Component Spacing
- **Section Padding:** 96px vertical, 24px horizontal
- **Card Padding:** 32px all around
- **Button Padding:** 12px vertical, 24px horizontal
- **Input Padding:** 12px vertical, 16px horizontal

## 🎨 Visual Effects

### Glow Effects
- **Cyan Glow:** `0 0 20px rgba(6, 182, 212, 0.3)`
- **Card Hover:** `0 0 40px rgba(6, 182, 212, 0.4)`
- **Button Glow:** `0 4px 6px -1px rgba(0, 0, 0, 0.1)`

### Animations
- **Hover Scale:** 1.05x transform
- **Fade In:** 0.5s ease-in-out
- **Float:** 6s ease-in-out infinite
- **Pulse:** 2s ease-in-out infinite

### Background Patterns
- **Grid Pattern:** 50x50px cyan dots
- **Dot Pattern:** 20x20px radial gradient
- **Animated Elements:** Floating geometric shapes

## 📱 Responsive Breakpoints

### Desktop (1440px+)
- Full layout with all sections
- 4-column grids for features
- Large typography and spacing

### Tablet (768px - 1439px)
- 2-column grids
- Adjusted typography sizes
- Maintained spacing ratios

### Mobile (375px - 767px)
- Single column layout
- Stacked components
- Touch-friendly button sizes
- Reduced padding and margins

## 🔧 Implementation Tips

1. **Use Auto Layout** for all components to ensure responsiveness
2. **Create Variants** for different states (hover, active, disabled)
3. **Use Constraints** to maintain proper positioning
4. **Group Related Elements** for easier management
5. **Name Layers Clearly** for better organization
6. **Use Components** for repeated elements
7. **Test on Different Screen Sizes** regularly

## 📋 Export Checklist

- [ ] All color styles created
- [ ] All text styles created
- [ ] All gradient styles created
- [ ] All effect styles created
- [ ] All components built and tested
- [ ] Responsive behavior verified
- [ ] Hover states implemented
- [ ] Accessibility considerations added
- [ ] Export assets prepared
- [ ] Documentation updated

## 🚀 Next Steps

1. Import the design tokens into Figma
2. Create the component library
3. Build the main page layouts
4. Test responsive behavior
5. Export assets for development
6. Hand off to development team

This design system provides a solid foundation for creating a modern, futuristic cybersecurity education platform that's both visually appealing and highly functional.
