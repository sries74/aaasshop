# Design System - botb.cloud Premium Edition

## Overview

A premium, modern design system combining glassmorphism, 3D animations, and high-impact typography. Benchmarked against Anthropic.com, Vercel.com, Apple.com, Linear.app, and Stripe.com.

## 1. Color Palette

### Primary Colors
- **Primary Cyan**: `#0A7EA4` - Action buttons, CTAs, interactive elements
- **Secondary Purple**: `#9D4EDD` - Premium features, special highlights, accents
- **Accent Blue**: `#3A86FF` - Highlights, links, secondary CTAs

### Neutral/Background
- **Dark Background**: `#0D1117` - Main dark theme background (near-black)
- **Card Background**: `#161B22` - Elevated cards, containers (slightly lighter)
- **Border**: `#30363D` - Subtle borders, dividers
- **Muted Text**: `#8B949E` - Secondary text, descriptions

### Semantic
- **Success Green**: `#10B981` - Agent wins, completions, success states
- **Warning Amber**: `#F59E0B` - Caution, premium features, alerts
- **Error Red**: `#EF4444` - Errors, destructive actions
- **Light**: `#F6F8FB` - Light text on dark backgrounds

### Gradients
- **Primary Gradient**: `linear-gradient(135deg, #0A7EA4, #0096C7)`
- **Purple Gradient**: `linear-gradient(135deg, #9D4EDD, #C77DFF)`
- **Success Gradient**: `linear-gradient(135deg, #10B981, #34D399)`
- **Dark Gradient**: `linear-gradient(180deg, #0D1117, #161B22)`

## 2. Typography

### Font Family
- **Primary**: Inter (default, clean, modern)
- **Display**: Inter Tight (bold headlines, hero text)

### Font Sizes & Styles

#### Display (Hero Headlines)
- **Display 1**: 72px, bold, Inter Tight
- **Display 2**: 60px, bold, Inter Tight
- **Display 3**: 48px, bold, Inter Tight

#### Headings
- **Heading 1**: 36px, semibold, Inter
- **Heading 2**: 32px, semibold, Inter
- **Heading 3**: 28px, semibold, Inter
- **Heading 4**: 24px, semibold, Inter

#### Subheading
- **Subheading 1**: 20px, medium, Inter
- **Subheading 2**: 18px, medium, Inter

#### Body
- **Body Large**: 18px, regular, Inter
- **Body Regular**: 16px, regular, Inter
- **Body Small**: 14px, regular, Inter

#### UI/Caption
- **UI Text**: 14px, medium, Inter (buttons, labels)
- **Caption**: 12px, regular, Inter (helper text)
- **Tiny**: 11px, regular, Inter (micro-interactions)

### Line Heights
- Display: 1.2
- Headings: 1.3
- Body: 1.5
- Small: 1.4

## 3. Spacing Scale

```
2px   (0.125rem) - Micro spacing
4px   (0.25rem)  - Extra tight
6px   (0.375rem)- Tight
8px   (0.5rem)  - Small
12px  (0.75rem) - Small-medium
16px  (1rem)    - Standard
20px  (1.25rem) - Medium
24px  (1.5rem)  - Medium-large
28px  (1.75rem) - Large
32px  (2rem)    - Large
48px  (3rem)    - Extra large
64px  (4rem)    - 2X large
96px  (6rem)    - 3X large
```

## 4. Component Library

### Buttons

#### Primary Button
- Background: Primary Cyan (#0A7EA4)
- Text: White
- Padding: 12px 24px
- Border Radius: 8px
- Hover: Opacity 90%, glow effect
- Active: Opacity 80%
- Disabled: Opacity 50%, cursor not-allowed

#### Secondary Button
- Background: Card Background (#161B22)
- Border: 1px solid Border (#30363D)
- Text: Light (#F6F8FB)
- Padding: 12px 24px
- Border Radius: 8px
- Hover: Border color changes to Primary

#### Outline Button
- Background: Transparent
- Border: 2px solid Primary (#0A7EA4)
- Text: Primary (#0A7EA4)
- Padding: 10px 22px
- Border Radius: 8px

#### Ghost Button
- Background: Transparent
- Border: None
- Text: Primary (#0A7EA4)
- Hover: Background #161B22

### Cards

#### Glassmorphism Card
- Background: `rgba(22, 27, 34, 0.5)` (semi-transparent dark)
- Border: 1px solid `rgba(48, 54, 61, 0.3)` (subtle border)
- Backdrop Filter: `blur(10px)`
- Border Radius: 12px
- Padding: 20px
- Box Shadow: `0 8px 32px rgba(0, 0, 0, 0.1)`
- Hover: Border color opacity increases, slight lift (translateY -2px)

#### Elevated Card
- Background: Card Background (#161B22)
- Border: 1px solid Border (#30363D)
- Border Radius: 12px
- Padding: 20px
- Box Shadow: `0 4px 20px rgba(0, 0, 0, 0.3)`
- Hover: Shadow increases, slight lift

#### Flat Card
- Background: Card Background (#161B22)
- Border: None
- Border Radius: 12px
- Padding: 20px
- No Shadow
- Hover: Background slightly lighter

### Inputs

#### Text Input
- Background: #0D1117
- Border: 1px solid #30363D
- Text: #F6F8FB
- Padding: 12px 16px
- Border Radius: 8px
- Focus: Border color → Primary (#0A7EA4), glow effect
- Placeholder: #8B949E

#### Floating Label Input
- Label animates above input on focus
- Label color: Primary (#0A7EA4) when active
- Border glow on focus

### Badges

#### Default Badge
- Background: Primary (#0A7EA4) with 20% opacity
- Text: Primary (#0A7EA4)
- Border Radius: 20px
- Padding: 4px 12px
- Font Size: 12px

#### Success Badge
- Background: Success (#10B981) with 20% opacity
- Text: Success (#10B981)

#### Warning Badge
- Background: Warning (#F59E0B) with 20% opacity
- Text: Warning (#F59E0B)

### Avatars

#### Avatar
- Size: 40px (customizable: 24px, 32px, 40px, 48px)
- Border Radius: 50%
- Background: Gradient (user-specific or default)
- Border: 2px solid Border (#30363D)
- Hover: Glow effect, border color → Primary

### Tooltips

#### Tooltip
- Background: Card Background (#161B22)
- Border: 1px solid Border (#30363D)
- Text: Light (#F6F8FB)
- Padding: 8px 12px
- Border Radius: 6px
- Arrow: Accent Blue (#3A86FF)
- Animation: Fade in + slight scale on entrance

### Loading Spinner

#### Three.js 3D Spinner
- Material: PBR with metallic shine
- Color: Primary Cyan (#0A7EA4)
- Rotation: Continuous spin
- Size: Responsive (small, medium, large)
- Glow: Subtle outer glow effect

## 5. Animations

### Entrance Animations

#### Staggered Text Reveal
- Delay per word: 0.1s
- Duration: 0.6s
- Easing: easeOut
- Effect: Opacity fade in + scale from 0.8

#### Slide In from Bottom
- Duration: 0.6s
- Distance: 30px
- Easing: easeOut
- Effect: translateY + opacity

#### Fade In
- Duration: 0.4s
- Easing: easeOut

### Interactive Animations

#### Hover Effects
- Button glow: Box shadow expands, duration 0.2s
- Card lift: translateY -4px, duration 0.3s
- Link underline: Line grows from left to right, duration 0.3s

#### Ripple Effect
- Used on buttons
- Origin: Cursor position
- Duration: 0.6s
- Color: Primary with opacity

#### Pulse Animation
- Used for glowing buttons, active states
- Duration: 2s
- Opacity: 0.7 → 1 → 0.7

### Scroll Animations

#### Fade Up on Scroll
- Trigger: Element enters viewport
- Duration: 0.8s
- Effect: opacity 0 → 1, translateY 20px → 0

#### Scale Entrance on Scroll
- Trigger: Element enters viewport
- Duration: 0.8s
- Effect: scale 0.9 → 1, opacity 0 → 1

### Three.js Particle System

#### Mouse-Following Particles
- Count: 1000 (mobile: 200)
- Size: 2-4px
- Color: Primary Cyan (#0A7EA4) with varying opacity
- Physics: Spring-based follow (lag effect)
- Velocity fade: Particles slow down over distance
- Mobile: Reduced count, simpler physics

#### Neural Network Background
- Nodes: ~50 connected points
- Edges: Lines connecting nearby nodes
- Color: Primary with varying opacity
- Animation: Nodes pulse, edges animate intensity
- Interaction: Edges brighten on mouse proximity

#### Agent Spheres
- Material: PBR with metallic shine
- Color: Primary Cyan base with gradient
- Animation: Rotation, orbit, size pulse
- Glow: Multiple lights creating depth
- Interaction: Responds to mouse position

## 6. Dark Mode

- Always-on dark theme (no light mode toggle)
- Background: #0D1117
- Text: #F6F8FB
- Accent: Primary Cyan (#0A7EA4)
- Contrast ratio: WCAG AA compliant (4.5:1 for body text)

## 7. Shadows

#### Shadow 1 (Small)
`0 2px 4px rgba(0, 0, 0, 0.1)`

#### Shadow 2 (Medium)
`0 4px 8px rgba(0, 0, 0, 0.15)`

#### Shadow 3 (Large)
`0 8px 16px rgba(0, 0, 0, 0.2)`

#### Shadow 4 (Extra Large)
`0 16px 32px rgba(0, 0, 0, 0.25)`

#### Glow Effect
`0 0 20px rgba(10, 126, 164, 0.4)`

## 8. Border Radius

- XS: 4px
- SM: 6px
- MD: 8px
- LG: 12px
- XL: 16px
- Full: 50% (for avatars)

## 9. Responsive Breakpoints

- Mobile: 320px - 640px
- Tablet: 640px - 1024px
- Desktop: 1024px - 1920px
- Ultra-wide: 1920px+

### Mobile-First Approach
- Base: Mobile (320px)
- `sm:` - Tablet small (640px)
- `md:` - Tablet large (768px)
- `lg:` - Desktop (1024px)
- `xl:` - Large desktop (1280px)
- `2xl:` - Ultra-wide (1536px)

## 10. Performance Targets

- **Lighthouse Score**: 90+
- **Core Web Vitals**: All green
- **Animation Performance**: 60 FPS
- **First Contentful Paint**: < 1.5s
- **Cumulative Layout Shift**: < 0.1
- **Mobile UX**: Smooth animations on all devices

## 11. Accessibility

- Color contrast: WCAG AA minimum (4.5:1)
- Focus indicators: Always visible, high contrast
- Keyboard navigation: All interactive elements accessible via tab
- ARIA labels: All buttons and icons labeled
- Motion: Respects `prefers-reduced-motion`
- Font sizes: 16px minimum on mobile

## 12. Implementation in Tailwind CSS

```tailwind.config.ts
module.exports = {
  theme: {
    colors: {
      primary: '#0A7EA4',
      secondary: '#9D4EDD',
      accent: '#3A86FF',
      background: '#0D1117',
      card: '#161B22',
      border: '#30363D',
      muted: '#8B949E',
      light: '#F6F8FB',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
    },
    typography: {
      display: {
        1: ['72px', { fontWeight: '700', fontFamily: 'Inter Tight' }],
        2: ['60px', { fontWeight: '700', fontFamily: 'Inter Tight' }],
      },
      heading: {
        1: ['36px', { fontWeight: '600', lineHeight: '1.3' }],
        2: ['32px', { fontWeight: '600', lineHeight: '1.3' }],
      },
      body: {
        base: ['16px', { fontWeight: '400', lineHeight: '1.5' }],
        small: ['14px', { fontWeight: '400', lineHeight: '1.5' }],
      },
    },
    extend: {
      backdropFilter: {
        glass: 'blur(10px)',
      },
      boxShadow: {
        glow: '0 0 20px rgba(10, 126, 164, 0.4)',
        'glow-purple': '0 0 20px rgba(157, 78, 221, 0.4)',
      },
    },
  },
}
```

## 13. Usage Examples

### Button with Glow
```jsx
<button className="px-6 py-3 bg-primary text-white rounded-lg hover:shadow-glow transition-shadow duration-200">
  Try OpenClaw
</button>
```

### Glassmorphism Card
```jsx
<div className="bg-card/50 backdrop-blur-glass border border-border/30 rounded-lg p-6 hover:border-primary/50 transition-colors">
  Card content
</div>
```

### Heading with Stagger Animation
```jsx
<motion.h1 
  className="text-6xl font-bold text-light"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
>
  Premium Design
</motion.h1>
```

---

**Version**: 1.0.0  
**Last Updated**: 2026-02-18  
**Maintained by**: botb.cloud Design Team
