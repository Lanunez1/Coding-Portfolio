# Netflix Catalog Analysis

**Python · pandas · matplotlib** · Original saved notebook charts

Explores the composition and release patterns of a historical streaming catalog.

## The problem

What does the archived dataset reveal about the distribution of movies versus series and the timing of catalog additions?

A catalog inventory is a natural starting point for content strategy and data-quality exploration. Counts can describe the sample, but cannot by themselves reveal demand, audience behavior or platform strategy.

## At a glance

- **8,807** — Titles in saved historical output
- **69.6%** — Movies in the sample
- **819** — July additions, highest month


## Documented output

![Historical catalog by content type](../visuals/netflix.svg)

## Original notebook outputs

The historical dataset contains 8,807 titles: 6,131 movies (69.6%) and 2,676 TV shows (30.4%). The most common original release year was 2018 (1,147 titles); July had the largest number of recorded catalog additions (819).

![Original notebook pie chart showing 69.6 percent movies and 30.4 percent television shows](../visuals/netflix-original-mix.png)

*Original saved matplotlib output: catalog composition.*

![Original monthly bar chart with July the largest bar](../visuals/netflix-original-months.png)

*Original saved matplotlib output: titles added by month, not the month of original release.*

These charts are preserved from the notebook, not reconstructed as screenshots. The original CSV is unavailable and the notebook has not been rerun; country/cast parsing, missing values, and season calculations require validation. These data are historical and do not describe the current Netflix catalog.

*Source: Netflix_Catalog_Analysis.ipynb, saved code-cell outputs (catalog mix and month counts).*

## Approach and methodology

1. **Inspect the data:** Review catalog fields such as type, release year and date added; assess potential missing and multi-valued fields.
2. **Summarize composition:** Count movies and TV shows and calculate each share of the historical catalog.
3. **Analyze timing:** Aggregate original release years separately from the month a title was added.
4. **Communicate findings:** Use matplotlib distributions and preserve original notebook results, with the unavailable CSV clearly noted.


Clean and normalize catalog fields, aggregate titles by content type and visualize distributions.

## Interpretation and next steps

Movies account for roughly seven in ten titles in the saved dataset. The addition-month distribution describes catalog activity, not release seasonality or viewing demand.

Recover the original CSV, audit date parsing, duplicates, missing fields and multi-valued metadata, then rerun the charts with a documented dataset snapshot.

## Evidence and attribution

The chart is redrawn from saved notebook counts, not a newly executed analysis. Original CSV unavailable; some missing-value handling and country/cast and season calculations need validation. AI-assisted presentation.

[Review selected source code](https://github.com/Lanunez1/Coding-Samples/tree/main/netflix-eda) — see attribution and validation notes.

[Return to portfolio](../README.md)

