# AetherFlow AI — Real-Time Agentic Data Pipelines & Automation

A premium, high-converting, fully responsive landing page for AetherFlow AI, an advanced AI-driven data automation platform. Engineered from scratch under strict constraints, utilizing native CSS transitions and Vanilla JavaScript to ensure zero layout reflows, optimal SEO hierarchy, and hardware-accelerated motion sequences.

## 🚀 Live Demo & Repository
- **GitHub Repository**: `https://github.com/aetherflow-ai/landing-page` (Initialize this repository with these project files)
- **Live Deployment**: Deployable instantly via Vercel, Netlify, or GitHub Pages.

---

## 🛠️ Architectural Integrity & Constraints Compliance

This project complies 100% with the strict hacking guidelines outlined in the layout brief:

### 1. Feature 1: Matrix-Driven Pricing & Performance-Isolated Currency Switcher
- **Data Logic Matrix**: Factors in base tier rates ($29/Starter, $79/Pro, $149/Enterprise), regional tariff variables (USD: 1.0, EUR: 0.95, INR: 0.60 tariff), and a flat 20% annual discount multiplier.
- **State Isolation Guardrail**: The currency selector and billing cycle toggles utilize vanilla DOM target selector updates. Instead of triggering a global React component re-render or layout re-flow, price string modifications are isolated to the exact targeted text nodes (e.g., `#price-val-pro`, `#currency-sym-pro`).

### 2. Feature 2: Bento-to-Accordion View Transition with State Persistence (Context Lock)
- **Fluid Layout transition**: Reorganizes from a desktop 4-node Bento Grid into a touch-optimized mobile Accordion list under `768px` viewports using pure CSS media queries.
- **Context Lock Constraint**: An active index state (`activeFeatureIndex`) is shared across layout presentations. Hovering over a Bento node on desktop programmatically syncs the state. If resized to mobile, the corresponding Accordion panel is automatically expanded via JavaScript. If toggled on mobile, resizing back to desktop updates the active Bento hover state.
- **Zero-Dependency Core**: Completed without any external libraries (no Framer Motion, Radix, TailwindUI, or Shadcn). Built from scratch using native CSS and Vanilla JS.

### 3. SEO Hygiene & Semantic HTML Structure
- **Semantic Tags**: Utilizes appropriate HTML5 semantic structures (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`) with clean nesting hierarchies.
- **Metadata Coverage**: Complete description, keywords, and Open Graph (OG) tags for maximum search indexing fidelity.
- **Fast Orchestration**: The landing page includes hardware-accelerated entrance animations (using CSS translate3d/opacity) that execute sequentially on page load, completing within **450ms** without blocking Time to Interactive (TTI).

### 4. Asset Integration & Compliance
- **SVG Pack Integration**: All 14 custom SVGs (`arrow-path`, `cog-8-tooth`, `cube-16-solid`, etc.) are fully integrated and styled dynamically using CSS `stroke`, `fill`, and neon filter properties.
- **Typography Parameters**: Configured headers and code blocks with `JetBrains Mono` and body elements with `Inter` sourced from Google Fonts.
- **Vibrant Color Palette**: Designed with deep space backgrounds (`#040711`), sleek card structures (`#080f21`), glowing gold/amber interactive highlights (`#f59e0b`), and cool cyan/teal dashboard details (`#0d9488`).

---

## 📂 Project Structure

```bash
├── assets/
│   └── SVGs/              # Original raw vector graphics
├── index.html             # Clean SEO-optimized landing page layout
├── index.css              # Custom styling sheet with grid & glassmorphic tokens
├── index.js               # Event handlers, pricing matrix, and bento-accordion synchronization
└── README.md              # Project outline and documentation
```

---

## ⚡ Setup & Deployment

1. **Local Server (Python)**:
   You can run a local test server instantly:
   ```bash
   python -m http.server 8080
   ```
   Open `http://localhost:8080` in your web browser.

2. **Cloud Deployment (Vercel)**:
   Since it contains only pure static files, it can be deployed on Vercel with zero configuration:
   - Install Vercel CLI: `npm i -g vercel`
   - Run `vercel` in the root directory.
