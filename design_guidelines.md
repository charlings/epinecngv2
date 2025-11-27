# Design Guidelines for Website Redesign

## Design Approach
**System-Based Approach**: Using refined principles from Apple HIG and Material Design for a clean, utility-focused interface that prioritizes content clarity and efficient navigation.

## Core Design Principles
1. **Content-First Architecture**: Let existing content guide layout decisions while elevating presentation
2. **Progressive Disclosure**: Surface most important information immediately, details on demand
3. **Spatial Clarity**: Strategic whitespace to create visual breathing room
4. **Functional Beauty**: Aesthetics that enhance usability, not distract from it

## Typography System
- **Primary Font**: Inter or SF Pro for clean, modern legibility (Google Fonts CDN)
- **Accent Font**: Space Grotesk for headings to add character
- **Hierarchy**: 
  - Hero/H1: 3.5rem (desktop) / 2.5rem (mobile), bold
  - H2: 2.5rem / 1.875rem, semibold
  - H3: 1.875rem / 1.5rem, semibold
  - Body: 1rem, regular (line-height: 1.6)
  - Small: 0.875rem

## Layout System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-20 (desktop) / py-12 (mobile)
- Component spacing: gap-8 to gap-12
- Content containers: max-w-7xl with px-6

**Grid Strategy**:
- Desktop: 12-column grid, up to 3-column layouts for features/cards
- Tablet: 2-column maximum
- Mobile: Single column, full stack

## Component Library

### Navigation
- Fixed header with subtle backdrop blur on scroll
- Hamburger menu for mobile (slide-in drawer)
- Desktop: horizontal nav with hover underline indicators
- Include CTA button in header (primary action)

### Hero Section
**Full-width immersive hero** (80vh on desktop):
- Large hero background image with gradient overlay for text contrast
- Centered headline + subheadline + dual CTA buttons
- Buttons over image: backdrop-blur background (bg-white/20 or bg-black/30)
- Scroll indicator at bottom

### Content Sections
- **Feature Cards**: 3-column grid (desktop) with icons, titles, descriptions
- **Stats/Metrics**: 4-column grid with large numbers and labels
- **Testimonials**: 2-column cards with avatars and quotes
- **CTA Sections**: Full-width with contrasting treatment, centered content

### Forms
- Floating labels on inputs
- Clear validation states
- Rounded corners (8px)
- Generous padding (p-4)

### Footer
- 4-column layout (desktop): Logo/About, Quick Links, Resources, Contact/Newsletter
- Social media icons (use Heroicons via CDN)
- Copyright and legal links at bottom

## Images

### Hero Image
**Large hero image required**: Full-width, professional photography or illustration representing the website's purpose. Should convey brand personality and set immediate tone. Minimum 1920x1080, optimized to <300KB.

### Supporting Images
- **Feature Section Images**: 800x600 illustrative images or icons for major features
- **Team/About Photos**: Professional headshots if applicable, 400x400
- **Content Images**: Inline images at 1200x800, responsive with srcset
- **Background Textures**: Subtle patterns or gradients for section variety

All images: WebP format with JPEG fallbacks, lazy loading enabled.

## Animations & Interactions
**Minimal approach**:
- Smooth scroll behavior enabled
- Fade-in on scroll for section entry (subtle, once)
- Hover states: slight scale (1.02) on cards, opacity change on links
- Button interactions: inherit from component (no custom hover/active for image overlay buttons)
- Navigation transitions: 300ms ease-in-out

## Responsive Breakpoints
- Mobile: <640px
- Tablet: 640-1024px  
- Desktop: >1024px

## Performance Optimizations
- Above-the-fold content prioritized
- Lazy load images below fold
- Minified CSS/JS
- Async script loading
- Single stylesheet approach (avoid @import chains)

## Page Structure (Typical)
1. Navigation (fixed)
2. Hero with large image + CTAs
3. Value Proposition (3-column features)
4. Content/Services Showcase (mixed layouts)
5. Social Proof (testimonials/stats)
6. Final CTA Section
7. Comprehensive Footer

**Visual Tone**: Professional, approachable, modern without being trendy. Clean lines, ample whitespace, purposeful use of imagery to support content narrative.