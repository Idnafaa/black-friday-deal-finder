# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Idnafaa/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Idnafaa/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

FridayFinds is a static Black Friday deal finder: 61 real Black Friday and Cyber Monday 2026 deals that an agent found and price-checked itself on Black Friday, 27 November 2026 — each with its product, store, a link to the product at that store, the sale price, the usual price, the source it was read on and the time it was checked (WIB). The board is searchable and filterable by category, store and minimum discount, sortable four ways, and every deal carries an honest quality signal (Great / Strong / Good / Modest) computed from its discount, so a token cut never dresses up as a doorbuster. Deals span Walmart, Best Buy, Amazon and Target across TVs, audio, computing, gaming, kitchen, home, smart home, toys, electronics and fashion. The site is plain static files under `app/` with the deals embedded in its own `app/data.js` — no build step and no network requests when opened — and it works on desktop and phone sizes, with a detail page per deal.

## Run it

```sh
node serve.ts   # then open http://localhost:8080 — or just open app/index.html in a browser
```

To stage the hand-in exactly as the grader runs it: `MAKEFUN_OUTPUT_DIR=out node main.ts` (writes `app/`, `screenshots/` and `dossier.json` into `out/`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=01tnmm85&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
