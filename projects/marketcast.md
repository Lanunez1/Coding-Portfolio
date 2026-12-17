# MarketCast — Stock Forecasting

**Python · statsmodels · scikit-learn** · Documented local test · synthetic data

Evaluates an ARIMA forecast against a naive benchmark using synthetic price data.

## Documented output

![Forecast error (MAE)](../visuals/marketcast.svg)

## Methodology

Generate a synthetic price series, produce rolling one-day-ahead predictions and compare mean absolute error over the test period.

## Evidence and attribution

Adaptation of supplied HWK4 notebook. The naive benchmark marginally outperformed ARIMA in the documented offline run. No live-market performance or investment claim. Original live dashboard not verified.

[Return to portfolio](../README.md)
