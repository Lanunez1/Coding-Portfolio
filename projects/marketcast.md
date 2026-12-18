# MarketCast — Stock Forecasting

**Python · statsmodels · scikit-learn** · Documented local test · synthetic data

Evaluates an ARIMA forecast against a naive benchmark using synthetic price data.

## The problem

Does a more sophisticated forecasting model produce lower one-step-ahead error than simply carrying forward the most recent observed value?

A financial forecasting workflow needs a meaningful baseline and a time-ordered evaluation. The purpose of this exercise is to demonstrate that workflow, not to claim profitable investment predictions.

## At a glance

- **250** — Synthetic observations
- **30** — Held-out observations
- **1.0142** — Naive MAE, documented run


## Documented output

![Forecast error (MAE)](../visuals/marketcast.svg)

## Additional visual evidence

![Synthetic series and held-out evaluation period](../visuals/marketcast-input.webp)

*Recreated from the fixed-seed synthetic data generator in the existing demo. This is the input series—not a newly fitted forecast. The error comparison below is from the previously documented offline run.*

## Approach and methodology

1. **Create a reproducible series:** Generate 250 synthetic observations with a fixed random seed; no real security prices are used.
2. **Respect the time split:** Reserve the final 30 observations and train on the preceding observations.
3. **Forecast one step ahead:** Fit ARIMA(1,1,1) on available history; append each actual observation only after its prediction.
4. **Evaluate against a baseline:** Calculate mean absolute error for ARIMA and the previous-day prediction on the same holdout.


Generate a synthetic price series, produce rolling one-day-ahead predictions and compare mean absolute error over the test period.

## Interpretation and next steps

The documented naive benchmark achieved MAE 1.0142 versus 1.0160 for ARIMA. The margin is small, but it underscores that additional model complexity is not proof of better predictions.

Reproduce forecast metrics in a dependency-complete environment, then investigate multiple chronological splits and uncertainty. No live-market dashboard or trading performance is verified.

## Evidence and attribution

Adaptation of supplied HWK4 notebook. The naive benchmark marginally outperformed ARIMA in the documented offline run. No live-market performance or investment claim. Original live dashboard not verified.

[Review selected source code](https://github.com/Lanunez1/Coding-Samples/tree/main/marketcast) — see attribution and validation notes.

[Return to portfolio](../README.md)

