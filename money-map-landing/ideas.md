# Money Map Landing Page - Design Brainstorm

## Design Approach Selected: Modern Fintech Minimalism with Warm Accents

### Design Movement
**Modern Fintech Minimalism** — A sophisticated approach that combines clean geometric layouts with warm, approachable color palettes. Inspired by contemporary financial apps like Stripe, Wise, and Revolut that balance professionalism with accessibility.

### Core Principles
1. **Clarity through Simplicity** — Every element serves a purpose. Remove visual noise while maintaining warmth and personality.
2. **Trust Through Precision** — Exact spacing, deliberate typography hierarchy, and consistent visual language build confidence in the product.
3. **Approachability Over Coldness** — Warm accent colors and human-centric copy prevent the design from feeling sterile or corporate.
4. **Progressive Disclosure** — Information is layered logically, guiding users from value proposition → features → proof → action.

### Color Philosophy
- **Primary Palette**: Deep slate (`#1a3a3a`) for text and primary CTAs, combined with a warm teal accent (`#00a896` or `#00b8a9`)
- **Secondary Palette**: Soft cream backgrounds (`#f9f7f4`), light sage accents (`#e8f3f0`), and warm grays
- **Reasoning**: The warm teal conveys growth, trust, and forward momentum (money moving positively). Cream backgrounds feel welcoming rather than clinical. Deep slate provides professional contrast without harsh black.
- **Emotional Intent**: Confidence + Approachability + Growth

### Layout Paradigm
- **Asymmetric Hero**: Left-aligned headline with right-side visual element (dashboard preview or abstract pattern)
- **Alternating Blocks**: Features section uses alternating left/right layouts with images and text to create visual rhythm
- **Card-Based Features**: Organized in a 3-column grid on desktop, collapsing to single column on mobile
- **Diagonal Dividers**: Subtle angled section breaks (using SVG) to add visual interest without disrupting readability

### Signature Elements
1. **Warm Teal Accent Line** — Horizontal divider or accent stripe that appears throughout (hero, section breaks, CTA buttons)
2. **Rounded Cards with Soft Shadows** — All feature cards and UI components use consistent border-radius and subtle drop shadows
3. **Dashboard Preview Mockup** — A stylized, clean representation of the app's dashboard as a hero visual

### Interaction Philosophy
- **Smooth Hover States** — Buttons scale slightly on hover; cards lift with increased shadow
- **Entrance Animations** — Cards fade in and slide up as user scrolls; staggered timing for grouped items
- **Micro-interactions** — CTA buttons show a subtle pulse or glow on hover to encourage clicks

### Animation Guidelines
- **Button Interactions**: 120ms ease-out on hover (scale: 1.02, shadow increase)
- **Card Entrances**: 400ms ease-out, staggered by 60ms per card
- **Section Transitions**: Fade-in on scroll using intersection observer (200ms ease-out)
- **CTA Pulse**: Subtle 2s infinite pulse on primary CTA (opacity 0.8 → 1.0)

### Typography System
- **Display Font**: "Geist" or "Sohne" (modern, geometric, premium feel) for headlines
- **Body Font**: "Inter" or "Outfit" (clean, highly legible) for body text and descriptions
- **Hierarchy**:
  - H1 (Hero): 48–56px, font-weight 700, line-height 1.2
  - H2 (Section): 32–40px, font-weight 600, line-height 1.3
  - H3 (Card): 18–20px, font-weight 600
  - Body: 16px, font-weight 400, line-height 1.6
  - Small: 14px, font-weight 500, line-height 1.5

---

## Implementation Notes
- Use Tailwind CSS with custom color tokens for the warm teal and cream palette
- Leverage shadcn/ui components for consistency (Button, Card, Badge)
- Implement scroll-triggered animations using Framer Motion or CSS Intersection Observer
- Ensure all CTAs are visually distinct and action-oriented
- Mobile-first responsive design with clear breakpoints (sm: 640px, md: 768px, lg: 1024px)
