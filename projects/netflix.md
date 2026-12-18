# Netflix Catalog Analysis

**Python · pandas · matplotlib** · Original saved notebook charts

Explores the composition and release patterns of a historical streaming catalog.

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

## Methodology

Clean and normalize catalog fields, aggregate titles by content type and visualize distributions.

## Evidence and attribution

The chart is redrawn from saved notebook counts, not a newly executed analysis. Original CSV unavailable; some missing-value handling and country/cast and season calculations need validation. AI-assisted presentation.

[Return to portfolio](../README.md)
