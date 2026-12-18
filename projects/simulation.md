# Ice Cream Sales Simulation

**Python · Monte Carlo simulation** · Execution verified · seeded simulation

Models weekly customer demand and weather-related store closures.

## The problem

How can repeated random trials reveal expected weekly customer traffic and modeled closures rather than relying on one illustrative week?

A small store’s weekly customer count can vary even under fixed assumptions. Simulation helps separate the long-run modeled average from the noise of individual trial weeks.

## At a glance

- **10,000** — Seeded simulated weeks
- **143.93** — Mean simulated customers/week
- **2.43%** — Mean share of days closed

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

## Additional visual evidence

![Weekly customer distribution across 10,000 simulated weeks](../visuals/simulation-distribution.webp)

*Chart produced from a fresh seeded execution of the existing course-case script. Seed 42 reproduces the documented 143.93 average; the histogram represents simulated rather than observed demand.*

## Approach and methodology

1. **Define a simulated day:** Model five operating hours with random customer arrivals and a small hourly probability of an extreme-heat closure.
2. **Aggregate an example week:** Simulate seven days and record customers served and closure events.
3. **Repeat 10,000 times:** Use the course case’s unchanged logic and a fixed random seed for reproducibility.
4. **Summarize variability:** Compute averages and plot the distribution of total customers across simulated weeks.


Randomize customer arrivals and extreme heat events, aggregate daily outcomes over a week and repeat for 10,000 trials.

## Interpretation and next steps

The illustrative week served 127 customers, but the simulated mean is 143.93. In the repeated model, the 10th and 90th percentiles are 120 and 168 customers respectively. These are simulation percentiles, not real demand forecasts.

Calibrate assumptions against actual customer and weather data and validate the model before making staffing or sales decisions.

## Evidence and attribution

Adapted from a supplied course case study. Random outputs vary; trial count is a model setting, not a sales result.

[Review selected source code](https://github.com/Lanunez1/Coding-Samples/tree/main/simulation) — see attribution and validation notes.

[Return to portfolio](../README.md)

