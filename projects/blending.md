# Gasoline Blending Optimization

**Python · NumPy · SciPy** · Execution verified · course-case adaptation

Maximizes profit while meeting supply, delivery and octane restrictions.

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

## Methodology

Model component-to-product allocations as a linear program and check the feasibility of the resulting blend.

## Evidence and attribution

SciPy HiGHS adaptation of a supplied course solution. The displayed value was reproduced on December 18, 2026; it is not actual business profit. Original authorship is not claimed.

[Return to portfolio](../README.md)
