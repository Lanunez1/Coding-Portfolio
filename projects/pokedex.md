# Pokémon Pokédex

**C++ · Object-oriented programming** · Compiled and executed · coursework

A Generation I Pokédex with search, filtering and stat comparisons.

## The problem

How can inheritance, a shared abstract interface and file-based data support an interactive typed-record catalog?

The exercise demonstrates general object-oriented design and data handling using a familiar third-party data domain. No game assets or dataset are republished here.

## At a glance

- **151** — Records loaded in verified run
- **16** — Documented classes
- **C++11** — Build standard

## Project overview

**151** — Records documented in the project

![Pokémon Pokédex conceptual diagram](../visuals/pokedex.svg)

## Program execution

The committed C++ project built successfully with g++ using C++11 and ran against its existing CSV in a private workspace. A scripted interaction loaded all 151 records, searched by number, compared two records and exited normally.

![Rendered excerpt of actual C++ terminal output showing 151 loaded records and lookup of record 25](../visuals/pokedex-transcript.png)

*Verbatim excerpt of actual terminal output, rendered into an image for readability. It is not an operating-system screenshot.*

The additional comparison returned base-stat totals of 320 and 534 for records 25 and 6 and printed the higher-total result. The demonstration uses third-party Pokémon data; no full dataset or source code is published.

*Run: December 18, 2026 · g++ -std=c++11 -Wall -Wextra · actual console output.*

## Approach and methodology

1. **Load the record data:** Read the existing private CSV and initialize the catalog of typed objects.
2. **Represent shared behavior:** Use a common abstract interface and derived classes to model type-specific behavior.
3. **Implement menu operations:** Support lookup by number and name, type filtering and comparison by base-stat total.
4. **Compile and exercise the CLI:** Build with g++ and run scripted menu interactions; verify record loading, search, comparison and normal exit.


Store typed objects behind a common abstract interface. Use derived classes and virtual functions for type-specific behavior.

## Interpretation and next steps

Actual console output shows all 151 records loaded and the sample comparison ran successfully. The evidence supports the demonstrated interactions, not comprehensive test coverage.

Extend testing to malformed records, invalid input, edge cases and every menu operation, while retaining appropriate rights and attribution for third-party data.

## Evidence and attribution

AI-assisted coursework. The original project documents 16 classes and 151 records. Pokémon names and stats are third-party data; none of the original dataset or assets are included here. The diagram is conceptual; the execution record above is from the committed C++ code.

[Return to portfolio](../README.md)

