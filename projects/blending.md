# Gasoline Blending Optimization

**Python · NumPy · SciPy** · Execution verified · course-case adaptation

Maximizes profit while meeting supply, delivery and octane restrictions.

## The problem

How can a producer maximize modeled profit when input availability, product demand and minimum quality restrict the possible blend?

A blending formulation links operational decisions to profitability. Each input can be distributed across products, but feasible production requires respecting both capacity and product specifications.

## At a glance

- **2.97M** — Optimal profit, model units
- **190,000** — Total quantity, source units
- **3** — Finished product grades

## Project overview

**2,970,000** — Documented optimal profit · original model units

![Gasoline Blending Optimization conceptual diagram](../visuals/blending.svg)

## Optimization results

The committed linear program returned an optimal objective of 2,970,000 in source-model profit units. All supply, nonnegativity, delivery and minimum octane assertions passed.

| Product | Optimal quantity (source units) | Achieved octane |
| --- | --- | --- |
| Regular | 80,000 | 87.00 |
| Plus | 70,000 | 90.86 |
| Premium | 40,000 | 93.00 |

The model used 190,000 total quantity units. These figures are results from an educational case, not actual business profit or production data.

*Run: December 18, 2026 · blending.py · SciPy HiGHS. Adaptation of supplied course solution.*

## Additional visual evidence

![Component allocation by finished product](../visuals/blending-composition.webp)

*Stacked quantities redrawn from the actual solver output. Total quantities are 80,000 regular, 70,000 plus and 40,000 premium in source-model units; component entries are rounded.*

## Approach and methodology

1. **Represent the blend:** Use a nonnegative decision variable for every component-to-product allocation.
2. **Calculate the objective:** Maximize modeled revenue less component cost across the allocation matrix.
3. **Encode operational constraints:** Enforce component supply bounds, product delivery ranges and minimum weighted octane for each product.
4. **Verify the optimum:** Solve with SciPy HiGHS and assert delivery, supply, nonnegativity and quality feasibility.


Model component-to-product allocations as a linear program and check the feasibility of the resulting blend.

## Interpretation and next steps

All three product quantities reached their modeled upper delivery limits. The regular and premium octane specifications are exactly met in the displayed result, while the plus blend exceeds its minimum.

Explore how changes in costs, available inputs and product demand affect the optimum; the course case is not an actual refinery production plan.

## Evidence and attribution

SciPy HiGHS adaptation of a supplied course solution. The displayed value was reproduced on December 18, 2026; it is not actual business profit. Original authorship is not claimed.

[Return to portfolio](../README.md)

