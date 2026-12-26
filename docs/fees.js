// Seller fees read on the fee pages of the platforms on 26 December 2026. p = price of one card, n = cards in the order.
const up = (x) => Math.ceil(+(x * 100).toFixed(6)) / 100, near = (x) => Math.round(+(x * 100).toFixed(6)) / 100;
// Cardmarket: 5% of each article, VAT included, rounded up to the cent, at most 100 euros for each article.
export const cardmarket = (p, n = 1) => near(n * Math.min(100, up(p * 0.05)));
// CardTrader: percent of each item, at least 1 cent, VAT on top. The page does not say how it rounds; we use the nearest cent.
const ct = (rate) => (p, n = 1, vat = 0) => near(n * Math.max(0.01, near(p * rate)) * (1 + vat / 100));
export const cardtrader = ct(0.053), zero = ct(0.073);
// 1-Day Ready, items uploaded from 1 December 2026. Up to 20 cents: not accepted, the seller gets 1 cent.
export const ready = (p, n = 1, vat = 0) => p <= 0.2 ? near(n * Math.max(0, p - 0.01)) : ct(p <= 1 ? 0.41 : p <= 2 ? 0.25 : p <= 5 ? 0.165 : p <= 10 ? 0.13 : 0.09)(p, n, vat);
// TCGplayer, seller in the US, level 1 to 4: 10.75% of the cards (at most $75 for each product), 2.5% of the order total and $0.30.
export const tcgplayer = (p, n = 1, ship = 0, tax = 0) => near(n * Math.min(75, p * 0.1075) + (n * p + ship) * (1 + tax / 100) * 0.025 + 0.3);
// eBay.com, collectible card games, no store: 13.25% of the order total up to $7,500 for each item, 2.35% above, and $0.30 or $0.40.
export const ebay = (p, n = 1, ship = 0, tax = 0) => { const t = (n * p + ship) * (1 + tax / 100), cap = 7500 * n; return near(Math.min(t, cap) * 0.1325 + Math.max(0, t - cap) * 0.0235 + (t > 10 ? 0.4 : 0.3)); };
