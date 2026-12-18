# Bond Portfolio Allocation

**Python · SciPy · Linear programming** · Execution verified · course-case adaptation

Optimizes yield subject to budget, quality, maturity and municipal allocation constraints.

## Project overview

![Bond Portfolio Allocation conceptual diagram](../visuals/bonds.svg)

## Optimization results

The committed linear program solved and passed its constraint feasibility checks. It allocated 6.428571 of the budget limit of 10 in the original model's allocation units, across three candidate bonds.

| Result | Value |
| --- | --- |
| Objective (original model units) | 0.392571 |
| Allocation (original units) | 6.428571 |
| Weighted quality | 1.400000 |
| Weighted maturity | 5.000000 |

The optimizer is allowed to allocate less than the budget maximum. Objective and allocation units are retained from the supplied educational model; the objective is not represented as a percentage yield or real investment performance.

*Run: December 18, 2026 · main.py · SciPy HiGHS. AI-assisted adaptation of supplied course exercise.*

## Methodology

Use continuous decision variables and linear inequalities to find a feasible allocation that maximizes the model's yield objective.

## Evidence and attribution

Open-source adaptation of supplied course exercise with AI assistance. The committed model was executed successfully on December 18, 2026. Not an investment recommendation.

[Return to portfolio](../README.md)
