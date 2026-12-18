# College Scorecard Data Extractor

**Python · Jupyter** · Research-support notebook · external download not revalidated

Prepares institution-level historical data for quantitative research.

## The problem

How can a large, multi-year education dataset be reduced to a consistent analysis-ready subset without losing the fields needed for research?

Research workflows benefit from a documented extraction layer rather than repeatedly working with very large raw downloads. The notebook’s role is preparation, not estimating effects or reporting findings.

## At a glance

- **Python** — Notebook environment
- **CSV** — Tabular export format
- **ZIP** — Compressed export format

## Project overview

![College Scorecard Data Extractor conceptual diagram](../visuals/scorecard.svg)

## Approach and methodology

1. **Identify source files:** Locate historical institution-level data and relevant field definitions.
2. **Select variables:** Retain fields needed for the research question; preserve identifiers and time-period context.
3. **Organize the extract:** Arrange retained columns consistently for subsequent quantitative work.
4. **Export and validate:** Create compact CSV and ZIP outputs; check row counts, keys and missingness before downstream analysis.


Select relevant variables from external historical data, organize fields and export compact CSV and ZIP outputs.

## Interpretation and next steps

A repeatable extraction process reduces manual preparation and makes it easier to audit which variables are passed to a model. No verified export count or download runtime is available.

Revalidate the external download, variable selection, join keys, missing-value rules and output schema against the original source before using the extract in a fresh study.

## Evidence and attribution

AI-assisted research-support code. Full execution and the original external download have not been revalidated.

[Review selected source code](https://github.com/Lanunez1/Coding-Samples/tree/main/scorecard-extractor) — see attribution and validation notes.

[Return to portfolio](../README.md)

