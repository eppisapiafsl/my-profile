# AI Content and Localization Guide

Use this guide when adding or revising portfolio copy, translations, or locale behavior.

## Supported languages

- The site supports English (`en`) and Spanish (`es`). English is the default.
- The language control in the header switches the complete page between locales.
- Translation content lives in `src/locales/en.json` and `src/locales/es.json`. Add or revise each user-visible string in both catalogs.
- `src/localization/i18n.ts` initializes i18next with statically imported resources. Use `i18n.t()` for text and `i18n.changeLanguage()` when changing locales; keep React state in sync so the view rerenders.
- Keep `compatibilityJSON: 'v3'` in the i18next configuration. Lynx does not currently provide `Intl.PluralRules`, which i18next v24 requires.
- Keep user-facing strings out of JSX. This includes headings, labels, status text, accessible names, tooltip copy, and empty or error states.
- Keep the English and Spanish catalog shapes aligned. If a key or entry is added in one locale, add it in the other in the same change.
- Use clear, neutral Latin American Spanish. Translate for meaning and natural professional usage rather than word for word.
- Preserve product names and common technical terms such as React Native, TypeScript, CI/CD, GitHub, pull request, and Mobile Operations when translating them would make the meaning less clear.
- Format numeric values with the active locale. Do not translate usernames, URLs, company names, or technology names.

## Eduardo’s positioning

- Present Eduardo as a software engineer with broad product engineering experience across mobile, frontend, and backend.
- Mobile Operations (Mobile Ops), mobile platform engineering, release engineering, and developer experience are his primary specialties.
- Do not frame him as tied to one framework, one platform, or mobile-only roles. He enjoys solving product and systems problems across the full stack.
- Keep Mobile Ops prominent while making his range across mobile, frontend, and backend explicit.

## Voice and writing style

- Write in a technical, professional, direct voice. Prefer precise descriptions of architecture, systems, delivery, reliability, and outcomes.
- Use active verbs and state ownership accurately. In English, prefer “drive” or “drove” for initiatives he led. In Spanish, use natural equivalents such as “lideré,” “impulsé,” “diseñé,” or “desarrollé,” according to the work described.
- Avoid “help” and vague claims such as “worked on” when the resume supports a clearer statement of ownership.
- Keep sentences concise and avoid inflated language, unsupported claims, and generic self-praise.
- Preserve the scope and wording of approved metrics. Do not infer additional outcomes or combine figures in a way that changes their meaning.
- Keep article ideas labeled as planned or in progress until Eduardo publishes them.
- Make the portfolio’s contact goal visible near the start of the page. Keep email, phone, and LinkedIn contact details easy to reach.
- State availability accurately: Eduardo is seeking a long-term position and is also open to independent contractor projects.

## Before changing copy

1. Find the corresponding key in both locale JSON files.
2. Revise both versions and keep the same factual scope.
3. Check desktop and mobile layouts for longer Spanish strings.
4. Check accessible labels and tooltip text in both languages.
5. Run the project’s TypeScript check, lint, and production build when asked to validate changes.
