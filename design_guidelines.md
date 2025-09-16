# IgniteIn Innovations Landing Page - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern tech companies like Stripe, Vercel, and Linear for clean, futuristic aesthetics while maintaining the specified brand identity.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Orange: 22 100% 52% (brand primary - #FF6600)
- Blue: 218 100% 41% (brand secondary - #0056D2)
- White: 0 0% 100%
- Black: 0 0% 0%
- Gray variants: 220 9% 46% (neutral text), 220 13% 91% (light backgrounds)

**Dark Mode Support:**
- Dark background: 222 84% 5%
- Light text on dark: 210 40% 98%

### Typography
**Font Family:** Inter from Google Fonts
- Headings: Inter 600-700 weight
- Body text: Inter 400-500 weight
- Hero title: 3.5rem (desktop), 2.5rem (mobile)
- Section headings: 2rem (desktop), 1.75rem (mobile)
- Body text: 1rem with 1.6 line-height

### Layout System
**Spacing Units:** Tailwind classes using 4, 8, 12, 16, 24, 32 units
- Container max-width: 1200px
- Section padding: py-16 (desktop), py-12 (mobile)
- Component spacing: gap-8, gap-12
- Grid gaps: gap-6, gap-8

### Component Library

**Hero Section:**
- Full viewport height with abstract geometric background
- Centered content with animated gradient text effect
- Orange gradient CTA button with subtle glow
- Abstract tech elements (floating geometric shapes, grid patterns)

**Cards (Products/Projects):**
- Clean white/dark cards with subtle shadows
- Hover effect: lift with increased shadow
- Orange accent borders on hover
- Minimal placeholder content with icon placeholders

**Contact Form:**
- Clean input fields with orange focus states
- Subtle border styling with smooth transitions
- Blue submit button matching brand colors

**Navigation:**
- Minimal header with company logo
- Smooth scroll navigation links
- Mobile hamburger menu with slide animation

### Visual Treatments

**Gradients:**
- Hero background: Subtle blue to orange gradient overlay
- Button gradients: Orange to deeper orange
- Accent gradients on card hovers

**Background Patterns:**
- Subtle geometric grid overlay in hero
- Abstract floating elements (circles, triangles)
- Gradient mesh backgrounds in sections

### Animations
**Minimal Animation Approach:**
- Smooth scroll between sections (CSS scroll-behavior)
- Fade-in animations on scroll for cards
- Subtle hover transforms (scale 1.05)
- Loading animations for form submissions
- No distracting auto-playing animations

### Responsive Design
**Breakpoints:**
- Mobile: 320px-768px (single column)
- Tablet: 768px-1024px (2-column grids)
- Desktop: 1024px+ (3-column grids)

**Layout Adaptations:**
- Hero: Stack content vertically on mobile
- Products grid: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- Typography scales down 20% on mobile devices

### Images
**Hero Background:**
- Large abstract tech-inspired background image with geometric shapes, circuit patterns, or data visualization elements
- Semi-transparent overlay to ensure text readability
- Should convey innovation and technology themes

**Product Cards:**
- Placeholder imagery showing tech concepts, dashboards, or abstract representations
- Consistent aspect ratio across all cards
- Subtle icon overlays representing different product categories

This design system emphasizes clean minimalism with strategic use of the brand colors, ensuring a professional yet innovative appearance that reflects the company's technology focus.