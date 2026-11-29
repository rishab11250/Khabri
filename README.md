# Khabri

Mobile-first notice watcher for Indian exam portals, recruitment boards, scholarships, government schemes, and university notice boards. Khabri monitors official portals automatically, detects material changes, translates explanations into **English**, **Hindi (हिन्दी)**, and **Gujarati (ગુજરાતી)**, extracts closing deadlines, and delivers timely alerts without noisy spam.

---

## Key Features

- **Today Edition Feed**: Ranked Khabar cards with impact badges (`HIGH` / `MEDIUM` / `LOW`), verified source attribution (`OFFICIAL` / `REPORTED`), word-level before/after diff highlights, category & unread filters, and mark-all-read support.
- **Samjhao (EN / HI / GU)**: One-tap explanation translation into native Hindi and Gujarati with cached AI responses and interactive action checklists.
- **Change Detail & Export**: Full notice breakdown, official evidence links, source watch history, PNG card sharing, and PDF export.
- **Ask Khabri**: Grounded Q&A strictly over your watched notices with clickable source citations, watch-scope filters, and 1-tap quick prompts.
- **Deadlines & Month Calendar**: Auto-extracted and manual deadlines with countdown pills, interactive month calendar view, local notification reminders (`T-7d`, `T-2d`, `T-6h`), native device calendar export, and CSV export.
- **Discover & Multi-Channel Intake**: Browse the curated verified portal catalog, paste any official URL, scan printed circulars via camera/gallery OCR, or create a keyword search watch via SerpAPI.
- **Circles**: Create or join shared watch groups via invite code (up to 30 members) to track exams or schemes together.
- **Localized Push & IST Quiet Hours**: Immediate alerts for urgent/high-impact updates, daily IST digest bundles, and configurable quiet hours.

---

## Architecture

### System Overview

```mermaid
flowchart LR
    Mobile["React Native (Expo) App"] -->|"HTTPS + Supabase JWT"| API["Node.js + Express 5 API"]
    Mobile -->|"Auth Session"| Supabase["Supabase Auth"]
    Mobile -->|"Local Push & Calendar"| OS["Android / iOS OS"]

    API -->|"JWKS Verify"| Supabase
    API -->|"ODM"| Mongo["MongoDB Atlas"]
    API -->|"AI Router (Failover + Quota)"| Gemini["Google Gemini Keys A/B"]
    API -->|"Fallback LLM"| Groq["Groq Llama"]
    API -->|"Keyword & Portal Search"| Serp["SerpAPI"]
    API -->|"Push Tickets & Receipts"| ExpoPush["Expo Push Service"]
```

### Monitoring & Notification Pipeline

```mermaid
flowchart TD
    Cron["GitHub Actions / /internal/tick"] --> Lock["Acquire MongoDB JobLock"]
    Lock --> Due["Select Due Sources (Deadline & Follower Priority)"]
    Due --> Fetch["Fetch by Type (Listing / Page / RSS / Search)"]
    Fetch --> Diff["Compute Sentence/Listing Diff vs Snapshot"]
    Diff --> PDF["Optional PDF Circular Text Extract"]
    PDF --> Filter["Materiality Filter (Ignore Noise/Footers)"]
    Filter -->|"Material Change"| AI["AI Analysis + Rules Fallback"]
    AI --> Save["Save Change + Extract Deadlines + Checklist"]
    Save --> Dispatch{"IST Quiet Hours?"}
    Dispatch -->|"Active Window + Non-Bypass"| Digest["Queue Localized Daily Digest"]
    Dispatch -->|"Daytime or High Urgent Bypass"| Push["Send Expo Push Notification"]
```

### Mobile App Navigation

```mermaid
flowchart TD
    Root["RootLayout + AppProviders (React Query + Offline Queue Sync)"] --> Gate{"Session & Onboarding"}
    Gate -->|"Unauthenticated"| Auth["Sign In / Sign Up"]
    Gate -->|"First Run"| Onboard["Language -> Interests -> State -> Permissions"]
    Gate -->|"Ready"| Tabs["Bottom TabBar"]

    Tabs --> Today["Today Feed"]
    Tabs --> Watching["Watching (Active / Attention / Muted)"]
    Tabs --> Deadlines["Deadlines (List / Month Calendar)"]
    Tabs --> Discover["Discover (Catalog / Search / Intake)"]
    Tabs --> Me["Me (Language / Theme / Digest / Quiet Hours)"]

    Today --> Detail["Change Detail (/change/[id])"]
    Today --> Ask["Ask Khabri (/ask)"]
    Discover --> Add["Add Watch (/add/link, /add/photo, /add/result)"]
    Me --> Circles["Circles (/circles, /circles/[id], /circles/join)"]
    Me --> About["About (/about)"]
```

---

## Tech Stack & Libraries

### Mobile (`mobile/`)
| Library | Role |
|---|---|
| `expo` (`~58.0.26`) & `expo-router` (`~58.0.32`) | App runtime and file-based stack/tab routing |
| `react` (`19.3.0`) & `react-native` (`0.88.1`) | Cross-platform native UI framework |
| `@tanstack/react-query` (`^5.108.4`) | Server state caching, infinite feed pagination, and mutations |
| `zustand` (`^5.1.0`) | Persisted local settings, read state, and offline action queue |
| `@shopify/flash-list` (`~2.3.3`) | High-performance virtualized lists for feeds, watches, and deadlines |
| `react-native-reanimated` (`4.7.1`) & `react-native-gesture-handler` (`~3.3.0`) | 60fps card swipe actions, press scales, and collapsible headers |
| `i18next` (`^27.2.6`) & `react-i18next` (`^18.0.3`) | English, Hindi, and Gujarati localization |
| `@expo-google-fonts/fraunces`, `noto-sans*`, `noto-serif*` | Warm editorial serif/sans typography across Latin, Devanagari, and Gujarati |
| `react-hook-form` (`^7.92.0`) & `zod` (`^4.6.7`) | Schema-validated intake and deadline forms |
| `@supabase/supabase-js` (`^2.119.2`) & `expo-secure-store` | Authentication and encrypted token storage |
| `expo-notifications`, `expo-calendar`, `expo-contacts` | Push/local reminders, device calendar events, and Circle contact invites |
| `expo-camera`, `expo-image-picker`, `expo-share-intent` | Notice photo scanning and OS share-sheet URL intake |
| `react-native-view-shot`, `expo-print`, `expo-sharing`, `expo-file-system` | Card image capture, PDF generation, CSV export, and offline JSON cache |

### Backend (`backend/`)
| Library | Role |
|---|---|
| `express` (`^5.3.0`) | REST API framework with layered MVC routes/controllers/services |
| `mongoose` (`^9.13.0`) | MongoDB Atlas ODM, indexes, distributed job locks, and atomic quotas |
| `@google/genai` (`^3.6.1`) | Primary AI provider for change analysis, Vision OCR, Q&A, and Samjhao |
| `axios` (`^1.21.1`) | SSRF-guarded HTTP fetcher, Groq fallback client, and SerpAPI client |
| `cheerio` (`^1.2.0`), `@mozilla/readability` (`^0.6.0`), `jsdom` (`^31.0.1`) | Official portal HTML parsing and readable notice extraction |
| `pdf-parse` (`^2.4.5`) & `rss-parser` (`^3.13.0`) | PDF circular text extraction and RSS/Atom feed polling |
| `diff` (`^9.0.0`) | Sentence-level change diffing between portal snapshots |
| `robots-parser` (`^3.1.1`) | Automated `robots.txt` and crawl-delay compliance |
| `expo-server-sdk` (`^8.0.0`) | Batch Expo push notifications and delayed receipt pruning |
| `jose` (`^6.2.18`) & `@supabase/supabase-js` | Supabase JWT/JWKS verification and account deletion |
| `helmet`, `cors`, `express-rate-limit`, `multer`, `zod` | Security headers, IP rate limiting, 5MB upload bounds, and strict validation |
| `pino` & `pino-http` | Redacted structured JSON request/engine logging |
| `vitest`, `supertest`, `mongodb-memory-server` | In-memory API and engine integration test suite |

---

## Project Structure

```text
Khabri/
├── mobile/                  # Expo React Native client (Android / iOS)
│   ├── assets/              # App icon, adaptive icons, notification silhouette
│   ├── src/
│   │   ├── app/             # Expo Router screens ((tabs), (onboarding), (auth), change, circles, add, ask)
│   │   ├── components/      # Editorial UI primitives (KhabarCard, Header, Sheet, Dialog, TabBar, Kabootar)
│   │   ├── features/        # Feature modules (changes, watches, deadlines, circles, settings)
│   │   ├── hooks/           # App bootstrap, online status, reduced motion
│   │   ├── i18n/            # en.json, hi.json, gu.json
│   │   ├── lib/             # API client, push helpers, file cache, haptics
│   │   ├── store/           # Zustand stores (session, settings, offlineQueue)
│   │   └── theme/           # Warm-paper tokens, typography, motion, semantics
├── backend/                 # Node.js / Express 5 API + monitoring engine
│   ├── src/
│   │   ├── ai/              # Multi-key Gemini/Groq router, prompts, Zod schemas, cache, trust rules
│   │   ├── engine/          # Scheduler, fetchers (listing/page/rss/search), diff, PDF extract, digest, dispatcher
│   │   ├── integrations/    # SerpAPI & Expo Push clients
│   │   ├── models/          # Mongoose schemas (User, Source, Snapshot, Change, Watch, Deadline, Circle, Notification)
│   │   ├── routes/          # /v1/* and /internal/tick routes
│   │   ├── controllers/     # Thin HTTP handlers
│   │   ├── services/        # Business logic services
│   │   ├── security/        # SSRF guard & URL validation
│   │   └── validators/      # Zod request schemas
│   └── tests/               # Vitest suite (16 files, 53 tests)
├── docs/                    # Architecture, Design System, API, Conventions, Runbook, Sources
└── .github/workflows/       # CI and 15-minute scheduled tick workflow
```

---

## Local Setup & Commands

### Backend
```sh
cd backend
cp .env.example .env
pnpm install
pnpm seed        # Seed verified official catalog sources
pnpm dev         # Start API server with watch mode
pnpm test        # Run Vitest suite
```

### Mobile
```sh
cd mobile
cp .env.example .env
pnpm install
pnpm start       # Start Expo dev server
```

### Build Android Release APK (`arm64-v8a`)
```sh
cd mobile/android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a
# Output: mobile/android/app/build/outputs/apk/release/app-release.apk
```

---

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — System design, pipeline, security guardrails, and failover flows
- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) — Editorial Warm-Paper design tokens, typography, and component specs
- [`docs/api.md`](docs/api.md) — REST endpoints, auth gates, and quotas
- [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) — Code style, MVC boundaries, theming, and i18n rules
- [`docs/runbook.md`](docs/runbook.md) — Local setup, environment variables, CI, and operational playbooks
- [`docs/sources.md`](docs/sources.md) — Verified catalog portals and `robots.txt` notes
