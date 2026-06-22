# AppCraft Portfolio — Agent Instructions

## Project Overview
A static single-page portfolio website for a mobile app developer (AppCraft Studio). Built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools.

## Tech Stack
- **HTML5** — semantic markup in `index.html`
- **CSS3** — split across 5 files in `css/`:
  - `variables.css` — design tokens (colors, spacing, shadows, typography)
  - `reset.css` — CSS reset / normalize
  - `layout.css` — grid, container, flex utilities
  - `components.css` — header, hero, cards, forms, footer, etc.
  - `animations.css` — keyframes, transitions, scroll-triggered classes
- **JavaScript** — vanilla JS in IIFE pattern in `js/main.js`
- Theme: dark/light mode via `data-theme` attribute on `<html>`

## Conventions

### CSS
- Use custom properties from `variables.css` (e.g., `var(--color-primary)`)
- BEM-like class naming (`.section-title`, `.btn-primary`, `.testimonial-card`)
- Mobile-first responsive design using CSS Grid and Flexbox
- Animations use `animate-fade-up` class observed by IntersectionObserver

### JavaScript
- Code wrapped in `(function () { 'use strict'; ... })();`
- `camelCase` for variables and functions
- DOM queries at the top of the IIFE
- Event listeners attached with `addEventListener`
- `var` instead of `let/const` for browser compatibility

### HTML
- Semantic elements (`header`, `section`, `footer`, `nav`, `form`)
- Sections: hero, about, services, portfolio, skills, testimonials, contact
- IDs match section names for anchor navigation: `#about`, `#services`, etc.

## Working on This Project
- To preview: open `index.html` directly or serve with `npx http-server . -p 3000 -c-1`
- CSS changes go in the appropriate file under `css/`
- JS changes go in `js/main.js`
- Assets (images, icons) go in `assets/`

## Common Tasks
1. **Add a project** — copy a `.project-card` block in `#portfolio`, update category, title, desc, tags
2. **Add a testimonial** — copy a `.testimonial-card` block, add a dot button in `.testimonial-dots`
3. **Add a service** — copy a `.service-card` block in `#services`
4. **Edit theme colors** — update CSS variables in `variables.css`
