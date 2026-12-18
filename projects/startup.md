# Startup Investment Optimization

**Python · SciPy · MILP** · Execution verified · course-case adaptation

Selects hypothetical investment opportunities under capital and portfolio restrictions.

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

## Methodology

Two binary optimization scenarios: maximize expected return under a capital budget, or minimize capital for a target expected return. Sector, risk and duration restrictions are applied.

## Evidence and attribution

Open-source adaptation of supplied course exercise with AI assistance. The committed model was executed successfully on December 18, 2026. No real investment results.

[Return to portfolio](../README.md)
