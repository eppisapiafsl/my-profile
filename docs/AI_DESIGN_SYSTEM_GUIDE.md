# AI Design System Guide

Use this guide when changing layout, color, typography, themes, or reusable visual patterns in Eduardo’s portfolio. The visual system is custom CSS for ReactLynx, guided by Lynx theming practices and Material 3 semantic color roles.

## Design goals

- Make the portfolio easy to read on a phone, tablet, and desktop.
- Keep the content and information hierarchy consistent between dark and light themes.
- Give the dark theme a neutral charcoal and yellow identity, and the light theme a warm gray and yellow identity.
- Let each theme use its own text colors, tuned for its background and contrast needs.
- Use color to communicate hierarchy and interaction, not as decoration on every element.
- Prefer clear, reusable tokens over one-off color values or per-component theme overrides.

## Portfolio page structure

- Keep a direct contact action and availability statement in the hero.
- Follow the hero with impact metrics, then selected experience and outcomes so hiring teams see evidence early.
- Continue with profile context, focus areas, open-source activity, and writing, then end with contact links.
- Keep the desktop navigation aligned with the main sections. On mobile, keep the header compact and leave the hero contact action visible.
- Use resume-backed work and outcomes for proof. Add a project showcase when there are approved case studies with enough detail to be useful.

## Where the system lives

- `src/App.css` defines design tokens, semantic aliases, type roles, components, breakpoints, and both theme palettes.
- `src/App.tsx` owns the theme control and applies either `theme-dark` or `theme-light` to the `.site-shell` ancestor.
- `src/locales/en.json` and `src/locales/es.json` provide translated labels for the theme control.
- `README.md` describes the main project files and validation commands.

## Theme and token rules

- Put shared tokens on `.site-shell`, the ancestor of all themed content. Lynx requires CSS custom properties to be mounted on an ancestor for descendants to consume them.
- Define the same semantic roles for dark and light themes, while choosing independent color values for each palette. In particular, do not force text colors to match between themes: tune each theme’s primary, secondary, and tertiary text colors against its own surfaces.
- Use `--canvas` for the page background, `--surface` for section backgrounds, `--surface-raised` for cards and popovers, and `--line` for dividers.
- Use `--text-primary`, `--text-secondary`, and `--text-tertiary` for the main, supporting, and metadata text hierarchy. Keep all readable text at or above 4.5:1 contrast against its actual background; large text may use 3:1 or higher.
- Use `--primary`, `--secondary`, `--tertiary`, and `--quaternary` for restrained text/icon accents. The quaternary role is a project extension for occasional blue accent details; it is not part of Material 3’s core accent roles.
- The dark palette pairs charcoal surfaces with a warm yellow primary accent. The light palette pairs warm gray surfaces with a deeper ochre primary so links and small accents remain legible.
- For filled controls, pair each role with its corresponding `--on-*` text color. For tinted backgrounds, use the matching `--*-container` and `--on-*-container` pair. Do not assume an accent is readable on every surface.
- Primary communicates the main active state or call to action. Secondary supports less prominent emphasis. Tertiary is a small contrasting accent. Quaternary is reserved for a second information category, such as decorative indices.
- Keep surface mapping stable across breakpoints so the same content region has the same role on phone and desktop.
- Use the existing aliases (`--ink`, `--muted`, `--quiet`, and `--accent`) only when maintaining older component styles. Prefer semantic tokens for new code.

## Typography and readability

- Use the native system sans-serif stack already in `src/App.css` so web and Lynx use platform fonts without downloading a font asset. The stack prefers SF/system UI on Apple platforms, Segoe UI on Windows, Roboto on Android, and Noto Sans where available.
- Apply the font stack directly to Lynx `<text>` elements; font declarations on ordinary ancestor views do not automatically reach Lynx text nodes.
- Keep body copy at 16px or larger with line height around 1.6–1.75. Metadata and controls should remain at least 14px; uppercase section labels may be 12px when contrast is strong.
- Use a small, consistent type hierarchy: display for the hero, heading for sections, body for paragraphs, and label for controls and metadata. Use weight and spacing to clarify hierarchy before adding more colors.
- Allow English and Spanish copy to wrap naturally. Avoid fixed heights for text-heavy cards and headings.
- Keep line lengths comfortable on desktop with the current content max-widths; keep at least 20px page gutters on narrow screens.

## Responsive layout and interaction

- Build mobile-first where possible, then add layout changes at clear width breakpoints. Existing breakpoints are 760px for stacked phone layouts and 900px for tighter tablet gutters.
- On narrow screens, stack multi-column sections, experience rows, toolkit groups, and article cards. Avoid horizontal scrolling for content.
- Keep interactive targets at least 44px high and ensure visible text does not rely on hover; hover-only tooltips need an accessible text alternative.
- Preserve keyboard and touch access to links and theme/language controls. Do not communicate state with color alone.
- Keep theme and locale controls localized and accessible by name.

## Motion and illustration

- Prefer Lynx CSS transitions and `@keyframes` for small decorative motion that must work on both web and Lynx. Reserve Three.js for graphics that need actual 3D rendering.
- Keep hero content stable and visible so visitors can scan Eduardo’s focus areas without waiting for an animation cycle. A subtle sequential emphasis on the row numbers may add motion, but must not hide or move the copy.
- Use restrained hover emphasis to support exploration. Do not hide essential details in hover-only content, particularly on mobile.
- If motion is added, keep it decorative, avoid layout-affecting properties and rapid flashing, and provide a reduced-motion state.

## When making a visual change

1. Identify the semantic token or type role the element should use.
2. Check both themes and both locales, including narrow mobile widths and expanded desktop widths.
3. Check text contrast against the actual background and paired foreground/background roles.
4. Avoid introducing a raw hex color in a component rule. Add or adjust a semantic token instead.
5. Keep content dimensions flexible so translations and larger text can wrap without clipping.
6. Run `npm run typecheck`, `npm run lint`, and `npm run build` when asked to validate the change.

## Reference principles

- Lynx custom theming: define theme values as CSS variables on an ancestor and switch the ancestor theme class so descendants update consistently.
- Material 3 color roles: use semantic primary, secondary, and tertiary roles with matching “on” colors, containers, and surface roles.
- Material 3 typography: use display, headline, title, body, and label roles to establish hierarchy across devices.
