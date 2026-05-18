# Gully Client

React + Vite + Tailwind v4 frontend for the Gully cricket AI companion.

## Setup

```bash
npm install
npm run dev
```

The Vite dev server proxies `/api/*` to `http://localhost:8000` (the gully-server).

## Pages

- `/` — Landing page with hero, features, live match preview
- `/onboarding` — 3-step setup: language → viewing style → team
- `/live` — Full live match dashboard: score, momentum, AI insights, multilingual commentary, Ask Gully, shareable content

## API Endpoints Used

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/match/live` | Match state + insights + momentum |
| GET | `/api/insights/commentary?language=` | AI commentary in english/hindi/hinglish/genz |
| GET | `/api/insights/shareable` | WhatsApp/Twitter/Instagram content |
| POST | `/api/insights/ask` | Ask a free-form question about the match |

## Key Files

```
src/
  hooks/
    useMatch.js      — live match polling (30s interval)
    useAsk.js        — Ask Gully question handler
    useCommentary.js — multilingual commentary fetcher
    useShareable.js  — shareable content generator
  lib/
    api.js           — API utilities + language constants
  components/
    AskFreely.jsx    — AI question input + answer card
    LanguageCard.jsx — Commentary with language switcher
    ConversationCard.jsx — Share to WhatsApp/Twitter/Instagram
    MatchHeader.jsx  — Score header with momentum bars
    Navbar.jsx       — Top navigation
    HeroSection.jsx  — Landing page full section
  pages/
    Landing.jsx      — Homepage
    Onboarding.jsx   — 3-step onboarding flow
    LiveMatch.jsx    — Live match dashboard
```
