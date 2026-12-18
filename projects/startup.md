# Startup Investment Optimization

**Python · SciPy · MILP** · Execution verified · course-case adaptation

Selects hypothetical investment opportunities under capital and portfolio restrictions.

## The problem

Which hypothetical investment projects should be selected when capital, risk, sector exposure and duration restrictions interact?

Capital budgeting is a constrained selection problem: choosing a combination of projects differs from ranking them individually by return. This educational formulation demonstrates two distinct decision objectives.

## At a glance

- **$238M** — Modeled maximum expected return
- **$79M** — Minimum modeled capital at target
- **2** — Optimization scenarios

## Project overview

![Startup Investment Optimization conceptual diagram](../visuals/startup.svg)

## Optimization results

Both binary MILP scenarios solved successfully using the committed SciPy implementation and the bundled course-case input. Built-in feasibility assertions passed.

| Scenario | Capital ($M) | Expected return ($M) |
| --- | --- | --- |
| Maximize expected return (budget $100M) | 99 | 238 |
| Minimize capital (target $200M) | 79 | 200 |

The first scenario selects six candidate investments; the second selects five. These are hypothetical course-case objectives, not actual returns, portfolios, or investment recommendations.

*Run: December 18, 2026 · main.py · SciPy MILP. AI-assisted adaptation of supplied course exercise.*

## Additional visual evidence

![Modeled capital and expected return by scenario](../visuals/startup-scenarios.webp)

*Redrawn from the verified December 18, 2026 run. Dollar amounts are hypothetical source-model inputs and outputs, not real portfolio performance.*

## Approach and methodology

1. **Represent selection:** Use one binary variable per candidate investment, indicating select or exclude.
2. **Encode restrictions:** Apply limits on sector exposure, risk composition and project duration; add scenario-specific capital or return bounds.
3. **Solve both objectives:** Use SciPy mixed-integer linear programming to maximize expected return with a $100M budget, then minimize capital with a $200M target.
4. **Check feasibility:** Validate the selected binary allocation against all encoded lower and upper bounds.


Two binary optimization scenarios: maximize expected return under a capital budget, or minimize capital for a target expected return. Sector, risk and duration restrictions are applied.

## Interpretation and next steps

The maximum-return solution chooses six projects, using $99M to reach a modeled $238M expected return. The target-return solution chooses five, using $79M to reach the $200M target. Neither represents realized investment results.

In a decision-support setting, test how candidate uncertainty, budget changes and scenario restrictions alter the selection before interpreting the modeled frontier.

## Evidence and attribution

Open-source adaptation of supplied course exercise with AI assistance. The committed model was executed successfully on December 18, 2026. No real investment results.

[Return to portfolio](../README.md)

