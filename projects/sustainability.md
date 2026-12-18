# AI and Environmental Sustainability in Finance

**Machine learning research · Environmental analytics** · Reported group results · original model unavailable

Explores the environmental implications of adopting AI in financial services.

## The problem

How can a financial institution evaluate the environmental implications of deploying AI, including the water and carbon footprint of computing?

AI infrastructure decisions involve more than model performance. The team examined resource requirements and environmental indicators to frame sustainability considerations alongside business adoption.

## At a glance

- **3** — Group models (résumé)
- **5** — Reported WUE predictions shown
- **BNY** — Team presentation audience

## Project overview

![AI and Environmental Sustainability in Finance conceptual diagram](../visuals/sustainability.svg)

## Reported environmental model results

The group presentation documented a random forest regression for water usage effectiveness (WUE) and a separate carbon-emissions prediction model. The table below reproduces the five lowest predicted WUE values reported on slide 10.

![Original slide excerpt showing five states and their predicted water usage effectiveness](../visuals/sustainability-wue-source.png)

*Cropped table from the original CMU Business Analytics Summer Summit / BNY Group 5 presentation, slide 10.*

| State | Predicted WUE |
| --- | --- |
| Wisconsin | 1.010185 |
| New York | 1.010190 |
| Michigan | 1.010222 |
| New Hampshire | 1.010244 |
| Maine | 1.010254 |

These are model predictions reported by the team, not measured facility-level water use. The differences are very small and no uncertainty intervals or validation metrics are available in the retained result table. The original model code and inputs are unavailable; the predictions and state ordering have not been independently reproduced and should not be used as a siting recommendation.

*Source: Carnegie Mellon Business Analytics Summer Summit, BNY, Group 5 (2025), AI+S-BNY-Group5.pdf, slides 8–10. Collaborative research.*

## Approach and methodology

1. **Frame the problem:** Consider AI computation, data-center resources and environmental factors relevant to financial services.
2. **Build predictive models:** Use statistical learning, including a random forest regression for water usage effectiveness and a separate carbon-emissions model.
3. **Summarize reported outputs:** Communicate the model’s environmental estimates in the team presentation, including predicted WUE values.
4. **Qualify the predictions:** Distinguish predicted values from observed water use; note that retained results lack independent replication and uncertainty estimates.


The collaborative team considered random forest regression for water usage effectiveness, predictive carbon-emissions modeling and computational requirements.

## Interpretation and next steps

The presentation shows how analytics can help frame an environmental impact assessment. The very narrow spread in reported WUE predictions does not establish a meaningful state ranking or a siting recommendation.

Recover the original feature definitions, training data, model evaluation and sensitivity checks before presenting these values as validated comparative estimates.

## Evidence and attribution

Carnegie Mellon Business Analytics Summer Summit, BNY, Group 5 (2025). Original model code and data unavailable. The original presentation's reported predictions are shown above; they have not been independently reproduced.

[Return to portfolio](../README.md)

