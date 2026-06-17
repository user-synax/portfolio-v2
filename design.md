# Portfolio Design System

## Color Tokens
- bg-primary: #0d1117 (main page background)
- bg-secondary: #264653 (card backgrounds, secondary surfaces)
- accent-verdigris: #2a9d8f (links, hover states, active, interactive)
- accent-jasmine: #e9c46a (section labels, tags, stack pills)
- accent-sandy: #f4a261 (secondary hover on some elements)
- accent-peach: #e76f51 (primary CTA buttons only)
- text-primary: #f0f0f0
- text-muted: #8b9ab0
- border: rgba(38, 70, 83, 0.6)

## Typography
- Display/Heading: Syne (Google Fonts, weights: 600, 700, 800)
- Body: Inter (Google Fonts, weights: 400, 500, 600)
- h1: text-6xl md:text-8xl, Syne, font-bold (hero name only)
- h2: text-3xl, Syne, font-bold (section headings)
- h3: text-xl, Syne, font-bold (card/project names)
- body: text-base, Inter, leading-relaxed

## Layout
- Main bg: #0d1117
- Content column: max-w-[960px] mx-auto px-6
- Left/right gutters (outside content column on lg+): diagonal hatch pattern
  CSS: repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(38,70,83,0.2) 5px, rgba(38,70,83,0.2) 6px)
- Two thin vertical lines (1px, rgba(38,70,83,0.6)) at content column edges, full page height
- Section divider: 1px horizontal line, rgba(38,70,83,0.6), full width of content column
- Gutters hidden on screens below lg (1024px)

## Spacing
- Section padding: py-12 (not py-16 — keep it dense)
- Between label and heading: mb-2
- Between heading and content: mb-8
- Card internal padding: p-5
- Grid gap: gap-5

## Animations — STRICT RULES
- NO flashy animations
- NO gradients anywhere (backgrounds, text, borders)
- NO hover:scale, NO hover:-translate, NO hover:shadow changes
- Allowed only:
  - Intersection Observer fade-in: opacity 0→1, translateY 12px→0, 400ms ease-out, fires once
  - CSS underline slide on nav links (::after pseudo, width 0→100%, 150ms)
  - Border color transition on cards: 200ms ease
  - Button bg transition: 150ms ease
  - Text color transition on links: 150ms ease
- Zero Framer Motion, zero GSAP

## Responsiveness
- Mobile-first
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Mobile: full width, px-4, no gutters
- Navbar: hamburger on mobile, horizontal on md+

## Component Rules
- Section components: /components/sections/
- UI primitives: /components/ui/
- All content/data: /lib/data.js
- Each section is a standalone file — to change a section, edit only that file
- No hardcoded text in layout.js or page.js
- Use Tailwind only, no inline styles except CSS custom properties
- Server components by default, add 'use client' only when using state or browser APIs

## File Structure
/app
  layout.js
  page.js
  sitemap.js (Phase 6)
  robots.js (Phase 6)
/components
  /sections
    Hero.js
    About.js
    Projects.js
    Stack.js
    Contact.js
  /ui
    Navbar.js
    Footer.js
    SectionDivider.js
    ProjectCard.js
    StackBadge.js
    FadeIn.js (Phase 6)
/hooks
  useInView.js (Phase 6)
/lib
  data.js
design.md
