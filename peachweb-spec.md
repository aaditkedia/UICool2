# Website Recreation Spec — "Peachweb" (no-code WebGL 3D website builder)

> Reverse-engineered from a ~19s TikTok-style screen-recording filmed off an ultrawide
> curved monitor with purple/magenta RGB room lighting. The recording intercuts the
> website with an influencer reaction shot (TikTok ad format). Treat exact hex values,
> font, and copy as best-reads — the off-screen capture is soft and color-shifted by
> the room lighting. **The on-screen brand wordmark reads as "peachweb" (lowercase,
> with a small peach/leaf glyph).**

---

## 1. What this site actually is

A **vibrant, maximalist SaaS marketing site** for a no-code WebGL/3D website builder. It is
the *opposite* of the minimal "MAIN" site: many sections, many colors, big bold headlines,
multiple **template/case-study card grids**, a 3D character mascot, full-bleed 3D scenes
(underwater, pastel desert), screenshots of the actual product editor, and pill-shaped CTA
buttons everywhere.

It alternates between **light pastel sections** (cream → peach → lavender gradient landscapes
with the fish mascot) and **deep black sections** (product editor, template galleries, the
"unlocking" exploded-panel showcase). The product feels playful, premium, and very Awwwards.

---

## 2. Design system

### Color
| Token | Approx value | Use |
|---|---|---|
| `--bg-light-1` | `#F2EFE5` (warm cream) | top of pastel hero |
| `--bg-light-2` | `#F2C6B4` (peach) | mid of gradient |
| `--bg-light-3` | `#C9A6D6` (lavender) | bottom of pastel gradient |
| `--bg-light-4` | `#7F6BAA` (deep lavender) | mountain shadow side |
| `--bg-dark` | `#070707` → `#0E0B14` | every dark section |
| `--accent-fuchsia` | `#FF3DA0` | rare hot accent (bubbles, glow) |
| `--accent-cyan` | `#34D6FF` | underwater + UI highlight |
| `--accent-emerald` | `#3FE3A3` | template card accent |
| `--accent-orange` | `#FF6B2C` | fish character details |
| `--ink` | `#0B0A09` | text on light |
| `--text-light` | `#FFFFFF` | text on dark |
| `--dim-light` | `rgba(11,10,9,.55)` | secondary text on light |
| `--dim-dark` | `rgba(255,255,255,.55)` | secondary text on dark |
| `--glass` | `rgba(255,255,255,.07)` + 24px backdrop blur | UI panels |
| `--iridescent` | rainbow gradient stops | exploded panel edges |

### Type
- One sans-serif family across the whole site — a modern neo-grotesk with slight character.
  Looks like **PP Mori**, **General Sans**, **Geist**, or **Söhne**. Free fallback: **General Sans**
  or **Geist** from Vercel.
- **Italic serif accent for one word per CTA** — `"Start building magic today."` — `magic` is
  set in an italic serif (a contrast move). Looks like **GT Sectra**, **Editorial New**,
  or free fallback **Instrument Serif**.
- Headlines: clamp `2.6rem`–`5rem`, `font-weight: 600`, tight leading (~1.04), `-0.025em` tracking.
- Body: `0.95–1.05rem`, `font-weight: 400`, line-height `1.5`.
- Nav: small (`13px`), regular weight, links spaced ~32px apart.
- Caption / eyebrow above sections: `11–12px` uppercase, tracked +0.12em.

### Buttons & pills
- **Pill button** is the dominant CTA shape: ~`44px` height, `100px` radius, generous horizontal padding.
- On dark: white pill (primary) + outlined transparent pill (secondary).
- On light: dark pill (primary) + outlined dark pill (secondary).
- Nav bar floats centered: small **glass-pill cluster** with 4 links (Pricing · Solutions · Resources · Pricing).
- Top-right nav: `Login` text link + `Sign up` or `Get Started` pill.

### Layout language
- Generous full-bleed 3D hero scenes.
- Big left-aligned headline + small dim subtitle + two pills below.
- Two-column / three-column **card grids** below the fold (case studies, templates).
- Floating glass cards in corners ("Built No-Code Site of the Month", "Top Web Design Trend 2025", "Trusted by the Best", "Read More").
- Sections are tall (`100–140vh`) with full-bleed 3D content.

### Atmosphere / mood
- Pastel sections feel **dreamy, sun-faded, soft-focus** — bloom + gentle DoF.
- Dark sections feel **glassy, neon-tinged, slick** — fuchsia + cyan rim light.
- **Iridescent rainbow edges** on the exploded panel showcase.
- Mascot is omnipresent: a stylized **white fish with red/orange details and big eyes** —
  cartoony, playful, floats with idle bob and slight rotation.

---

## 3. Section-by-section breakdown

Order is reconstructed from the recording (which jump-cuts between scenes, marketing-reel style).

| # | Scene | Theme | Key visual | Headline | Notes |
|---|---|---|---|---|---|
| 1 | **Pastel hero** | light | 3D mascot fish floating over a pastel pink/lavender wavy mountain landscape with **mirror-water reflection** in foreground, soft bubbles | `3D Websites` / `in Minutes` (left-aligned) + small subtitle + 2 pills | Camera idle; fish bobs; bubbles drift up; ambient particles |
| 2 | **Dark "No-Code Builder"** | dark | mascot fish on right, large headline left | `No-Code Builder for` / `WebGL 3D Websites.` | Pure intro scene, calm |
| 3 | **Dark "Experts" hero** | dark | stacked iridescent template cards floating in 3D on right (disco ball card most visible), three small option cards below ("Tell us about Yourself", "Pick Your Theme", "Hit Launch") | `Get your 3D Website` / `with our Experts.` | The three-step process visualized |
| 4 | **Dark editor UI mock** | dark | screenshot of the actual product — left panel: layers list (Asset Library, Point Lights, Sun Family, Light, …), center: 3D viewport showing a disco/chrome ball with transform gizmos and laser-line probes around it, right: properties panel with sliders | (no overlay headline in this shot) | This sells "it's a real app" |
| 5 | **Dark "Launch your Visually Stunning"** | dark | mascot fish on right; **three floating dark glass case-study cards** above (BMW racing template, sand-dunes/audio template, "Top No-Code Site of the Month"); marquee strip at bottom with category tags (Ecommerce · Creative · Storytelling) | `Launch your Visually Stunning` / `Interactive 3D Website.` | Social proof + breadth |
| 6 | **Dark "Pick Your Theme" template gallery** | dark | three vertical columns: left = stacked template preview cards (cube, jellyfish, light-ring, glass cube), center = form with title + 4 input fields, right = preview card with a teal audio-visualizer cylinder ("Design meets intelligence in 3D space") | (column eyebrows: "Tell us about Yourself", "Pick Your Theme", "Hit Launch") | The "how it works" canvas |
| 7 | **Dark "unlocking" exploded panel** | dark | **5–7 iridescent translucent panels** stacked along a Z-axis diagonal, each panel a different colored screenshot (red/orange, pink/teal, green grid, deep blue) — like a fanned card deck in 3D | `unlocking Award Winning` / `Websites in Minutes.` + Discover pill | Centerpiece visual moment |
| 8 | **Underwater scene** | dark-vibrant | full-bleed **underwater 3D scene**: teal/aqua water, god-ray light shafts, **2 jellyfish** + **mascot fish** + **coral reef floor** + bubble particles | (sometimes no overlay; sometimes the CTA over the top) | Atmospheric showpiece |
| 9 | **CTA — "Start building magic today."** | light-vibrant | same underwater scene OR pastel hero behind, mascot fish center, italic-serif "magic" pop, two pills | `Start building` *`magic`* `today.` | Italic serif accent word is the signature typographic move |
| 10 | **(framing) Influencer reaction** | purple | TikTok creator's face, hand over mouth, shocked-look | — | This is the *ad wrapping*, not the site itself. Excluded from the rebuild. |

Top nav is **fixed across all sections**: small `peachweb` wordmark left, glass-pill link cluster center, `Login` + pill `Get Started` right. The pill nav looks like it stays as a floating island (doesn't dock to edges).

---

## 4. Tech stack

```bash
npm create vite@latest peachweb-site -- --template react-ts
cd peachweb-site
npm i three @react-three/fiber @react-three/drei @react-three/postprocessing
npm i gsap @studio-freight/lenis split-type zustand
npm i framer-motion
npm i -D @types/three
```

| Job | Library |
|---|---|
| Smooth scroll | `@studio-freight/lenis` |
| Scroll triggers + reveals | `gsap` + `ScrollTrigger` |
| 3D scenes | `three`, `@react-three/fiber` |
| GLTF, Environment, MeshReflectorMaterial, Float, Sparkles | `@react-three/drei` |
| Bloom, DoF, Vignette, ChromaticAberration | `@react-three/postprocessing` |
| Card flips & marquee | `framer-motion` |
| Text splitting for reveals | `split-type` |
| Shared scroll/section state | `zustand` |

Plus assets:
- One **fish mascot GLTF** (stylized clownfish-koi hybrid, white body, red spots, big eyes).
  If you can't model it: source a CC0 fish from Sketchfab/Polyhaven or use a stylized procedural
  body (sphere + lattice deform) as a placeholder.
- One **jellyfish GLTF** × 2 (or 1, instanced) for the underwater scene.
- One **coral reef GLTF** chunk for underwater foreground.
- One **HDRI** in `public/hdri/` — a sunset/golden one for the pastel hero, a studio/dark one for editor.
- Template card images (use placeholder mock screenshots of generated 3D scenes).

---

## 5. Core effects — code patterns

### 5.1 Lenis + GSAP wiring (same as before — copy)
```js
const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```

### 5.2 Mirror-water reflection (pastel hero floor)
Drei's `MeshReflectorMaterial` is what you want.
```jsx
import { MeshReflectorMaterial } from "@react-three/drei";

<mesh rotation={[-Math.PI/2, 0, 0]} position={[0, -1.2, 0]}>
  <planeGeometry args={[40, 40]} />
  <MeshReflectorMaterial
    blur={[300, 80]}
    resolution={1024}
    mixBlur={1}
    mixStrength={2}
    roughness={0.85}
    depthScale={1.2}
    minDepthThreshold={0.4}
    maxDepthThreshold={1.4}
    color="#f2c6b4"
    metalness={0.4}
    mirror={0.5}
  />
</mesh>
```

### 5.3 Pastel mountain landscape (cheap, beautiful)
Skip real terrain — **layered planes** with pastel gradient textures + a single big gradient
background sphere. Add `Sparkles` from drei for the ambient floaties.
```jsx
import { Sparkles, Sphere } from "@react-three/drei";

<Sphere args={[80, 32, 32]}>
  <meshBasicMaterial side={THREE.BackSide}>
    <GradientTexture stops={[0,0.4,0.8,1]} colors={['#F2EFE5','#F2C6B4','#C9A6D6','#7F6BAA']} />
  </meshBasicMaterial>
</Sphere>
<Sparkles count={120} size={3} scale={[20,8,20]} speed={0.4} color="#fff" />
```
Mountains: 3–4 wavy plane silhouettes (heightmapped or procedural displacement on a `planeGeometry`)
with the same gradient stops, offset on z for parallax.

### 5.4 Floating mascot
```jsx
import { Float, useGLTF } from "@react-three/drei";

function Fish({ ...p }) {
  const { scene } = useGLTF("/models/fish.glb");
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
      <primitive object={scene} {...p} scale={1.3} />
    </Float>
  );
}
useGLTF.preload("/models/fish.glb");
```

### 5.5 Iridescent exploded panels (the "unlocking" shot)
A `<group>` rotated ~`[-15°, 22°, -8°]`, containing **6 planes** offset along z by `~0.6` units each.
Each plane has its own template-screenshot texture + an iridescent rim shader, plus a small
backdrop "card" mesh slightly larger and emissive for the rainbow glow.

```jsx
const TEMPLATES = ["/cards/red.jpg","/cards/blue.jpg","/cards/pink.jpg",...];

<group rotation={[-0.26, 0.38, -0.14]}>
  {TEMPLATES.map((url, i) => (
    <mesh key={i} position={[i*-0.55, i*0.04, -i*0.6]}>
      <planeGeometry args={[3.6, 4.8]} />
      <meshPhysicalMaterial
        map={useTexture(url)}
        iridescence={1}
        iridescenceIOR={1.4}
        iridescenceThicknessRange={[100, 600]}
        roughness={0.18}
        transmission={0.05}
        thickness={0.2}
      />
    </mesh>
  ))}
</group>
```
Strong `<Bloom>` (`intensity: 1.3`, `threshold: 0.7`) makes the edges glow.

### 5.6 Underwater scene
- Big **gradient background sphere** (cyan top → deep blue bottom).
- Volumetric god rays: `Drei`'s `<GodRays>` or 4–5 thin tapered cones with additive blending.
- `Fog` (`color: #1F77B0`, `near: 4`, `far: 30`).
- Particles (drei `Sparkles`) tinted white for plankton.
- Jellyfish GLTF × 2, gentle vertical bob + slow horizontal drift.
- Coral GLTF on the seabed plane.
- Heavy `Bloom`, faint **chromatic aberration** for depth feel.

### 5.7 Glass nav pill cluster
```css
.nav-pills{
  display:flex; gap:6px;
  padding:6px;
  background:rgba(255,255,255,.07);
  border:1px solid rgba(255,255,255,.12);
  border-radius:100px;
  backdrop-filter:blur(18px) saturate(140%);
}
.nav-pills a{
  padding:9px 18px; border-radius:100px;
  font-size:13px; color:#fff; opacity:.85;
}
.nav-pills a.active{ background:rgba(255,255,255,.13); opacity:1; }
```

### 5.8 Italic-serif accent in a sans-serif headline
```html
<h1>Start building <em>magic</em> today.</h1>
<style>
  h1 em{
    font-family:"Instrument Serif","GT Sectra",serif;
    font-style:italic; font-weight:400;
    letter-spacing:-0.01em;
  }
</style>
```
This is the **signature typographic move** of the site.

### 5.9 Floating glass case-study cards (over the dark hero)
```jsx
<motion.div
  className="case-card"
  initial={{ y: 24, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.7, ease: [0.16,1,0.3,1], delay: 0.1 * i }}
  whileHover={{ y: -6, rotateX: 4 }}
>
  <img src="..." />
  <div className="meta">
    <span className="tag">Built No-Code Site of the Month</span>
    <h3>Drumback the Old Beats</h3>
  </div>
</motion.div>
```
Card style: `background:rgba(20,20,24,.6); backdrop-filter:blur(16px); border:1px solid rgba(255,255,255,.08);
border-radius:18px; padding:14px;`

### 5.10 Editor UI mock (Section 4)
Mostly **DOM, not 3D** — a screenshot-style fake:
- 3-column flex layout inside a rounded `border-radius:20px` "window" with a fake title-bar dot row.
- Left column: collapsible layers list (icons + text rows).
- Center: a real R3F mini-canvas with one chrome disco-ball + transform gizmos (`TransformControls` from drei).
- Right column: sliders, color pickers, transform inputs — pure CSS/HTML.
- Add a subtle hover that nudges one slider thumb on idle to make it feel alive.

### 5.11 Bottom marquee of category tags
Pure CSS infinite marquee:
```css
.marquee{ display:flex; gap:14px; animation: scroll 28s linear infinite; }
@keyframes scroll{ to { transform:translateX(-50%); } }
```
Duplicate the children list, animate the parent, gradient-mask the edges.

---

## 6. Build order

1. **Scaffold + scroll + design system** — Lenis, GSAP, tokens, fonts (sans + italic serif), atmosphere overlays, top nav with glass pill cluster, footer.
2. **Section 1: pastel hero with mirror water** — gradient sky, mountains, water reflection, fish (placeholder if no GLTF), sparkles, headline + pills. This must look gorgeous solo.
3. **Section 2 (Dark "No-Code Builder") + Section 9 (CTA "magic")** — these are just dark or light hero variants of #1; refactor a `<HeroScene>` that takes theme/copy props.
4. **Section 7: exploded iridescent panels** — the most visually striking; do this early for momentum.
5. **Section 8: underwater scene** — full-bleed scene with jellyfish, coral, fish, god rays, sparkles.
6. **Section 5 + 6: dark glass case-study cards + template gallery columns** — pure DOM with motion.
7. **Section 4: editor UI mock** — DOM layout + mini R3F viewport with TransformControls.
8. **Bottom marquee + footer + reduced-motion + mobile + perf pass.**

---

## 7. Lighter fallback (no WebGL)

- Pastel hero: pure CSS gradient bg + a transparent fish PNG + a faux water reflection via a CSS-mirrored copy with blur. The fish can be a Lottie file.
- Underwater: looped MP4/WebM in the background (`<video autoplay loop muted playsinline>`).
- Exploded panels: real DOM with `transform-style: preserve-3d`, stack 6 `<div>`s with translated Z, conic-gradient borders for the iridescent edge.
- Editor UI mock is already DOM — no change.
- Marquee, glass cards, nav pill — already DOM.

You lose real reflection and god rays but keep the look at 1/10 the GPU cost.

---

## 8. Asset checklist
- [ ] Fish mascot `.glb` (white body, red/orange details, ~10–20k tris)
- [ ] Jellyfish `.glb` (instanced)
- [ ] Coral reef `.glb` chunk
- [ ] HDRIs: pastel sunset, dark studio
- [ ] 6 iridescent template screenshot PNGs for the exploded panels
- [ ] 3 case-study card images (BMW, dunes, no-code site)
- [ ] 6 template preview thumbnails for the gallery
- [ ] Fonts: General Sans / PP Mori AND Instrument Serif italic

## 9. Performance notes
- Only one full underwater scene visible at a time — pause its `useFrame` when `visible < 0.05`.
- `MeshReflectorMaterial` is expensive; cap `resolution` to 1024, keep `blur` reasonable.
- Mobile: drop water reflection to a flat gradient, swap GLTF mascot for a 2D PNG, skip god rays.
- Lazy-load GLTFs per section (use `<Suspense>` boundaries).

## 10. The five things that make this look
1. **Light pastel ↔ deep dark alternation** between sections, not all dark or all light.
2. **3D mascot fish** floating in every hero. The character is the brand.
3. **Italic-serif accent word** dropped into a sans-serif headline ("…building *magic* today.").
4. **Iridescent exploded panel stack** for the centerpiece — bloom + rainbow rim.
5. **Real editor UI shown inline** (3-column window with layers + viewport + properties) so the
   product feels real, not hypothetical.
