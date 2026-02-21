# ANGELINA AI — Live Class (Feb 21, 2026)

> Enterprise AI Operating System — PRD, UI Designs, Frontend Prototype & Design Prompts

Built live during the **Future-Proof AI Automation Bootcamp** by [Dhruv Tomar (AIwithDhruv)](https://www.linkedin.com/in/aiwithdhruv/)

---

## What's Inside

```
├── 01-PRD/                        # Enterprise Product Requirements Document
│   └── Angelina_AI_System_Enterprise_PRD_v1.0.docx
│
├── 02-Design-Docs/                # Screen-by-screen design specifications
│   ├── Angelina_AI_Screen_Design_Document_v1_0.md
│   ├── DESIGN-SYSTEM.md
│   └── PRD-TECH-STACK.md
│
├── 03-Desktop-UI-Prototypes/      # Static HTML prototypes (Desktop)
│   ├── Command Center
│   ├── Activity Feed
│   ├── Dashboard
│   ├── Settings
│   ├── Memory Management
│   └── Integrations
│
├── 04-Mobile-UI-Prototypes/       # Static HTML prototypes (Android)
│   ├── Global Layout
│   ├── Chat (Home Tab)
│   ├── Activity Tab
│   ├── Dashboard Tab
│   └── Settings Tab
│
├── 05-Raw-UI-Prototypes/          # Additional raw UI prototypes
│   ├── Chat Interface
│   ├── User Dashboard
│   ├── Home Dashboard
│   └── Mobile Home
│
├── 06-Frontend-App/               # Next.js 16 + Tailwind CSS app (runnable!)
│   ├── src/app/page.tsx           # Command Center (Chat)
│   ├── src/app/dashboard/         # Analytics Dashboard
│   ├── src/app/memory/            # Memory Management
│   ├── src/app/integrations/      # MCP Tool Registry
│   └── src/app/settings/          # Settings (6 sections)
│
└── 07-Design-Prompts/             # AI prompts for generating UI designs
    ├── 01-MASTER-UI-DESIGN-PROMPT.md     # Full-page design prompts
    ├── 02-COMPONENT-DESIGN-PROMPTS.md    # Individual component prompts
    └── 03-IMAGE-GENERATION-PROMPTS.md    # Midjourney/DALL-E/Flux prompts
```

---

## Quick Start — Run the Frontend

```bash
cd 06-Frontend-App
npm install
npm run dev
```

Open **http://localhost:3000** and explore:
- `/` — Command Center (AI chat with tool execution, voice, activity feed)
- `/dashboard` — System metrics, model usage, cost tracking, task history
- `/memory` — Memory tiers, semantic search, entities, knowledge graph
- `/integrations` — MCP tool registry with 12 integrations
- `/settings` — General, AI Models, Voice, Security, Billing, API Keys

---

## Design System

| Element | Value |
|---------|-------|
| Background | `#0a0a0f` Deep Space Black |
| Surfaces | `#141418` Charcoal → `#1e1e24` Gunmetal |
| Accent | `#00c8e8` Cyan Neon (selective glow only) |
| Text | `#e0e0e8` Primary, `#9090a0` Secondary, `#606070` Muted |
| Heading Font | Orbitron |
| Body Font | Inter |
| Code Font | JetBrains Mono |
| Style | Cyberpunk Minimal / Sci-Fi OS |

---

## Tech Stack (from PRD)

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14+, Tailwind CSS, shadcn/ui |
| Backend | FastAPI (Python) |
| Agent Framework | LangGraph |
| Workflow Automation | n8n (self-hosted) |
| LLM Gateway | Multi-provider (OpenAI, Anthropic, Gemini) |
| Memory | Redis (session) + pgvector (episodic) + Neo4j (knowledge graph) |
| Voice | Deepgram ASR + ElevenLabs TTS |
| Auth | Clerk / Auth0 |

---

## Bootcamp Info

**Future-Proof AI Automation Bootcamp**
- Platform: [Euron](https://euron.one/course/future-proof-ai-automation-bootcamp)
- Start: March 8, 2026
- Schedule: Sat & Sun, 8-10 PM IST
- Duration: 3-4 months
- 18+ production projects, live interactive classes

---

## Connect

- **LinkedIn:** [AIwithDhruv](https://www.linkedin.com/in/aiwithdhruv/)
- **GitHub:** [aiagentwithdhruv](https://github.com/aiagentwithdhruv)

---

*Built live on Feb 21, 2026 — from PRD to running prototype in one session.*
