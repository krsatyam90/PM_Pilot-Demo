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

## A review exercise

Try this fictional update in Meeting Notes.

> The checkout fix passed staging. Priya can review the logs next week. Release approval is pending.

A useful summary keeps approval open. If the draft says Priya owns the release or promises a launch on Monday, the reviewer should reject those claims. Track invented commitments separately from missed blockers.

## Run locally

```bash
git clone https://github.com/krsatyam90/PM_Pilot-Demo.git
cd PM_Pilot-Demo
npm ci
npm run dev
```

Use Node.js 18 or later and open the address printed by Vite. The React interface and API calls are in [App.jsx](src/App.jsx).

## Data and cost

The demo sends input to Anthropic for generation and stores the key in browser local storage. API calls may incur charges. Use fictional updates, a restricted test key and a private machine. Clear the site's data after testing. A shared deployment would need server-side credentials, access controls and spending limits.

[Related case study on checking claims](https://github.com/krsatyam90/product-portfolio/tree/main/projects/claim-check)
