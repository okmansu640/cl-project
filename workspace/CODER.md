<instructions>
This file will be automatically added to your context. 
It serves multiple purposes:
  1. Storing frequently used tools so you can use them without searching each time
  2. Recording the user's code style preferences (naming conventions, preferred libraries, etc.)
  3. Maintaining useful information about the codebase structure and organization
  4. Remembering tricky quirks from this codebase

When you spend time searching for certain configuration files, tricky code coupled dependencies, or other codebase information, add that to this CODER.md file so you can remember it for next time.
Keep entries sorted in DESC order (newest first) so recent knowledge stays in prompt context if the file is truncated.
</instructions>

<coder>
## Routing
- React Router v6 via BrowserRouter in `src/App.tsx`
- Home page uses the original `PageShell` + `Footer` components wrapped in a `<body>` element (preserved as-is)
- Inner pages use `src/components/layout/SharedPageLayout.tsx` (Header + SearchDrawer + MobileMenuDrawer + Footer)
- Routes: `/`, `/brand`, `/product/list`, `/size-guide`, `/crew`, `/event`, `/faq`, `/terms`, `/privacy`, `/guide`

## Font
- No local fonts — Noto Sans KR loaded from Google Fonts (weights 300–800)
- Tailwind font stack key: `font-pretendard` → maps to `"Noto Sans KR"` in `tailwind.config.js`

## Asset CDN
- All images hosted at `https://c.animaapp.com/mq38aucc9K75Xv/assets/`

## SDK
- `@animaapp/playground-react-sdk@0.10.0` installed
- `AnimaProvider` wraps app in `src/index.tsx`
- DB entities: `Product`, `ProductReview`, `Event`, `PromoPopup`, `HeroSlide`
- Pattern: always provide static fallback data when DB is empty (`isPending=false && data.length===0`)
- All data-driven sections show "로딩 중..." spinner during `isPending`

## Key files
- `src/App.tsx` — router root
- `src/components/layout/SharedPageLayout.tsx` — shared layout for inner pages
- `src/sections/Footer/index.tsx` — Footer component (used by both home and inner pages)
- `src/sections/Header/index.tsx` — fixed header
</coder>
