# Design reference — inspired by theonlytjn.com

The visual direction for this portfolio. We borrow the *style* (dark editorial, condensed display type, gold accent, scroll-driven motion), not the site's content, logo or images.

## Palette
| Token | Value | Use |
|---|---|---|
| `--black` | `#000000` | page background |
| `--ink` | `#080808` | alternate section background |
| `--panel` | `#0e0e0e` | cards, panels |
| `--line` | `#242424` | hairline dividers |
| `--white` | `#ffffff` | headings |
| `--body` | `#d4d4d4` | paragraph text |
| `--grey` | `#8c8c8c` | labels, meta, inactive items |
| `--gold` | `#60a5fa` | the single accent: full stops after headings, eyebrows, primary buttons |
| `--gold-light` | `#e2bf7e` | gold hover |

## Typography
- **Display:** extra-condensed, all caps, tight line-height (~0.86), weights 500/700, 72–92px+ (fluid with `clamp`). Theirs is *Humane*; free equivalents are **Anton** and **Bebas Neue**, or **Big Shoulders Display** (Google Fonts).
- **Body/UI:** neo-grotesk sans, 300/400/500, 15–16px, line-height 1.6. Theirs is *Neue Montreal*; a free close match is **Inter** or **Manrope** (Google Fonts).
- **Eyebrow labels:** tiny (11–12px), uppercase, wide letter-spacing, gold, above each heading ("THE STUDIO", "SERVICES").
- **Signature detail:** every big heading ends with a **gold full stop**.

## Layout patterns
1. **Hero (scroll-pinned, ~4 screens tall):** small grayscale portrait centered, big condensed headline over it. On scroll the image grows to full-bleed and fades from grayscale to color, then cross-fades into a featured-project slider with a blurred backdrop.
2. **Intro statement:** centered huge headline + one paragraph + outlined button.
3. **Numbered list (services):** full-width rows split by hairlines: `01` index, giant condensed title (grey → white on hover), short description and thumbnails revealed on hover.
4. **Three-column feature:** gold short rule, `01 / 02 / 03` number, condensed title, text, "Find out more →" link.
5. **Project grid:** 4 tall cards edge to edge, image dimmed/desaturated, category label at top, big title + "VIEW PROJECT ↗" at bottom; image regains color and zooms slightly on hover.
6. **Testimonials:** large quote text, `02 / 05` counter, author + role, arrows.
7. **Journal cards:** image, date · tag, title.
8. **FAQ:** left column heading + CTA; right column accordion rows with `+`.
9. **Final CTA:** headline centered with floating, drifting image thumbnails behind it; gold solid button + outlined button.
10. **Footer:** big logo, "READY TO START?", link columns with grey uppercase labels.

## Chrome
- Fixed header: social icons left, round logo badge center, "Menu ☰" right.
- **Full-screen menu:** split screen; left half a dark photo with large headline, right half white panel with condensed nav links (`HOME.`, `ABOUT.`…) and contact details.
- Floating round gold "back to top" button bottom right.

## Motion
- Section reveal: fade-up, `opacity .6s` + `transform .7s cubic-bezier(0.22, 1, 0.36, 1)`, staggered children (+0.07s each).
- Gold line-draw animation on dividers.
- Hover: 0.15–0.2s color/background transitions; buttons nudge their arrow.
- Images: CSS `filter: grayscale()` + brightness transitions to color on hover/scroll.
- For our build: **GSAP + ScrollTrigger** for the pinned hero and parallax, **Lenis** for smooth scrolling (both free).
