<div align="center">

# Sky Fortress 3D Portfolio

**An Interactive 3D WebGL Developer World & Spatial Engineering Showcase**

[![Live Experience](https://img.shields.io/badge/Live_Experience-Netlify-0F172A?style=for-the-badge&logo=netlify&logoColor=38BDF8)](https://kushagra10-porfolio.netlify.app/)
[![Portfolio Domain](https://img.shields.io/badge/Primary_Domain-kushagrashukla.dpdns.org-0F172A?style=for-the-badge&logo=googlechrome&logoColor=38BDF8)](https://kushagrashukla.dpdns.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-0F172A?style=for-the-badge&logo=nextdotjs&logoColor=white)](./app/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-0F172A?style=for-the-badge&logo=threedotjs&logoColor=white)](./components/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-0F172A?style=for-the-badge&logo=typescript&logoColor=3178C6)](./tsconfig.json)

*A spatial portfolio experience architected with React Three Fiber, Three.js, post-processing shaders, GSAP camera choreography, and zero-rerender DOM cursor physics.*

[Launch Live 3D Experience](https://kushagra10-porfolio.netlify.app/) · [Architecture](#architecture--performance-highlights) · [Quick Start](#quick-start)

</div>

---

## Why Sky Fortress?

Most developer portfolios are static vertical brochures. **Sky Fortress** reimagines a portfolio as a navigable 3D spatial world—guiding visitors across ten themed architectural realms (*Grand Citadel*, *Hall of Knowledge*, *Artisan Guild*, *Innovation Lab*, *Sky Beacon*, and more) while preserving fast load times, responsive typography, and keyboard/scroll ergonomics.

### Key Capabilities

- **Spatial 3D WebGL Pipeline** — Built on `three`, `@react-three/fiber`, `@react-three/drei`, and `@react-three/postprocessing` for real-time lighting, atmospheric depth, and bloom/post-processing effects.
- **Zero-Rerender Cursor & Scroll Loop** — Custom `requestAnimationFrame` cursor interpolation via direct DOM refs (`dotRef` / `ringRef`) paired with dynamic `Lenis` inertial scrolling so pointer movement never triggers React component tree re-renders.
- **Interactive AI Portfolio Assistant** — Embedded contextual UI assistant (`AIAssistant`) allowing recruiters and visitors to query skills, projects, and experience directly inside the viewport.
- **Staged Asset Preloader** — Graceful `LoadingScreen` transition with controlled fade-out choreography before initializing smooth-scroll and interactive scene handlers.
- **Single-Source Personalization Schema** — Centralized data contract in [`lib/constants.ts`](./lib/constants.ts) decoupling personal metadata, realm navigation, skills, and projects from 3D presentation components.

---

## Architecture & Performance Highlights

| Layer | Technology | Engineering Purpose |
| :--- | :--- | :--- |
| **App Framework** | Next.js 16 (App Router + Turbopack) | Server-rendered metadata/OpenGraph + client WebGL canvas hydration |
| **3D Scene Graph** | Three.js `0.169` + React Three Fiber `9` | Declarative scene hierarchy, procedural motion, camera rigs |
| **Visual FX** | `@react-three/postprocessing` + GSAP `3.12` | Bloom/shader passes and timeline-synchronized transitions |
| **UI Motion & Scroll** | Framer Motion `11` + Lenis `1.1` | Inertial wheel smoothing and tactile HUD micro-interactions |
| **Styling & Type System** | Tailwind CSS + Space Grotesk / Inter + TypeScript | High-contrast HUD overlays with strict compile-time typing |

### Project Structure

```text
sky-fortress-portfolio/
├── app/
│   ├── layout.tsx          # SEO, OpenGraph, Space Grotesk & Inter font variables
│   ├── page.tsx            # Lenis lifecycle + zero-rerender RAF cursor loop
│   └── globals.css         # Fortress theme tokens & viewport styles
├── components/
│   ├── sections/           # 10 spatial sections (Hero, About, Skills, Projects, Research, GitHub...)
│   └── ui/                 # Navigation HUD, AIAssistant, and LoadingScreen
└── lib/
    └── constants.ts        # Typed portfolio configuration & navigation schema
```

---

## Quick Start

### Prerequisites
- **Node.js** `20+` and `npm`

### Run Locally

```bash
git clone https://github.com/kushagraks-io/sky-fortress-portfolio.git
cd sky-fortress-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore the local Turbopack build.

### Production Build & Lint

```bash
npm run lint
npm run build
npm run start
```

---

## Author

Built by **Kushagra Shukla** — [Portfolio](https://kushagrashukla.dpdns.org/) · [LinkedIn](https://www.linkedin.com/in/kushagrashukla10/) · [GitHub](https://github.com/kushagraks-io)
