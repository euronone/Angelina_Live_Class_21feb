# Angelina AI — Component-Level Design Prompts

> Use these prompts to generate individual UI components for Angelina AI.

---

## Prompt: Chat Message Bubble (AI)

```
Create a chat message bubble component for an AI assistant with cyberpunk styling:

- Charcoal background (#141418), steel-dark border (#2a2a32)
- Rounded-2xl with flat top-left corner (rounded-tl-sm)
- Avatar: 32px circle, cyan-to-teal gradient, gem icon, subtle glow
- Text: 15px Inter, #e0e0e8
- Timestamp below: 12px, #606070
- Support embedded tool-call cards: gunmetal bg, status dot (green/yellow), tool name in cyan, detail text
- "Approve" button: cyan bg, dark text | "Reject" button: steel-dark bg, grey text
- Voice mode: show 8 animated bars (cyan gradient) with "Speaking..." label
- Typing mode: 3 bouncing cyan dots with "Thinking..." italic text
```

---

## Prompt: Tool Execution Card

```
Design a tool execution status card embedded in chat:

- Gunmetal background (#1e1e24), steel-dark border
- Left: status indicator dot (2px circle) — green (#00e88c) for completed, yellow (#e8a800) for pending
- Tool name in cyan (#00c8e8), 14px semibold
- Status badge: "Done" (green bg/text) or "Needs Approval" (yellow bg/text), rounded-full pill
- Detail text below: 12px, #9090a0
- If pending: show Approve (cyan button) and Reject (grey button) side by side
- Subtle hover: lighten border
```

---

## Prompt: Stat Card

```
Design a metric card for the dashboard:

- Charcoal background, steel-dark border, rounded-xl, p-4
- Top row: 40px icon box (gunmetal bg, cyan icon) + change badge (green "+12%" or red "-5%")
- Value: 24px bold white text
- Label: 12px muted text (#606070)
- Hover: border transitions to steel-mid
- No excessive glow — clean and minimal
```

---

## Prompt: Activity Feed Item

```
Design an activity feed card:

- Gunmetal background, steel-dark border, rounded-lg, p-4
- Left: 40px icon box with colored gradient (cyan for email, green for completion, yellow for calendar, purple for documents, red for alerts)
- Right: title (14px semibold), timestamp (12px muted), detail (12px secondary)
- Hover: background lightens to steel-dark
- Cursor pointer, transition-all
```

---

## Prompt: Navigation Header

```
Design a fixed top header bar:

- Height: 64px, charcoal bg (#141418), steel-dark bottom border
- Left: App icon (rounded-lg, cyan gradient, glow-medium) + "ANGELINA" in Orbitron, metallic gradient text
- Center: Nav links — "Command Center", "Dashboard", "Memory", "Integrations", "Settings"
  - Active: white text, gunmetal bg pill, cyan underline bar with glow
  - Inactive: grey text, hover to cyan
- Right: Notification bell (gunmetal bg, cyan icon), green "Connected" dot, user avatar (cyan gradient circle with initials)
- Fixed position, z-50
```

---

## Prompt: Memory Card

```
Design a memory entry card:

- Charcoal bg, steel-dark border, rounded-xl, p-5
- Content text: 15px, primary color, good line-height
- Bottom row: type badge (colored pill — purple/cyan/yellow/red/green per type), timestamp (12px muted)
- Right side: relevance score as percentage (JetBrains Mono, cyan) with "relevance" label below
- Hover: border to steel-mid
```

---

## Prompt: Integration Card

```
Design a tool/integration card:

- Charcoal bg, steel-dark border, rounded-xl, p-5
- Header: Tool name (16px semibold) + status dot (green=connected, grey=disconnected) + risk badge (low/medium/high)
- Category label: 12px muted
- Description: 14px secondary text
- Footer divider: steel-dark/50 border
- Footer: connector type, call count, last used — all 12px muted
- Button: full-width — "Manage" (grey, hover red border) or "Connect" (cyan glow border)
```

---

## Prompt: Settings Toggle

```
Design a settings preference toggle:

- Left: label (14px) + description (12px muted)
- Right: toggle switch (w-10 h-6)
  - ON: cyan bg (#00c8e8), white circle translated right
  - OFF: steel-dark bg (#2a2a32), white circle left
- Smooth transition on toggle
- Row layout with justify-between
```

---

## Prompt: Pricing Plan Card

```
Design a subscription plan card:

- Charcoal bg, rounded-xl, p-5
- Active plan: cyan border with glow-soft, "Current" badge
- Plan name: 16px semibold
- Price: 24px bold cyan + "/mo" in muted
- Feature list: 12px with green checkmark icons
- Button: "Current Plan" (grey, disabled look) or "Upgrade" (cyan glow border)
```

---

## Prompt: Quick Action Pill Button

```
Design a quick action button:

- Gunmetal bg, steel-dark border, rounded-full
- Icon (14px) + label (12px), horizontal layout
- Text: secondary grey
- Hover: border turns cyan/30, text turns cyan
- Whitespace: nowrap, flex-shrink-0 for horizontal scroll
```

---

## Prompt: Voice Mic Button

```
Design a large microphone button:

- Size: 56px circle (w-14 h-14)
- Gunmetal bg, 2px cyan border at 30% opacity
- Cyan mic icon centered
- Glow: medium (20px spread, 25% opacity)
- Hover: glow intensifies to strong (30px, 40% opacity)
- Active/recording: pulse animation (glow oscillates between 25% and 50%)
```

---

*All components use the Angelina design system. See MASTER-UI-DESIGN-PROMPT.md for full color reference.*
