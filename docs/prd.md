# Product Requirements Document (PRD): Personal Portfolio & Curriculum Vitae

## Edition: Elegant Nusantara & Candidate Hero Showcase

This document establishes the product vision, design specifications, architectural guidelines, and functional requirements for the personal portfolio and CV website of **Muhammad Fauzan Putra Trisuladana**.

The design framework harmoniously fuses the **Elegan Nusantara** aesthetic inspired by [pemilu-nogotirto5.bimadatasolutions.com](https://pemilu-nogotirto5.bimadatasolutions.com/) with the high-impact candidate introduction architecture of [pemilu-nogotirto5.bimadatasolutions.com/candidates](https://pemilu-nogotirto5.bimadatasolutions.com/candidates), combined with an editorial card structure for experiences equipped with organizational logos, and a dedicated showcase for personal autobiography literature and digital creative media.

All interface copy, descriptions, and narratives are presented in **English** while faithfully maintaining original Indonesian institutional names, regional designations, and legal terminology.

---

## 1. Executive Summary & Design Vision

### 1.1 Core Mission

To build a high-performance, accessible, and authoritative personal portfolio and curriculum vitae that highlights both full-stack software engineering proficiency and creative multimedia expertise. The platform serves as an interactive curriculum vitae for university admissions, professional tech recruiting, and collaborative ventures.

### 1.2 Core Pillars

1. **Elegant Nusantara Aesthetic**:
   - A sophisticated visual language blending rich Indonesian crimson accents (`#b32635`) with pristine warm off-white tones (`#fbf9f9`) and deep charcoal typography (`#2b2828`).
   - Subtle traditional batik ornamental accents (`public/batik-ornament.png`) and the Trisula insignia watermark (`public/Trisula.png`) with gentle opacity to ensure high readability and cultural prestige.
2. **Candidate-Style Hero Section**:
   - The top introduction follows a grand candidate portrait layout: a large portrait frame with rounded borders, a typographic monogram watermark behind the portrait, a floating glassmorphism status bar (`cand-bar`), and prominent action triggers.
3. **Structured Editorial Cards with Institutional Logos**:
   - Experience, leadership, and project items are presented in clean, structured cards with dedicated **organization/project logo containers** (using SVGs or dummy placeholders), role badges, date periods, tech stack pills, and detail routing.
4. **Comprehensive Literary & Creative Showcase**:
   - A specialized feature section for the author's personal autobiography book, _"Perjalananku Vol 1"_, featuring high-resolution cover art ([public/Cover Buku.jpg](file:///home/fratsia/Project/Coding/cv-portofolio/public/Cover%20Buku.jpg)) and direct access to the manuscript on Google Docs ([Perjalananku Vol 1](https://docs.google.com/document/d/1hwMs8E2k7LhGkTSHFH5Fv_c5hXmjwAgtXj0g_qEPjdQ/edit?usp=drivesdk)).
   - A gallery highlighting digital editing, graphic branding, and photography assets located in `public/`.
5. **English Language Presentation**:
   - Professional, articulate English copywriting across all sections, navigation elements, action buttons, and case study overviews.
6. **Blazing Speed & Flawless Hydration**:
   - Powered by TanStack Start SSR/SSG with client-side cache persistence, zero-flicker theme hydration, and comprehensive print/PDF styling.

---

## 2. Design System & Visual Characteristics

### 2.1 Color Palette (Nusantara Crimson & Warm Neutrals)

The palette balances modern tech clarity with traditional Indonesian warmth:

| Token Name            | Light Mode Value                | Dark Mode Value                 | Semantic Role                         |
| :-------------------- | :------------------------------ | :------------------------------ | :------------------------------------ |
| `--background`        | `#fbf9f9` (Warm Off-White)      | `#110d0e` (Deep Espresso/Black) | Page canvas                           |
| `--foreground`        | `#2b2828` (Charcoal)            | `#f7f3f4` (Soft Alabaster)      | Primary body & heading text           |
| `--card`              | `#ffffff` (Pure White)          | `#181314` (Soft Charcoal)       | Card containers & modal surface       |
| `--card-foreground`   | `#2b2828`                       | `#f7f3f4`                       | Text inside cards                     |
| `--primary` / `--red` | `#b32635` (Crimson Red)         | `#d13647` (Vibrant Crimson)     | Brand identity, key buttons, links    |
| `--primary-hover`     | `#9c212e`                       | `#b32635`                       | Hover state for interactive buttons   |
| `--red-soft`          | `#fbe9eb` (Blush Pink/Red)      | `#2e1518` (Dark Wine)           | Badge backgrounds, accent highlights  |
| `--red-soft-fg`       | `#9c212e`                       | `#ffb8c0`                       | Text on soft red badges               |
| `--secondary`         | `#f6f0f1` (Subtle Rose Gray)    | `#221a1b`                       | Secondary buttons & pill tabs         |
| `--muted-foreground`  | `#6b6465` (Slate Charcoal)      | `#a89f9f`                       | Metadata, dates, and secondary labels |
| `--border`            | `#eddfe1` (Soft Crimson Border) | `#2d2325`                       | Card outlines & section dividers      |
| `--ring`              | `#b32635`                       | `#d13647`                       | Focus indicators & active outlines    |

### 2.2 Typography System

A coordinated three-font system providing maximum clarity and editorial sophistication:

1. **Heading & Structural Font (`Poppins`)**:
   - Weights: `500` (Medium), `600` (SemiBold), `700` (Bold), `800` (ExtraBold).
   - Applied to: Main candidate name (`H1`), section headlines (`H2`), card titles (`H3`), interactive buttons, and navigation badges.
2. **Body & Narrative Font (`Lora`)**:
   - Weights: `400` (Regular), `500` (Medium), `600` (SemiBold), Italic.
   - Applied to: About narrative, biographical summaries, book synopsis, and philosophical reflections.
3. **Data & Technical Font (`Inter`)**:
   - Weights: `400` (Regular), `500` (Medium), `600` (SemiBold).
   - Applied to: Tech stack badges, dates, periods, metadata, and fine captions.

### 2.3 Nusantara Textures & Visual Accents

- **Subtle Batik Watermark**: Silhouetted Javanese batik texture positioned on the screen margin (`public/batik-ornament.png`) with 4%–7% opacity so it enriches the atmosphere without interfering with text contrast.
- **Trisula Insignia**: Displayed as a delicate watermark logo in the upper header or hero backdrop (`public/Trisula.png`), celebrating heritage and personal branding.
- **Glassmorphism Floating Elements**: Translucent frosted panels with `backdrop-blur-md` and refined crimson borders for badges, status indicators, and floating photo bars.

---

## 3. Structural Layout & Feature Specifications

### 3.1 Homepage (`/`)

#### A. Hero Introduction Section (Candidate Architecture)

Inspired directly by `https://pemilu-nogotirto5.bimadatasolutions.com/candidates`:

1. **Left Column (Profile & Narrative Details)**:
   - **Category Tag**: Pill badge with a pulsing crimson status dot: `"AVAILABLE FOR PROJECTS & COLLABORATION"`.
   - **Full Name**: Bold, authoritative heading (`text-4xl sm:text-5xl lg:text-6xl font-bold font-sans tracking-tight text-foreground`):
     - `Muhammad Fauzan Putra Trisuladana`
   - **Professional Title**: `"Full-Stack Web Developer & Multimedia Specialist"`.
   - **Executive Summary**: A concise 3-line statement highlighting experience in modern web technologies (React, TanStack, Go, Laravel), digital media management, live streaming, and technical leadership.
   - **Key Fact Chips**:
     - _Institution_: Universitas Gadjah Mada (Software Engineering)
     - _Origin_: Sleman, D.I. Yogyakarta, Indonesia
     - _Core Focus_: Web Architecture, UI/UX Engineering & Media Production
   - **Action Triggers (CTA Buttons)**:
     - Primary Button (`btn-fill`): `"Explore Experience"` / `"View Projects"` (smooth scroll to experience section).
     - Secondary Button (`btn-outline`): `"Read Autobiography"` (opens autobiography modal or section).
     - Contact Icon Strip: GitHub, LinkedIn, Instagram, Email, WhatsApp.

2. **Right Column (Candidate Grand Portrait Frame)**:
   - **Portrait Container**: High-impact vertical card with rounded corners (`rounded-2xl sm:rounded-3xl`), border in `--border`, and subtle drop shadow.
   - **Photo Asset**: High-resolution edited photo ([public/IMG_20200215_172455_383.jpg](file:///home/fratsia/Project/Coding/cv-portofolio/public/IMG_20200215_172455_383.jpg) or optimized portrait).
   - **Background Monogram Watermark**: Giant typographic glyph (`FT` or Trisula silhouette) floating behind the portrait with low contrast.
   - **Floating Glassmorphism Bar (`cand-bar`)**:
     - Anchored at the lower portion of the portrait.
     - Contains an avatar thumbnail, vertical crimson separator line (`cand-sep`), and active status badge: `"Undergraduate at Universitas Gadjah Mada"`.

---

#### B. Quick Info & Identity Cards

Clean horizontal multi-card layout displaying key profile facets:

1. **About Me**: In-depth personal statement regarding passions in software engineering, open-source systems, community leadership, and multimedia storytelling.
2. **Formal Education Timeline**:
   - **Universitas Gadjah Mada (UGM)** (2024 – Present) — _Software Engineering Technology_.
   - **SMAN 2 Yogyakarta** (2021 – 2024) — _Senior High School (Active in MPK & Kharisma)_.
   - **SMPIT Alam Nurul Islam** (2018 – 2021) — _Junior High School (Student Center Journalism)_.
   - **SDIT Alam Nurul Islam** (2012 – 2018) — _Primary Education_.
3. **Skills & Capabilities**:
   - **Software Engineering**: Front-End Development, Back-End Development, RESTful APIs, Git Version Control, Project Management.
   - **Creative Media**: Graphic Design, Video Production & Editing, Live Streaming, Digital Photography.
   - **Interests**: Music & Bass Guitar, Literary Writing, Strategy Gaming.

---

#### C. Featured Autobiography Literature Section

A distinguished feature spotlight dedicated to the author's published autobiography:

- **Section Header**: `"Featured Autobiography"`.
- **Book Title**: **"Perjalananku Vol 1"** by Muhammad Fauzan Putra Trisuladana.
- **Book Cover Display**: Prominent 3D-effect book card presenting [public/Cover Buku.jpg](file:///home/fratsia/Project/Coding/cv-portofolio/public/Cover%20Buku.jpg).
- **Synopsis & Context**:
  - Authored in Yogyakarta (2023), volume one chronicles the formative journey from early childhood in Citeureup, Bogor through the completion of primary school at SDIT Alam Nurul Islam.
  - Highlights personal values of resilience, family roots (the Trisuladana lineage), and community experiences.
- **Direct Manuscript Link**:
  - Interactive pill button directing readers to the live document:
    [Read Manuscript on Google Docs](https://docs.google.com/document/d/1hwMs8E2k7LhGkTSHFH5Fv_c5hXmjwAgtXj0g_qEPjdQ/edit?usp=drivesdk).
  - External link icon and page count / reading time indicator.

---

#### D. Experience & Leadership Showcase (Structured Cards with Logos)

The core curriculum vitae section presenting professional, organizational, and technical engagements in a clean multi-column card grid:

- **Section Header**: Micro-label `"CURRICULUM VITAE"` followed by `"Experience & Leadership"`.
- **Category Filter Tabs**: All, Leadership & Organization, Software Engineering, Creative Media.
- **Card Anatomy**:
  1. **Logo Container (Top Left)**:
     - Dedicated square badge (`w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-border flex items-center justify-center overflow-hidden p-2`).
     - Contains official organization SVG / logo:
       - _Berbagi Bites Jogja_: [public/bbj-logo.svg](file:///home/fratsia/Project/Coding/cv-portofolio/public/bbj-logo.svg)
       - _Trisula Projects_: [public/Trisula.png](file:///home/fratsia/Project/Coding/cv-portofolio/public/Trisula.png)
       - _Other Organizations / Committees_: Styled initial emblems or dummy vector logos with crimson accent.
  2. **Card Header**:
     - Organization / Initiative Name (e.g. _Berbagi Bites Jogja_, _Pemuda Nogotirto 5_, _Lomba Keagamaan Islam Smada_).
     - Period Badge (e.g. `2024 – 2026`, `2022 – Present`).
  3. **Role & Title**:
     - Specific responsibility (e.g. _IT Division Coordinator & Full-Stack Developer_, _Youth Leadership Member_).
  4. **Executive Summary**:
     - 2–3 sentence overview of responsibilities and major achievements.
  5. **Tech & Tool Stack Pills**:
     - Compact tags (`rounded-full px-2.5 py-0.5 text-xs bg-secondary text-secondary-foreground`).
     - Overflow indicator for additional items (e.g. `+3 more`).
  6. **Interactive Detail Link**:
     - Hover lift effect (`translate-y-[-2px]`) with smooth crimson border transition.
     - Directs to `/pengalaman/[slug]`.

---

#### E. Creative Media & Digital Artwork Showcase

A curated gallery demonstrating competence across graphic design, YouTube channel branding, and landscape art:

- **Showcase Items**:
  1. **YouTube Channel Identity**: [public/Branding Youtube.png](file:///home/fratsia/Project/Coding/cv-portofolio/public/Branding%20Youtube.png) — Modern brand kit, banner composition, and typography hierarchy.
  2. **Modern Landscape Digital Art**: [public/pemandangan alam modern.png](file:///home/fratsia/Project/Coding/cv-portofolio/public/pemandangan%20alam%20modern.png) — Atmospheric illustration and vector lighting study.
  3. **Event & Portrait Photography**: [public/IMG-20191031-WA0011.jpg](file:///home/fratsia/Project/Coding/cv-portofolio/public/IMG-20191031-WA0011.jpg) & [public/IMG_20200215_172455_383.jpg](file:///home/fratsia/Project/Coding/cv-portofolio/public/IMG_20200215_172455_383.jpg) — On-site event coverage and documentary storytelling.

---

#### F. Connect & Collaboration Bar (Footer)

- High-contrast call to action banner inviting technical projects, open-source collaboration, and professional inquiries.
- Direct contact links: Email (`fauzantrisuladana@gmail.com`), WhatsApp, GitHub (`@fratsia`), and LinkedIn.
- Copyright statement: `© 2026 Muhammad Fauzan Putra Trisuladana. Crafted with TanStack Start & Tailwind CSS v4.`

---

### 3.2 Experience Case Study Detail Page (`/pengalaman/$slug`)

A dedicated deep-dive page for significant technical milestones (e.g. Berbagi Bites Jogja):

1. **Back Navigation**:
   - `"← Back to Portfolio Overview"` with smooth TanStack Link navigation.
2. **Hero Header**:
   - Institutional Logo (large 64x64px container).
   - Project Name, Role Title, and active timeline.
   - Category tag pill (e.g., `Software Engineering & DevOps`).
3. **Key Contributions & Responsibilities**:
   - Clear bulleted list detailing technical challenges, solutions, architectural decisions, and leadership outcomes.
4. **Complete Technology Stack Grid**:
   - Full list of all frameworks, databases, platforms, and devops tooling utilized.
5. **Action Links**:
   - `Live Demo` (opens project URL in a new tab).
   - `Source Repository` (GitHub link).
6. **Visual Proof Gallery**:
   - Captioned screenshots with zoom dialog capability.

---

## 4. Institutional Logos & Asset Mapping

| Entity / Project             | Asset Path                     | Type          | Fallback Mechanism                   |
| :--------------------------- | :----------------------------- | :------------ | :----------------------------------- |
| **Berbagi Bites Jogja**      | `/bbj-logo.svg`                | SVG Vector    | Official SVG logo                    |
| **Trisula Personal / Brand** | `/Trisula.png`                 | PNG Emblem    | Favicon & watermark emblem           |
| **Autobiography Cover**      | `/Cover Buku.jpg`              | High-Res JPEG | Featured 3D book cover               |
| **Batik Background**         | `/batik-ornament.png`          | High-Res PNG  | Low-opacity background texture       |
| **YouTube Media Branding**   | `/Branding Youtube.png`        | PNG Graphic   | Creative gallery card                |
| **Digital Landscape**        | `/pemandangan alam modern.png` | PNG Graphic   | Creative gallery card                |
| **Portrait Candidate Photo** | `/IMG_20200215_172455_383.jpg` | JPEG Photo    | Candidate grand portrait frame       |
| **Other Organizations**      | Inlined SVG / Dummy            | Vector Icon   | Monogram initials with crimson badge |

---

## 5. UI Component Primitives & System Architecture

### 5.1 Reusable Components (`src/components/`)

1. **`components/ui/card.tsx`**: Card with optional logo slot, hover lift animation, and refined borders.
2. **`components/ui/badge.tsx`**: Pill-shaped badges supporting `default`, `secondary`, `outline`, and `crimson-soft` variants.
3. **`components/ui/button.tsx`**: Pill-shaped buttons with `fill` (solid crimson), `outline` (crimson border), and `ghost` variants.
4. **`components/ui/hydration-fix.tsx`**: Essential anti-flicker hydration script for SSR consistency (strictly preserved).
5. **`components/shared/navbar.tsx`**: Sticky header with logo, navigation links, and theme toggle.
6. **`components/shared/theme-toggle.tsx`**: Smooth toggle between Light and Dark mode.
7. **`components/pages/portfolio/`**:
   - `hero-candidate.tsx`: Candidate portrait layout with monogram & floating status bar.
   - `autobiography-card.tsx`: 3D book cover card with synopsis and Google Docs link.
   - `experience-card.tsx`: Card with logo, category badge, date, summary, and tech tags.
   - `media-showcase.tsx`: Creative gallery for photo editing, YouTube branding, and graphics.

---

## 6. Technical Guidelines & Implementation Constraints

1. **Strict Language Requirement**:
   - All user-facing text, button labels, badge strings, and headers **must be written in English**.
2. **Zero Python File Manipulation Rule**:
   - All file modifications and creations must strictly use native Antigravity file editing tools (`write_file`, `edit_file`). **No Python scripts** may be executed to edit or create repository files.
3. **TypeScript & Build Integrity**:
   - Every modification must be accompanied by formatting (`pnpm format`), type-checking (`pnpm exec tsc --noEmit`), and build verification (`pnpm build`).
4. **Data-Driven UI**:
   - All content (experiences, education, skills, socials, autobiography data) must be organized in typed data objects (`src/data/portfolio-data.ts`) rather than hardcoded in JSX markup.

---

## 7. Implementation Roadmap

| Milestone                              | Key Deliverables                                                                                                        | Verification Criteria                                                  |
| :------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------- |
| **Phase 1: Foundation & Theming**      | Configure Tailwind CSS v4 variables for Nusantara Crimson, fonts (`Poppins`, `Lora`, `Inter`), and background textures. | Theme switches cleanly between light and dark without contrast issues. |
| **Phase 2: Data Schema Extension**     | Update `src/data/portfolio-data.ts` to include English copy, autobiography metadata, and logo mappings.                 | TypeScript interfaces validate 100% with no missing attributes.        |
| **Phase 3: Core UI Primitives**        | Build atomic components (`button.tsx`, `card.tsx`, `badge.tsx`) incorporating logo slots and candidate frames.          | Reusable across all homepage sections.                                 |
| **Phase 4: Candidate Hero & Homepage** | Implement `hero-candidate.tsx`, `autobiography-card.tsx`, and `experience-card.tsx` on `src/routes/index.tsx`.          | Responsive layout matches reference on both mobile and desktop.        |
| **Phase 5: Case Study Route**          | Create `/pengalaman/$slug.tsx` for detailed experience walkthroughs.                                                    | TanStack Router generates route tree without errors.                   |
| **Phase 6: Quality Assurance**         | Run `pnpm format`, `tsc --noEmit`, and `pnpm build`.                                                                    | Zero build errors, zero hydration errors, fast load time.              |
