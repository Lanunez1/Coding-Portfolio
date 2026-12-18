# Ice Cream Sales Simulation

**Python · Monte Carlo simulation** · Execution verified · seeded simulation

Models weekly customer demand and weather-related store closures.

## Project overview

**10,000** — Simulation trials per documented run

![Ice Cream Sales Simulation conceptual diagram](../visuals/simulation.svg)

## Simulation results

The committed simulation was run with random.seed(42) supplied before executing the unchanged script. A single illustrative week and 10,000 additional simulated weeks were generated.

| Measure | Result |
| --- | --- |
| Example week customers | 127 |
| Mean customers per week (10,000 trials) | 143.93 |
| Mean share of days closed due to heat | 2.43% |

These are model outputs, not observed store traffic or a business forecast. Results vary with the seed and the course case's assumed arrival and extreme heat probabilities.

*Run: December 18, 2026 · simulation.py · standard Python random module. Course-case adaptation.*

## Methodology

Randomize customer arrivals and extreme heat events, aggregate daily outcomes over a week and repeat for 10,000 trials.

## Evidence and attribution

Adapted from a supplied course case study. Random outputs vary; trial count is a model setting, not a sales result.

[Return to portfolio](../README.md)
