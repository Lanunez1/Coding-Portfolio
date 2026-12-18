# Bond Portfolio Allocation

**Python · SciPy · Linear programming** · Execution verified · course-case adaptation

Optimizes yield subject to budget, quality, maturity and municipal allocation constraints.

## The problem

How should a portfolio allocate across candidate bonds when modeled yield must be optimized subject to multiple investment-policy restrictions?

A fixed-income allocation model illustrates how constraints can interact to change the optimal allocation. The course case permits unused budget, so full deployment is not required.

## At a glance

- **6.43 / 10** — Allocated versus maximum budget units
- **3** — Bonds selected
- **5.00** — Weighted maturity, source units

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

## Additional visual evidence

![Verified allocation and remaining budget](../visuals/bonds-allocation.webp)

*Redrawn from solver output. Anonymous candidate labels and original allocation units are retained; the unallocated amount is the budget limit minus the allocated total.*

## Approach and methodology

1. **Define allocations:** Create one nonnegative continuous decision variable for each candidate bond.
2. **Define the objective:** Maximize the sum of yield coefficients multiplied by allocation amounts, using source-model units.
3. **Constrain the portfolio:** Limit total allocation, weighted quality, weighted maturity and municipal allocation through linear inequalities.
4. **Solve and validate:** Use SciPy HiGHS, check feasibility, and summarize nonzero allocations and weighted characteristics.


Use continuous decision variables and linear inequalities to find a feasible allocation that maximizes the model's yield objective.

## Interpretation and next steps

The optimum allocates approximately 6.43 of 10 available units across three bonds and satisfies the quality and maturity limits. An allocation of less than the maximum budget is allowed by the formulation.

Before translating this educational model into a realistic portfolio problem, clarify yield conventions, risk, liquidity and units, and test alternative constraints.

## Evidence and attribution

Open-source adaptation of supplied course exercise with AI assistance. The committed model was executed successfully on December 18, 2026. Not an investment recommendation.

[Return to portfolio](../README.md)

