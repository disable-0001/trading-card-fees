"""Writes the card seller spreadsheet in five languages: python build.py (needs: pip install openpyxl)"""
from datetime import date
from functools import partial
from pathlib import Path

import openpyxl
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, PatternFill
from openpyxl.styles import Font as F
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.datavalidation import DataValidation
from texts import COLS, FEES, FILES, HOWTO, MARKETS, SHEETS, STATE, SUM, VAT

Font = partial(F, name="Calibri")
LEFT = Alignment(horizontal="left", indent=1)
HERE, ROWS, LISTS = Path(__file__).resolve().parent, 1001, 21  # last card row, last fee row
SITE = "https://disable-0001.github.io/trading-card-fees/"
SOURCES = ["https://www.cardmarket.com/en/Policies/Fees", "https://static.cardtrader.com/en/pages/payments-fees-and-refunds",
           "https://help.tcgplayer.com/hc/en-us/articles/201357836-TCGplayer-Fees",
           "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822",
           "https://www.ebay.de/help/selling/fees-credits-invoices/gebhren-fr-private-verkufer?id=4822"]
DARK, GREY, WHITE = PatternFill("solid", fgColor="1F1F24"), PatternFill("solid", fgColor="EEEEF4"), Font(bold=True, color="FFFFFF")


def head(ws, row, words, right=()):
    for i, w in enumerate(words):
        c = ws.cell(row, 1 + i, w)
        c.font, c.fill, c.alignment = WHITE, DARK, Alignment(wrap_text=True, vertical="center", horizontal="right" if i in right else "left", indent=0 if i in right else 1)


def build(lang):
    how_n, cards_n, sum_n, fees_n = SHEETS[lang]
    stock, sold, example, note = STATE[lang]
    direct, zero, private, person, other = MARKETS[lang]
    fw, s, col = FEES[lang], SUM[lang], COLS[lang]
    up, cent, none = fw[10:]
    q = lambda name: "'" + name + "'!"
    wb = openpyxl.Workbook()

    ws = wb.active
    ws.title = how_n
    ws.column_dimensions["A"].width = 110
    h = HOWTO[lang]
    lines = h[:10] + [SITE + ("" if lang == "en" else lang + "/"), *SOURCES] + [h[10], "https://restock.gg/" + ("" if lang == "en" else lang + "/") + "features/cards", h[11]]
    for n, t in enumerate(lines, 1):
        c = ws.cell(n, 1, t)
        c.alignment = Alignment(wrap_text=True, vertical="top")
        if t.startswith("http"):
            c.hyperlink, c.font = t, Font(underline="single", color="0563C1")
    ws["A1"].font = Font(bold=True, size=14)

    cards, summ, fees = wb.create_sheet(cards_n), wb.create_sheet(sum_n), wb.create_sheet(fees_n)
    head(fees, 1, fw[:10], (1, *range(3, 10)))
    vat = VAT[lang]
    table = [["Cardmarket", 0.05, up, 0.01, 100, 0, 0, 0, 0, 0], [direct, 0.053, cent, 0.01, None, vat, 0, 0, 0, 0], [zero, 0.073, cent, 0.01, None, vat, 0, 0, 0, 0],
             ["TCGplayer (level 1–4)", 0.1075, none, 0, 75, 0, 0.025, 0.3, 0.3, 0], ["eBay.com", 0, none, 0, None, 0, 0.1325, 0.3, 0.4, 10],
             [private, 0, none, 0, None, 0, 0, 0, 0, 0], [person, 0, none, 0, None, 0, 0, 0, 0, 0], [other, 0, none, 0, None, 0, 0, 0, 0, 0]]
    for r, row in enumerate(table, 2):
        for c, v in enumerate(row, 1):
            cell = fees.cell(r, c, v)
            cell.number_format = "0.00%" if c in (2, 6, 7) else "0.00"
            if c in (1, 3):
                cell.alignment = LEFT
    dv = DataValidation(type="list", formula1=f'"{up},{cent},{none}"', allow_blank=True)
    fees.add_data_validation(dv)
    dv.add(f"C2:C{LISTS}")
    for i, w in enumerate([28, 12, 17, 17, 17, 13, 15, 15, 17, 10], 1):
        fees.column_dimensions[L(i)].width = w
    fees.row_dimensions[1].height = 48
    fees.freeze_panes = "B2"

    head(cards, 1, col, (*range(4, 7), *range(8, 16)))
    cards.row_dimensions[1].height = 34
    cards.freeze_panes = "B2"
    f = lambda c, r: f"INDEX({q(fees_n)}${c}$2:${c}${LISTS},S{r})"
    money, day = "#,##0.00", "yyyy-mm-dd"
    for r in range(2, ROWS + 1):
        cards[f"S{r}"] = f'=IFERROR(MATCH(H{r},{q(fees_n)}$A$2:$A${LISTS},0),"")'
        cards[f"T{r}"] = f"=N(E{r})*N(I{r})"
        cards[f"U{r}"] = f"=N(E{r})*N(G{r})"
        part = f"I{r}*{f('B', r)}"
        cards[f"L{r}"] = (f'=IF(OR(S{r}="",T{r}=0),"",ROUND(E{r}*MIN(IF(N({f("E", r)})=0,1000000,{f("E", r)}),MAX({f("D", r)},'
                          f'IF({f("C", r)}="{up}",ROUNDUP(ROUND({part},6),2),IF({f("C", r)}="{cent}",ROUND({part},2),{part}))))*(1+{f("F", r)})'
                          f'+T{r}*{f("G", r)}+IF(T{r}>{f("J", r)},{f("I", r)},{f("H", r)}),2))')
        cards[f"M{r}"] = f'=IF(L{r}="","",T{r}-L{r}-N(K{r}))'
        cards[f"N{r}"] = f'=IF(OR(M{r}="",G{r}=""),"",M{r}-U{r})'
        cards[f"O{r}"] = f'=IF(OR(N{r}="",U{r}=0),"",N{r}/U{r})'
        cards[f"P{r}"] = f'=IF(OR(F{r}="",J{r}=""),"",J{r}-F{r})'
        cards[f"Q{r}"] = f'=IF(N(E{r})=0,"",IF(J{r}="","{stock}","{sold}"))'
        for c in "GIKLMN":
            cards[f"{c}{r}"].number_format = money
        for c in "FJ":
            cards[f"{c}{r}"].number_format = day
        cards[f"O{r}"].number_format, cards[f"P{r}"].number_format = "0.0%", "0"
        for c in "ABCDHQR":
            cards[f"{c}{r}"].alignment = LEFT
        for c in "LMNOPQ":
            cards[f"{c}{r}"].fill = GREY
    for c in "STU":
        cards.column_dimensions[c].hidden = True
    dv = DataValidation(type="list", formula1=f"{q(fees_n)}$A$2:$A${LISTS}", allow_blank=True)
    cards.add_data_validation(dv)
    dv.add(f"H2:H{ROWS}")
    cards.conditional_formatting.add(f"N2:N{ROWS}", FormulaRule(formula=["AND(ISNUMBER(N2),N2<0)"], font=F(color="C0392B", bold=True)))
    for i, w in enumerate([26, 20, 11, 13, 12, 13, 13, 27, 12, 16, 16, 13, 13, 12, 9, 13, 14, 42], 1):
        cards.column_dimensions[L(i)].width = w
    for r, x in enumerate([["Cardmarket", 4, 1.2, 2.5, 1.25, date(2026, 9, 3), date(2026, 9, 21)], [direct, 1, 14, 22, 3.5, date(2026, 9, 10), date(2026, 10, 2)],
                           ["Cardmarket", 20, 0.05, 0.15, 1.25, date(2026, 10, 1), date(2026, 10, 12)], [zero, 10, 0.8, 1.5, None, date(2026, 10, 5), None], ["Cardmarket", 1, 60, 55, 4.5, date(2026, 10, 8), None]], 2):
        for c, v in zip("AHEGIKFJ", [f"{example} {r - 1}", x[0], x[1], x[2], x[3], x[4], x[5], x[6]]):
            cards[f"{c}{r}"] = v
        cards[f"C{r}"], cards[f"D{r}"], cards[f"R{r}"] = lang.upper(), "NM", note

    summ.column_dimensions["A"].width = 44
    for c in "BCDEFGH":
        summ.column_dimensions[c].width = 17
    K = q(cards_n)
    rng = lambda c: f"{K}${c}$2:${c}${ROWS}"
    add = lambda c, *cond: f"SUMIFS({rng(c)},{rng('Q')},\"{sold}\"{''.join(',' + x for x in cond)})"
    summ["A1"] = s[0]
    for r, (t, v, nf) in enumerate([(s[1], f'=SUMIFS({rng("E")},{rng("Q")},"{stock}")', "0"), (s[2], f'=SUMIFS({rng("U")},{rng("Q")},"{stock}")', money), (s[3], f'=SUMIFS({rng("M")},{rng("Q")},"{stock}")', money)], 2):
        summ.cell(r, 1, t)
        summ.cell(r, 2, v).number_format = nf
    summ["A6"] = s[4]
    parts = ["E", "T", "L", "K", "M", "N"]
    for r, (t, c) in enumerate(zip(s[5:11], parts), 7):
        summ.cell(r, 1, t)
        summ.cell(r, 2, "=" + add(c)).number_format = "0" if c == "E" else money
    summ["A13"], summ["B13"] = s[11], f'=IF({add("U")}=0,"",B12/{add("U")})'
    summ["B13"].number_format = "0.0%"
    head(summ, 15, [s[12], *s[5:11]], range(1, 7))
    for r in range(16, 16 + LISTS - 1):
        summ.cell(r, 1, f'=IF({q(fees_n)}A{r - 14}="","",{q(fees_n)}A{r - 14})').alignment = LEFT
        for i, c in enumerate(parts, 2):
            summ.cell(r, i, f'=IF($A{r}="","",{add(c, rng("H"), f"$A{r}")})').number_format = "0" if c == "E" else money
    top = 16 + LISTS + 1
    summ.cell(top, 1, s[14]).font = Font(bold=True)
    summ.cell(top, 2, 2026).fill = GREY
    summ.cell(top, 3, s[15])
    head(summ, top + 1, [s[13], *s[5:11]], range(1, 7))
    for m in range(1, 13):
        r = top + 1 + m
        summ.cell(r, 1, m).alignment = LEFT
        for i, c in enumerate(parts, 2):
            j = rng("J")
            summ.cell(r, i, "=" + add(c, j, f'">="&DATE($B${top},$A{r},1)', j, f'"<"&DATE($B${top},$A{r}+1,1)')).number_format = "0" if c == "E" else money
    r = top + 14
    summ.cell(r, 1, s[17]).font = Font(bold=True)
    for i, c in enumerate(parts, 2):
        x = summ.cell(r, i, f"=SUM({L(i)}{top + 2}:{L(i)}{top + 13})")
        x.number_format, x.font = "0" if c == "E" else money, Font(bold=True)
    for r in (*range(1, 14), top, top + 14):
        summ.cell(r, 1).alignment = LEFT
    for a in ("A1", "A6"):
        summ[a].font = Font(bold=True, size=13)
    for row in (15, top + 1):
        summ.row_dimensions[row].height = 34
    for w in wb:
        w.page_setup.orientation, w.page_setup.fitToHeight = "landscape", 0
        w.sheet_properties.pageSetUpPr = openpyxl.worksheet.properties.PageSetupProperties(fitToPage=True)
    wb.active = 0
    wb.save(HERE / FILES[lang])


for lang in FILES:
    assert all(len(x[lang]) == len(x["en"]) for x in (COLS, FEES, SUM, HOWTO, STATE, MARKETS, SHEETS)), lang
    build(lang)
    print(FILES[lang])
