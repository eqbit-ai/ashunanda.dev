# Ashutosh Nanda — Portfolio

Personal portfolio for a Full Stack Web & Mobile App / AI Solutions Developer.
Bold editorial layout: giant crimson wordmark on warm porcelain, cut-out portrait, a
career timeline wired as a scroll-drawn circuit trace, a GSAP-pinned horizontal project
gallery, and a sticky left index rail.

## Design tokens

The accent is a single token. To reskin the whole site, change `--color-accent` in
`src/index.css` — plus its two companions:

| Token | Role |
| --- | --- |
| `--color-accent` | `#dd2d4a` — the brand colour |
| `--color-accent-dim` | hover/pressed state |
| `--color-on-accent` | text & icons drawn **on** the accent (white: 4.6:1) |
| `--color-accent-soft` | accent used as *text on the dark sections*, lifted for contrast |
| `--color-bone` / `-2` / `-3` | page background family |
| `--color-ink` | body text / dark sections |

Two spots hold the colour outside the token system and need updating by hand:
`public/favicon.svg` and the `theme-color` meta in `index.html`.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | React 19 + Vite 7 |
| Styling | Tailwind CSS v4 (via `@tailwindcss/vite`) |
| Animation | GSAP 3 — ScrollTrigger + SplitText |
| Smooth scroll | Lenis, driven by the GSAP ticker |
| Icons | lucide-react |
| Fonts | Archivo (display) + Inter (body), Google Fonts |

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview  # preview the production build
```

Deploy `dist/` to Vercel, Netlify or Cloudflare Pages — it is a static site, no server needed.

## Editing content

**Everything you'd want to change lives in [`src/content.js`](src/content.js).** No component
edits required for copy, projects, services, FAQ, stack or contact details.

| Export | Drives |
| --- | --- |
| `profile` | Name, wordmark, email, WhatsApp, GitHub, location, "Book a Call" link |
| `stats` | The two stat cards (hero + nav rail) |
| `heroChips`, `nav` | Hero "What you get" list, section menu |
| `timeline` | The About journey cards ('19 → '26) |
| `projects` | Project gallery cards |
| `valueLine`, `valueCards` | "What You Get" section |
| `services` | The three engagement tiers |
| `stackGroups`, `marquee` | Tech stack grid and scrolling marquees |
| `faqs` | FAQ accordion |

### Before you publish — three things to set

1. **Prices.** `services` in `content.js` ships with placeholder numbers
   (`$1,200/mo`, `$2,500`). Replace with your real rates.
2. **Project count.** `stats` claims `25+ Projects shipped`. Set it to your real number.
   (`7+ Years of experience` is accurate from Jan 2019.)
3. **Booking link.** `profile.callHref` currently opens an email draft. Swap in your
   Cal.com or Calendly URL.

### Adding real project screenshots

Cards currently render a generated gradient scene with an abstract device mockup.
To use a real screenshot, drop the image in `public/img/projects/` and set the
project's `image` field:

```js
{ n: '01', name: 'TiffinHub', image: '/img/projects/tiffinhub.png', device: 'laptop', ... }
```

`device` accepts `'laptop'` (16:10) or `'phone'` (9:19.5). `theme` picks the gradient:
`orange | violet | teal | blue | green | pink | amber | slate`.

## Structure

```
src/
  content.js              all copy & data
  index.css               design tokens (@theme), component classes
  App.jsx                 section order, preloader gate, ScrollTrigger refresh
  lib/
    gsap.js               plugin registration + shared defaults
    useGSAP.js            scoped gsap.context hook (auto-reverts on unmount)
    useLenis.js           Lenis wired into the GSAP ticker; scrollToId()
    icons.jsx             lucide icon map
  components/
    Preloader.jsx  Hero.jsx  TopNav.jsx  SideNav.jsx
    About.jsx      Projects.jsx  ProjectArt.jsx
    Value.jsx      Services.jsx  Stack.jsx  FAQ.jsx  Footer.jsx
```

## Implementation notes

Two non-obvious constraints are worth preserving — both are commented in the code:

- **No `overflow-x: clip/hidden` on `<body>`.** It breaks ScrollTrigger's
  `position: fixed` pinning. Sections clip themselves instead.
- **No `backdrop-filter` on `.card-soft`.** Chrome skips painting backdrop-filter
  elements inside a ScrollTrigger-pinned subtree, which made the whole nav rail
  vanish over the projects section. The panels sit on flat colour, so the blur
  bought nothing anyway.
- **No CSS `transition-transform` on anything GSAP animates.** The transition
  smooths every frame GSAP writes, so a revealing card lags behind its siblings
  and the row looks misaligned. Hover lifts on revealed cards go through
  `lib/hoverLift.js` instead. Child elements (icons, arrows) are fine — GSAP
  doesn't touch them.
- **SVG rotation uses GSAP's `svgOrigin`, not CSS `transform-origin`.** A px
  origin resolves against the wrong box inside a scaled viewBox and throws the
  timeline nodes far off-screen.

`prefers-reduced-motion` is respected throughout: Lenis is not initialised, the
preloader skips its count, and reveals resolve immediately.
