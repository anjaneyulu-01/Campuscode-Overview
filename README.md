# CampusCode — Pitch Website

> **The Operating System for Student Career Readiness.**

A premium, investor-grade, college-partnership pitch website for **CampusCode**, built as a modern scrolling pitch-deck experience. Designed so investors, founders, incubators, placement officers and principals understand CampusCode completely in **3–5 minutes**.

Built with **React + Vite + Tailwind CSS + Framer Motion + Lucide React**.

---

## ✨ Features

- 🌑 Sleek dark theme with **cyan → purple gradients**
- 🧊 **Glassmorphism** cards & soft glows
- 🎞️ Smooth **Framer Motion** scroll animations
- 🧭 **Sticky navbar** + **scroll progress** indicator
- 🔢 **Animated counters**
- 🌌 Animated gradient background with floating orbs
- 📱 Fully **responsive** & mobile optimized
- 🖨️ **Print / PDF-friendly** styling (`Ctrl/Cmd + P` → Save as PDF)
- 🧩 Clean, component-based architecture

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

The dev server runs at **http://localhost:5173**.

---

## 📁 Project Structure

```
campuscode-pitch/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css                # design system + print styles
    ├── data/
    │   └── content.js           # ALL copy/content lives here
    └── components/
        ├── ui/                  # reusable primitives
        │   ├── AnimatedBackground.jsx
        │   ├── Counter.jsx
        │   ├── GlassCard.jsx
        │   ├── GradientText.jsx
        │   ├── Logo.jsx
        │   ├── Navbar.jsx
        │   ├── ScrollProgress.jsx
        │   └── SectionWrapper.jsx
        └── sections/            # one file per pitch section
            ├── Hero.jsx
            ├── Founder.jsx
            ├── Problem.jsx
            ├── WhyHowWhat.jsx
            ├── WhatIsCampusCode.jsx
            ├── LearningLabs.jsx
            ├── PlatformJourney.jsx
            ├── Features.jsx
            ├── Technology.jsx
            ├── Comparison.jsx
            ├── BusinessModel.jsx
            ├── MarketVision.jsx
            ├── CTA.jsx
            └── Footer.jsx
```

---

## ✏️ Editing Content

All text, stats, pricing, comparison data, founder details, contact links and
placeholders ( `[TAM]`, `[SAM]`, `[SOM]`, `[Email]`, etc.) live in a single file:

```
src/data/content.js
```

Update copy there without touching component logic. Replace the founder photo
placeholder in `src/components/sections/Founder.jsx` and the social/contact
links in `content.js` when ready.

---

## 🖨️ Exporting to PDF

The site includes print-optimized CSS (light background, no animations,
page-break-safe sections). To export:

1. Open the site in your browser
2. `Ctrl/Cmd + P`
3. Choose **Save as PDF**

---

Built with ❤️ by **Anjaneyulu Lokapally**, Founder of CampusCode.
