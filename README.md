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

## Run locally

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Choose Status Report, Risk Summary or Meeting Notes, then try an example. No API key is required. Run `node --test brief.test.js` for local checks and `npm run build` to produce a static build.

The offline mode groups sentences by keywords, keeps the original wording and flags possible risks. Negation can fool it. Check the numbered evidence before assigning work.

For optional generation, run Ollama locally with `qwen2.5:0.5b` installed. Only the opt-in mode sends notes to the local service. If it is unavailable, the offline draft remains visible. An older version used a browser-stored provider key. Remove that old site data if you used it.

## A review exercise


Try this fictional update in Meeting Notes.

> The checkout fix passed staging. Priya can review the logs next week. Release approval is pending.

A useful summary keeps approval open. If the draft says Priya owns the release or promises a launch on Monday, the reviewer should reject those claims. Track invented commitments separately from missed blockers.

