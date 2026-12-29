<div align="center">

# BUGBASH STUDIOS LLP — Engineering Digital Excellence

**A luxury five-page interactive web experience powered by real-time Three.js 3D choreography, editorial typography, and full-stack conversion workflows.**

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-GitHub_Pages-D6B46A?style=for-the-badge&logo=githubpages&logoColor=090909)](https://ritika0777777777.github.io/bugbash-studios/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/ritika0777777777/bugbash-studios/deploy.yml?branch=main&style=for-the-badge&label=CI%2FCD&color=191919)](https://github.com/ritika0777777777/bugbash-studios/actions)
[![React](https://img.shields.io/badge/React-18.3-191919?style=for-the-badge&logo=react&logoColor=D6B46A)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-191919?style=for-the-badge&logo=typescript&logoColor=D6B46A)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-191919?style=for-the-badge&logo=threedotjs&logoColor=D6B46A)](https://docs.pmnd.rs/react-three-fiber)
[![License: MIT](https://img.shields.io/badge/License-MIT-191919?style=for-the-badge)](./LICENSE)

[Live Demo](https://ritika0777777777.github.io/bugbash-studios/) · [Architecture](#-architecture) · [5-Page Tour](#-five-page-experience) · [Quick Start](#-quick-start) · [Report Issue](https://github.com/ritika0777777777/bugbash-studios/issues)

</div>

---

## 🎯 The Problem & Vision

Modern digital agencies and software studios often rely on generic SaaS templates—bright gradients, crowded grids, and static hero banners—that fail to communicate technical authority or luxury craft.

**BUGBASH STUDIOS LLP** solves this with an art-directed, **Obsidian & Champagne Gold** flagship built from first principles:
- **Immersive 3D Storytelling:** A GPU-budgeted Three.js centerpiece (`LuxuryHeroScene`) with physically based obsidian materials, orbital champagne-gold & platinum rings, reflective dark floors, and interactive pointer parallax.
- **Zero-Compromise Performance:** Procedural `Lightformer` studio reflections (no external HDR downloads), code-split `three` & `motion` chunks, `prefers-reduced-motion` support, and WebGL error boundaries.
- **End-to-End Business Utility:** Not just a visual showcase—includes an interactive INR scope configurator, case-study modal, validated project brief intake with local receipt persistence, and pre-formatted WhatsApp & Email dispatch.

---

## ✨ Five-Page Experience

| Route | Page | Highlights |
| :--- | :--- | :--- |
| `/` | **Home** | Full-viewport Three.js centerpiece, *"ENGINEERING DIGITAL EXCELLENCE."*, studio precision metrics, core capabilities, and parallax featured commissions |
| `/services` | **Services** | 6 dark-graphite capability cards with cursor-tracking champagne hover lighting, deliverables, INR starting prices, and a 4-stage engineering process |
| `/projects` | **Projects** | Filterable 6-commission showcase (`All`, `3D & WebGL`, `Platforms`, `Brand & UI`, `E-Commerce`, `Enterprise`), custom vector artwork, and accessible case study modal |
| `/pricing` | **Pricing** | Project Commissions vs. Monthly Retainers toggle in INR (`₹`) + real-time **Interactive Scope Configurator** that forwards custom briefs to Contact/WhatsApp |
| `/contact` | **Contact** | Executive studio credentials, validated Project Commission Dossier form, `localStorage` saved inquiry receipts (`BBS-YYYY-XXXX`), and one-click WhatsApp/Email handoff |

---

## 🎨 Luxury Design System

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| **Obsidian Black** | `#090909` | Primary canvas & deep negative space |
| **Dark Graphite** | `#191919` | Elevated card & glassmorphic surfaces |
| **Champagne Gold** | `#D6B46A` | Selective primary CTAs, 3D rings & active indicators |
| **Muted Gold** | `#A88A4A` | Secondary metallic accents & micro-labels |
| **Platinum Silver** | `#D8D8D8` | Cool rim lighting & secondary orbital geometry |
| **Warm Ivory** | `#F5F0E6` | High-contrast primary editorial typography |
| **Soft Grey** | `#A6A6A6` | Supporting copy & metadata |
| **Subtle Gold Border** | `rgba(214, 180, 106, 0.22)` | Architectural hairline framing |

**Typography Stack:** `Space Grotesk` (Display) · `Manrope` (UI & Pricing) · `Inter` (Body Copy)

---

## 🏗 Architecture

```mermaid
flowchart LR
    A[User / Browser] --> B[React Router + AnimatePresence]
    B --> C1[HomePage + LuxuryHeroScene 3D]
    B --> C2[ServicesPage + AmbientFieldScene]
    B --> C3[ProjectsPage + Case Study Modal]
    B --> C4[PricingPage + INR Scope Estimator]
    B --> C5[ContactPage + Brief Receipt Engine]
    C3 & C4 & C5 -->|Query Params| C5
    C5 -->|Pre-filled Brief| W[WhatsApp Concierge & Email]
    C5 -->|Persist Dossier| L[(localStorage)]
```

### Repository Structure

```text
bugbash-studios/
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug & feature templates
│   ├── workflows/deploy.yml    # Automated GitHub Pages CI/CD
│   └── PULL_REQUEST_TEMPLATE.md
├── src/
│   ├── components/
│   │   ├── common/             # MotionPrimitives, ProjectVisualPreview, WhatsAppConcierge
│   │   ├── layout/             # Sticky Navbar & Luxury Footer
│   │   └── three/              # LuxuryHeroScene & AmbientFieldScene (R3F / Three.js)
│   ├── data/                   # Typed studio, services, projects & pricing configs
│   ├── pages/                  # All 5 routes (Home, Services, Projects, Pricing, Contact)
│   ├── App.tsx                 # Subpath-aware BrowserRouter + AnimatePresence
│   └── index.css               # Design tokens, gold hairline borders & sheen buttons
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 🚀 Quick Start

Run the project locally in under a minute:

```bash
# 1. Clone the repository
git clone https://github.com/ritika0777777777/bugbash-studios.git
cd bugbash-studios

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

### Build & Preview Production Bundle

```bash
npm run build
npm run preview
```

---

## ☁️ Automated Deployment

Every push to `main` triggers [deploy.yml](.github/workflows/deploy.yml), which:
1. Installs dependencies via `npm ci`
2. Runs `tsc -b && vite build` with `VITE_BASE_PATH=/bugbash-studios/`
3. Copies `dist/index.html` to `dist/404.html` for seamless SPA deep-linking
4. Publishes directly to **GitHub Pages**

---

## 🏢 Company & Contact

**BUGBASH STUDIOS LLP** — *Digital Services*
- **Email:** [Bugbashstudio@gmail.com](mailto:Bugbashstudio@gmail.com)
- **WhatsApp:** [+91 93379 12931](https://wa.me/919337912931)
- **Instagram:** [@BUGBASH.STUDIOS](https://instagram.com/BUGBASH.STUDIOS)

---

<div align="center">

Built with precision for **BUGBASH STUDIOS LLP** · Licensed under [MIT](./LICENSE)

</div>
