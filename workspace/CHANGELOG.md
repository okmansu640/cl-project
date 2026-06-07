<instructions>
## 🚨 MANDATORY: CHANGELOG TRACKING 🚨

You MUST maintain this file to track your work across messages. This is NON-NEGOTIABLE.

---

## INSTRUCTIONS

- **MAX 5 lines** per entry - be concise but informative
- **Include file paths** of key files modified or discovered
- **Note patterns/conventions** found in the codebase
- **Sort entries by date** in DESCENDING order (most recent first)
- If this file gets corrupted, messy, or unsorted -> re-create it. 
- CRITICAL: Updating this file at the END of EVERY response is MANDATORY.
- CRITICAL: Keep this file under 300 lines. You are allowed to summarize, change the format, delete entries, etc., in order to keep it under the limit.

</instructions>

<changelog>
## 2026-06-07 — 로컬 JSON fallback 시스템 구축
- `src/data/` 폴더에 5개 JSON 파일 생성: heroSlides, products, productReviews, events, promoPopups
- `src/hooks/useLocalQuery.ts` 생성: SDK 데이터 있으면 DB 우선, 없으면 JSON fallback 즉시 반환
- HeroCarousel: `useQuery` → `useLocalQuery` 교체, `isPending` 제거 (항상 데이터 즉시 표시)
- BestProductsSection, PhotoReviewSection, ProductListPage, EventPage, ProductDetailPage, MainContent: 동일 교체
- 로컬(`npm run dev`) 환경에서도 로딩 없이 모든 섹션 즉시 렌더링 보장

## 2026-06-07 — Fix YoutubeShortsSection visual alignment
- `items-end` → `items-center` on desktop+mobile flex track (active card now scales symmetrically)
- iframe `md:z-[-1]` → `md:z-10`, image wrapper gets `relative z-0` so iframe renders above thumbnail
- Fixes active center card growing asymmetrically downward and thumbnail covering video

## 2026-06-07 — Fix HeroCarousel slide jump bug
- `translateX(-${current * 100}%)` → `translateX(-${(current / slides.length) * 100}%)`
- CSS `%` in translateX is relative to the element itself, not the container
- Track width = `slides.length * 100%` so must divide by `slides.length` to get 1-slide-worth of movement

## 2026-06-07 — 메인페이지 시각적 복원 (모양 위주)
- HeroSlide: 텍스트+버튼 오버레이 복원 (position left/right/center 반응형)
- YoutubeShortsSection: 데스크탑 VISIBLE 4→3, 중앙 카드 scale-110 강조
- CategoryShortcutSection + Item: flex 균등 gap 배치, 원형 배경 컨테이너, hover scale
- BestProductsSection: 6개 전체 표시, 데스크탑 grid-cols-3
- PhotoReviewSection + InstagramSection: mx-5 padding으로 nav 버튼 밖으로 노출
- VideoProductsSection: col-span-6/6 균등 분할, ITEM_HEIGHT 고정으로 세로 스크롤 정확
- BannerCarouselSection: 외부 컨테이너에 rounded-2xl 적용

## 2026-06-07 — Create all missing pages & fix header links
- Added 6 MyPage sub-pages: MyOrdersPage, MyReturnsPage, MyCouponsPage, MyPointsPage, MyReviewsPage, MyProfilePage, MyAddressesPage
- Added FindAccountPage (/find-account) — ID 찾기 + 비밀번호 찾기 탭
- Added OrderCompletePage (/order/complete) — 주문완료 페이지
- HeaderActions: replaced `<a href>` with React Router `<Link to>` for mypage + cart; added mobile login icon
- App.tsx: registered all 9 new routes

## 2026-06-07 — Fix menu/search/hero/dots/counts
- Created `src/contexts/UIContext.tsx`: shared `menuOpen`/`searchOpen` state via React context
- MenuButton, MobileMenuDrawer + backdrop, MobileMenuHeader close btn all wired to `menuOpen`
- HeaderActions search icon + SearchDrawer close btn + backdrop wired to `searchOpen`
- HeroSlide: removed text/button overlays entirely (원본에 없음)
- PhotoReview/Instagram/YouTube dots: changed from `items.map` → `Array.from({length: pages})` — correct page count
- BestProductsSection: `slice(0,4)` to show 4 products matching original desktop layout

## 2026-06-07 — Fix 5 slider issues (targeted)
- AnnouncementBar: replaced static `translateX` with CSS marquee `animate-marquee` keyframe (tailwind.config.js)
- HeroCarousel: removed forced `h-[400px] md:h-[433px]` → natural image height; buttons enlarged to `h-9 w-9`
- HeroSlide text/button: fixed transition (always `transition-all duration-700`, vary opacity/transform by isActive)
- All slider nav buttons: unified to `h-9 w-9` rounded-full across PhotoReview, Instagram, Banner, Shorts
- YoutubeShortsSection: VISIBLE_DESKTOP 3→4, active card is center of window (index current+1), scale-105 highlight

## 2026-06-07 — Fix slider card widths (design restore)
- ReviewCard, BannerSlide, InstagramPost, ShortsCard, CompactProductCard: changed hardcoded `w-[Npx]` → `w-full mr-0`
- Cards were conflicting with carousel wrapper `w-1/4` / `w-1/2` / `w-full` percentage widths
- No logic changes — only width/margin overrides fixed

## 2026-06-07 — Activate all sliders & animations
- Created `src/hooks/useCarousel.ts`: reusable hook with autoplay, prev/next, go, loop support
- HeroCarousel: CSS transform sliding + per-slide text fade-in/translate-Y animation on active slide
- PhotoReviewSection, InstagramSection: 4-up desktop / 2-up mobile sliding carousel with dots + nav buttons
- YoutubeShortsSection: 3-up desktop / 2-up mobile slider; active center card shows iframe embed
- BannerCarouselSection: single full-width slide track with dots and dimmed prev button at start
- PromoPopup: slide track with dots + nav; VideoProductsSection: desktop vertical scroll + mobile horizontal slider

## 2026-06-07 — Anima Playground SDK integration (database)
- Installed `@animaapp/playground-react-sdk@0.10.0`; wrapped app with `AnimaProvider` in `src/index.tsx`
- `HeroCarousel`: fetches `HeroSlide` from DB via `useQuery`, 12-slide static fallback preserved
- `BestProductsSection` + `ProductListPage`: fetch `Product` from DB (`reviewCount desc` for best, all for list), static fallback
- `PhotoReviewSection`: fetches `ProductReview` (date desc, limit 8), static fallback
- `ProductDetailPage`: fetches single `Product` by ID; new `ProductReviewTab` sub-component queries `ProductReview` from DB
- `PromoPopup`: accepts optional `popupData` prop from `MainContent` which queries `PromoPopup` entity; static fallback slides unchanged
- `EventPage`: fetches `Event` (date desc) from DB, static fallback; all pages show "로딩 중..." during `isPending`

## 2026-06-07 — Popup fix + Product detail page
- Fixed `PromoPopup` close: added `onClose` prop, converted divs to `<button>` with `onClick`
- Added "오늘 하루 열지 않기" using `localStorage` (hides for 24h)
- `MainContent.tsx`: added `useState`/`useEffect` to control popup visibility, checks localStorage on mount
- Created `src/pages/ProductDetailPage.tsx`: image, color/size/qty selectors, buy CTA, tabbed detail/review/QnA/delivery sections
- Wired `/product/detail/:id` route in `App.tsx`; updated all 6 `detailHref: "#"` in `ProductListPage.tsx` to real paths

## 2026-06-07 — Linked pages
- Set up React Router (BrowserRouter + Routes) in `src/App.tsx`; home route preserved, 9 new routes added
- Created `src/components/layout/SharedPageLayout.tsx` (Header + Footer wrapper for inner pages)
- Created pages: `BrandPage`, `ProductListPage`, `SizeGuidePage`, `CrewPage`, `EventPage`, `FAQPage`, `TermsPage`, `PrivacyPage`, `GuidePage` under `src/pages/`
- Updated footer links and mobile menu links to SPA routes
- Routes: `/brand`, `/product/list`, `/size-guide`, `/crew`, `/event`, `/faq`, `/terms`, `/privacy`, `/guide`
## 2026-06-07 — Popup fix + Product detail page
- Fixed `PromoPopup` close: added `onClose` prop, converted divs to `<button>` with `onClick`
- Added "오늘 하루 열지 않기" using `localStorage` (hides for 24h)
- `MainContent.tsx`: added `useState`/`useEffect` to control popup visibility, checks localStorage on mount
- Created `src/pages/ProductDetailPage.tsx`: image, color/size/qty selectors, buy CTA, tabbed detail/review/QnA/delivery sections
- Wired `/product/detail/:id` route in `App.tsx`; updated all 6 `detailHref: "#"` in `ProductListPage.tsx` to real paths

## 2026-06-07 — Linked pages
- Set up React Router (BrowserRouter + Routes) in `src/App.tsx`; home route preserved, 9 new routes added
- Created `src/components/layout/SharedPageLayout.tsx` (Header + Footer wrapper for inner pages)
- Created pages: `BrandPage`, `ProductListPage`, `SizeGuidePage`, `CrewPage`, `EventPage`, `FAQPage`, `TermsPage`, `PrivacyPage`, `GuidePage` under `src/pages/`
- Updated footer links (`FooterLinksAndCompany.tsx`) and mobile menu links (`MobileMenuLinks.tsx`) to point to new SPA routes
- Routes: `/brand`, `/product/list`, `/size-guide`, `/crew`, `/event`, `/faq`, `/terms`, `/privacy`, `/guide`

## 2026-06-07 — Font swap
- Replaced all 6 restricted Pretendard @font-face blocks with Google Fonts Noto Sans KR
- Updated `tailwind.css`, `tailwind.config.js`, `index.html`
</changelog>
