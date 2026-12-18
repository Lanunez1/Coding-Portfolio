# Pokémon Pokédex

**C++ · Object-oriented programming** · Compiled and executed · coursework

A Generation I Pokédex with search, filtering and stat comparisons.

## Project overview

**151** — Records documented in the project

![Pokémon Pokédex conceptual diagram](../visuals/pokedex.svg)

## Program execution

The committed C++ project built successfully with g++ using C++11 and ran against its existing CSV in a private workspace. A scripted interaction loaded all 151 records, searched by number, compared two records and exited normally.

![Rendered excerpt of actual C++ terminal output showing 151 loaded records and lookup of record 25](../visuals/pokedex-transcript.png)

*Verbatim excerpt of actual terminal output, rendered into an image for readability. It is not an operating-system screenshot.*

The additional comparison returned base-stat totals of 320 and 534 for records 25 and 6 and printed the higher-total result. The demonstration uses third-party Pokémon data; no full dataset or source code is published.

*Run: December 18, 2026 · g++ -std=c++11 -Wall -Wextra · actual console output.*

## Methodology

Store typed objects behind a common abstract interface. Use derived classes and virtual functions for type-specific behavior.

## Evidence and attribution

AI-assisted coursework. The original project documents 16 classes and 151 records. Pokémon names and stats are third-party data; none of the original dataset or assets are included here. The diagram is conceptual; the execution record above is from the committed C++ code.

[Return to portfolio](../README.md)
