# Khabri Mobile Design System & UI Overhaul Specification

> **Design Direction:** _"Morning paper, modern app"_ — calm, editorial, trustworthy official-notice reader rooted in warm paper tones, decisive _Sindoor_ accent, script-aware typography, physical spring motion, and WCAG 2.2 accessibility.
> **Scope Constraint:** Presentation and local UI interaction overhaul inside `mobile/` only. Zero changes to `backend/`, REST API contracts, routing semantics, or i18n key meanings.

---

## 1. Core Principles

1. **The change is the hero.** What changed always visually outranks where it came from or secondary metadata.
2. **One signal per element.** Never stack competing bright colors, heavy icons, and loud badges together. Color is always paired with an icon and text label.
3. **Calm density & 4-point grid.** Strict alignment on `4, 8, 12, 16, 20, 24, 32, 40` dp spacing with `20dp` screen horizontal padding and `16dp` card padding.
4. **Every element has all states.** Default, pressed, focused, disabled, loading (skeleton), empty, error, offline, and 200% font-scale expansion.
5. **Motion explains.** Physical springs guide attention (press, sheet detents, state shifts, undo snackbars). Respects OS and app `Reduce Motion`.
6. **Script-aware (`en` / `hi` / `gu`).** Line heights, font pairs, and padding prevent clipping on Devanagari/Gujarati matras and conjuncts up to `200%` font scale on `360dp` screens.

---

## 2. Color System (`src/theme/tokens.js`)

### 2.1 Tonal Palette (Verified WCAG Ratios)

Verified against WCAG 2.1/2.2 contrast formulas (`mobile/scripts/checkContrast.mjs` in Phase 1):

- Text pairs require **`>= 4.5:1`**
- Interactive UI boundaries (`outlineStrong`) require **`>= 3.0:1`**
- `outline` (`1.52:1` Light, `1.44:1` Dark) is strictly decorative (`hairline` dividers and passive card separation) and **must never** be the sole boundary of interactive controls.

| Role                            | Light     | Dark      | Key Verified Contrasts (Light / Dark)                     |
| ------------------------------- | --------- | --------- | --------------------------------------------------------- |
| `background`                    | `#F7F4EE` | `#12100D` | Warm paper / Ink-dark base                                |
| `surface`                       | `#FFFFFF` | `#1C1915` | Card surface                                              |
| `surfaceVariant`                | `#EFEBE3` | `#26221C` | Recessed containers / diff trays                          |
| `outline` _(decorative)_        | `#D8D1C4` | `#3A352C` | `1.52:1` / `1.44:1` (hairlines only)                      |
| `outlineStrong` _(UI boundary)_ | `#8C8577` | `#8A8374` | `3.33:1` bg (`3.66:1` surf) / `5.05:1` bg (`4.65:1` surf) |
| `ink`                           | `#1B1814` | `#F3EEE4` | `16.11:1` bg (`17.69:1` surf) / `16.43:1` bg              |
| `inkMuted`                      | `#5C5649` | `#B5AD9D` | `6.64:1` bg (`7.29:1` surf) / `8.53:1` bg                 |
| `primary` (_Sindoor_)           | `#B91C3C` | `#FF9AA8` | `5.81:1` bg (`6.37:1` surf) / `9.44:1` bg                 |
| `onPrimary`                     | `#FFFFFF` | `#4A0A18` | `6.37:1` / `7.75:1` on `primary`                          |
| `primaryContainer`              | `#FCE4E7` | `#6B1428` | `5.28:1` (`primary`) / `5.95:1` (`primary`)               |
| `secondary` (_Indigo ink_)      | `#27406B` | `#AEC3F2` | `9.41:1` bg (`8.48:1` container) / `10.75:1` (`8.09:1`)   |
| `secondaryContainer`            | `#E3E9F5` | `#1E2A44` | Tonal badge & reported tag surface                        |
| `tertiary` (_Neem_)             | `#1F6B4A` | `#8ED6AE` | `5.87:1` bg (`5.46:1` container) / `11.20:1` (`8.02:1`)   |
| `tertiaryContainer`             | `#DDF1E6` | `#17332A` | Official trust & done/success surface                     |
| `warning` (_Haldi_)             | `#8A5A00` | `#F2C14E` | `5.40:1` bg (`5.28:1` container) / `11.32:1` (`8.10:1`)   |
| `warningContainer`              | `#FFF1CC` | `#3A2C0C` | Medium impact & offline banner surface                    |

### 2.2 Backward-Compatible Token Alias Layer

To keep existing screens building cleanly while migrating screen folders phase by phase, `tokens.js` retains aliased keys mapped onto the new tonal palette:

- `card -> surface`, `surfaceAlt -> surfaceVariant`, `muted -> inkMuted`
- `accent -> primary`, `onAccent -> onPrimary`, `accentSoft -> primaryContainer`
- `neel -> secondary`, `neelSoft -> secondaryContainer`
- `neem -> tertiary`, `neemSoft -> tertiaryContainer`
- `haldi -> warning`, `haldiSoft -> warningContainer`, `haldiInk -> ink` (Light) / `#12100D` (Dark on light warning tint; note light-mode offline banner uses `warningContainer` bg + `warning` text/icon for `5.28:1` contrast)
- `ruleSubtle -> outline`, `rule -> outlineStrong`
- `inkSurface -> ink` (Light) / `surfaceVariant` (Dark), `onInkSurface -> surface` (Light) / `ink` (Dark)

### 2.3 Semantic Classification Map (`src/theme/semantics.js`)

| Domain | Value        | Color Role  | Container            | Ionicons Glyph               |
| ------ | ------------ | ----------- | -------------------- | ---------------------------- |
| Impact | `HIGH`       | `primary`   | `primaryContainer`   | `alert-circle-outline`       |
| Impact | `MEDIUM`     | `warning`   | `warningContainer`   | `time-outline`               |
| Impact | `LOW`        | `inkMuted`  | `surfaceVariant`     | `information-circle-outline` |
| Trust  | `OFFICIAL`   | `tertiary`  | `tertiaryContainer`  | `shield-checkmark-outline`   |
| Trust  | `REPORTED`   | `secondary` | `secondaryContainer` | `newspaper-outline`          |
| Trust  | `UNVERIFIED` | `inkMuted`  | `surfaceVariant`     | `help-circle-outline`        |

---

## 3. Typography (`src/theme/typography.js` & `<Text>`)

### 3.1 Font Families

- **Headlines (`display`, `headlineLg`, `headline`):** `Fraunces_700Bold` / `Fraunces_600SemiBold` (English); `NotoSerifDevanagari_700Bold` (Hindi); `NotoSerifGujarati_700Bold` (Gujarati).
- **UI & Body (`title`, `bodyLg`, `body`, `label`, `caption`):** `NotoSans` (`400Regular`, `500Medium`, `700Bold`) for English; `NotoSansDevanagari` (`400Regular`, `700Bold`) for Hindi; `NotoSansGujarati` (`400Regular`, `700Bold`) for Gujarati.

### 3.2 Script-Aware Scale

Minimum size is strictly `12`. Line heights scale dynamically per active script: `en` = `1.0x` base, `gu` = `Math.ceil(base * 1.2)`, `hi` = `Math.ceil(base * 1.25)` (putting `hi` 15px body at `28dp` ≈ `1.87x`, `16px` bodyLg at `30dp` ≈ `1.88x`, exceeding UX4G `>= 1.8` Hindi body recommendation).

| Variant      | Size (sp) | Latin LH | Gujarati LH (`~1.2x`) | Hindi LH (`~1.25x`) | Weight / Font       |
| ------------ | --------- | -------- | --------------------- | ------------------- | ------------------- |
| `display`    | `32`      | `40`     | `48`                  | `50`                | Serif Bold          |
| `headlineLg` | `26`      | `34`     | `41`                  | `43`                | Serif Bold          |
| `headline`   | `22`      | `30`     | `36`                  | `38`                | Serif SemiBold      |
| `title`      | `18`      | `26`     | `32`                  | `33`                | Sans Bold           |
| `bodyLg`     | `16`      | `24`     | `29`                  | `30`                | Sans Regular        |
| `body`       | `15`      | `22`     | `27`                  | `28`                | Sans Regular        |
| `label`      | `13`      | `18`     | `22`                  | `23`                | Sans Medium/Bold    |
| `caption`    | `12`      | `16`     | `20`                  | `20`                | Sans Regular/Medium |

- **Numerals:** `tabular` prop applies `fontVariant: ['tabular-nums']` for dates, counts, remaining quotas, and countdowns.
- **Enforcement:** All screens and components use `@/components/Text` (`<Text variant="body" color="inkMuted">`), eliminating ad-hoc raw RN `<Text>` styling.

---

## 4. Layout, Radii, Elevation, Motion & Illustration

### 4.1 Spacing & Geometry

- **Spacing scale:** `{ xs: 4, sm: 8, md: 12, lg: 16, screen: 20, xl: 24, xxl: 32, xxxl: 40 }`
- **Minimum touch target:** `48 x 48` dp (even on compact icon buttons via `hitSlop` or container `minWidth: 48, minHeight: 48`).
- **Radii (with `borderCurve: 'continuous'`):**
  - `sm: 8` (small buttons/pills), `md: 12` (inputs, chips), `lg: 16` (cards), `xl: 24` (sheets/dialogs), `pill: 999`.
- **Elevation:** Flat tonal hierarchy (`background` -> `surface` + `outline` hairline -> `surfaceVariant`). Elevation shadow allowed _only_ on floating chrome (`Snackbar`, `Dialog`, sticky/floating overlays). Only skeleton shimmer uses gradient animation.

### 4.2 Motion & Haptics (`src/theme/motion.js` rebuilt cleanly in Phase 1)

- **Springs:** `snappy: { damping: 20, stiffness: 300 }` (press, toggles, chips), `gentle: { damping: 18, stiffness: 180 }` (cards, sheets, headers).
- **Durations & Easing:** `{ instant: 100, fast: 160, base: 240, slow: 360 }`, easing `Easing.bezier(0.2, 0, 0, 1)`.
- **Press feedback:** Every pressable uses UI-thread Reanimated spring scaling (`0.98`) + tonal pressed overlay.
- **Screen & List Transitions:**
  - _Installed Reanimated check:_ Expo SDK 58 bundles `react-native-reanimated@4.7.1` (`< 4.8.0`). Per §1 & §3, Shared Element Transitions are **not** used; card-to-detail uses a crisp fade-through transition (`fade_from_bottom` / 240ms fade).
  - First-load list entrance staggers only the first `8` items on mount (`delay = idx * 35ms`), never re-triggering on data refetch.
- **Reduce Motion:** Checks OS `AccessibilityInfo.isReduceMotionEnabled()` + app `reduceMotion` setting -> replaces springs & staggers with a `120ms` opacity fade.
- **Haptics (`expo-haptics`):**
  - `selectionAsync()` on tabs, chips, switches, segmented controls
  - `impactAsync(Light)` on primary CTAs & swipe threshold snap
  - `notificationAsync(Success)` on bookmark/save/done
  - `notificationAsync(Warning)` on destructive confirms
  - Gated by `hapticsEnabled` preference in `Me`.

### 4.3 Iconography & Illustrations

- **Single Icon Set:** `@expo/vector-icons/Ionicons` (`-outline` 1.5px visual stroke by default; filled variants solely for active tab icons).
- **Kabootar SVG Component (`react-native-svg`):** 5 expressive poses drawn on a unified paper-ink vector grid:
  1. `perched` (Today "caught up" / default masthead emblem)
  2. `flying` (Splash & pull-to-refresh)
  3. `sleeping` (Quiet empty inbox / Watching empty)
  4. `alert` (ErrorState & offline warning cue)
  5. `thinking` (Ask Khabri typing indicator & photo scanning)
- **Source Avatars (`<SourceAvatar />`):** Uses `expo-image` to fetch domain favicon (`https://www.google.com/s2/favicons?sz=64&domain=<host>`) when online with deterministic `monogram` fallback on a seeded tonal container (`primaryContainer` / `secondaryContainer` / `tertiaryContainer`).

---

## 5. Component Library Inventory (Phase 1 & Gallery `__gallery.jsx`)

Every component accepts `style` overrides cleanly only via composed arrays/props (never inline literals in JSX), exports JSDoc props, includes proper `accessibilityRole`/`accessibilityLabel`/`accessibilityState`, and renders in all states inside `src/app/__gallery.jsx` (`__DEV__`-gated):

1. `Text` — variants (`display`..`caption`), `color`, `tabular`, `weight`, script-aware line heights
2. `Button` — variants (`filled`, `tonal`, `outlined`, `text`, `icon`), sizes (`sm`, `md`, `lg`), loading spinner/indicator, disabled, pressed spring (`0.98`) + haptics
3. `Surface` / `Card` — tone variants (`background`, `surface`, `surfaceVariant`, `primaryContainer`, etc.), optional hairline border & pressable wrapper
4. `Chip` / `FilterChip` — selected/unselected, leading icon, count badge, `48dp` touch target
5. `ImpactBadge` & `TrustTag` — icon + text label + tonal container from `semantics.js`
6. `SourceAvatar` — favicon via `expo-image` + monogram tonal fallback (`sm: 32`, `md: 40`, `lg: 48`)
7. `ListRow` — leading slot, title/subtitle/meta, trailing slot, min `48dp` target, optional swipe left/right actions via `react-native-gesture-handler`
8. `SectionHeader` — title + optional action link
9. `Header` — large collapsible editorial header wired cleanly to animated scroll offset
10. `TabBar` — custom warm-paper bottom tab bar with animated pill indicator, haptic selection, safe-area inset handling, and `200%` font-scale wrapping safety
11. `SearchField` — icon, focus ring (`outlineStrong`), clear button (`48dp`), helper copy
12. `FormField` — label above input, `outlineStrong` border, focus/error state, helper text
13. `SegmentedControl` — sliding tonal thumb with spring animation & selection haptic
14. `SwitchRow` — labelled setting row (`minHeight: 56`), haptic toggle, `accessibilityRole="switch"`
15. `Sheet` — native Expo Router `formSheet` config helper + fallback styled sheet header/container
16. `Snackbar` — floating overlay with message, auto-dismiss timer, optional **Undo** action button
17. `Dialog` — accessible confirmation modal for destructive actions (`Sign out`, `Remove member`, `Delete deadline`)
18. `Skeleton` — Reanimated shimmer placeholder matching KhabarCard, WatchRow, and DeadlineRow shapes
19. `EmptyState` / `ErrorState` — paired with `Kabootar` poses (`sleeping`/`perched`/`alert`), explanation copy, single primary CTA
20. `OfflineBanner` — persistent warm warning bar with icon + status text (`accessibilityLiveRegion="polite"`)
21. `CountdownPill` — tabular countdown pill with urgency icon + tonal color (`primary`/`warning`/`tertiary`/`surfaceVariant`)
22. `ProgressSteps` — smooth animated multi-step bar replacing `StepBar`
23. `Kabootar` — SVG mascot supporting `perched`, `flying`, `sleeping`, `alert`, `thinking`

_Deprecations:_ Replaced progressively across Phases 2–4 and deleted in Phase 5: `NewspaperButton.jsx`, `StepBar.jsx`, old `Masthead.jsx`, and `KabootarParts.jsx`.

---

## 6. Screen-by-Screen Audit & Migration Plan

| Screen / Route                                                       | Current State (Audit Findings)                                                                                | Target Redesign & New States                                                                                                                                                                                                                                                                                                                                                                                                                   | Phase       |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| **Boot / Splash (`_layout.jsx`, `index.jsx`, `useAppBootstrap.js`)** | Native static splash hidden abruptly once `isReady=true`.                                                     | Animated `flying` Kabootar landing view overlay that smoothly cross-fades out once fonts/session hydrate.                                                                                                                                                                                                                                                                                                                                      | **Phase 2** |
| **Tab Shell (`(tabs)/_layout.jsx`)**                                 | React Navigation inline `Tabs` styles (`height: 60`, `fontSize: 12`).                                         | Custom `TabBar` component using new tokens, spring active pill, haptics, `>= 48dp` hit zones, 200% font scaling safe.                                                                                                                                                                                                                                                                                                                          | **Phase 2** |
| **Today (`(tabs)/today.jsx` + `KhabarCard`)**                        | `FlatList`, static `Masthead`, box stat tiles, non-filterable feed, no swipe gestures or skeleton.            | Collapsible `Header`, `FilterChip` bar (`All`, categories, `Unread` — client-filtered via `card.source.category` & `readChangeIds`), `FlashList` v2 with stagger on first 8 items, Lead Story `HIGH` unread hero card + compact `KhabarCard`s (`SourceAvatar` + dateline + `ImpactBadge`/`TrustTag` + Was->Now), Swipe right (mark read/share) & Swipe left (mute + `Snackbar` undo), `Skeleton` loading, `perched` Kabootar caught-up footer. | **Phase 2** |
| **Change Detail (`change/[id].jsx`)**                                | Stacked buttons, no diff word highlight, no trust explainer box, actions scroll off bottom.                   | Hero headline + `ImpactBadge` + `TrustTag`, inline highlighted Was->Now diff block, `Why it matters`, checklist `ListRow`s, collapsible **Source & Trust ("Why am I seeing this?")** card (domain, fetch timestamp, trust verdict, tappable portal URL), `SamjhaoSelector` (`SegmentedControl`), watch change history (derived from cached feed changes for the same `sourceId`), sticky bottom bar (`Share`, `Add deadline`, `Mute`).         | **Phase 2** |
| **Watching (`(tabs)/watching.jsx`)**                                 | Unsorted `FlatList` of heavy bordered `WatchCard`s with 4 buttons inline.                                     | Grouped sections (`Active`, `Needs attention`, `Muted`) via sticky/section headers, health dot + text cue, `FlashList`, swipe-to-mute/delete with `Snackbar` undo, extended FAB/thumb-zone Add Watch trigger opening Add sheet.                                                                                                                                                                                                                | **Phase 3** |
| **Discover (`(tabs)/discover.jsx`)**                                 | Plain `TextInput` search, static horizontal cards, full re-render on follow.                                  | `SearchField`, category `FilterChip` row, clipboard detected banner (`Card`), `TrendingCarousel` + `CatalogSourceRow` with `SourceAvatar`s, optimistic follow feedback + `Snackbar`, `Skeleton` + `EmptyState` (`sleeping` Kabootar).                                                                                                                                                                                                          | **Phase 3** |
| **Add Flow (`add/*`)**                                               | Separate `add/index.jsx` page + bare camera view without framing/flash.                                       | Native `formSheet` 4-door Add Hub (`Catalog`, `Link`, `Photo`, `Trending`), `add/link` preview card with `SourceAvatar` & `TrustTag`, `add/photo` framing guide overlay + `flash` toggle (`CameraView` already supports `flash`), `add/result` proposals showing editable title & confidence/trust before saving.                                                                                                                              | **Phase 3** |
| **Deadlines (`(tabs)/deadlines.jsx`)**                               | Flat chronological list + `7`-col grid without timeline grouping or swipe done.                               | `SegmentedControl` (List / Calendar), grouped sections (`Today`, `This week`, `Later`, `Past`), `CountdownPill` (icon + tabular days), swipe-to-mark-done with undo, formSheet/inline add deadline, CSV export + calendar add.                                                                                                                                                                                                                 | **Phase 4** |
| **Circles (`circles/*`)**                                            | Stacked bordered boxes without member avatar clusters or owner dialog confirms.                               | Member `SourceAvatar`/monogram row, quick copy + share + contacts invite actions, shared watches list, `Dialog` confirmation when removing a member.                                                                                                                                                                                                                                                                                           | **Phase 4** |
| **Ask Khabri (`ask.jsx`)**                                           | Basic `FlatList` with plain rounded cards and no prompt starters or thinking cue.                             | Modern message layout, clickable suggested question `Chip`s when empty, `thinking` Kabootar streaming indicator, cited change `Chip`s under replies, explicit _"Not found in your watched notices"_ state + quota indicator.                                                                                                                                                                                                                   | **Phase 4** |
| **Me & Settings (`(tabs)/me.jsx`)**                                  | Long scroll of mixed cards; lacks haptics/reduce-motion toggles and destructive dialog.                       | Profile summary card, grouped inset `Card` lists (`Appearance`: theme & language; `Notifications`: digest, quiet hours, haptics toggle, reduce motion toggle; `Privacy & data`; `About`), `Dialog` sign-out confirmation.                                                                                                                                                                                                                      | **Phase 4** |
| **Onboarding (`(onboarding)/*`) & Auth (`(auth)/*`)**                | Step progress bars + plain pressables; OS permission triggers immediately on button tap without warm framing. | Benefit-led single-idea steps, sticky bottom primary CTA in thumb zone, `"Why we ask"` calm explainer step before OS notification/location prompts; Auth keyboard-avoiding layout, inline validation, password strength meter.                                                                                                                                                                                                                 | **Phase 4** |
| **About (`about.jsx`), Offline & Error States**                      | Basic back button + static text cards.                                                                        | Consistent header, version metadata, disclaimer/privacy/source attribution cards; unified `OfflineBanner` and `ErrorState` (`alert` Kabootar + actionable retry).                                                                                                                                                                                                                                                                              | **Phase 4** |

---

## 7. Proposed Libraries (Expo SDK 58 Verification — Awaiting Approval)

Checked directly against `Khabri/mobile/node_modules/expo/bundledNativeModules.json` and Expo SDK 58 documentation:

| Package                        | SDK 58 Compatible Version                       | Purpose                                                                           | Notes                                                                                                                                                 |
| ------------------------------ | ----------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `react-native-reanimated`      | `4.7.1` _(with `react-native-worklets@0.13.0`)_ | UI-thread springs, `0.98` press scale, collapsible header, skeleton shimmer       | **Important:** SDK 58 bundles `4.7.1` (< `4.8.0`), so Shared Element Transitions will **not** be relied upon; card->detail uses a clean fade-through. |
| `react-native-worklets`        | `0.13.0`                                        | Required worklet runtime companion for Reanimated 4                               | Must match Reanimated `4.7.1`.                                                                                                                        |
| `react-native-gesture-handler` | `~3.3.0`                                        | Swipe-to-mark-read / mute / done rows & pan gestures                              | Needs `<GestureHandlerRootView>` at root `AppProviders`.                                                                                              |
| `expo-image`                   | `~58.0.18`                                      | Cached domain favicons in `SourceAvatar` with smooth transition                   | Fixed explicit width/height (`32`/`40`/`48` dp).                                                                                                      |
| `@shopify/flash-list`          | `2.3.2`                                         | High-performance virtualized lists (`Today`, `Watching`, `Discover`, `Deadlines`) | **v2 API (New Architecture):** `estimatedItemSize` is removed; automatic layout sizing is used.                                                       |
| `expo-haptics`                 | `~58.0.8`                                       | Selection, light impact, success, and warning tactile feedback                    | Re-added from SDK 58 bundled set; user-toggleable in `Me`.                                                                                            |
| `react-native-svg`             | `15.16.0`                                       | Crisp scalable vector paths for the 5 `Kabootar` poses                            | Renders cleanly across all pixel densities and light/dark palettes.                                                                                   |

- **Tab Bar Decision (`expo-router/native-tabs` vs Custom `TabBar`):** Although `expo-router@~58.0.32` promotes `expo-router/native-tabs` to stable, our design brief requires custom warm-paper background/hairline tokens, haptic triggers, expandable labels at `200%` font scale on Android, and editorial indicator motion — a custom accessible `TabBar` satisfies §4 and avoids platform styling constraints on Android Material tabs.
- **Native Rebuild Required:** Installing these native modules requires rebuilding the EAS Android/iOS development client (`eas build --profile development`).

---

## 8. Items Requiring Your Confirmation Before Implementation (Rule §11)

Per rule §11 (_"if a visual change needs a logic change, stop and ask"_):

1. **Approve library install:** Confirm approving `npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler expo-image @shopify/flash-list expo-haptics react-native-svg` for **Phase 1**.
2. **Client-only settings (`hapticsEnabled`, `reduceMotion`) in `useSettingsStore`:** Okay to add these two local boolean preferences to `settings-pref.json` + switches in `Me` (no backend sync needed)?
3. **Biometric sign-in entry point (§5.3):** `expo-local-authentication` is not currently installed and no biometric lock logic exists in `mobile/`. Confirm whether to **(A) defer biometric sign-in** cleanly (keeping scope strictly presentation-only) or **(B) install `expo-local-authentication` + add local app-lock state** in Phase 4.
4. **Card Detail Watch History (§5.5):** `GET /v1/changes/:id` returns only the single card (`backend/` cannot change). Confirm showing recent changes for the same `sourceId` derived from the user's already-fetched `['feed']` cache (shown when >= 2 changes exist for that watch).
