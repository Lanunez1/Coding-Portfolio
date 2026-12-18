# Higher Education and Graduate Earnings

**Stata · Econometrics** · Reported study results · replication pending

Examines the relationship between institutional spending, tuition and graduate earnings.

## The problem

Do differences in university instructional spending and tuition correspond to differences in graduates’ subsequent earnings after accounting for institutional characteristics?

The question matters to universities, policy researchers and prospective students evaluating higher-education investment. The analysis compares institution-cohort outcomes rather than tracking individual students, so the distinction between association and causal impact is central.

## At a glance

- **3** — Earnings horizons
- **1,219** — Observations in ten-year baseline
- **+$187.63** — Ten-year baseline coefficient, p = .008

## Project overview

![Higher Education and Graduate Earnings conceptual diagram](../visuals/education.svg)

## Research findings

The final collaborative paper estimates conditional associations between annual instructional spending per full-time-equivalent (FTE) student and median graduate earnings. The baseline models use OLS with institutional controls, state and graduation-cohort fixed effects, and university-clustered standard errors.

![Chart of baseline regression estimates: $87.712 at one year (p=.102), $122.749 at five years (p=.008), and $187.625 at ten years (p=.008)](../visuals/education-results.png)

*Redrawn from Table 2 of the final paper. Values are associated annual median earnings changes per additional $1,000 of annual spending per FTE, in constant 2023 dollars.*

| Earnings horizon | Coefficient (USD) | p-value | Institution-cohort N |
| --- | --- | --- | --- |
| 1 year | +87.712 | 0.102 | 2,778 |
| 5 years | +122.749 | 0.008 | 2,292 |
| 10 years | +187.625 | 0.008 | 1,219 |

The one-year estimate is not statistically significant at 5%. The five-year estimate loses significance in a common sample (p = 0.105) and after removing four high-spending observations (p = 0.159). The ten-year coefficient remains significant in the common sample, but is significant only at 10% in the expanded-controls model. The horizons use different samples, and findings are not causal effects or individual earnings growth.

*Source: Luis A. Nunez, Lucas Estrada and Luka Pilipovic, Returns to Higher Education: Institutional Spending, Tuition, and Graduate Earnings One, Five, and Ten Years After Graduation (December 10, 2026), Tables 2–4 and main results section. Reported results; the Stata replication has not been independently rerun.*

## Approach and methodology

1. **Construct the panel:** Combine institution-level expenditure, tuition, controls and cohort-specific earnings; express monetary measures in constant 2023 dollars.
2. **Estimate baseline models:** Fit OLS separately at one, five and ten years, including state and cohort fixed effects and university-clustered standard errors.
3. **Stress-test results:** Compare common-sample estimates, expanded controls and sensitivity to high-spending observations.
4. **Interpret responsibly:** Report statistical significance, sample differences and limitations rather than attributing all earnings differences to spending.


Compare earnings at one, five and ten years after graduation using econometric specifications and robustness analysis.

## Interpretation and next steps

The stronger reported long-horizon association is a useful research finding, but sensitivity analyses show why a single significant coefficient is not sufficient evidence for a policy conclusion.

Reproduce the tables against the original inputs and document sample construction, model specifications and sensitivity analysis in a replicable Stata workflow.

## Evidence and attribution

Collaborative coursework with Luis A. Nunez, Lucas Estrada and Luka Pilipovic. AI-assisted replication materials. The reported paper results are shown above; the replication has not been fully verified.

[Review selected source code](https://github.com/Lanunez1/Coding-Samples/tree/main/stata-econometrics) — see attribution and validation notes.

[Return to portfolio](../README.md)

