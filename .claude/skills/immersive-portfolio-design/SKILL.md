---
name: immersive-portfolio-design
description: Design principles, visual identity, motion language, technical conventions and review checklist for Aditi Mallajosyula's immersive portfolio. Load before adding, changing or reviewing any page, section, component, 3D scene or animation in this project.
---

# Immersive Portfolio — Design System and Standards

This skill is the source of truth for the portfolio's look, motion and code. It sits alongside
`.claude/skills/impeccable` (layout, type and colour craft) and Emil Kowalski's published
animation principles (animations.dev). Where they disagree, this file wins, because it encodes
Aditi's brief.

## 1. Creative concept: "Ways of Seeing"

Aditi works on how machines learn to see (computer vision, medical imaging, explainability) and
she also sees as a person does: through photography, art, fashion and performance. The site is
built around **the lens**: an optical instrument where computation and perception meet.

- The hero object is a real 3D refractive glass lens, framed by chrome aperture rings with
  measurement ticks, looking into a structured point cloud (an embedding space). Through the
  glass, the cloud is magnified and refracted. Mouse movement tilts the instrument and scrolling
  focuses it.
- The page reads like a **scientific journal crossed with a fashion editorial**: huge
  high-contrast serif display type, quiet grotesk body, figure captions, measured rules.
- Each section has its own rhythm (see §6). The research section inverts to a paper-white
  "journal page".

## 2. Honesty rules (non-negotiable)

- Never invent results, accuracy figures, datasets, validation, publications, awards, clients or
  experience. Use only `src/content/*` facts sourced from Aditi's brief and resume.
- Research is presented as **in progress** (2026 to present). Use verbs like "designing",
  "proposing" and "exploring".
- Placeholders are explicit and editable in `src/content/*`. A missing link renders as a
  labelled, non-clickable "pending" state, never as a dead `href="#"`.
- Illustrative visuals (generated SVG plates) are labelled as illustrative in captions.
- Skill levels are honest and editable: `working`, `familiar`, `exploring`. No percentages.

## 3. Colour (pastel clouds on warm white: the owner's favourite part, do not change it)

- Background: `Aurora.tsx`, a fixed WebGL cloud field of pastel pink, lavender, sky blue and butter yellow over warm white `#fbf8f4`. Do not darken, desaturate, beige-ify or replace it.
- Text: ink `#1f1b29` (token `paper`; names are historical), secondary `#6b6476` (`muted`). Accent `#7b55c7`.
- Per-project identity tints in `PhotoSlot.tsx` → `TINTS`: lavender (DFU), sky (Skill Gap), blush (Movie Booking), butter (spare). Use the tint's `ink` for small accents.
- Surfaces that need to lift off the clouds use `.frost` (white 50 % + backdrop blur), never opaque panels.

## 4. Typography

Three roles only: Bodoni Moda display serif for major headings; Hanken Grotesk for body and navigation; Geist Mono, uppercase and tracked (`.caption`), for metadata, labels, years, indices. Italic serif is for one word of emphasis at most (the surname, "closer", "screen").

## 5. Spacing and layout

12-column grid inside `.shell`. Home chapters use `.chapter` so headings always clear the fixed nav. Every section has its own composition: asymmetric project rows (`ProjectCard` LAYOUTS), tabbed skill explorer, a scroll-driven art piece for beliefs (`Beliefs.tsx`: sticky stage, five scenes, CSS glass). Never three identical cards in a row.

## 6. Site structure and rhythm

Home `/` is full-screen chapters paged by `ChapterPager` (tall chapters scroll natively to their edge): Hero → About → Projects → Toolkit → Beliefs → Contact. Case studies live at `/projects/[slug]` with overview, problem, my role, approach, workflow diagram, stack, screenshots, outcomes (verified only). The neural network is the hero's signature only: it fades out before About and is not rendered on other routes. All three projects get equal space.

## 7. Motion language

Principles (Emil Kowalski, animations.dev; Impeccable animate):

- Motion explains state, relationship or hierarchy, or it is the one authored moment. The authored
  moment is the **hero load sequence**: name letters rise through a mask, then the lens resolves.
- Easing: `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` for entrances and UI;
  `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` for on-screen movement. Never ease-in for UI.
  No bounce or elastic easing.
- Durations: feedback 120–160ms; hover 150–250ms; reveals 600–900ms; focal entrance up to 1.4s
  total. Exits are faster than entrances.
- Press feedback: `scale(0.97)` on `:active` for buttons. Never animate from `scale(0)`; start
  at 0.94 or higher, with opacity.
- Hover never moves the hovered element itself; a child moves. Hover effects are gated behind
  `@media (hover: hover) and (pointer: fine)`.
- Scroll reveals are subtle (opacity, 16–24px translate, small blur) and vary by section. They
  run once and content is visible by default if JS fails.
- Animate only transform, opacity, filter and clip-path. Never animate layout properties.
- `prefers-reduced-motion`: disable smooth scroll, the cursor follower, parallax and 3D
  auto-motion (render one static frame); keep opacity and colour state changes.

## 8. 3D conventions (React Three Fiber)

- Real geometry, lights and materials only: a lathe-profiled biconvex lens with
  `MeshTransmissionMaterial`, chrome torus rings, instanced tick marks and a point-cloud
  embedding.
- The environment uses procedural `Lightformer`s, with no network HDRs.
- Performance budget: dpr ≤ 1.75 (≤ 1.25 on mobile), transmission resolution ≤ 512,
  samples ≤ 6, fewer than 6k points. Pause the render loop when the hero is off-screen.
- The scene is loaded with `next/dynamic` (`ssr: false`), wrapped in an error boundary, and
  falls back to a static SVG lens when WebGL is unavailable or the scene fails.
- Pointer response is damped (lerp ≤ 0.06 per frame). Scroll progress focuses the lens: it
  rotates, the rings converge and the camera dollies.

## 9. Code conventions

- Next.js App Router, TypeScript strict, Tailwind v4 (tokens in `globals.css` `@theme`).
- Libraries: three, @react-three/fiber, @react-three/drei, motion (Framer Motion), lenis and
  lucide-react. Do not add GSAP or a second animation library.
- Content lives in `src/content/` (site, projects, research, skills). Components
  never hard-code biographical facts.
- Semantic landmarks (`header`, `nav`, `main`, `section[aria-labelledby]`, `footer`), one `h1`
  per page, a skip link, and visible `:focus-visible` rings in accent.
- Images use `next/image`. Project images are optional; when absent, an illustrative SVG plate
  renders, labelled as illustrative.

## 10. Review checklist (run before calling any change done)

1. Typography: correct families and roles, no system display face, balanced headings, measure ≤ 70ch.
2. Spacing and alignment: grid respected, heading spacing asymmetric, no orphan rules.
3. Hierarchy: each section's primary element is obvious within 1 second.
4. Motion: easing tokens used, durations in range, no bounce, reduced-motion path works.
5. 3D: renders, responds to pointer and scroll, pauses off-screen, fallback works.
6. Desktop (1440px) and mobile (390px) checked in a real browser; no horizontal overflow.
7. Imagery: no stock photos, illustrative plates labelled, real images optimised.
8. Accessibility: contrast ≥ 4.5:1, keyboard path through nav, work, stack and contact, alt text, ARIA.
9. Performance: production build passes, 3D lazy-loaded, no layout shift from fonts.
10. Honesty: no invented claims; placeholders are labelled and editable.
