# Portfolio Site — Implementation Plan
### Physics · Materials Science · Machine Learning

---

## 1. Site Map / Sections

**Frontend (Single Page Application)**
- **#hero** — 3D lattice canvas, name, one-line position statement, and CTA buttons.
- **#about** — Scroll-driven story revealing three chapters: Physics Foundation, The Lab, and Data & Machines. Includes KaTeX physics equations.
- **#research** — Materials science section focused on a ZnO-SiO₂-TiO₂ nanocomposite project, featuring an interactive D3.js XRD chart.
- **#projects** — Filterable grid of projects across Research, ML, and Applied domains. Supports expanding cards with live interactive widgets.
- **#contact** — Contact form backed by FastAPI, along with social links.

**Backend API Routes**
- `GET /api/projects` — Fetches project metadata.
- `POST /api/contact` — Receives contact form submissions (saves to SQLite, optionally emails via SMTP).
- `POST /api/analytics/ping` — Silent beacon for visitor counting.
- `GET /api/analytics/stats` — Retrieves visitor count.
- `GET /health` — API health check.

---

## 2. Visual Direction

**Palette**
- `void` (`#080C10`): Dark-mode background — near-black with a blue-cold undertone.
- `diffraction` (`#E8F0FE`): Light-mode background — cool blue-white.
- `lattice` (`#C9D6E8`): Secondary surfaces and borders.
- `signal` (`#4FACFE`): The primary accent color, evoking UV-Vis spectroscopy emission peaks.
- `peak` (`#F5F7FA`): Text on dark backgrounds or card surfaces on light.

**Typography**
- **Display:** Space Grotesk (geometric, scientific feel) for headers.
- **Body:** DM Sans for prose and standard text.
- **Data:** JetBrains Mono for metrics, axes, and tags.

**Modes**
- Dark Mode: Reads like a scientific instrument display (near-black void, glowing blue trace).
- Light Mode: Reads like a printed spectroscopy lab report (white background, dark traces).

---

## 3. Tech Stack

**Frontend**
- React 18 + Vite
- TypeScript
- Tailwind CSS v3 (customized via `tailwind.config.ts`)
- Framer Motion (scroll animations, page transitions)
- Three.js + react-three-fiber (3D Hero Lattice)
- D3.js v7 (XRD and ML Feature Charts)
- KaTeX (Physics Equations)

**Backend**
- FastAPI
- SQLite + SQLModel (ORM)
- Pydantic (validation)
- aiosmtplib (optional email forwarding)
- Uvicorn

---

## 4. Data Model (SQLite)

- **Projects:** Stores project metadata including `slug`, `title`, `category`, `description`, `tech_tags` (JSON), URLs, `metrics` (JSON), and `live_widget` identifiers.
- **Messages:** Stores contact form submissions (`name`, `email`, `body`, `created_at`).
- **AnalyticsEvent:** Stores simple page-visit records (`page`, `ua`, `visited_at`).

---

## 5. Interactive Visuals

1. **Three.js Hero Canvas:** A procedurally generated BCC/FCC lattice of point particles referencing a ZnO wurtzite structure. Reacts to mouse parallax and auto-rotates.
2. **D3.js XRD Peak Chart:** Interactive diffractogram with continuous paths, tooltip overlays for Bragg peaks (showing Miller indices), phase toggling, and SVG export.
3. **Framer Motion Scroll Story:** About section chapters pin and reveal sequentially based on scroll progress.
4. **Live Tic-Tac-Toe Widget:** Playable React component with a Minimax AI opponent embedded directly in a project card.
5. **Live QR Generator Widget:** Generates real QR codes on an HTML canvas with PNG download capability.
6. **ML Feature Importance Chart:** D3 horizontal bar chart showing Random Forest feature coefficients that animates in on scroll.

---

## 6. Deployment

- **Frontend:** Configured for Vercel via `vercel.json` to handle client-side routing.
- **Backend:** Configured for Render via `render.yaml` utilizing Uvicorn and Python 3.11. Data is persisted in a local SQLite database (`portfolio.db`).
