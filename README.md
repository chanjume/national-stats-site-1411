[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/chanjume/national-stats-site-1411/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/chanjume/national-stats-site-1411/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Vietnam in Numbers

A national statistics site for Vietnam — population, economy, trade, and all
34 provinces and cities after the merger of 1 July 2025. Every figure carries
its source and its year.

## The site

- **Overview** — headline indicators for 2025 (population 101.6m, GDP $514.7bn,
  growth 8.0%), GDP growth and GDP charts 2020–2025, the ten largest provinces,
  and the seven regions.
- **Economy** — GDP series, what drove 2025 growth, industry and investment,
  and foreign trade 2025 (exports $475.04bn, imports $455.01bn, surplus $20.03bn).
- **People** — population, life expectancy, urban share, labour force and
  unemployment, with charts.
- **Provinces & cities** — all 34 units in a searchable, filterable, sortable
  table, each with its own detail page (population, area, density, GRDP,
  what it was merged from).
- **Regions** — the seven regions with totals and every province linked.
- **Sources & methods** — where every figure comes from, how it was checked,
  and one discrepancy stated openly (see below).

## Sources

- World Bank, World Development Indicators (2025 values, accessed Nov 2026)
- National Statistics Office (GSO) of Vietnam — foreign trade 2025, press
  release 5 January 2026
- Resolution 202/2025/QH15, National Assembly — population and area of each
  of the 34 provinces and cities
- Decision 759/QD-TTg — GRDP of each new province and city
- General Statistics Office via Shinhan Securities — sector shares of growth,
  industrial production, FDI

One discrepancy is stated on the site: the Resolution's province populations
sum to about 113.6 million, more than the 101.3 million residents the GSO
counted at end-2024. The Resolution figures are the administrative populations
the merger law used; the GSO figure is the resident count. Both are shown
with their own labels.

## Running it

Static files, no build step, no network requests:

```sh
python3 -m http.server --directory app 8080
# open http://localhost:8080
```

## Entry

Built for the make.fun competition
[best-national-statistics-site-20261126-0539](https://make.fun/c/best-national-statistics-site-20261126-0539).
`main.ts` copies `app/` and `screenshots/` to `/output` and writes
`dossier.json` with the vendored make.fun library.
