# Diet Cost Optimization

**Python · SciPy · Linear programming** · Execution verified · educational LP

Minimizes modeled food cost under educational nutrient constraints.

## The problem

Can a continuous optimization formulation find a feasible low-cost solution while satisfying its bundled educational constraints?

The project is a mathematical demonstration of objective functions, inequality restrictions and solver testing. It is not a nutrition plan, a dietary recommendation or advice on what to eat.

## At a glance

- **LP** — Continuous optimization
- **HiGHS** — Numerical solver
- **Passed** — Feasibility assertions

## Project overview

![Diet Cost Optimization conceptual diagram](../visuals/diet.svg)

## Solver validation

The committed AI-assisted implementation completed successfully using its bundled educational example. SciPy HiGHS returned an optimal solution and the script's non-negativity and constraint-feasibility checks passed.

This demonstrates linear programming and numerical verification only. No food quantities, meal plan, or personal dietary guidance are presented.

*Run: December 18, 2026 · main.py · SciPy HiGHS. New AI-assisted implementation of supplied parameter template.*

## Approach and methodology

1. **Represent decision variables:** Use nonnegative continuous variables for the educational model.
2. **Define the objective:** Represent the source-case cost objective as a linear function.
3. **Apply the constraints:** Encode the supplied mathematical bounds and solve with SciPy HiGHS.
4. **Check solver status:** Confirm an optimal result and validate nonnegativity and constraint feasibility.


Select continuous serving quantities with minimum and maximum nutrient constraints and minimize the modeled total cost.

## Interpretation and next steps

The verified run demonstrates a successful solver workflow, not nutritional adequacy or the suitability of any real-world diet.

Document the formulation, test behavior on feasible and infeasible educational input instances, and keep specific food quantities and personal dietary guidance out of the portfolio.

## Evidence and attribution

New implementation of a supplied parameter-only course template. The committed model ran successfully and passed built-in feasibility assertions on December 18, 2026. Educational mathematical example, not dietary guidance.

[Return to portfolio](../README.md)

