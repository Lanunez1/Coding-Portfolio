# Higher Education and Graduate Earnings

**Stata · Econometrics** · Reported study results · replication pending

Examines the relationship between institutional spending, tuition and graduate earnings.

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

## Methodology

Compare earnings at one, five and ten years after graduation using econometric specifications and robustness analysis.

## Evidence and attribution

Collaborative coursework with Luis A. Nunez, Lucas Estrada and Luka Pilipovic. AI-assisted replication materials. The reported paper results are shown above; the replication has not been fully verified.

[Return to portfolio](../README.md)
