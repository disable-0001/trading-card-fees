# Trading card fees: Cardmarket, CardTrader, TCGplayer and eBay

What does a card seller keep on each marketplace? Use the calculator: [English](https://disable-0001.github.io/trading-card-fees/), [Deutsch](https://disable-0001.github.io/trading-card-fees/de/), [Français](https://disable-0001.github.io/trading-card-fees/fr/), [Español](https://disable-0001.github.io/trading-card-fees/es/), [Italiano](https://disable-0001.github.io/trading-card-fees/it/), [Nederlands](https://disable-0001.github.io/trading-card-fees/nl/), [Polski](https://disable-0001.github.io/trading-card-fees/pl/), [Português](https://disable-0001.github.io/trading-card-fees/pt/).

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

## Spreadsheet for card sellers

One row for each sale. The sheet calculates the fee, the payout, the profit and the ROI, and adds them up by marketplace and by month. The tab "Fees" holds each rate, and you can change it or add a marketplace.

| Language | Google Sheets | Excel |
|---|---|---|
| English | [copy](https://docs.google.com/spreadsheets/d/1o1EKXdmX-BtPFh2dTZFLbp4gkpVehAWnbQgXsYyuhpM/copy) · [view](https://docs.google.com/spreadsheets/d/1o1EKXdmX-BtPFh2dTZFLbp4gkpVehAWnbQgXsYyuhpM/edit) | [card-seller-spreadsheet.xlsx](spreadsheet/card-seller-spreadsheet.xlsx) |
| Deutsch | [copy](https://docs.google.com/spreadsheets/d/1XAzWy-ZmMWWGAdpdEI68xuSeQyOTV_D9XXOhn6k1RAE/copy) · [view](https://docs.google.com/spreadsheets/d/1XAzWy-ZmMWWGAdpdEI68xuSeQyOTV_D9XXOhn6k1RAE/edit) | [karten-verkauf-tabelle.xlsx](spreadsheet/karten-verkauf-tabelle.xlsx) |
| Français | [copy](https://docs.google.com/spreadsheets/d/1tCuovNP3O8lWhQeIeGs3yqp1osJhAgstePahvP-_cHM/copy) · [view](https://docs.google.com/spreadsheets/d/1tCuovNP3O8lWhQeIeGs3yqp1osJhAgstePahvP-_cHM/edit) | [tableau-vente-cartes.xlsx](spreadsheet/tableau-vente-cartes.xlsx) |
| Español | [copy](https://docs.google.com/spreadsheets/d/11Ur2Ri66X1BsUxxnGkU9BeD1tUjV-c5TaiGojG2X0H0/copy) · [view](https://docs.google.com/spreadsheets/d/11Ur2Ri66X1BsUxxnGkU9BeD1tUjV-c5TaiGojG2X0H0/edit) | [plantilla-venta-cartas.xlsx](spreadsheet/plantilla-venta-cartas.xlsx) |
| Italiano | [copy](https://docs.google.com/spreadsheets/d/16UnTA1e0E6nkJQLTlCAqJMZIaKiQ_KJ2O2b_FLVyDDo/copy) · [view](https://docs.google.com/spreadsheets/d/16UnTA1e0E6nkJQLTlCAqJMZIaKiQ_KJ2O2b_FLVyDDo/edit) | [foglio-vendita-carte.xlsx](spreadsheet/foglio-vendita-carte.xlsx) |

![Tab Cards: five example rows with cost, marketplace, price and the calculated fee, payout, profit and ROI](images/cards-tab.png)

![Tab Summary: stock, sales, fees and profit, then a table by marketplace](images/summary-tab.png)

The sheet does not include fees on the shipping and the sales tax of the buyer (TCGplayer and eBay.com), the lower eBay rate above $7,500 and the 1-Day Ready programme of CardTrader. The figures in the pictures are examples.

## Files

- `docs/fees.js`: the fees as functions without dependencies. `import { cardmarket, cardtrader, zero, ready, tcgplayer, ebay } from "./docs/fees.js"`
- `card-fees.csv`: the fee for one card at ten prices.
- `spreadsheet/build.py`: writes the spreadsheets. We open and save them once in LibreOffice, so a preview shows the values.
- `build.mjs`: checks the figures and writes the pages. Run `node build.mjs`.

## Related pages

- [Cardmarket fee calculator with profit](https://restock.gg/tools/cardmarket-fee-calculator)
- [Cardmarket or CardTrader for sellers: shipping, payout and rules](https://restock.gg/blog/cardmarket-vs-cardtrader-for-sellers)
- [Fees of sneaker marketplaces](https://github.com/disable-0001/sneaker-marketplace-fees) and [Vinted fees](https://github.com/disable-0001/vinted-fee-calculator)

[RestocksAIO](https://restock.gg/) made this repository. RestocksAIO is an app for resellers that lists cards on Cardmarket and CardTrader. It is not a partner of the four marketplaces.
