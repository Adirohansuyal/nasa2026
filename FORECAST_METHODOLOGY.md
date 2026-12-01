# EARTHPULSE-X: Forecasting with Uncertainty Bands

### Seasonal Autoregressive Ridge Regression (SeasonalAR)

<p align="center">
  <img src="images/img1.png" alt="EARTHPULSE-X Forecasting Dashboard" width="100%"/>
</p>

<p align="center">
  <img src="images/img2.png" alt="LST Full Forecast Table with Prediction Intervals" width="100%"/>
</p>

---

## 1. Overview

EARTHPULSE-X implements an interpretable, lightweight forecasting framework based on **Seasonal Autoregressive Ridge Regression (SeasonalAR)** to predict future environmental conditions across multiple satellite-derived variables.

Instead of relying on computationally expensive architectures such as LSTM or Prophet, the framework combines autoregressive features, Fourier-based seasonal representations, and Ridge Regression to capture temporal dependencies and recurring environmental patterns.

The forecasting framework is designed to work with five environmental time series:

| # | Variable | Description |
|---|---|---|
| 1 | **LST** | Land Surface Temperature |
| 2 | **NDVI** | Normalized Difference Vegetation Index |
| 3 | **SMAP-AM** | SMAP Soil Moisture – Morning Overpass |
| 4 | **SMAP-PM** | SMAP Soil Moisture – Evening Overpass |
| 5 | **GPM** | GPM Precipitation |

A key component of this methodology is **uncertainty quantification**. Rather than producing only a single predicted value, the model generates **80% and 95% prediction intervals**, representing the range of plausible future observations.

---

## 2. Feature Engineering: Autoregressive Lags and Fourier Seasonality

The `_build_features()` function transforms monthly observations into a structured feature matrix containing historical dependencies, seasonal patterns, and long-term temporal information.

### 2.1 Autoregressive Lag Features

The model incorporates historical observations at the following time steps:

| Lag | Interpretation |
|---|---|
| $t-1$ | Previous month's observation |
| $t-2$ | Observation from two months earlier |
| $t-3$ | Observation from three months earlier |
| $t-6$ | Observation from six months earlier |
| $t-12$ | Observation from the same month in the previous year |

The complete autoregressive feature vector is:

$$\boxed{L_t = [Y_{t-1},\ Y_{t-2},\ Y_{t-3},\ Y_{t-6},\ Y_{t-12}]}$$

The 12-month lag is particularly important for environmental monitoring in Uttarakhand because it provides information about the corresponding period in the previous annual seasonal cycle.

### 2.2 Fourier Harmonics

Seasonal behaviour is represented using Fourier transformations.

**Sine component:**

$$\boxed{F_{k,t}^{\sin} = \sin\!\left(\frac{2\pi k\, m_t}{12}\right)}$$

**Cosine component:**

$$\boxed{F_{k,t}^{\cos} = \cos\!\left(\frac{2\pi k\, m_t}{12}\right)}$$

Where:
- $m_t$ represents the calendar month
- $k = 1, 2, 3$ represents the harmonic order
- $12$ represents the annual seasonal period

The complete Fourier feature vector is:

$$F_t = \left[\sin\!\left(\frac{2\pi k\, m_t}{12}\right),\ \cos\!\left(\frac{2\pi k\, m_t}{12}\right)\right]_{k=1}^{3}$$

These features capture recurring annual patterns, including seasonal variations associated with monsoon and non-monsoon periods.

### 2.3 Linear Trend Index

A normalized temporal index is included to represent gradual long-term changes:

$$\boxed{T_i = \frac{i}{n}}$$

Where:
- $i$ is the observation index
- $n$ is the total number of observations

### 2.4 Complete Feature Vector

All engineered features are combined into a single input vector:

$$\boxed{X_t = [L_t,\ F_t,\ T_t]}$$

This allows the model to learn from historical observations, recurring seasonal patterns, and long-term temporal behaviour simultaneously.

---

## 3. Seasonal Autoregressive Ridge Regression

The engineered features are supplied to a Ridge Regression model.

### 3.1 Prediction Equation

The model predicts the environmental variable using:

$$\boxed{\hat{Y}_t = X_t \beta}$$

Where:
- $X_t$ represents the engineered feature vector
- $\beta$ represents learned regression coefficients
- $\hat{Y}_t$ represents the predicted environmental observation

### 3.2 Ridge Regression Objective Function

Ridge Regression minimizes the following objective function:

$$\boxed{\min_{\beta} \left[\sum_{i=1}^{n}(Y_i - X_i\beta)^2 + \alpha\sum_{j=1}^{p}\beta_j^2\right]}$$

Where:
- $X$ represents the engineered feature matrix
- $Y$ represents observed environmental values
- $\beta$ represents learned regression coefficients
- $\alpha$ controls L2 regularization
- $p$ represents the number of model features

**Why Ridge Regression?**

Autoregressive lag features are often correlated because adjacent observations contain overlapping temporal information. Ridge Regression introduces L2 regularization to reduce coefficient instability and control overfitting. The regularization parameter $\alpha$ is selected through rolling or expanding-window cross-validation. Feature scaling is applied before model fitting to ensure that features with different numerical ranges do not disproportionately influence the regression.

---

## 4. Uncertainty Quantification: Empirical Residual Bootstrap

A conventional forecasting model provides a point estimate. However, environmental systems contain substantial variability and uncertainty. EARTHPULSE-X addresses this limitation through **Empirical Residual Bootstrap Simulation**.

### Step 1: Residual Estimation

After fitting the model, historical residuals are calculated:

$$\boxed{e_t = Y_t - \hat{Y}_t}$$

Where:
- $Y_t$ represents the actual observation
- $\hat{Y}_t$ represents the fitted prediction
- $e_t$ represents the residual error

### Step 2: Bootstrap Simulation

The framework generates **1,000 simulated forecast paths**. For every simulation:

1. Historical residuals are randomly sampled with replacement.
2. Sampled residuals are incorporated into the recursive forecasting process.
3. The process is repeated across the required forecast horizon.
4. Each simulation generates a possible future trajectory.

The recursive simulation can be represented as:

$$\boxed{\hat{Y}_{T+h}^{(b)} = f\!\left(X_{T+h}^{(b)}\right) + e_{b,h}^{*}}$$

Where:
- $b$ represents the bootstrap simulation index
- $h$ represents the forecast horizon
- $T$ represents the last observed time point
- $f(X)$ represents the trained Ridge Regression prediction
- $e_{b,h}^{*}$ represents the sampled residual

The simulated prediction is used to update autoregressive lag features for subsequent forecast steps. This approach uses the **empirical distribution of historical residuals** rather than assuming that forecast errors necessarily follow a Gaussian distribution.

### Step 3: Prediction Interval Construction

The simulated trajectories are aggregated using empirical percentiles.

| Prediction Interval | Lower Bound | Upper Bound |
|---|---|---|
| 80% PI | 10th percentile | 90th percentile |
| 95% PI | 2.5th percentile | 97.5th percentile |

**80% Prediction Interval:**

$$\boxed{PI_{80} = [Q_{0.10},\; Q_{0.90}]}$$

**95% Prediction Interval:**

$$\boxed{PI_{95} = [Q_{0.025},\; Q_{0.975}]}$$

Where $Q_p$ represents the empirical $p$-th percentile of simulated predictions.

The framework consequently produces point forecasts, 80% prediction intervals, and 95% prediction intervals. The intervals communicate forecast uncertainty and provide a more informative representation of future environmental conditions.

---

## 5. Prediction Interval Calibration: Walk-Forward Cross-Validation

Bootstrap-derived uncertainty intervals are further calibrated using historical out-of-sample forecasting errors. EARTHPULSE-X employs an **expanding-window walk-forward validation strategy** with 12 splits.

### 5.1 Calibration Procedure

1. Train the model using an initial historical window.
2. Forecast observations in the subsequent validation window.
3. Calculate absolute forecasting errors for each forecast lead.
4. Repeat the procedure using progressively expanding training windows.
5. Collect held-out errors across validation splits.
6. Estimate conformal quantile-based uncertainty radii.

### 5.2 Absolute Forecasting Error

$$\boxed{E_t = |Y_t - \hat{Y}_t|}$$

Where:
- $Y_t$ represents the actual held-out observation
- $\hat{Y}_t$ represents the out-of-sample forecast
- $E_t$ represents the absolute forecasting error

### 5.3 Conformal Quantile

The conformal radius is estimated using:

$$\boxed{q_{\alpha} = \text{Quantile}\left(|Y_t - \hat{Y}_t|,\; 1 - \alpha\right)}$$

For finite-sample split conformal calibration, the adjusted quantile rank is:

$$\boxed{k = \left\lceil (n+1)(1-\alpha) \right\rceil}$$

Where $n$ represents the number of calibration errors.

### 5.4 Final Uncertainty Radius

The final interval radius is determined by comparing bootstrap and cross-validation uncertainty estimates.

For the 80% prediction interval:

$$\boxed{R_{80} = \max\!\left(R_{80}^{\text{boot}},\ R_{80}^{\text{CV}}\right)}$$

For the 95% prediction interval:

$$\boxed{R_{95} = \max\!\left(R_{95}^{\text{boot}},\ R_{95}^{\text{CV}},\ R_{80}\right)}$$

### 5.5 Final Prediction Intervals

The resulting prediction intervals are constructed around the point forecast using the calibrated radii.

**80% Prediction Interval:**

$$\boxed{PI_{80} = \bigl[\,\hat{Y}_{T+h} - R_{80},\;\hat{Y}_{T+h} + R_{80}\,\bigr]}$$

**95% Prediction Interval:**

$$\boxed{PI_{95} = \bigl[\,\hat{Y}_{T+h} - R_{95},\;\hat{Y}_{T+h} + R_{95}\,\bigr]}$$

This additional calibration step helps prevent uncertainty intervals from becoming unrealistically narrow.

> **Methodological note:** Conformal calibration provides finite-sample coverage under appropriate assumptions. Because environmental time series exhibit temporal dependence and autocorrelation, actual coverage should be assessed empirically using held-out observations rather than treated as an unconditional guarantee.

---

## 6. Automated Model Selection Through Rolling Cross-Validation

The forecasting framework evaluates four candidate configurations to identify the most suitable feature and regularization combination.

| Configuration | AR Lags | Fourier Order | Ridge $\alpha$ |
|---|---|---|---|
| Model 1 | 1, 2, 3, 6, 12 | 3 | 1.0 |
| Model 2 | 1, 2, 3, 12 | 1 | 1.0 |
| Model 3 | 1, 2, 3, 6, 12 | 1 | 10.0 |
| Model 4 | 1, 12 | 1 | 10.0 |

The `select_model_config()` function evaluates these configurations through expanding-window cross-validation.

### 6.1 Mean Absolute Error (MAE)

The primary selection metric is Mean Absolute Error:

$$\boxed{MAE = \frac{1}{n}\sum_{i=1}^{n}|Y_i - \hat{Y}_i|}$$

Where:
- $Y_i$ represents the actual observation
- $\hat{Y}_i$ represents the predicted observation
- $n$ represents the number of validation observations

### 6.2 Optimal Configuration Selection

The configuration achieving the lowest validation MAE is selected:

$$\boxed{M^* = \arg\min_{M_j} MAE(M_j)}$$

Model selection is performed **independently for each environmental variable**. LST, NDVI, SMAP-AM, SMAP-PM, and GPM can therefore use different optimal configurations. This variable-specific selection allows the forecasting system to accommodate the different temporal characteristics of temperature, vegetation, soil moisture, and precipitation.

---

## 7. Drought Risk Assessment: PDSI-Inspired Composite Index

Beyond individual environmental forecasts, EARTHPULSE-X integrates multiple environmental signals into a composite drought-risk indicator. The methodology combines four standardized environmental variables: LST, NDVI, SMAP Soil Moisture, and GPM Precipitation.

### 7.1 Standardized Environmental Signals

Each variable is converted into a standardized anomaly (Z-score) to make the signals comparable:

$$\boxed{Z_v = \frac{X_v - \mu_v}{\sigma_v}}$$

Where:
- $X_v$ represents the observed or forecast variable value
- $\mu_v$ represents the reference mean
- $\sigma_v$ represents the reference standard deviation
- $Z_v$ represents the standardized anomaly

### 7.2 Weighted Composite Calculation

The composite drought signal is calculated as:

$$\boxed{C = 0.20\,Z_{LST} - 0.25\,Z_{NDVI} - 0.35\,Z_{SMAP} - 0.20\,Z_{GPM}}$$

The weighting scheme reflects the following interpretation:

| Variable | Weight | Drought Interpretation |
|---|---|---|
| LST | +0.20 | Higher temperature increases drought signal |
| NDVI | −0.25 | Lower vegetation greenness increases drought signal |
| SMAP | −0.35 | Lower soil moisture increases drought signal |
| GPM | −0.20 | Lower precipitation increases drought signal |

Soil moisture receives the highest absolute weight (0.35) because it provides a direct indication of terrestrial moisture conditions.

### 7.3 Logistic Risk Scaling

The composite value is transformed into a bounded 0–100 score:

$$\boxed{D = \frac{100}{1 + e^{-C}}}$$

Where:
- $C$ represents the weighted composite anomaly
- $e$ represents Euler's mathematical constant
- $D$ represents the scaled drought-risk indicator

Higher values indicate a stronger combined drought-related environmental signal.

> **Important:** This is a PDSI-inspired composite indicator, not an official Palmer Drought Severity Index calculation. Its weights and risk thresholds require empirical validation before being interpreted as calibrated drought probabilities.

---

## 8. Forecast Echoes: Historical Analogue-Based Explainability

EARTHPULSE-X additionally incorporates a historical analogue mechanism called **Forecast Echoes**. The purpose is to identify historical periods that exhibit environmental patterns similar to the predicted future conditions.

### 8.1 Working Mechanism

1. Extract the forecast Z-scores for all five environmental variables.
2. Identify historical observations corresponding to the same calendar month.
3. Represent historical and forecast observations in a common standardized feature space.
4. Calculate Euclidean distances between the forecast vector and historical vectors.
5. Identify the closest historical match.

### 8.2 Forecast Feature Vector

The forecast vector is represented as:

$$F = [F_1,\ F_2,\ F_3,\ F_4,\ F_5]$$

### 8.3 Historical Feature Vector

The corresponding historical vector is:

$$H = [H_1,\ H_2,\ H_3,\ H_4,\ H_5]$$

### 8.4 Euclidean Distance Calculation

$$\boxed{d(F,H) = \sqrt{\sum_{j=1}^{5}(F_j - H_j)^2}}$$

Where:
- $F_j$ represents the forecast standardized value
- $H_j$ represents the historical standardized value
- $j$ represents an environmental variable

### 8.5 Closest Historical Analogue

The historical observation with the minimum distance is identified as the closest environmental analogue:

$$\boxed{H^* = \arg\min_{H_i}\, d(F,\, H_i)}$$

This feature improves interpretability by showing historical environmental situations that resemble the predicted future state.

> **Forecast Echoes are explanatory analogues, not additional predictions or evidence that the same historical outcome will necessarily recur.**

---

## 9. Complete Forecasting Pipeline

<p align="center">
  <img src="images/Earth-System Forecasting Workflow.png" alt="Earth-System Forecasting Workflow" width="100%"/>
</p>

The complete methodology follows this sequence:

<table>
<tr>
<td align="center" width="18%">

**① Input Data**

🛰️ Monthly Satellite<br>Time Series<br><br>LST · NDVI<br>SMAP-AM · SMAP-PM<br>GPM<br><br><sub>Apr 2015 – Sep 2025<br>126 months</sub>

</td>
<td align="center" width="4%">➜</td>
<td align="center" width="18%">

**② Feature Engineering**

🔧 AR Lags<br><sub>t-1, t-2, t-3, t-6, t-12</sub><br><br>〰️ Fourier Harmonics<br><sub>sin/cos, k = 1, 2, 3</sub><br><br>📈 Linear Trend<br><sub>i / n</sub>

</td>
<td align="center" width="4%">➜</td>
<td align="center" width="18%">

**③ Model Selection**

🔍 Rolling CV<br><br>Expanding-window MAE<br>across 4 configs<br><br><sub>Selects best lag depth,<br>Fourier order & α<br>per variable</sub>

</td>
<td align="center" width="4%">➜</td>
<td align="center" width="18%">

**④ SeasonalAR Ridge**

🧠 Ridge Regression<br><br>Fitted on scaled<br>feature matrix<br><br><sub>In-sample residuals<br>computed for<br>bootstrap</sub>

</td>
<td align="center" width="4%">➜</td>
<td align="center" width="18%">

**⑤ Recursive Forecast**

🔮 h-step-ahead<br><br>Lag buffer updated<br>at each step<br><br><sub>Point forecast<br>path generated<br>recursively</sub>

</td>
</tr>
</table>

<table>
<tr>
<td align="center" width="18%">

**⑥ Residual Bootstrap**

🎲 1,000 simulated<br>forecast paths<br><br>Residuals resampled<br>with replacement<br><br><sub>Empirical distribution —<br>no Gaussian<br>assumption</sub>

</td>
<td align="center" width="4%">➜</td>
<td align="center" width="18%">

**⑦ Conformal Calibration**

📐 Walk-Forward CV<br>12 splits<br><br>Held-out absolute<br>errors per lead<br><br><sub>Final radius =<br>max(bootstrap, CV)<br>radius</sub>

</td>
<td align="center" width="4%">➜</td>
<td align="center" width="18%">

**⑧ Uncertainty Bands**

📊 Prediction Intervals<br><br>80% PI → [P10, P90]<br>95% PI → [P2.5, P97.5]<br><br><sub>Point forecast +<br>calibrated bands<br>per variable</sub>

</td>
<td align="center" width="4%">➜</td>
<td align="center" width="18%">

**⑨ Drought Risk Score**

🏜️ PDSI-Inspired<br>Composite Index<br><br>Weighted Z-score<br>→ logistic scaling<br><br><sub>0 = no risk<br>100 = extreme<br>drought signal</sub>

</td>
<td align="center" width="4%">➜</td>
<td align="center" width="18%">

**⑩ Forecast Echoes**

🪞 Historical Analogue<br><br>Euclidean distance<br>in Z-score space<br><br><sub>Closest same-month<br>historical pattern<br>identified</sub>

</td>
</tr>
</table>

---

### Summary

| Component | Technique |
|---|---|
| Core model | Seasonal Autoregressive Ridge Regression |
| Seasonality | Fourier harmonics (k = 1, 2, 3) |
| Regularization | Ridge L2 (α selected via rolling CV) |
| Uncertainty | Empirical residual bootstrap (1,000 paths) |
| Interval calibration | Walk-forward conformal prediction (12 splits) |
| Model selection | Expanding-window MAE minimization across 4 configs |
| Drought index | PDSI-inspired weighted Z-score + logistic scaling |
| Explainability | Forecast Echoes via Euclidean nearest-neighbour |
| Data | 126 months · Apr 2015 – Sep 2025 · Uttarakhand, India |
