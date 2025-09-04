# konenas-template

A lean template for building Expo apps. It ships with a minimal, opinionated setup for theming, navigation (Expo Router), and a few reusable UI utilities.

## What this template provides
- File-based routing with Expo Router (`app/` with `_layout.tsx`, `index.tsx`, `+not-found.tsx`).
- Theme system wired up end-to-end:
  - `constants/Colors.ts` — light/dark palettes.
  - `hooks/useThemeColor.ts` — selects theme colors, with per-call overrides.
  - `components/ThemedText.tsx` — text variants that adapt to theme.
  - `components/ThemedView.tsx` — background-aware view.
- Cross‑platform icon component:
  - `components/ui/IconSymbol.tsx` — iOS uses SF Symbols; Android/Web map to Material Icons with safe fallbacks.
- Handy UI utilities:
  - `components/Collapsible.tsx` — simple collapsible section.
  - `components/ParallaxScrollView.tsx` — parallax header + scroll content.
  - `components/ExternalLink.tsx` — opens links in in‑app browser on native.
  - `components/HapticTab.tsx` — tab button with light haptic feedback on iOS.
- TypeScript strict mode and `@/*` path alias.

## Notes
- Icons: If you use new SF Symbols, consider extending the mapping in `IconSymbol.tsx` for Android/Web.
- Routing: Add new screens under `app/`. Configure screen options in `_layout.tsx` if needed.
- Theming: Prefer `ThemedText`/`ThemedView` over raw `Text`/`View` for consistent color handling.
