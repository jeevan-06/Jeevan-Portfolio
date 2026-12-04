<div align="center">

# Jeevan Kumar M — Portfolio

**Full Stack Developer · Cybersecurity Engineering · AI & Interactive Web Systems**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](#-tech-stack)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](#-tech-stack)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](#-tech-stack)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](#-tech-stack)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=for-the-badge&logo=three.js&logoColor=white)](#-tech-stack)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](#-tech-stack)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](#-deployment)

[LinkedIn](https://www.linkedin.com/in/jeevankumar04/) · [GitHub](https://github.com/jeevan-06) · [Credly](https://www.credly.com/users/jeevankumar-m.5fbe9e1b) · [Email](mailto:jeevankumarm06@gmail.com)

</div>

---

## Overview

A modern, interactive developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Three.js**, **GSAP**, and **Tailwind CSS v4**. Designed as a sequence of editorial, scroll-driven scenes paired with tactile, physics-based UI components — from a `ColourWash` project showcase, `FrostedFolderLookbook` hackathon archive, and `GuidelineFanPreloader` 4-scene workshop reel to a swinging picture-rail certificate wall, interactive Three.js critter footer, and direct Gmail delivery.

---

## Key Sections & Interactive Features

- **01 · Tunnel Intro & Hero (`TunnelIntro`, `HomeHero`)** — Sticky scroll-scrubbed entrance transitioning into an editorial developer hero.
- **02 · Projects (`WorkSection`)** — Light-themed `ColourWash` full-frame UI showcase featuring **ForensIQ**, **PhishGuard**, **Airshare AI**, **Queue Cure '26**, **Link Roaster**, and **Vibe Coding**.
- **03 · Experience (`ExperienceSection`)** — Full-stack and security engineering internships across **Webstack**, **GameTech**, **IndiWebPros**, and **Zintora**.
- **04 · Technical Skills (`TechnicalSkillsSection`)** — Interactive stack breakdown spanning Full-Stack Web, Cybersecurity, Cloud, and AI/ML.
- **05 · Achievement Wheel (`AchievementsSection`)** — Physics-driven `FerrisWheelGallery` highlighting **Top Performer (IndiWebPros)**, **Campus Mantri (GeeksforGeeks)**, **Google Cloud Arcade Facilitator**, and **Smart India Hackathon 2025**.
- **06 · Certifications Wall (`CertificationsSection`)** — Interactive `PictureRailGallery` with brass rail lighting, pendulum swing physics, 3D lift-and-flip credential inspection, and a live Credly & security badge marquee.
- **07 · Hackathons & Workshops (`HackathonsWorkshopsSection`)** — Interactive `FrostedFolderLookbook` + sprint dossier for 6 hackathon builds (**Queue Cure '26**, **Orchestrate**, **Gemini.exe**, **Viksit Bharat Buildathon**, **Simverse**, **SIH 2025**) paired with a 4-scene `GuidelineFanPreloader` kinetic workshop reel (**K7 Academy · UmagineTN 2026**, **SRMIST**, **Kurukshetra '25 · CEG**, **Outskill**).
- **08 · Contact (`ConnectSection`)** — Split-panel dark/light showcase with live Chennai IST clock, animated `FocusCorners` project preview, inquiry presets, and direct Gmail delivery powered by **Web3Forms**.
- **09 · Interactive Footer (`PortfolioFooter`)** — Three.js physics-driven `FuzzyCritterFooter` with draggable/throwable critters, curving wordmark, and linked ecosystem badges (**GitHub**, **Gemini**, **GeeksforGeeks**, **IBM**, **Amazon**, **Microsoft**).
- **Typography & Motion** — Glass-shard `ShatterType` interactive headings, GSAP `ScrollTrigger` scene scrubbing, and `Lenis` smooth scrolling with `prefers-reduced-motion` support.

---

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (App Router, Turbopack) | SSR, routing, metadata, and `/api/contact` |
| **UI & Language** | React 19 + TypeScript | Component architecture and strict type safety |
| **Styling** | Tailwind CSS v4 + CSS Modules | Utility styling, scoped themes, and responsive layout |
| **3D & Physics** | Three.js | Interactive fuzzy critter stage and 3D transforms |
| **Motion** | GSAP + Framer Motion + Lenis | ScrollTrigger scene scrubbing, micro-interactions, smooth scroll |
| **Icons** | Lucide React | Crisp UI iconography |
| **Email Delivery** | Web3Forms / Resend | Direct portfolio-to-Gmail message delivery |

---

## Project Structure

```text
├── app/
│   ├── api/contact/route.ts      # Server route for contact form delivery (Web3Forms / Resend)
│   ├── globals.css               # Tailwind v4 theme tokens & @layer base resets
│   ├── layout.tsx                # Fonts, SEO metadata, Open Graph & Person JSON-LD
│   └── page.tsx                  # Stacked sticky Scenes & normal-flow portfolio sections
├── components/
│   ├── layout/                   # Scene wrapper, SmoothScroll (Lenis)
│   ├── sections/                 # HomeHero, Work, Experience, Skills, Achievements,
│   │                             # Certifications, HackathonsWorkshops, Connect, PortfolioFooter
│   └── ui/                       # ShatterType, ColourWash, FrostedFolderLookbook,
│                                 # GuidelineFanPreloader, PictureRailGallery, FerrisWheelGallery,
│                                 # FuzzyCritterFooter, AuthSectionTwo, AmbientMusicPlayer
├── lib/                          # Site constants (PERSON, SITE_URL), GSAP, i18n, utils
└── public/
    ├── Jeevan_Kumar_Resume.pdf   # Downloadable resume PDF
    └── images/                   # Project, experience, achievement, certification & workshop assets
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.17+ (v20+ recommended)
- **npm** (or pnpm / yarn)

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/jeevan-06/Jeevan-Portfolio.git
cd Jeevan-Portfolio

# 2. Install dependencies
npm install

# 3. Configure environment variables (optional for local contact API testing)
cp .env.example .env.local

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint across the codebase |
| `npx tsc --noEmit` | Run TypeScript type checking |

---

## Deployment

Recommended hosting on **Vercel**:

1. Import `jeevan-06/Jeevan-Portfolio` in Vercel.
2. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` — Your live portfolio URL (e.g. `https://jeevan-portfolio.vercel.app`)
   - `WEB3FORMS_ACCESS_KEY` — Your Web3Forms access key (see `.env.example`)
3. Deploy — `next build` automatically optimizes fonts, assets, and routes.

---

## Contact

- **Email:** [jeevankumarm06@gmail.com](mailto:jeevankumarm06@gmail.com)
- **LinkedIn:** [linkedin.com/in/jeevankumar04](https://www.linkedin.com/in/jeevankumar04/)
- **GitHub:** [github.com/jeevan-06](https://github.com/jeevan-06)
- **Credly:** [credly.com/users/jeevankumar-m.5fbe9e1b](https://www.credly.com/users/jeevankumar-m.5fbe9e1b)

---

<div align="center">
  Built with Next.js, Three.js, GSAP &amp; TypeScript by <strong>Jeevan Kumar M</strong>
</div>
