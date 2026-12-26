// node build.mjs: checks the fees, then writes card-fees.csv, one page for each language and docs/sitemap.xml.
import { mkdirSync, writeFileSync } from "node:fs";
import * as F from "./docs/fees.js";
import { T } from "./texts.mjs";
const SITE = "https://disable-0001.github.io/trading-card-fees/", REPO = "https://github.com/disable-0001/trading-card-fees", R = "https://restock.gg/";
const SRC = [["Cardmarket", "https://www.cardmarket.com/en/Policies/Fees"], ["CardTrader", "https://static.cardtrader.com/en/pages/payments-fees-and-refunds"], ["TCGplayer", "https://help.tcgplayer.com/hc/en-us/articles/201357836-TCGplayer-Fees"], ["eBay.com", "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822"], ["eBay.de", "https://www.ebay.de/help/selling/fees-credits-invoices/gebhren-fr-private-verkufer?id=4822"]];

// The texts name these figures: stop when the fees do not support them.
const is = (a, b) => { if (String(a) !== String(b)) throw new Error(`${a} is not ${b}`); };
for (const { vat } of Object.values(T)) is([F.cardmarket(1), F.cardtrader(1, 1, vat)], "0.05,0.06");
is([F.cardmarket(0.1), F.cardmarket(0.21), F.cardmarket(2500), F.cardmarket(3, 4)], "0.01,0.02,100,0.6");
is([F.tcgplayer(1), F.ebay(1), F.tcgplayer(0.35), F.ebay(0.35), F.tcgplayer(1, 20), (F.tcgplayer(1) * 20).toFixed(2)], "0.43,0.43,0.35,0.35,2.95,8.60");
is([F.ready(0.2), F.ready(0.21), F.ready(1), F.ready(2), F.ready(5), F.ready(10), F.ready(20)], "0.19,0.09,0.41,0.5,0.83,1.3,1.8");
is([F.zero(100), F.cardtrader(100), F.ebay(8000), F.tcgplayer(1000)], "7.3,5.3,1005.9,100.3"); // 7,500 x 13.25% + 500 x 2.35% + 0.40
for (let p = 1; p <= 1000; p++) if (F.tcgplayer(p / 100) !== F.ebay(p / 100)) throw new Error(`different at ${p}`);
for (const p of [11, 50, 500, 5000]) for (const s of [0, 5]) if (F.tcgplayer(p, 1, s, 8) >= F.ebay(p, 1, s, 8)) throw new Error(`eBay is lower at ${p}`);

const EU = [0.1, 0.5, 1, 2, 5, 10, 20, 50, 100, 500], US = [0.5, 1, 2, 5, 10, 20, 50, 100, 500];
writeFileSync("card-fees.csv", "marketplace,currency,card_price,fee,seller_keeps,note,read\n" + [
  ...[["Cardmarket", F.cardmarket, "VAT included"], ["CardTrader direct sale", F.cardtrader, "VAT not included"], ["CardTrader Zero", F.zero, "VAT not included"], ["CardTrader 1-Day Ready", F.ready, "VAT not included"]].flatMap(([m, f, n]) => EU.map((p) => [m, "EUR", p, f(p), +(p - f(p)).toFixed(2), n])),
  ...[["TCGplayer level 1 to 4", F.tcgplayer], ["eBay.com no store", F.ebay]].flatMap(([m, f]) => US.map((p) => [m, "USD", p, f(p), +(p - f(p)).toFixed(2), "one card in one order without shipping and sales tax"])),
].map((r) => [...r, "2026-12-26"].join(",")).join("\n") + "\n");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const alts = Object.entries(T).map(([l, t]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${t.dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;
for (const [l, t] of Object.entries(T)) {
  const up = t.dir ? "../" : "", money = (x, cur) => new Intl.NumberFormat(l, { style: "currency", currency: cur, currencyDisplay: "narrowSymbol" }).format(x), pc = (x) => new Intl.NumberFormat(l, { style: "percent", maximumFractionDigits: 1 }).format(x);
  const fill = (s) => s.replace("{v}", pc(t.vat / 100)).replace("{d}", pc(0.053 * (1 + t.vat / 100))).replace("{z}", pc(0.073 * (1 + t.vat / 100))).replace("{r1}", money(F.ready(1, 1, t.vat), "EUR"));
  const faq = t.faq.map(([q, a]) => [q, fill(a)]), names = { cardmarket: "Cardmarket", cardtrader: t.direct, zero: t.zero, ready: t.ready, tcgplayer: t.tcg, ebay: t.eb };
  const table = (id, h, rows) => `<div class="scroll"><table${id ? ` id="${id}"` : ""}><thead><tr>${h.map((x, i) => `<th${i ? ' class="h"' : ""}>${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x, i) => `<td${i ? ' class="n"' : ""}>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const ld = [{ "@context": "https://schema.org", "@type": "WebApplication", name: t.title, url: SITE + t.dir, description: t.description, inLanguage: l, applicationCategory: "FinanceApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, creator: { "@type": "Organization", name: "RestocksAIO", url: R } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  mkdirSync("docs/" + t.dir, { recursive: true });
  const local = `${R}${l === "en" ? "" : l + "/"}`;
  writeFileSync(`docs/${t.dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${t.dir}">
${alts}
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<nav>${Object.entries(T).map(([k, o]) => k === l ? `<b>${o.name}</b>` : `<a href="${up}${o.dir || "./"}" lang="${k}" hreflang="${k}">${o.name}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
<form id="f" onsubmit="return false">
<label>${esc(t.price)}<input name="p" inputmode="decimal" value="${l === "en" ? "2.50" : "2,50"}"></label>
<label>${esc(t.n)}<input name="n" inputmode="numeric" value="1"></label>
<label>${esc(t.vatL)}<input name="v" inputmode="decimal" value="${t.vat}"></label>
<label>${esc(t.ship)}<input name="s" inputmode="decimal" value="0"></label>
<label>${esc(t.tax)}<input name="t" inputmode="decimal" value="0"></label>
</form>
<div aria-live="polite">
<h2>${esc(t.eu)}</h2>
${table("eu", t.th, [])}
<h2>${esc(t.us)}</h2>
${table("us", t.th, [])}
</div>
<p class="note">${esc(t.note)}</p>
<h2>${esc(t.ex)}</h2>
<p>${esc(fill(t.exEu))}</p>
${table("", [t.card, "Cardmarket", t.direct, t.zero, t.ready], EU.map((p) => [p, F.cardmarket(p), F.cardtrader(p, 1, t.vat), F.zero(p, 1, t.vat), F.ready(p, 1, t.vat)].map((x) => money(x, "EUR"))))}
<p>${esc(t.exUs)}</p>
${table("", [t.card, "TCGplayer", "eBay.com"], US.map((p) => [p, F.tcgplayer(p), F.ebay(p)].map((x) => money(x, "USD"))))}
<h2>${esc(t.sheet[2])}</h2>
<p>${esc(t.sheet[3])}</p>
<ul><li><a href="https://docs.google.com/spreadsheets/d/${t.sheet[0]}/copy">${esc(t.sheet[4])}</a></li><li><a href="https://docs.google.com/spreadsheets/d/${t.sheet[0]}/edit">${esc(t.sheet[5])}</a></li><li><a href="${REPO}/raw/main/spreadsheet/${t.sheet[1]}">${esc(t.sheet[6])}</a></li></ul>
<h2>${esc(t.faqT)}</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}
<ul><li><a href="${local}tools/cardmarket-fee-calculator">${esc(t.l1)}</a></li><li><a href="${local}blog/cardmarket-vs-cardtrader-for-sellers">${esc(t.l2)}</a></li><li><a href="${local}features/cards">${esc(t.l3)}</a></li></ul>
<p>${esc(t.srcT)}: ${SRC.map(([n, u]) => `<a href="${u}">${n}</a>`).join(", ")}. <a href="${REPO}/blob/main/card-fees.csv">CSV</a></p>
</main>
<footer><p>${esc(t.who).replace("RestocksAIO", `<a href="${l === "en" ? R : R + l}">RestocksAIO</a>`)} <a href="${REPO}">GitHub</a></p></footer>
<script type="module">
import * as F from "${up || "./"}fees.js";
const f = document.getElementById("f"), names = ${json(names)};
const num = (x) => Number(x.replace(/\\s/g, "").replace(",", "."));
const money = (x, cur) => new Intl.NumberFormat("${l}", { style: "currency", currency: cur, currencyDisplay: "narrowSymbol" }).format(x), pc = (x) => new Intl.NumberFormat("${l}", { style: "percent", maximumFractionDigits: 1 }).format(x);
function show() {
  const [p, n, v, s, t] = ["p", "n", "v", "s", "t"].map((k) => num(f[k].value)), ok = p > 0 && Number.isInteger(n) && n > 0 && v >= 0 && s >= 0 && t >= 0;
  const put = (id, cur, list) => document.querySelector("#" + id + " tbody").replaceChildren(...(ok ? list : []).map(([k, fee]) => {
    const tr = document.createElement("tr");
    [names[k], money(fee, cur), money(n * p - fee, cur), pc(fee / (n * p))].forEach((x, i) => { const td = document.createElement("td"); td.textContent = x; if (i) td.className = "n"; tr.append(td); });
    return tr;
  }));
  put("eu", "EUR", [["cardmarket", F.cardmarket(p, n)], ["cardtrader", F.cardtrader(p, n, v)], ["zero", F.zero(p, n, v)], ["ready", F.ready(p, n, v)]]);
  put("us", "USD", [["tcgplayer", F.tcgplayer(p, n, s, t)], ["ebay", F.ebay(p, n, s, t)]]);
}
f.addEventListener("input", show); show();
</script>
</body>
</html>
`);
}
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(T).map((t) => `<url><loc>${SITE}${t.dir}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log("ok", Object.values(T).map((t) => [t.title.length, t.description.length].join("/")).join(" "));
