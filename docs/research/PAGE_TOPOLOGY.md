# Page Topology — claudecode.digirise.ai

**Page total height:** ~14,089px (desktop @ 1440)
**Framework:** Astro
**Body font:** "Noto Sans JP", Meiryo, "Hiragino Kaku Gothic ProN", sans-serif
**Max content width:** 1200px (`--max`)

## Sections (top → bottom)

| # | Section | Selector | Notes |
|---|---|---|---|
| 1 | Sticky Nav | `nav.nav` | position:fixed top:0 z:100, white/0.92 bg + backdrop-blur(20px) saturate(1.8), height 64px |
| 2 | Hero | `section.hero` | 2-column: text left + product mockup with floating badges right |
| 3 | Logo Cloud (clients ticker) | `.clients-ticker-wrap` | "導入実績企業" + horizontally-scrolling logos |
| 4 | Stats | `section.sec` | Black pill badge → 5 numeric stats (500社+, 4万名+, 3,000名+, 150回+, 19万人) |
| 5 | Services / 2つのプログラム | `section#services` | 2 wide cards: 研修 (light) + コンサル (dark) |
| 6 | Process Flow (5-step) | section after services | 5 circular icon nodes connected by horizontal line: 現状分析 → 戦略設計 → 研修 → 業務フロー → 定着化 |
| 7 | Curriculum | section CURRICULUM | "動画研修「Claude編」5時間 / 全60本" + 3 colored category cards (orange/orange/black) + 3-column curriculum list table |
| 8 | Use Cases (12) | section USE CASES | 12 case cards in 4-column grid; alternating orange/black colored icon header + caption + 削減率 stats |
| 9 | Whitepaper CTA | dark section | Black bg, "Claude Code 企業導入の落とし穴" headline + 2 pill CTAs + whitepaper cover image |
| 10 | Seminars / 講演実績 | dark section | Hero photos (lecture_crowd_*) + "セミナー・講演一覧" carousel with arrow buttons |
| 11 | チャエンのnote | section | Title + "note.com/chaen_channel ↗" + carousel of 4 article thumbnails |
| 12 | YouTube — チャエンのAI研究所 | section YOUTUBE | Carousel of YouTube video thumbnails with duration overlay |
| 13 | Voices / 導入企業の声 | section VOICES | 3 quote cards with highlighted percentage |
| 14 | Flow / ご支援までの流れ | section FLOW | 4 numbered cards connected by dotted lines |
| 15 | Blog | section | 3 blog post cards with tags + date |
| 16 | FAQ | section | 6 expandable questions with + icon |
| 17 | Final CTA | section | "限定数社で対応" pill + "AI駆動経営、はじめませんか。" headline + 2 CTAs + share buttons |
| 18 | Footer | `footer` | Logo + nav links + "© 2026 DigiRise, Inc." |

## Layout Architecture

- Single column scroll, no sticky panels other than nav.
- Inner content width capped at 1200px (`--max`)
- Sections alternate white / `--bg2` (`#f7f7f8`) / dark (`--ink` `#0b0b0c`) backgrounds.
- Section padding is consistent (likely ~80-120px vertical).

## Z-index Layers

- Nav: 100 (fixed)
- Body content: default
- No modals/overlays observed.

## Interaction Models

- **Static:** most sections (hero, stats, services, process, curriculum, use cases, voices, flow, blog, FAQ, footer)
- **Click-driven:** FAQ accordions (+ icon expands)
- **Hover-driven:** all CTA buttons, links, cards (subtle states)
- **Auto-scroll/marquee:** clients ticker (horizontally moving logo strip)
- **Carousel (arrow-driven):** seminars, note, youtube sections

No Lenis. No Locomotive Scroll. Native browser scrolling.
