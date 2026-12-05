# SafeHer

A multilingual, mobile-first platform for **preventing gender-based violence (GBV) and raising awareness** in Ethiopia. Built for the GBV Innovation Solution Hackathon, Track 02: *Preventing GBV & Raising Awareness*.

> **Learn. Recognise. Prevent.**

SafeHer helps people learn through short lessons, real-life decision scenarios and practical challenges. It offers an AI assistant grounded in reviewed information, safely moderated topic discussions, and a verified directory of support information. Organisations such as universities, NGOs, schools and employers can partner with SafeHer for community training.

Languages: **English, Amharic (አማርኛ), Afaan Oromo**.

---

## What SafeHer is and is not

SafeHer is a **prevention and education** platform.

It is **not**:
- a case-reporting or case-management system
- an emergency service, or a replacement for counselling, legal or medical advice
- a tool for predicting or scoring real people
- a place to share personal abuse stories publicly

Anonymous does not mean untraceable. We never promise complete anonymity.

---

## Features

### P0: must work for the demo
- Home with language switcher, featured lesson, daily challenge and impact snapshot
- Learn: short micro-lessons (2-5 minutes) with a question and feedback
- Practice: interactive "What would you do?" scenario
- Challenges: daily challenge with aggregate completion counts
- Ask SafeHer: assistant answering from a small approved knowledge set, with a safe fallback
- Admin overview with seeded metrics (labelled *Demo data*)

### P1: prototype if time allows
- Community prompt cards, with posts held as `PENDING_REVIEW` until a moderator approves them
- Partner enquiry form and events page
- Support directory layout (verified entries only)
- Offline lesson pack (PWA)

### P2: roadmap (not built in the hackathon)
USSD / SMS / IVR, full local-language AI moderation, robust offline sync, organisation accounts, payments, map routing, comprehensive service verification.

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL + Prisma (v6) |
| Validation | Zod |
| Auth | JWT, staff and admin only (learners need no account) |
| AI | LLM provider behind a service adapter, answering only from approved content |

---

## Project structure

```text
safeher/
├── apps/
│   ├── web/                  # Next.js frontend
│   │   ├── src/app/          # routes: /, /learn, /practice, /assistant, /admin ...
│   │   ├── src/components/   # layout, learning, scenarios, community, assistant, dashboard
│   │   ├── src/lib/          # api-client, i18n, validation
│   │   └── public/           # icons, audio, images
│   └── api/                  # Express backend
│       ├── prisma/           # schema.prisma, migrations, seed.ts
│       └── src/
│           ├── config/       # env validation
│           ├── middleware/   # auth, roles, errors, rate limits
│           ├── modules/      # content, scenarios, challenges, assistant, community, ...
│           ├── lib/          # db client, helpers
│           ├── app.ts
│           └── server.ts
├── packages/                 # shared types (optional, if time allows)
├── docs/                     # blueprint and project documents
├── docker-compose.yml        # local PostgreSQL
├── .env.example
└── README.md
```

Each backend module follows the same layers: `routes → controller → service → Prisma`. Controllers only parse requests and return responses. Business logic lives in services.

---

## Getting started

### Prerequisites
- Node.js 20 or newer
- npm
- Docker (for PostgreSQL), or a local PostgreSQL install
- Git

### Setup

```bash
# 1. Clone
git clone https://github.com/<your-org>/safeher.git
cd safeher

# 2. Install dependencies
npm install

# 3. Create env files from the template
cp .env.example apps/api/.env
# create apps/web/.env.local with:
# NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1

# 4. Start PostgreSQL
npm run db:up

# 5. Create tables and add demo data
npm run db:migrate
npm run db:seed

# 6. Run the apps (two terminals)
npm run dev:api     # http://localhost:4000
npm run dev:web     # http://localhost:3000
```

Check the API: `GET http://localhost:4000/api/v1/health`

### Environment variables

| Variable | App | Description |
|---|---|---|
| `DATABASE_URL` | api | PostgreSQL connection string |
| `PORT` | api | API port (default 4000) |
| `WEB_ORIGIN` | api | Allowed frontend origin for CORS |
| `JWT_SECRET` | api | Secret for staff sessions |
| `LLM_API_KEY` | api | AI provider key (server-side only) |
| `NEXT_PUBLIC_API_URL` | web | Base URL of the API |

Never commit `.env` files or secrets. Keep keys on the server only.

---

## API conventions

All endpoints are prefixed with `/api/v1`.

Success:
```json
{ "success": true, "data": { }, "meta": { "language": "en" } }
```

Error:
```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Please check the submitted fields." } }
```

Validate every input with Zod. Paginate list endpoints. Protect every `/admin` endpoint with authentication and role checks on the server.

### Main endpoints

| Endpoint | Purpose | Priority |
|---|---|---|
| `GET /health` | Health check | P0 |
| `GET /home` | Featured lesson, video, challenge | P0 |
| `GET /content/paths?lang=` | Learning paths | P0 |
| `GET /content/lessons/:slug?lang=` | Translated lesson | P0 |
| `POST /lessons/:id/complete` | Record completion | P0 |
| `GET /scenarios`, `GET /scenarios/:id` | Scenarios | P0 |
| `POST /scenarios/:id/answers` | Submit choice, get feedback | P0 |
| `GET /challenges`, `POST /challenges/:id/complete` | Challenges | P0 |
| `POST /assistant/messages` | Ask SafeHer | P0 |
| `GET /admin/overview` | Dashboard metrics (admin only) | P0 |
| `GET/POST /community/...` | Prompts, posts, reports | P1 |
| `GET /services` | Verified directory | P1 |
| `GET /events`, `POST /partner-inquiries` | Events, partner form | P1 |

---

## User roles

| Role | Access |
|---|---|
| Learner / guest | Public learning content, scenarios, challenges, directory. No account needed. |
| Content editor | Create and update lessons, scenarios, knowledge sources |
| Community moderator | Review queued posts and reports |
| Partnership manager | Manage organisation enquiries and partner status |
| Administrator | Manage roles, content, directory, events, partners, dashboard |

---

## Safety and privacy rules (everyone must follow)

- Do not ask learners to disclose personal experiences, and do not reward disclosure.
- Never blame survivors. Use "survivor" or "person experiencing violence", not "victim" by default.
- Use fictional, expert-reviewed scenarios. Add content warnings with a skip option.
- New community posts are never auto-published. A human moderator approves them.
- Do not display names, phone numbers, addresses, photos or locations in public content.
- Do not store raw AI chat content by default. Do not log post bodies.
- Never invent hotlines, facilities or partnerships. Every directory listing needs a source and a `last_verified_at` date.
- Label all synthetic dashboard values **Demo data**.
- Machine translation is a draft only. Native speakers review Amharic and Afaan Oromo content before it is shown as final.
- Accessibility: semantic HTML, keyboard navigation, visible focus, readable contrast, never colour alone for status.

---

## Git workflow

- `main` is protected. Every change goes through a pull request with one review.
- Branch names: `feat/<name>`, `fix/<name>`, `docs/<name>`, `chore/<name>`
- Commit messages: `feat: add lesson page`, `fix: language switcher state`
- Keep PRs small. Pull from `main` at least every hour.
- Agree the API shape before building the screen that uses it.

---

## Team

| Role | Name | Responsibility |
|---|---|---|
| Frontend lead | _TBD_ | Layout, navigation, lesson and scenario screens, responsiveness |
| Backend lead | _TBD_ | Express routes, Prisma schema, seed data, APIs |
| AI / language lead | _TBD_ | Knowledge base, prompt rules, en/am/om review |
| Content / safeguarding lead | _TBD_ | Lessons, scenarios, content warnings, source register |
| Product / demo lead | _TBD_ | Admin dashboard, partner form, pitch, demo rehearsal |

---

## Documentation

- `docs/SafeHer_Blueprint.docx`: product, UX and technical blueprint

## Hackathon demo flow (3 minutes)

1. Home: switch language
2. Complete a short lesson
3. Complete the "What would you do?" scenario
4. Complete the daily challenge and show the count change
5. Ask SafeHer a question and show the sourced answer or fallback
6. Show a community prompt and explain the moderation hold
7. Open the admin overview (participation, partner pipeline, *Demo data*)

## License

To be decided by the team.
