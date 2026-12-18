# Distribution Route Optimization

**Python · SciPy · Set partitioning** · Execution verified · course-case adaptation

Selects routes to serve distribution centers exactly once while minimizing mileage.

## The problem

How much does the least-mileage route plan change when a maximum expected-demand restriction is imposed on each selected route?

Routing decisions balance service coverage, capacity and travel cost. Instead of generating a geographic map or a new route sequence, this formulation selects among predefined routes in the educational source case.

## At a glance

- **7,922** — Miles, no route cap
- **8,267** — Miles, capped scenario
- **+4.35%** — Modeled mileage increase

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

## Approach and methodology

1. **Encode candidate routes:** Construct a binary coverage matrix indicating which distribution centers each candidate route serves.
2. **Enforce complete coverage:** Require every distribution center to appear in exactly one chosen route.
3. **Compare capacity scenarios:** Minimize total mileage first without a demand cap, then exclude routes whose expected demand exceeds 27,000 pounds.
4. **Verify route selection:** Check exact coverage and route eligibility for the two optimized selections.


Compare a set-partitioning model with and without a maximum expected-demand restriction per route.

## Interpretation and next steps

Both solutions choose seven routes; the capacity-restricted plan travels 345 additional miles. Three selected routes remain common, while four are replaced in each solution. This isolates the effect of the course-case demand limit.

For real operations, confirm demand estimates, vehicle capacities, route feasibility and service requirements; do not interpret the conceptual route diagram as a geographic map.

## Evidence and attribution

Open-source adaptation of supplied course exercise with AI assistance. The committed model was executed successfully on December 18, 2026. Diagram is conceptual, not a geographic map.

[Return to portfolio](../README.md)

