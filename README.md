# SPDY Portfolio

A developer portfolio built around one interaction: hover the portrait and a
circular lens follows your cursor, cutting through the masked layer to the
photograph underneath.

React 18 · Tailwind CSS 3 · GSAP 3 (ScrollTrigger + `@gsap/react`) · Vite

---

## Run it

```bash
npm install
npm run dev
```

There's also `spdy-portfolio-demo.html` in this folder — a single file with no
build step and no dependencies. Double-click it to see the finished page
immediately, before you install anything.

---

## Make it yours

Everything you'd want to change lives in **`src/data/content.js`**. No component
hardcodes copy.

**1. Your name, links, resume**

```js
export const profile = {
  name: 'MILES MORALES',        // first word is white, the rest crimson
  email: 'you@example.com',
  resumeUrl: '/resume.pdf',     // drop the real PDF in /public
  ...
};
```

**2. Your images** — this is the only step with a rule attached.

Replace the two placeholders in `/public`:

| File | What it is |
| --- | --- |
| `suit-placeholder.svg` | The base layer. Always visible. |
| `face-placeholder.svg` | Your headshot. Revealed under the lens. |

Both must be **the same aspect ratio (4:5) with the head in the same place**.
The lens opens at 34% down the frame — if your head sits lower in one image
than the other, the reveal lands on a shoulder and the trick falls apart. Crop
both in the same pass and you're fine.

**3. Colours and type** — `tailwind.config.js`. The palette is crimson
`#E32832`, web white `#F5F3EE`, charcoal `#121212`, plus cyan `#00C2FF` and
magenta `#FF1E8E` used only for the misregistered printing-plate fringe.

**4. The contact form** posts nowhere. `Contact.jsx` has a `setTimeout` marked
with a comment — swap it for Formspree, Resend, or your own route handler. All
the loading and error states are already wired.

---

## How the reveal works

`SpiderReveal.jsx`, ~90 lines. Three ideas:

**One variable drives four layers.** Every frame, a `gsap.ticker` callback
writes a radial-gradient to a single CSS custom property on the container:

```js
el.style.setProperty('--lens',
  `radial-gradient(circle ${r + feather}px at ${x}px ${y}px,
   #000 0%, #000 ${solidStop}%, transparent 100%)`);
```

The face image and both colour plates read `mask-image: var(--lens)`. Because
they share one value they cannot drift out of registration — no per-layer
bookkeeping, no rounding differences.

**Position and radius are separate tweens.** `gsap.quickTo` smooths the cursor
into `x`/`y` with a 0.4s `power3.out` lag, which is what makes the lens feel
weighted rather than glued. `r` is its own tween — 0 → 190 on enter,
190 → 0 on leave. They never fight because they're different properties.

**The plates are offset on purpose.** Two extra copies of the headshot sit
under the real one, translated ±4px and colour-shifted to cyan and magenta with
`mix-blend-mode: screen`. Since the mask travels with each element, the shifted
copies peek out at the circle's edge — the same artefact a comic press produces
when its plates are slightly out of alignment.

### Why CSS masks and not canvas

You asked for either. Masks win here: the browser composites them on the GPU,
so the cost is one style write per frame regardless of image resolution. A
canvas version needs a `drawImage` plus a `globalCompositeOperation` pass every
frame at `devicePixelRatio`, for a pixel-identical result.

Canvas *is* the right tool for one variant — a **scratch-off**, where revealed
area persists instead of following the cursor. If that's what you want:

```js
const ctx = canvas.getContext('2d');
ctx.drawImage(suitImage, 0, 0, canvas.width, canvas.height);
ctx.globalCompositeOperation = 'destination-out'; // erase, don't paint

canvas.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  ctx.beginPath();
  ctx.arc(
    (e.clientX - r.left) * devicePixelRatio,
    (e.clientY - r.top) * devicePixelRatio,
    60 * devicePixelRatio, 0, Math.PI * 2
  );
  ctx.fill(); // punches a permanent hole through the suit layer
});
```

Put the headshot in a plain `<img>` behind the canvas. Holes accumulate, so add
a "reset" that redraws the suit image.

---

## Structure

```
src/
├── App.jsx                     section order
├── data/content.js             all copy, projects, skills
└── components/
    ├── SpiderReveal.jsx        the lens
    ├── Hero.jsx                load sequence + CTAs
    ├── Marquee.jsx             ticker; scroll velocity drives speed
    ├── About.jsx               bio, stats, ID badge
    ├── TechStack.jsx           magnetic badges
    ├── SkillsMatrix.jsx        four category cards
    ├── Projects.jsx            work grid
    ├── WebSlinger.jsx          3D spider on a silk line
    ├── Contact.jsx             form + validation
    ├── Navbar.jsx  Footer.jsx
    └── ui/
        ├── SectionHeading.jsx  caption box + title
        └── WebCorner.jsx       generated web SVG
```

---

## Behaviour worth knowing about

**Touch.** Phones have no hover, so on a coarse pointer the lens opens on load
and drifts slowly across the face until the user drags it. Detected with
`matchMedia('(pointer: coarse)')`.

**Keyboard.** The portrait is focusable; focus opens the lens, blur closes it.
Focus rings are cyan and visible everywhere.

**Reduced motion.** `prefers-reduced-motion` kills the ambient loops — the
spider's sway, the leg twitch, the load sequence. The lens itself keeps working
with zero-duration tweens, because it's a direct response to input rather than
decoration.

**Cleanup.** Every `useGSAP` block returns a teardown that removes its ticker
callback, listeners and ScrollTriggers. Without this, React StrictMode's double
mount in dev leaves you with two of everything and a marquee running at 2×.

---

## One thing to sort out before you publish

The brief is Spider-Verse-flavoured, and the layout, palette and lens
interaction here are all original work. The character himself isn't — Spider-Man
is Marvel/Disney IP, and so are the suit design, the mask, the logo and the name.

That matters more than usual for a portfolio, because the whole point is to send
it to recruiters and put it on a public domain.

Practical version: the aesthetic — crimson and charcoal, halftone dots,
misregistered colour plates, web motifs, comic caption boxes — is a *style*, and
styles aren't protectable. Keep all of it. What you'd want to avoid in the base
layer image is a recognisable rendering of the character or the trademarked
spider emblem. A photo of you in a red hoodie against a web pattern, a
stylised self-portrait, an abstract masked silhouette — any of these keep the
reveal gag intact and the page entirely yours. Worth ten minutes of thought
before you buy the domain.
