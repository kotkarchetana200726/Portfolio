# Project memory

## Product intent & audience

- Personal portfolio for Chetana Kotkar (second-year B.Tech IT student, AIML enthusiast), built from her resume as the authoritative content source.
- Audience: recruiters, hackathon judges, academic contacts.
- Static frontend only; no backend or persisted user data.
- Built as an immersive "digital identity" experience, not a conventional template portfolio.

## Brand personality & voice

- Sophisticated, refined, visually rich but never loud or neon-heavy.
- First-person tone appropriate for a student portfolio; tagline: "Exploring technology, building intelligent solutions and turning ideas into reality."
- Emphasizes academics (9.91 CGPA) and AI/ML focus.

## Visual design & UX direction

- Midnight palette (user-specified): deep midnight #171923, blue charcoal #282B3A, soft violet #B49AE5, muted teal #79B9C7, ivory #F4F0F8. Replaced earlier green dark theme.
- Fonts: Fraunces (serif display) + Outfit (body).
- Hero: full-screen, circular portrait with violet glow ring, six static glass orbit cards (Skills, AI/ML, Projects, Education, Achievements, Leadership) around it; cards lift on hover only. On mobile, orbit cards become tappable chips below the portrait.
- Sections: About (education card with CGPA/interests), Selected Projects (4 featured showcases + 4 more; click opens preview overlay), Technical Skills (numbered categorized groups), Experience & Achievements (Thiranex timeline with pulsing live indicator, IEI/GFG leadership, hackathons, GSSOC, certifications), Contact (LinkedIn, GitHub, email, resume button).
- Minimal floating glass pill nav that fades in only after scrolling past hero; mobile menu.
- Scroll-triggered reveals, hero gradually moves upward on scroll; glassmorphism, layered ambient glows, refined shadows; avoid generic card grids, excessive neon, unnecessary animations.
- Type: React + TypeScript, Tailwind, Motion for React (framer-motion), lucide-react icons, `@/` alias.

## Decisions, constraints & rationale

- Resume data centralized in a data module for one-place edits.
- User mandate: accurate information only — no invented stats, features, or achievements; exclude ArogyaDisha.
- Projects list: MARIX, SAATHI, MachinaGuard, Synapse.ai, E-Commerce Website, Task Management Application, Smart Expense Tracker, Duplicate File Finder.
- Certification states: NPTEL Japanese (Completed), freeCodeCamp (In Progress).
- Removed legacy Achievements component after merging into Experience; fixed orbit-card transform conflict (centering vs animation transform).

## Open questions & assumptions

- Awaiting: real portrait photo (placeholder in use), GitHub/LinkedIn URLs, real email, downloadable resume PDF (resume button currently opens email).
- Project descriptions/tech stacks should come from the resume; verify details for the eight projects once resume content is fully mapped.