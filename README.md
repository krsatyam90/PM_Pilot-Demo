# PMPilot

**Project operations** · [Portfolio](https://github.com/krsatyam90/product-portfolio)

Which blockers need a decision before the next status meeting?

```mermaid
flowchart LR
  A["Project updates"] --> B["Draft report"] --> C["Human review"]
  style A fill:#fff2cb,stroke:#87532c,color:#241d18
  style B fill:#ffcfba,stroke:#a23f20,color:#241d18
  style C fill:#28221e,stroke:#28221e,color:#ffffff
```

**Suggested evaluation** — Compare each claim with the original notes. Flag owners, dates or risks the notes do not support.

A working demo of **PMPilot** — the generative AI assistant for internal project management
proposed in my Project Management capstone (Generative AI track, NexCore Technologies scenario).

The demo makes real calls to Claude (Anthropic's API) and generates
grounded drafts from whatever project data you paste in.

## What it does

Three tabs, matching the GenAI use cases defined in the capstone report (Deliverable 9):

| Tab | Input | Output |
|---|---|---|
| **Status Report** | Raw updates (Jira changes, Slack messages, notes) | A structured weekly status draft: overall status, key updates, blockers, next steps |
| **Risk Summary** | Project notes or ticket data | Up to 3 grounded risks, each with severity and a suggested mitigation |
| **Meeting Notes** | A meeting transcript or rough notes | A short summary plus extracted action items with owner/due date |

Every prompt explicitly instructs Claude not to invent facts, names, numbers, or risks that
aren't present in the pasted input — this mirrors the hallucination risk (R2) and the
"AI drafts, human reviews" governance principle documented in the capstone's Risk Register
and Execution Strategy. Every output is labeled **"AI-assisted · draft for your review,"**
never presented as final.

## Running it locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

On first load, you'll be asked for an Anthropic API key. Get one at
[console.anthropic.com](https://console.anthropic.com/settings/keys). The key is stored only
in your browser's `localStorage` — it's never sent anywhere except directly to Anthropic's API
from your own machine.

## A note on the API key setup

This demo calls the Anthropic API directly from the browser using the
`anthropic-dangerous-direct-browser-access` header, which is fine for a local demo or portfolio
piece like this one. It is **not** how you'd ship this to real users — a production version of
PMPilot would route requests through a backend so the API key never touches the client. That
backend/API-gateway layer is exactly what Deliverable 3 (WBS) and Deliverable 6 (Execution
Strategy) in the capstone scope out as real engineering work, beyond what this demo needs to
prove the concept.

## Project structure

```
pmpilot-demo/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx      # React entry point
    ├── App.jsx        # PMPilot UI + API calls
    └── index.css
```

## Built with

React + Vite. No backend, no database — intentionally minimal so the AI generation is the
whole story.

---
Part of a Project Management capstone project (Generative AI track). See the full capstone
report and slide deck for the complete charter, schedule, budget, risk register, governance
plan, and closure strategy this demo is scoped from.
