# Angelina AI — Master UI Design Prompt

> Use this prompt with Claude, GPT-4, or any AI to generate pixel-perfect UI designs for Angelina AI.

---

## System Prompt (Copy this first)

```
You are a senior UI/UX designer specializing in futuristic, cyberpunk-minimal interfaces. You design premium, dark-mode-first web applications that look like a sleek sci-fi operating system. Your designs are production-ready, using Tailwind CSS + Next.js conventions.
```

---

## Prompt 1: Complete Command Center (Chat Interface)

```
Design a full-screen AI chat interface called "Angelina AI — Command Center" with these exact specifications:

LAYOUT:
- Fixed header (h-16): Logo "ANGELINA" in Orbitron font with metallic chrome gradient, nav links (Command Center, Dashboard, Memory, Integrations, Settings), notification bell, green "Connected" dot, user avatar
- Main area splits into: Chat (flex-1) + Activity Panel sidebar (w-80, right side)
- Bottom input bar with gradient fade from background

COLOR SYSTEM (use exact hex):
- Background: #0a0a0f (Deep Space Black)
- Cards/Surfaces: #141418 (Charcoal)
- Panels: #1e1e24 (Gunmetal)
- Borders: #2a2a32 (Steel Dark)
- Primary accent: #00c8e8 (Cyan Neon) — use SELECTIVELY on edges/glows only
- Text primary: #e0e0e8
- Text secondary: #9090a0
- Text muted: #606070
- Success: #00e88c | Warning: #e8a800 | Error: #e84040

CHAT MESSAGES:
- AI messages: charcoal bg, steel-dark border, rounded-2xl rounded-tl-sm, cyan avatar with gem icon
- User messages: gradient bg (gunmetal to charcoal), cyan border glow, rounded-2xl rounded-tr-sm
- Show tool execution cards inside AI messages with status dots (green=done, yellow=pending)
- Include "Approve/Reject" buttons for high-risk actions
- Typing indicator with bouncing cyan dots

VOICE BUTTON:
- Large circular mic button (w-14 h-14) with cyan glow border
- Voice wave animation bars when active

QUICK ACTIONS:
- Horizontal pill buttons below input: Check Email, Tasks, Calendar, Costs, Analytics, Documents

ACTIVITY SIDEBAR:
- Activity feed cards with colored gradient icons (cyan, green, yellow, purple, red)
- Quick Stats section: Tasks Today (progress bar), Unread Messages, API Cost Today

STYLE: Cyberpunk minimal, selective cyan glow, chrome/silver text gradients, glass-panel aesthetic.
Fonts: Orbitron (headings), Inter (body), JetBrains Mono (code/numbers).
```

---

## Prompt 2: Dashboard (Analytics & Monitoring)

```
Design the "Angelina AI — Dashboard" page for monitoring AI system performance:

HEADER: Same as Command Center (shared layout)

STAT CARDS ROW (6 cards, grid-cols-6):
- Daily Active Users: 24 (+12%)
- Tasks Completed: 156 (+8%)
- Memory Recall: 92% (+3%)
- Avg Latency: 1.2s (-15%)
- API Cost Today: $3.42 (+$0.80)
- Tool Calls: 89 (+22%)
Each card: charcoal bg, icon in gunmetal box, green/red change badge

3-COLUMN GRID:
Column 1 — Model Usage:
- Table: model name, category (Triage/Standard/Complex), call count, cost
- Models: GPT-4o-mini, Claude Sonnet 4.6, GPT-4o, Claude Opus 4.6, Gemini Flash, text-embedding-3-small

Column 2 — Cost Breakdown:
- Large centered total: "$3.42" in metallic gradient
- Breakdown bars: LLM API (70%), Embeddings (12%), Tool Execution (10%), Voice (5%), Storage (3%)
- Cyan gradient progress bars with glow

Column 3 — System Health:
- Service list with status dots: LLM Gateway, MCP Registry, Memory Pipeline, Voice Pipeline, Task Engine, Vector DB
- Green dots for operational, yellow for degraded
- Latency in JetBrains Mono

RECENT TASKS TABLE:
- Columns: Task name, Status (badge), Tools Used (pill tags), Duration, Cost
- Status colors: completed=green, executing=cyan, pending_approval=yellow, failed=red

Same color system and fonts as Command Center.
```

---

## Prompt 3: Memory Management

```
Design the "Angelina AI — Memory Management" page:

MEMORY TIERS (4 cards, grid-cols-4):
- Session Memory: Redis, 124 entries, 2.4 MB, Session + 30min
- Episodic Memory: pgvector, 3,847 entries, 156 MB, Indefinite
- Knowledge Graph: Neo4j, 892 nodes, 45 MB, Indefinite
- Event Log: Postgres, 12,456 entries, 89 MB, 90 days
Each with green status dot, JetBrains Mono for technical values

SEMANTIC SEARCH BAR:
- Full-width input with search icon, placeholder "Semantic search across all memory tiers..."

TAB SWITCHER: Memories | Entities | Graph

MEMORIES TAB:
- Cards showing memory content, type badge (Preference=purple, Event=cyan, Task=yellow, Alert=red, Pattern=green), timestamp, relevance score (percentage)

ENTITIES TAB:
- Cards (grid-cols-3): entity name, type, connection count in a badge, tags as pills, last seen timestamp

GRAPH TAB:
- Placeholder card with 3D graph icon, "Knowledge Graph Viewer" heading, "892 nodes, 2,340 edges" description, "Launch Graph Explorer" button

Same design system: #0a0a0f bg, #141418 cards, #00c8e8 accent, Orbitron headings.
```

---

## Prompt 4: Integrations / MCP Tool Registry

```
Design the "Angelina AI — Integrations" page showing MCP tool connections:

STATS ROW (4 cards): Connected (8), Available (4), Total API Calls (973), Connector Types (3)

FILTER TABS: All | Connected (8) | Disconnected (4)

INTEGRATION CARDS (grid-cols-3):
Connected tools: Gmail, Google Calendar, ClickUp, HubSpot CRM, Google Docs, Google Drive, Web Browser, n8n Workflows
Disconnected: Notion, Slack, Salesforce, Asana

Each card shows:
- Tool name + green/grey status dot
- Category label (Email, Calendar, CRM, etc.)
- Risk tier badge (low=green, medium=yellow, high=red)
- Description text
- Footer: connector type, call count, last used
- Button: "Manage" (connected) or "Connect" (disconnected)

"Add Integration" button with + icon in header (cyan bg)

Same cyberpunk minimal design system.
```

---

## Prompt 5: Settings

```
Design the "Angelina AI — Settings" page with sidebar navigation:

LEFT SIDEBAR (w-64):
- Section links with icons: General, AI Models, Voice & Avatar, Security, Billing, API Keys
- Active state: cyan left border, gunmetal bg

GENERAL SECTION:
- Profile fields: Display Name, Email, Timezone
- Product Mode selector (3 cards): Personal (active), Business, Public
- Preference toggles: Auto-execute low-risk, Voice auto-response, Proactive suggestions, Sound notifications

AI MODELS SECTION:
- Model routing cards: Triage (GPT-4o-mini), Standard (Claude Sonnet 4.6), Complex (Claude Opus 4.6), Code (Sonnet), Embeddings
- Each with dropdown selector, cost/1K tokens, description
- Cost Controls: Daily budget slider ($5), Semantic Caching toggle, Context Compression toggle

BILLING SECTION:
- 4 pricing plan cards (grid-cols-2): Starter $29-49, Pro $79-149 (Current), Agency $249-499, Enterprise $2,000+
- Feature lists with green checkmarks
- Active plan highlighted with cyan border + glow

API KEYS SECTION:
- Active keys list with name, masked key (JetBrains Mono), created date, last used
- Generate New Key button, Revoke button
- API Endpoints reference: method badges (POST=cyan, GET=green, WS=purple), path, description

Same design system throughout.
```

---

## Prompt 6: Voice & Avatar Interface (Bonus)

```
Design a "Voice Mode" overlay for Angelina AI:

FULL-SCREEN OVERLAY:
- Dark backdrop with subtle radial gradient from center
- Central avatar: Large circular (w-32 h-32) with animated cyan glow ring (pulse animation)
- Angelina gem icon in center with gradient

VOICE VISUALIZATION:
- 16-bar audio equalizer below avatar, bars animate with voice
- Bars use cyan-to-teal gradient, rounded tops
- "Listening..." or "Speaking..." label below bars

CONTROLS:
- Large mic button (w-20 h-20) at bottom center with pulse glow when active
- Mute button and End Call button flanking the mic
- Transcript text appearing below in real-time (semi-transparent charcoal box)

MINIMAL HUD:
- Top-left: "VOICE MODE" in Orbitron
- Top-right: duration timer in JetBrains Mono, model name badge
- Bottom: "Press ESC to exit" in muted text

Colors: Same cyberpunk palette. Heavy use of glow effects here since it's the voice focus mode.
```

---

## Color Quick Reference

| Color | Hex | CSS Variable |
|-------|-----|-------------|
| Deep Space | #0a0a0f | `--color-deep-space` |
| Charcoal | #141418 | `--color-charcoal` |
| Gunmetal | #1e1e24 | `--color-gunmetal` |
| Steel Dark | #2a2a32 | `--color-steel-dark` |
| Steel Mid | #3a3a44 | `--color-steel-mid` |
| Steel Light | #4a4a56 | `--color-steel-light` |
| Cyan Glow | #00c8e8 | `--color-cyan-glow` |
| Cyan Teal | #00a8b8 | `--color-cyan-teal` |
| Text Primary | #e0e0e8 | `--color-text-primary` |
| Text Secondary | #9090a0 | `--color-text-secondary` |
| Text Muted | #606070 | `--color-text-muted` |
| Success | #00e88c | `--color-success` |
| Warning | #e8a800 | `--color-warning` |
| Error | #e84040 | `--color-error` |

## Typography

| Purpose | Font | Weight |
|---------|------|--------|
| Headings/Logo | Orbitron | 600-900 |
| Body/UI | Inter | 400-700 |
| Code/Numbers | JetBrains Mono | 400-600 |

## Glow Rules

- **Strong**: `0 0 30px rgba(0, 200, 232, 0.4)` — active voice, focal points
- **Medium**: `0 0 20px rgba(0, 200, 232, 0.25)` — hover states, focus
- **Subtle**: `0 0 15px rgba(0, 200, 232, 0.12)` — card borders, ambient

---

*Built by AIwithDhruv — February 21, 2026*
