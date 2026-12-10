# Design System & UX Specification
## Hossein Yahyapour — Personal Brand Website

Version 1.0 · Applies to `index.html` (current implementation) and future expansion.

---

## 1. Product Definition

**What it is:** a single-page personal brand site presenting a serial internet-business founder (MBA/DBA, 10+ bootstrap ventures). It currently serves as a résumé; it will evolve into a personal platform (blog, case studies, contact funnel).

**Primary users**

| Persona | Goal | Entry point | Success |
|---|---|---|---|
| Recruiter / employer (first visit, 30–90 s) | Judge seniority and fit fast | LinkedIn, shared link | Reaches ventures timeline + contact |
| Business partner / client | Verify track record, reach out | Search, referral | Contacts via phone/email |
| Returning visitor | Find a specific venture or detail | Bookmark | Uses nav anchors, skims timeline |

**UX objectives mapped**

- *Clear flow*: Hero (who, credibility) → stats (scale) → skills (capability) → ventures (proof) → note (integrity) → CTA (contact). Top-to-bottom reading order equals the decision order of the primary persona.
- *Progressive disclosure*: the page answers "who is this?" in one viewport, "can he do X?" in two, "exactly what did he build?" on scroll. Detail lives in the timeline rows, never in the hero.
- *First-time vs returning*: sticky nav with anchor links (`#skills`, `#ventures`, `#contact`) gives returning users a shortcut; the hero flow is untouched for newcomers.

---

## 2. Information Architecture

```
/                     (current: one-page site)
├─ Hero: identity, roles, summary, contact, stats
├─ Skills: 3 capability groups
├─ Ventures: 10 chronologically-ordered timeline items
├─ Note: bootstrap/transparency statement
└─ Contact: CTA + direct links

Future (evolution path, same design system):
├─ /work/<venture>    case-study pages (detail disclosure from timeline rows)
├─ /blog              articles
└─ /contact           form-based funnel (below)
```

**Navigation model:** sticky top bar. Mobile keeps all three anchors (they are short); a hamburger is only needed when links exceed four — do not add one preemptively.

---

## 3. Design Tokens

All tokens are CSS custom properties on `:root` — the single source of truth. Changing a token re-skins every component (the base for future light/dark themes).

### 3.1 Color

| Token | Value | Role |
|---|---|---|
| `--bg` | `#0B1024` | Page background (deep indigo night) |
| `--panel` | `rgba(255,255,255,.04)` | Card/panel fill |
| `--panel-line` | `rgba(255,255,255,.09)` | Borders, dividers |
| `--ink` | `#E9EDFF` | Primary text |
| `--muted` | `#9AA3D4` | Secondary text, descriptions |
| `--turquoise` | `#2BD4C0` | Brand accent 1: interactive, numbers, role badge (PM) |
| `--lapis` | `#6E8BFF` | Brand accent 2: domains, list markers |
| `--gold` | `#E8B94E` | Brand accent 3: founder badge, years, degrees |
| `--tile` / `--gold-tile` | 10–12% alpha of accents | Badge backgrounds |

Palette logic: Persian tilework (lapis + turquoise + gilding) on night indigo — culturally grounded and distinct from default SaaS palettes.

**Contrast targets (WCAG 2.1 AA, verify with a checker before shipping changes):**
- `--ink` on `--bg`: ~15:1 — all text ✓
- `--muted` on `--bg`: ≥ 4.5:1 — body text ✓; do not darken it further
- `--turquoise` / `--gold` on `--bg`: ≥ 4.5:1 for text under 24 px ✓
- `--lapis` `#6E8BFF`: use for text ≥ 18 px semibold or icons only; if used for small text, lighten toward `#8AA0FF`
- Never place `--muted` text on `--panel` at less than 4.5:1 — panels darken the effective background by ~4%, which is within tolerance but must be re-checked if panel alpha rises.

### 3.2 Typography

One family, weight-driven hierarchy (Vazirmatn, variable 100–900 — ships Latin + Persian, RTL-safe):

| Level | Weight | Size (clamp) | Line height | Use |
|---|---|---|---|---|
| Display | 900 | `clamp(2.6rem, 8vw, 5rem)` | 1.18 | H1 name, footer CTA |
| H2 | 800 | `clamp(1.5rem, 4vw, 2.1rem)` | 1.4 | Section titles |
| Item title | 800 | 1.22rem | 1.6 | Venture names |
| H3 / badges | 600–700 | 0.8–1.02rem | 1.6 | Skill headings, roles |
| Body | 300–400 | 0.92–1.05rem | 1.95 | Summary, descriptions |
| Caption | 300 | 0.8–0.88rem | 1.8 | Stat labels, fine print |

Rules: body measure ≤ 60 ch (`max-width` on `.summary`, `.v-desc`, `.note p`); Latin fragments (domains, emails) wrapped in `.ltr { direction: ltr; unicode-bidi: isolate; }` so bidi never scrambles them inside RTL text.

### 3.3 Space, radius, elevation

- Spacing scale (4 pt base): 4 · 8 · 12 · 14 · 18 · 24 · 26 · 32 · 40 · 44 · 48 · 64 · 80 · 96
- Radius: 999 (pills) · 18 (cards/panels) · 6 (chips)
- Elevation: no drop shadows on dark UI — depth is expressed by panel fill + 1 px border + translateY(−4px) hover lift. Keep this convention; shadows only if a light theme is added.
- Container: `max-width: 980px`, 24 px gutters.

### 3.4 Motion tokens

| Token | Value | Use |
|---|---|---|
| fast | 150 ms | button press (scale .97) |
| base | 250–300 ms | hover border/background |
| rise | 600–750 ms, `power3.out` | scroll reveals |
| arrive | 350–500 ms, `power4.out` | hero waterfall entries |
| sweep | 1.8–2 s, `power2.inOut` | gradient text sweeps |
| ambient | 7 s `sine.inOut` yoyo | hero glow breathing |

Constraints already enforced in code — keep them:
1. Animations are transform + opacity only; layout properties (`width/height/top/left`) are never tweened (the rail draws via `scaleY`).
2. Persian text is split by **word, never by character** (connected script breaks when split).
3. Everything `prefers-reduced-motion: reduce` sees is static and fully visible (JS returns early; CSS kills transitions).
4. Content is fully readable without JS: all reveal states are applied by JS, never hidden in CSS.

---

## 4. Component Library

Each component lists its states: default / hover / active / focus-visible / disabled. Implementation lives in `index.html`; extract to `components.css` when the second page appears.

### 4.1 Buttons & links (`contact a`, `.footer-links a`, `.nav-links a`)
- **Default:** pill, `--panel` fill, 1 px `--panel-line` border, 500 weight.
- **Hover:** border → accent (turquoise in header, gold in footer), 8% accent tint fill, translateY(−2px).
- **Active:** translateY(0) scale(.97) — pressed feel.
- **Focus-visible:** 2 px turquoise outline, 3 px offset (never removed).
- **Disabled (future, e.g. form submit):** 40% opacity, `cursor: not-allowed`, no hover transform.
- Links always carry an accessible name (visible text; icon-only elements would need `aria-label`).

### 4.2 Sticky nav
- Default: translucent `rgba(11,16,36,.72)` + 14 px backdrop blur, 60 px tall, hairline bottom border.
- Brand lockup left (RTL start), anchors right; anchor hover = text brightens + panel pill.
- Active-section state (future enhancement): IntersectionObserver highlights the current anchor's pill — optional, not yet implemented.

### 4.3 Stat (`stat-num` + `stat-label`)
- Number: 800 weight, 2 rem, tabular numerals (Persian digits), one accent color per stat.
- Count-up runs once (`once: true` trigger) so returning scrolls don't re-animate. Value is present in markup (`۱۰+`), so no-JS users still see the real figure.

### 4.4 Skill card (`.skill`)
- Panel + 18 px radius + 2 px top gradient hairline (turquoise→lapis→gold).
- Hover: border brightens, translateY(−4px), 300 ms. Keyboard users get the same cue via `:focus-within`.

### 4.5 Timeline item (`.ventures li`)
- Rail: track at 9% white; progress line is a turquoise→lapis→gold gradient that draws with scroll (`scrub: 0.5`), `transform-origin: top`.
- Node: 12 px ring, turquoise, 4 px soft halo.
- Row anatomy: name (800) + Latin domain (`.ltr`, lapis) + years chip (gold) → one-line description (muted) → role badge.
- Badge states: **مؤسس** = gold (owner-level signal), **مدیر محصول** = turquoise — the color encodes the founder/non-founder distinction from the résumé itself.
- Row reveal: rise-in once at 88% viewport; rows never re-animate.

### 4.6 Note / callout (`.note`)
- Panel with gold 3 px start-border (attention, not alarm). Max width 70 ch. Used for transparency statements and, later, warnings.

### 4.7 Footer CTA
- Gradient headline (same sweep mechanic as H1), subtitle, contact pills, fine print at 60% muted.
- This is the page's conversion point — it must remain above 4.5:1 and never gain decorative motion that delays the buttons.

---

## 5. Interaction Design Principles

1. **Feedback within 100 ms.** Every pointer interaction has a visible response (hover tint, press scale).
2. **One orchestrated entrance, then quiet.** The hero runs a single load choreography (name sweep → degree chip → role words → summary → contact → stats). Sections animate once on scroll; nothing loops except the ambient glow, which is bounded and below 0.2 opacity.
3. **Predictable navigation.** Anchors use native fragment jumps (works without JS); scroll-behavior is smooth unless reduced motion is set.
4. **State persistence.** No state is stored client-side yet; when a contact form or theme toggle is added, persist to `localStorage` and respect system preference as default.

---

## 6. Accessibility Checklist (WCAG 2.1 AA)

Implemented now:
- [x] Semantic landmarks: `nav`, `header`, `section[aria-labelledby]`, `aside`, `footer`
- [x] Single H1; section titles H2; card titles H3 — no skipped levels
- [x] Decorative layers (`aria-hidden="true"`): glow, rail, nodes
- [x] Visible focus (`:focus-visible` with 2 px outline + offset) on every interactive element
- [x] Reduced-motion path fully honored
- [x] Color is never the only signal — founder/PM distinction is also written in the badge text
- [x] `lang="fa"`, `dir="rtl"`, descriptive `title`/`meta description`

Required before shipping new UI:
- [ ] Contrast re-check for any new color pair (4.5:1 text, 3:1 large text/UI components)
- [ ] Touch targets ≥ 44×44 px (current pills are ~40 px tall on mobile — increase padding to 13–14 px vertical)
- [ ] Form labels (real `<label>`, not placeholders), inline validation messages tied via `aria-describedby`, `aria-live="polite"` for submission feedback
- [ ] Skip-to-content link as the first focusable element when a second page exists
- [ ] Persian digits consistent everywhere; screen readers read Persian numerals correctly, never mix Latin digits in Persian copy

---

## 7. Responsive Strategy

Mobile-first. Breakpoints:

| Range | Layout decisions |
|---|---|
| ≤ 760 px | Skills stack to 1 column; stats wrap; nav links compress (10 px padding, 0.85 rem); hero type clamps down; touch targets widen |
| 761–1024 px | 3-column skills grid holds; timeline measure stays ≤ 60 ch |
| ≥ 1025 px | Full 980 px container; generous section padding (96 px) |

Fluid typography via `clamp()` everywhere — no font-size media queries. Horizontal overflow is clipped (`overflow-x: hidden`) with glow sized in `max-width: 130vw` to prevent layout shift on narrow screens.

---

## 8. Future-Proofing & Evolution

1. **Theming.** Every color flows through `:root` tokens. A light theme is a token-swap (`data-theme="light"`), not a CSS rewrite. Contrast pairs must be re-verified per theme.
2. **Token export.** When the system is reused across projects, lift §3 into a `tokens.json` / `tokens.css` file as the single import.
3. **Component extraction.** Move §4 styles into `css/components.css` only when a second page exists; until then the single-file site is a feature (zero build, instant deploy).
4. **Case-study pages.** Timeline rows become links to `/work/<venture>`; the row's badge/domain/years anatomy is reused as the case-study header.
5. **Contact form.** Server-side handler + the states in §4.1; success = inline confirmation replacing the form (not a separate page); failure = inline error above the submit button.
6. **Performance budget.** Single HTML file + 2 CDN scripts (GSAP, ScrollTrigger) + 1 font family. No build step, no framework — resist adding one unless interactivity demands it; the current Lighthouse-friendly structure should stay under ~25 KB HTML + ~60 KB JS.
7. **Analytics (optional).** Track only anchor clicks to `#contact` — the conversion signal that matters for this product.

---

## 9. Known Gaps (tracked)

- Active-section highlighting in nav (IntersectionObserver) — not implemented.
- Touch-target height on mobile pills slightly under 44 px.
- `--lapis` small-text usage must stay ≥ 18 px semibold until lightened.
- No skip link yet (single page — needed at page two).
