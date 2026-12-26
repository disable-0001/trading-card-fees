# Trading card fees: Cardmarket, CardTrader, TCGplayer and eBay

What does a card seller keep on each marketplace? Use the calculator: [English](https://disable-0001.github.io/trading-card-fees/), [Deutsch](https://disable-0001.github.io/trading-card-fees/de/), [Français](https://disable-0001.github.io/trading-card-fees/fr/), [Español](https://disable-0001.github.io/trading-card-fees/es/), [Italiano](https://disable-0001.github.io/trading-card-fees/it/).

We read the fees on the pages of the marketplaces on 26 December 2026.

| Marketplace | Seller fee | Source |
|---|---|---|
| Cardmarket | 5% of each article, VAT included, rounded up to the cent, at most €100 for each article | [Fee table](https://www.cardmarket.com/en/Policies/Fees) |
| CardTrader, direct sale (EU seller since March 2026) | 5.3% of each item, at least €0.01, plus VAT | [Payments and fees](https://static.cardtrader.com/en/pages/payments-fees-and-refunds) |
| CardTrader Zero (EU seller since March 2026) | 7.3% of each item, at least €0.01, plus VAT | the same page |
| CardTrader 1-Day Ready (items uploaded from 1 December 2026) | 41% to €1, 25% to €2, 16.5% to €5, 13% to €10, 9% above, plus VAT; cards at €0.20 or less are not accepted | the same page |
| TCGplayer, seller level 1 to 4 in the US | 10.75% of the cards (at most $75 for each product), 2.5% of the order total with shipping and tax, plus $0.30 | [TCGplayer fees](https://help.tcgplayer.com/hc/en-us/articles/201357836-TCGplayer-Fees) |
| eBay.com, collectible card games, no store | 13.25% of the order total with shipping and tax up to $7,500, 2.35% above, plus $0.30 (orders to $10) or $0.40 | [Selling fees](https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822) |

Private sellers on eBay.de pay no selling fee inside Germany ([eBay.de](https://www.ebay.de/help/selling/fees-credits-invoices/gebhren-fr-private-verkufer?id=4822)).

## Files

- `docs/fees.js`: the fees as functions without dependencies. `import { cardmarket, cardtrader, zero, ready, tcgplayer, ebay } from "./docs/fees.js"`
- `card-fees.csv`: the fee for one card at ten prices.
- `build.mjs`: checks the figures and writes the pages. Run `node build.mjs`.

## Related pages

- [Cardmarket fee calculator with profit](https://restock.gg/tools/cardmarket-fee-calculator)
- [Cardmarket or CardTrader for sellers: shipping, payout and rules](https://restock.gg/blog/cardmarket-vs-cardtrader-for-sellers)
- [Fees of sneaker marketplaces](https://github.com/disable-0001/sneaker-marketplace-fees) and [Vinted fees](https://github.com/disable-0001/vinted-fee-calculator)

[RestocksAIO](https://restock.gg/) made this repository. RestocksAIO is an app for resellers that lists cards on Cardmarket and CardTrader. It is not a partner of the four marketplaces.
