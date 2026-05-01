# Behaviors — claudecode.digirise.ai

## Sticky Navigation

- `nav.nav` is `position: fixed; top: 0; z-index: 100; height: 64px`
- Always-visible glass effect: `backdrop-filter: blur(20px) saturate(1.8)`, `bg: rgba(255,255,255,0.92)`, border-bottom 1px `#eaeaea`
- The `.scrolled` class is applied at all times (via JS on mount). Scrolled and unscrolled visual states are identical → treat as a single sticky bar.
- `transition: 0.3s` on background/shadow.

## Marquee — Logo Cloud / Clients Ticker

- `.clients-ticker-wrap` contains a horizontally moving infinite logo strip.
- Likely CSS keyframes `@keyframes ticker { from{translateX(0)} to{translateX(-50%)} }` driving an animation on a doubled list.
- No user interaction; purely decorative auto-scroll.

## Carousels (Seminars / Note / YouTube)

- Each has visible `←` and `→` arrow buttons in the top right.
- Click-driven horizontal scroll (likely `scroll-behavior: smooth` with JS scrollLeft update).
- Cards overflow horizontally, show partial card edge as affordance for "more".

## FAQ

- Each row has a `+` icon on the right.
- Click toggles the answer panel (default-collapsed accordion).
- Plain CSS height/opacity transition on expansion.

## Hover States

- Primary CTA (`資料請求・お問い合わせ →`):
  - Default: orange `#d4622a` (or pill black for nav variant)
  - Hover: slight scale or shadow glow (`--shadow-glow`)
- Cards: subtle lift on hover (shadow-md → shadow-lg)
- Links in nav: orange tint on hover

## Use Cases — colored card icon headers

- 12 cards in a 4-column grid
- Icon-area background alternates: orange (`--accent`) / black (`--deep`)
- Each card shows: number (01-12) → title → description → 削減率% pill + before→after time

## Animations

No scroll-triggered animations observed (no fade-up, no parallax, no animation-timeline). Page renders all sections statically. Only animation: marquee on logo ticker, opacity/transform transitions on hover.

## Responsive

- Desktop ≥ 1024px: multi-column layouts (2 cards for services, 4 cols for use cases, 5 nodes inline for process flow)
- Tablet 768-1023: typical 2-col fallback for grids
- Mobile < 768px: single-column stack, hero image moves below text

## No External Effects Libraries

- No Lenis (`window.Lenis` undefined, no `.lenis` class)
- No Locomotive Scroll
- Native browser scroll only
