# BUILD PLAN — "peachweb" 3D website builder marketing site

> **For:** Claude Code. Work through this **phase by phase, top to bottom.** Each phase has
> an **acceptance gate** — do not start the next phase until the current one passes. Commit
> at the end of every phase.
>
> **Reference files in this repo (read them first):**
> - `peachweb-spec.md` — design system, color/type tokens, per-section breakdown, and code
>   patterns for every effect. **Source of truth for *what it looks like*.**
> - `peachweb-site.html` — a working single-file three.js prototype with every section, every
>   effect, mock fish mascot, underwater scene, editor UI, exploded panels, marquee, etc.
>   **Source of truth for *how the effects behave*.** Port its logic into the React
>   structure below; don't reinvent.
>
> This plan is the source of truth for **architecture, file layout, and sequencing.**

---

## 0. Goal & scope

Rebuild the prototype as a production React app: a multi-section, **section-based** marketing
site for "peachweb" — a no-code WebGL 3D website builder. **8 distinct sections**, mix of
**light pastel** and **dark glassmorphism**, **3D mascot fish** in heroes, **iridescent
exploded-panel showcase**, **product editor UI mock**, **case-study grid**, **3-column
"how it works"**, **full-bleed underwater scene**, **CTA with italic-serif accent word**,
footer.

This is **not** a scroll-narrative site like MAIN — sections are discrete, each is fully
designed in itself, and they live next to each other with normal scroll.

**Non-goals:** CMS, blog, auth, routing, i18n, dashboard. One page. Ship static.

---

## 1. Stack (locked — do not substitute)

```bash
npm create vite@latest . -- --template react-ts
npm i three @react-three/fiber @react-three/drei @react-three/postprocessing
npm i framer-motion gsap @studio-freight/lenis split-type zustand
npm i -D @types/three
```

| Concern | Library |
|---|---|
| Smooth scroll | `@studio-freight/lenis` |
| Component-level animation | `framer-motion` (cards, hovers, viewport reveals) |
| Heavier scroll/timing where needed | `gsap` + `ScrollTrigger` |
| WebGL | `three`, `@react-three/fiber` |
| Materials, GLTF, Float, Sparkles, MeshReflectorMaterial, Environment, TransformControls | `@react-three/drei` |
| Bloom, ChromaticAberration, DoF | `@react-three/postprocessing` |
| Splitting headlines for staggered reveals | `split-type` |
| Local state (nav theme flip, hovered template, etc.) | `zustand` |

Node 18+. Pin versions after install.

---

## 2. Final file structure

```
src/
  main.tsx
  App.tsx
  styles/
    global.css                  # tokens, atmospheric layers, section bases
    sections.css                # per-section layout
  lib/
    smoothScroll.ts             # Lenis + GSAP ticker wiring
    useNavTheme.ts              # zustand: navTheme = 'light' | 'dark'
    useSectionInView.ts         # IntersectionObserver helper
  components/
    nav/Nav.tsx                 # glass-pill cluster, flips on light sections
    sections/HeroPastel.tsx     # §3-1: pastel mountains + fish + water reflection
    sections/HeroDarkBuilder.tsx# §3-2: dark, fish right, big copy left
    sections/Experts.tsx        # §3-3: experts copy + exploded panel stack
    sections/EditorMock.tsx     # §3-4: 3-pane editor with mini R3F viewport
    sections/CaseStudies.tsx    # §3-5: "Launch your" + 3 cards + marquee
    sections/TemplateGallery.tsx# §3-6: 3-column "Tell us / Pick / Launch"
    sections/Underwater.tsx     # §3-7: full-bleed underwater 3D scene
    sections/CTAMagic.tsx       # §3-8: italic-serif "magic" CTA
    sections/Footer.tsx
    ui/
      Pill.tsx                   # primary + secondary pill button
      Eyebrow.tsx                # uppercase tracked label
      RevealOnView.tsx           # wraps children in motion.div with viewport reveal
      GlassCard.tsx              # the floating glass case-study card
      Marquee.tsx                # infinite horizontal scroller
      Panel.tsx                  # one card in the exploded panel stack
  three/
    materials.ts                # iridescent panel material, chrome, glass, water
    objects/
      FishMascot.tsx             # GLTF wrapper (Float + useGLTF); placeholder fallback
      Jellyfish.tsx              # GLTF wrapper × 2; placeholder fallback
      Coral.tsx                  # GLTF wrapper; placeholder fallback
    scenes/
      PastelScene.tsx            # camera/lights/sky/mountains/water for §1
      DarkMascotScene.tsx        # camera/lights for §2
      UnderwaterScene.tsx        # fog, god rays, jellyfish, coral, fish, particles for §7
      EditorScene.tsx            # disco-ball + TransformControls + axis gizmos for §4
public/
  models/  fish.glb  jellyfish.glb  coral.glb     # see Phase 5
  hdri/    pastel-sunset.hdr  studio-dark.hdr
  images/
    cards/   bmw.jpg  dunes.jpg  nocode.jpg
    panels/  red.jpg blue.jpg pink.jpg green.jpg purple.jpg yellow.jpg
  fonts/   (or use Google Fonts link)
```

---

## 3. Core contracts (build these so every section is consistent)

**Section component contract** — every `sections/*.tsx` exports a component that:
- Sets `data-theme="light" | "dark"` on its root section
- Owns its **own** `<Canvas>` if it has 3D (small, scoped — *unlike* MAIN, where there was one global canvas)
- Lazily mounts heavy 3D via `<Suspense>` so unrelated content paints first
- Pauses its `useFrame` work when out of view (use `useSectionInView` helper)

**Nav theme flip** — `useNavTheme` reads which section is currently dominant and the nav
swaps its colors. Implementation: IntersectionObserver on all sections, set
`{ navTheme: section.dataset.theme }` when ratio > 0.4. Nav reads this and applies a class.

**Reveal wrapper** — `<RevealOnView>` uses framer-motion's `whileInView` with
`{opacity: 0, y: 24}` → `{opacity: 1, y: 0}`, `duration: 0.8`, ease `[0.16,1,0.3,1]`,
`viewport: { once: true, margin: '-15%' }`. Wrap headlines, subs, cards.

**Italic serif accent** — define one global CSS class `.serif-italic` that any inline `<em>`
inside a `.headline` picks up. Don't fight the spec: this is THE typographic move of the site.

---

## 4. Phases

### Phase 0 — Scaffold ⛳
- [ ] Vite + React + TS project, deps installed, `npm run dev` works.
- [ ] Folder structure from §2 created.
- [ ] Fonts loaded: **Manrope** (200–700) for everything, **Instrument Serif** italic for accent
      word. Test that `<h1>build <em>magic</em></h1>` renders italic-serif inside the sans headline.
- [ ] Lenis + GSAP wired (same pattern as the MAIN plan — Phase 0 there).
- [ ] All 8 section files exist and render a placeholder block at `min-height:100vh`. Page scrolls smoothly.
- **Gate:** smooth scroll feels right, fonts work, page is 8 placeholder blocks.

### Phase 1 — Design system + nav + footer 🎨
- [ ] `global.css`: port all CSS variables from `peachweb-site.html`.
- [ ] `Pill`, `Eyebrow`, `RevealOnView`, `GlassCard` primitives. Snapshot in a Storybook-style
      mini test page if useful.
- [ ] `Nav.tsx`: glass-pill cluster (left wordmark with peach glyph, center 4-link pill cluster,
      right login + CTA pill). Flips via `useNavTheme` (`on-light` class). Mobile: collapse the
      center cluster to a single icon.
- [ ] `Footer.tsx`: 4-column row + copy strip. Done.
- **Gate:** screenshot the page top + bottom. Nav looks right on both light and dark sections;
      footer matches dark style.

### Phase 2 — DOM-only sections first (no 3D yet) 🧱
Build everything that doesn't need WebGL **before** any 3D. This is what unblocks design review.
- [ ] **§3-3 Experts** — exploded panel stack via pure CSS 3D transforms (port the `.panel`
      `.p1`–`.p6` styles + conic-gradient border ring from the prototype). Hover state spreads
      the deck.
- [ ] **§3-5 CaseStudies** — three `GlassCard`s (BMW, Dunes, No-Code) + bottom `Marquee`.
- [ ] **§3-6 TemplateGallery** — 3-column grid: form column with `<input>`s, template grid (2×2),
      and the audio-visualizer Launch card with the spinning conic gradient.
- [ ] **§3-8 CTAMagic** — italic-serif "magic" CTA on a vibrant gradient bg. No 3D yet — just a
      placeholder gradient background.
- [ ] All four sections animate in on scroll via `RevealOnView`.
- **Gate:** site has real visual content in half its sections without a single GLTF loaded.

### Phase 3 — Editor UI mock with mini 3D viewport 🖥️
- [ ] **§3-4 EditorMock** — 3-pane window layout (layers · viewport · properties). Pure DOM
      except for the center viewport.
- [ ] Center viewport: small `<Canvas>` with one chrome icosahedron disco ball + axis gizmos
      (use real `TransformControls` from drei). Add the grid background via CSS on the viewport
      container.
- [ ] Sliders are pure CSS/HTML; on idle, animate one slider thumb subtly via framer to make
      the panel feel alive.
- **Gate:** the editor section looks indistinguishable from a real product screenshot.

### Phase 4 — 3D heroes (fish mascot) 🐟
The mascot is the brand — get it right.
- [ ] `objects/FishMascot.tsx`: `useGLTF('/models/fish.glb')` wrapped in `<Float>`. If the model
      isn't ready yet, use the procedural placeholder from `peachweb-site.html` (`buildFishMascot()`
      — body + tail + spots + eyes + mouth). **Don't block on the asset.**
- [ ] **§3-1 HeroPastel**: gradient sky `<Sphere>` background, layered SVG mountain silhouettes
      (cheap fake), `MeshReflectorMaterial` water plane, mascot fish, bubbles (transmission
      spheres rising), `<Sparkles>` from drei, light bloom. Headline "3D Websites in Minutes"
      left, floating "Built No-Code Site" card bottom-right.
- [ ] **§3-2 HeroDarkBuilder**: black bg, same fish under fuchsia + cyan rim lights, "No-Code
      Builder for WebGL *3D Websites*." headline. Mascot scaled larger, slow Y rotation.
- **Gate:** both heroes look gorgeous; mascot is recognizable; reflection in pastel section reads.

### Phase 5 — Underwater scene 🌊
The visual climax.
- [ ] **§3-7 Underwater** — full-bleed `<Canvas>`. Gradient background sphere (cyan → deep blue).
      Real `Fog`. `<Sparkles>` for plankton. 2 jellyfish (use `objects/Jellyfish.tsx` — GLTF if
      available, else procedural translucent dome + tentacle lines from the prototype).
      Mascot fish. Coral on the seabed plane if model is available (else skip — the scene works
      without it).
- [ ] God rays: 4–6 thin tapered planes with additive blending, animated sway. (Optional upgrade:
      replace with a real `<GodRays>` postprocess pass.)
- [ ] Bubbles: CSS-positioned divs rising over the canvas, *or* in-scene transmission spheres.
      Either works.
- [ ] Heavy `Bloom`, slight `ChromaticAberration`.
- [ ] Hosts the "Start building *magic* today." headline overlay + pills.
- **Gate:** underwater section is the most striking part of the site. Pause its scene when
      below 5% visible.

### Phase 6 — Asset wiring + polish 🧪
- [ ] Replace procedural mascot with real `fish.glb`. Replace procedural jellyfish if available.
- [ ] Real HDRIs in `public/hdri/`. Real card images. Real iridescent panel screenshots
      (or generate from a stable renderer — Figma → export 6 panels is fine).
- [ ] **Reduced motion:** if `prefers-reduced-motion`, swap WebGL canvases for poster PNGs
      (`<img>` of a pre-rendered frame), disable Lenis smoothing, kill marquee animations.
- [ ] **Mobile (≤880px):** stack columns; replace water reflection with flat gradient;
      replace underwater canvas with looped 720p `<video>`; mascot canvases drop to `dpr: 1.3`.
      Test the panel stack — scale it down or hide on mobile.
- [ ] Perf: lazy-load each section's `<Canvas>` with `<Suspense>`; cap `MeshReflectorMaterial`
      `resolution: 1024`; pause `useFrame` for off-screen scenes.
- **Gate:** Lighthouse perf ≥ 85 desktop, ≥ 70 mobile; no jank when scrolling between sections.

### Phase 7 — QA / Definition of Done ✅
- [ ] All 8 sections render, animate, and look like the prototype (or better).
- [ ] Nav flips color correctly when entering each section (light/dark).
- [ ] Italic serif accent renders on every CTA word that uses `<em>` inside `.headline`.
- [ ] Editor section has working `TransformControls` (you can drag the gizmo) and sliders.
- [ ] Underwater section pauses when off-screen; no GPU pegged when reading the footer.
- [ ] No console errors; no memory growth on repeated scroll.
- [ ] `npm run build` succeeds; deployed (Vercel/Netlify); loads clean on fresh browser.

---

## 5. Gotchas for the agent

- **Multiple `<Canvas>`es, not one.** Unlike a scroll-narrative site, here every section has
  its own scoped canvas. This is intentional — sections are independent. Wrap each in
  `<Suspense>` and pause `useFrame` when not visible.
- **Don't block on assets.** Fish/jellyfish/coral GLTFs may not exist when you start. The
  prototype's procedural fallbacks are good enough to ship a complete-looking site. Mark
  swaps with `// TODO: real asset`.
- **Italic serif accent word is non-negotiable.** Every CTA headline has one (`magic`,
  `3D Websites`, `Experts`, `3D space`). Don't paraphrase the copy in a way that loses it.
- **`MeshReflectorMaterial` is expensive.** It's used once (pastel hero water). Keep
  resolution capped at 1024 and blur reasonable.
- **TikTok reaction shots are NOT part of the site.** Those are ad-wrapper footage in the
  source video — skip entirely.
- **No browser storage.** Not needed.
- **Iridescent panel border:** use the conic-gradient + mask-composite pattern from the
  prototype. Don't try to fake it with a colored `box-shadow` — it won't read right.
- **Marquee performance:** use CSS `transform` animation, not JS RAF. The prototype's
  approach is correct.
- **Glassmorphism:** `backdrop-filter` is required. If a browser doesn't support it (rare),
  fall back to a solid `rgba` background. Don't drop the effect.

---

## 6. Suggested commit sequence

`chore: scaffold` → `feat: design system + nav + footer` → `feat: dom-only sections (experts/cases/templates/cta)` →
`feat: editor mock with mini viewport` → `feat: pastel + dark mascot heroes` → `feat: underwater scene` →
`feat: real assets + reduced motion + mobile` → `chore: qa + deploy`.

---

## 7. Stretch goals (after Definition of Done)

- Replace static template thumbnails with **live mini-canvases** that render at low FPS when in view.
- Add a **cursor follower**: small peach-colored dot that scales up on hover over pills.
- Add a **page transition** when nav links are clicked (even if it's a one-pager, anchor scrolls
  can do a smooth Lenis-driven jump).
- Add a **sound toggle** in the nav: when on, underwater section plays subtle ambient water
  + bubble SFX (`<audio>` with `preservesPitch`). Many award-winning sites do this.
- Add an **audio-reactive cylinder** in the §3-6 "Hit Launch" card that actually responds
  to mic input (`AudioContext` analyser).
