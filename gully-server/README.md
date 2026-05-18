# 🏏 Gully Server

AI-powered IPL cricket companion backend.

---

## Quick Start

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your keys (see below)
npm run dev
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | ✅ Yes | Google AI Studio key — get at https://aistudio.google.com/app/apikey |
| `RAPID_API_KEY` | Optional | Cricbuzz RapidAPI key — without it, mock data is used |
| `PORT` | No | Server port (default: 8000) |
| `POLL_INTERVAL_MS` | No | How often to fetch live data in ms (default: 30000) |
| `USE_MOCK_DATA` | No | Force mock data even with API key (default: false) |

---

## Fix: Gemini 404 Error

If you see:
```
[GoogleGenerativeAI Error]: models/gemini-1.5-pro is not found for API version v1beta
```

**Root cause:** The model string `gemini-1.5-pro` is not available on the free v1beta endpoint.

**Fix (already applied in this codebase):** Use `gemini-1.5-flash` instead. It's faster, free-tier compatible, and perfect for real-time use cases.

---

## Fix: Cricbuzz 404 on Scorecard

If you see `Request failed with status code 404` on the scorecard fetch:

**Root cause:** The endpoint `/mcenter/v1/{matchId}/hscard` does not exist.

**Fix (already applied):** Use `/mcenter/v1/{matchId}/scorecard` instead.

---

## API Endpoints

### Match Data
| Method | Path | Description |
|---|---|---|
| GET | `/api/match/live` | Full match state + AI insights + momentum |
| GET | `/api/match/momentum` | Momentum scores only |
| GET | `/api/match/status` | Data layer health check |

### AI Insights
| Method | Path | Description |
|---|---|---|
| GET | `/api/insights` | Cached insights (fast) |
| GET | `/api/insights/fresh` | Force Gemini refresh |
| GET | `/api/insights/commentary?language=english` | Commentary in english/hindi/hinglish/genz |
| GET | `/api/insights/story` | Story of the match |
| GET | `/api/insights/shareable` | WhatsApp/Instagram/Twitter content |
| POST | `/api/insights/ask` | Ask Gully anything (`{ "question": "..." }`) |

### Health
| Method | Path | Description |
|---|---|---|
| GET | `/health` | Server health ping |

---

## Example Responses

### GET /api/match/live
```json
{
  "success": true,
  "data": {
    "match": {
      "team1": "Royal Challengers Bengaluru",
      "team2": "Mumbai Indians",
      "score": "174/4",
      "overs": "18.2",
      "batsman": "Virat Kohli",
      "batsmanRuns": 84
    },
    "insights": {
      "whatHappened": "Kohli just launched one over extra cover — pure muscle memory.",
      "whyItMatters": "RCB need 14 off 10 now. This boundary swings it back their way.",
      "heroMoment": "Kohli is LOCKED IN. 84 off 52 at this stage is iconic.",
      "crowdMood": "Chinnaswamy is absolutely deafening right now.",
      "beginnerTip": "A 'boundary' means the ball reaches the edge of the field — 4 runs automatically!"
    },
    "momentum": {
      "excitementScore": 87,
      "pressureLevel": 72,
      "moodLabel": "🔥 Electric"
    }
  },
  "meta": {
    "usingMockData": false,
    "lastUpdated": "2026-05-19T12:00:00.000Z"
  }
}
```

### POST /api/insights/ask
**Request:** `{ "question": "Why is everyone cheering?" }`
```json
{
  "success": true,
  "data": {
    "question": "Why is everyone cheering?",
    "answer": "Kohli just hit a massive six! That's when the ball flies over the boundary for 6 runs automatically — no running needed. At this stage of the chase, it changes everything."
  }
}
```

---

## Debugging Tips

1. **Gemini 404:** Check model name — must be `gemini-1.5-flash`, not `gemini-1.5-pro`
2. **Cricket 404:** Scorecard endpoint is `/scorecard` not `/hscard`
3. **Cricket 429:** Quota exceeded — server auto-switches to mock data. Wait for monthly reset or upgrade plan
4. **No insights:** Insights generate async — wait one poll cycle (~30s) after startup
5. **Mock data showing:** Either no `RAPID_API_KEY` set, or `USE_MOCK_DATA=true`, or API quota exhausted
