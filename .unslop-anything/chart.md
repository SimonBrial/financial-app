# Chart

Stack: Expo SDK 58, React Native 0.88, Expo Router 58, NativeWind, Zustand, Reanimated, Skia, Lucide
Platforms: iOS, Android
Visits: on

## Top tasks
1. Check bank balances, exchange rates (BCV/DolarApi), and spending summaries (`Home`).
2. Record, inspect, and categorize income and expense transactions (`Transactions`, `/transaction/form`).
3. Create and track progress on personal savings goals (`Goals`).
4. Sign in securely and configure theme/preferences (`Login`, `PIN`, `Settings`).

## Users and context
Personal finance mobile users tracking multi-currency balances and daily expenses on the go, one-handed, in both light and dark modes.

## Brand
- Color: Primary `#006DFF` (dark) / `#0056D2` (light), Complete `#17C964`, In Progress `#f59e0b` (goal cards) / `#FFBF00` (global), New `#6D0DD3`, Danger `#F31260`, Base `#09090b` (dark) / `#E5E8EF` (light) — defined in `src/context/theme-provider.tsx` and `DESIGN.md`.
- Type: `Inter` (Variable Font, official typography per `DESIGN.md`), used across headings, brand wordmark (`logo.tsx`), and PIN entry (`pin-screen.tsx`).
- Keep: Modern fintech/neobank look with high-contrast cards, floating capsule tab bar (`CustomTabBar`), and subtle purple (`#6D0DD3`) / blue (`#006DFF`) brand accents (`BackgroundShapeLayout`, `New` goals).
- Style: none

## Accepted
- default-font: `Inter` is the official brand typeface specified in `DESIGN.md` (decided 2026-12-29).
- slop-gradient: Purple (`#6D0DD3`) and blue (`#006DFF`) brand gradients in `BackgroundShapeLayout` and `New` goal cards are intentional brand identity (decided 2026-12-29).
- drawer-nav: `name="menu"` in `src/app/transaction/[id].tsx` triggers a transaction actions bottom sheet, not a navigation drawer (decided 2026-12-29).

## Off limits
- None currently.
