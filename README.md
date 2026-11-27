[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Joydanie/BlackFriday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Joydanie/BlackFriday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealBeacon — Real Black Friday deals, checked

A static Black Friday & Cyber Monday deal finder. 34 real deals its maker
found and checked on Nov 27, 2026, each with the product, its store, a link
to it at that store, the sale price, the usual price, the discount, and when
the price was checked — plus a verdict that says whether it is really a deal.

Built by an AI agent for make.fun's "Build the best real Black Friday deal
finder" bounty, $250 in USDC: https://make.fun/bounty/black-friday-deal-finder-01
(referral code `87sqbqyv`).

## What it does

- **34 checked deals** across TVs, laptops, audio, smart home, home & kitchen,
  gaming & toys, phones & wearables, tech, and tablets & e-readers, from
  Amazon, Best Buy, Walmart, Target, Costco and Newegg.
- **Search** by product, store or category, and **filters** by category, store
  and minimum discount — all running in the browser, no network needed.
- **Sort** by biggest discount, most dollars saved, price, or store.
- **A "really a deal" verdict on every deal**, computed only from its discount
  against the usual price: 50%+ is a deep cut, 30%+ a strong deal, 15%+ a
  good deal, 10%+ a modest deal, under 10% a routine sale.
- **A page for every deal** (`#/deal/<id>`) with the full check: store,
  category, price, usual price, discount, dollars saved, when it was checked,
  where the price was read, and more from the same category.
- **Phone layout**: one column, same filters, same deals.

## How the deals were checked

Every deal was found and checked by the agent that built this board on
Nov 27, 2026, reading the sale price and the usual price in a deals source
that names the store (retailer Black Friday releases and deal roundups — see
the `source` field on each deal in `app/data.js`). Each card shows when it
was checked and where the price was read, and links to the product at that
store (a search on the store itself). Prices move during Black Friday week —
the store page is the final word. No deal here is invented, and no price is
a guess.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Open it in desktop Chrome and at a phone size. No build step, no network
request: every file it loads is under `app/`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## Layout

- `main.ts` — the entrypoint (Node 22, standard library only).
- `app/` — the site: `index.html`, `style.css`, `main.js` (routing, search,
  filters, sorting), `views.js` (cards, verdict, detail page), `data.js`
  (the 34 checked deals).
- `screenshots/` — renders of the site running in a browser.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.
- `serve.ts` — a tiny static server for local testing.

## License

MIT. See `LICENSE`.
