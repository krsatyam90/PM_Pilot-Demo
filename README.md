# PMPilot

“The checkout fix passed staging. Priya can review the logs next week. Release approval is pending.”

If a status report turns that into “Priya will release on Monday”, the report has created a commitment nobody made. That’s the mistake I wanted to catch in this project management capstone.

## Try it

Run `npm ci` and `npm run dev`. Open the address Vite prints. Paste the three sentences above into Meeting Notes, then switch to Risk Summary. Check which sentence supports each line and whether the release is still marked as pending.

The offline version groups sentences with keyword rules and retains the original wording. A reference points to the numbered sentence after duplicate removal. “No blockers” can still match the blocker rule, so I treat the output as a draft.

For optional model drafting, install `qwen2.5:0.5b` in Ollama and enable the local model. The browser sends the request to Ollama on your computer. If it is unavailable, the offline draft remains usable.

## Checks

- `npm test` runs the offline grouping tests.
- `npm run build` produces the static frontend.

I’d evaluate missed blockers and invented commitments separately. A missed risk delays escalation. A made-up owner sends work to the wrong person.

[More product work](https://github.com/krsatyam90/product-portfolio)
