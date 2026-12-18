# Distribution Route Optimization

**Python · SciPy · Set partitioning** · Execution verified · course-case adaptation

Selects routes to serve distribution centers exactly once while minimizing mileage.

## Project overview

![Distribution Route Optimization conceptual diagram](../visuals/routing.svg)

## Optimization results

The committed set-partitioning optimizer solved both scenarios and verified that every distribution center was covered exactly once and capacity bounds were satisfied.

![Mileage comparison: 7,922 miles unrestricted and 8,267 miles with a 27,000-pound route cap](../visuals/routing-results.png)

*Chart redrawn from the newly executed optimization output.*

| Scenario | Total miles | Routes selected |
| --- | --- | --- |
| No route cap | 7,922 | 7 |
| 27,000 lb route cap | 8,267 | 7 |

The capacity restriction increases optimal modeled travel by 345 miles, or approximately 4.35%. This is a course-case comparison, not a live logistics operational result.

*Run: December 18, 2026 · main.py · SciPy MILP. AI-assisted adaptation of supplied course exercise.*

## Methodology

Compare a set-partitioning model with and without a maximum expected-demand restriction per route.

## Evidence and attribution

Open-source adaptation of supplied course exercise with AI assistance. The committed model was executed successfully on December 18, 2026. Diagram is conceptual, not a geographic map.

[Return to portfolio](../README.md)
