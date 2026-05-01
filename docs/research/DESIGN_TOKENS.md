# Design Tokens — claudecode.digirise.ai

## Colors (CSS custom props on `:root`)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#fff` | Primary background |
| `--bg2` | `#f7f7f8` | Section alt background |
| `--bg3` | `#fafaf9` | Card background |
| `--ink` | `#0b0b0c` | Primary text |
| `--ink2` | `#1a1a1d` | Secondary text |
| `--deep` | `#0e0e10` | Dark section bg |
| `--deep2` | `#1a1a1d` | Dark card bg |
| `--muted` | `#6b6b70` | Muted text |
| `--muted2` | `#98989e` | More muted |
| `--border` | `#eaeaea` | Light borders |
| `--border2` | `#d4d4d8` | Stronger borders |
| `--accent` | `#d4622a` | Brand orange (primary) |
| `--accent2` | `#b8451a` | Darker accent (hover/2nd) |
| `--accent-light` | `#e8844e` | Lighter accent |
| `--accent-soft` | `#fef2e9` | Pill/chip background |
| `--claude` | `#d77b54` | Claude-themed orange |

## Layout

- `--max`: `1200px` — content max width

## Radii

- `--radius`: `14px` — default
- `--radius-lg`: `20px` — large cards / hero buttons

## Shadows

- `--shadow-sm`: `0 1px 2px rgba(0,0,0,.04), 0 1px 3px rgba(0,0,0,.06)`
- `--shadow-md`: `0 4px 12px rgba(0,0,0,.05), 0 2px 4px rgba(0,0,0,.04)`
- `--shadow-lg`: `0 20px 50px -12px rgba(0,0,0,.08), 0 8px 20px -8px rgba(0,0,0,.06)`
- `--shadow-glow`: `0 20px 60px -15px rgba(212,98,42,.35)` (orange glow on primary CTA)

## Typography

- **Family:** `"Noto Sans JP", Meiryo, "Hiragino Kaku Gothic ProN", sans-serif`
- Body: 16px / line-height normal / weight 400, color #0b0b0c
- Weights observed: 400, 500, 600, 700, 800, 900 (likely uses 400/500/700/900)
- Hero h1 is very large and bold (~64-72px black weight)
- Section h2 also huge (~48-56px bold/black)

## Backdrop / Effects

- Nav: `backdrop-filter: blur(20px) saturate(1.8)`
- Glassmorphism on sticky nav with rgba(255,255,255,0.92) bg
