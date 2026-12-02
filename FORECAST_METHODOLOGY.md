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
  <img src="images/Earth-System%20Forecasting%20Workflow.png" alt="Earth-System Forecasting Workflow" width="100%"/>
</p>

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

---

---

# Physics-Fused Lagged Earth-System Links — What Can Lead What?

> **A Ridge-Regularized Vector Autoregression coupled with a Physics Confidence Engine to explore causal lead-lag associations among NASA satellite signals over Uttarakhand, India.**

<p align="center">
  <img src="images/Screenshot-2026-12-02-10.29.00AM.png" alt="Lagged Earth-System Links — What-If Scenario Interface" width="100%"/>
</p>

<p align="center">
  <img src="images/Screenshot-2026-12-02-10.29.57AM.png" alt="Physics Confidence Check — Penman–Monteith Equation" width="100%"/>
</p>

---

## 1. Overview and Motivation

A central challenge in Earth-system science is not simply *what* is changing, but *what is driving what* — and *how far in the future* does one variable's departure propagate into another. Classical univariate forecasting frameworks cannot answer this question because they treat each signal in isolation.

EARTHPULSE-X addresses this through a **physics-fused multivariable what-if laboratory** that couples two distinct scientific layers:

1. **Statistical Layer** — A Ridge-regularized Vector Autoregression (VAR) model that learns the joint temporal dynamics of five NASA satellite-derived signals simultaneously and allows the user to inject a manual departure into one signal and observe the downstream response in any other signal at a chosen lag.

2. **Physics Confidence Engine** — A rule library of ten canonical Earth-science laws (Penman–Monteith, Clausius–Clapeyron, Arrhenius, Darcy's Law, etc.) that evaluates whether the model's output direction is *consistent* with known physical mechanisms for the active signal pair and calendar season. This layer does not modify the model — it cross-examines it.

The combination ensures that every model output is immediately contextualized: not merely "the model predicts a −0.053 SD shift," but "the model predicts a cooling, and the **Penman–Monteith Equation** independently expects cooling in this season — **High Confidence ✅**."

---

## 2. The Five NASA Satellite Signals

| Key | Full Name | Source | Physical Role |
|-----|-----------|--------|---------------|
| **LST** | Land Surface Temperature | NASA MODIS | Radiative energy balance; heat stress indicator |
| **NDVI** | Normalized Difference Vegetation Index | NASA MODIS | Photosynthetic activity; green biomass proxy |
| **SMAP_AM** | Morning Soil Moisture | NASA SMAP | Pre-sunrise volumetric water content |
| **SMAP_PM** | Afternoon Soil Moisture | NASA SMAP | Post-daytime-ET volumetric water content |
| **GPM** | Precipitation | NASA GPM | Water input to the land surface |

All signals are preprocessed as **monthly district-mean composites** over Uttarakhand, India, spanning **126 months (October 2015 – September 2025)**.

---

## 3. Data Preprocessing — Seasonal Anomaly Standardization

Before the VAR model is fitted, each signal is transformed into a **seasonally detrended Z-score**:

$$\boxed{Z_{v,t} = \frac{X_{v,t} - \mu_{v,m(t)}}{\sigma_{v,m(t)}}}$$

Where:
- $X_{v,t}$ is the observed value of variable $v$ at time $t$
- $\mu_{v,m(t)}$ is the long-run monthly mean for calendar month $m(t)$ (e.g., the average of all Octobers)
- $\sigma_{v,m(t)}$ is the corresponding monthly standard deviation
- $Z_{v,t}$ is the resulting standardized anomaly

This removes the dominant seasonal cycle so that the VAR operates on *departures from normal* rather than raw magnitudes — making all five signals dimensionally comparable and removing the most obvious source of spurious correlation.

---

## 4. Statistical Layer — Ridge-Regularized VAR(p)

### 4.1 Model Structure

A **Vector Autoregression of order $p$** jointly models all five signals:

$$\boxed{Z(t) = A_1\,Z(t-1) + A_2\,Z(t-2) + \cdots + A_p\,Z(t-p) + \mathbf{c} + \boldsymbol{\varepsilon}(t)}$$

Where:
- $Z(t) \in \mathbb{R}^5$ is the vector of standardized anomalies at time $t$
- $A_k \in \mathbb{R}^{5 \times 5}$ is the coefficient matrix at lag $k$
- $\mathbf{c}$ is a constant intercept vector
- $\boldsymbol{\varepsilon}(t)$ is a zero-mean error vector

This means that the past state of *all* five signals simultaneously predicts the future state of *each* signal — capturing cross-variable dependencies that a univariate model would miss entirely.

### 4.2 Ridge Regularization

With $p = 3$ lags, the full coefficient stack contains $5 \times 5 \times 3 = 75$ free parameters estimated from 126 observations. Without regularization, coefficient estimates would be unstable. Ridge regression ($\alpha = 1.0$) constrains the solution:

$$\boxed{\min_{\{A_k\}} \sum_{t} \left\lVert Z(t) - \sum_{k=1}^{p} A_k Z(t-k) \right\rVert^2 + \alpha \sum_{k,i,j} A_{k,ij}^2}$$

The L2 penalty shrinks large coefficients, reducing overfitting while preserving all predictors in the model.

### 4.3 Scenario Comparison — Counterfactual Intervention

To answer "what happens to signal B if signal A is set to +1 SD?", two parallel forecast paths are generated:

```
# Baseline: model runs freely from the last observed state
baseline_path = forecast_var(model, z_history, steps = horizon)

# What-if: source signal is forcibly fixed to +shock_z SD at step 0
scenario_path = forecast_var(model, z_history, steps = horizon,
                             intervention = (step=0, signal=source_index, z=shock_z))
```

The **target shift** is the difference between both paths at the user-chosen lead time:

$$\boxed{\Delta Z_{\text{target}} = Z_{\text{scenario}}[lead,\,target] - Z_{\text{baseline}}[lead,\,target]}$$

This is a **counterfactual impulse response** — it asks not "what will the future be?" but "how much does the future *change* when one input is perturbed?"

---

## 5. Physics Confidence Engine — Law Library

### 5.1 Motivation

A purely statistical result such as "precipitation → LST shift = −0.053 SD" is difficult to interpret without physical context. The Physics Confidence Engine resolves this by maintaining a curated library of **36 physics rules** spanning **all 20 directed signal pairs** across four calendar seasons (monsoon, pre-monsoon, post-monsoon, winter).

Each rule encodes:
- The **canonical physical law** governing the relationship (not a descriptive phrase)
- The **expected response direction** (+1 or −1) under a positive source perturbation
- A **base weight** (0–1) representing the law's expected strength in the given season
- A **plain-language explanation** of the physical mechanism
- A **season-specific note** explaining why strength varies by season

### 5.2 The Physics Law Library

<p align="center">
  <img src="images/laws_diagram.png" alt="Physics Law Library — All 20 Signal Pair Mappings" width="100%"/>
</p>



### 5.3 Seasonal Modulation

The active law and its strength vary by season because Uttarakhand's hydrological and ecological regime shifts fundamentally across the annual cycle:

| Season | Months | Dominant Physical Regime |
|--------|--------|--------------------------|
| **Monsoon** | Jun–Sep | Water-limited → energy balance controlled by latent heat; Penman–Monteith, Darcy, Liebig at peak strength |
| **Pre-monsoon** | Mar–May | Heat-stress dominated; Arrhenius enzyme denaturation, Clausius–Clapeyron convective triggers most active |
| **Post-monsoon** | Oct–Nov | Transition — residual moisture, falling temperatures; Bowen Ratio and Richards' Equation moderating |
| **Winter** | Dec–Feb | Temperature-limited dormancy; Stefan–Boltzmann freeze–thaw, Darcy overnight redistribution; most water-driven links suppressed |

### 5.4 Physics Confidence Scoring Algorithm

For each scenario evaluation, the engine:

1. **Identifies the calendar season** from the source signal's date.
2. **Retrieves all matching rules** for the (source, target, season) triple.
3. **Selects the primary rule** — the one with the highest base weight.
4. **Computes the physics-expected direction**:

$$\boxed{d_{\text{physics}} = d_{\text{expected}} \times \text{sign}(\Delta Z_{\text{source}})}$$

5. **Determines the model's output direction**:

$$d_{\text{model}} = \begin{cases} +1 & \text{if } \Delta Z_{\text{target}} > +0.005 \\ -1 & \text{if } \Delta Z_{\text{target}} < -0.005 \\ 0 & \text{otherwise (near-zero)} \end{cases}$$

6. **Computes the combined physics weight** as the average across all matching rules:

$$\bar{w} = \frac{1}{|R|}\sum_{r \in R} w_r$$

7. **Assigns the confidence verdict**:

| Alignment | Combined Weight | Verdict |
|-----------|----------------|---------|
| Aligned | $\bar{w} \geq 0.75$ | **High confidence ✅** |
| Aligned | $0.50 \leq \bar{w} < 0.75$ | **Moderate confidence 🟡** |
| Aligned | $\bar{w} < 0.50$ | **Low confidence ⚠️** |
| Near-zero shift | — | **Inconclusive 🔵** |
| Misaligned | — | **Physics mismatch ❌** |
| No rule registered | — | *No physics rule for this pair* |

---

## 6. Granger Causality Screen

In addition to the scenario comparison, the system runs a **conditional Granger causality screen** across all 20 directed pairs at the selected lag depth.

### 6.1 Principle

For each (source → target) pair, Granger causality tests whether the past values of the source signal add statistically significant predictive power for the target, *beyond* what the target's own history already explains:

$$\boxed{F = \frac{(RSS_R - RSS_F)/q}{RSS_F / (n - k)}}$$

Where:
- $RSS_R$ is the residual sum of squares of the **restricted** model (target's own history only)
- $RSS_F$ is the residual sum of squares of the **full** model (target's history + source's history)
- $q$ is the number of additional parameters introduced
- $n - k$ is the degrees of freedom of the full model

### 6.2 Multiple Testing Correction

Because 20 pairs are tested simultaneously, raw p-values are adjusted using the **Benjamini-Hochberg False Discovery Rate (FDR)** procedure. Only pairs with an adjusted q-value ≤ 0.10 are highlighted as carrying exploratory lead-lag evidence.

> **Important:** A passing Granger test indicates *predictive* association — that one signal's past helps forecast another's future. It does not establish physical causation.

---

## 7. End-to-End Walkthrough — Reading the Screenshots

### Screenshot 1 — The Scenario Interface

This is the main control panel where you ask the "what if" question.

Think of it like this: you're telling the tool — *"Imagine rainfall was much higher than usual this October. What would happen to the land surface temperature two months later?"*

Here's what each setting means in plain terms:

- **Look-back depth (3 months)** — The tool looks at the past 3 months of satellite data to understand the current state of the environment before making any prediction.
- **Set a signal: Precipitation (GPM)** — You are choosing rainfall as the variable you want to "push." You're asking: what if rainfall changes?
- **See response in: Land Surface Temperature (LST)** — You want to see how the ground temperature reacts to that rainfall change.
- **Source vs usual (+1.00 SD)** — You're setting rainfall to be one standard deviation above its usual October level — roughly 20% higher than normal. Not extreme, but noticeably above average.
- **Check target after: 2 months** — You're not asking about an immediate effect. You're asking: two months from now, in December, what does the temperature look like?

**What the tool tells you:**
The tool predicts that land surface temperature in November 2025 would be **slightly cooler** than if rainfall had stayed normal — about 0.08 standard deviations below the baseline. The chart shows this visually: the "what-if" line (solid teal) dips just below the "normal forecast" line (dashed) after the rainfall is increased. The gap is small but consistent — more rain leads to slightly cooler ground.

<p align="center">
  <img src="images/Screenshot-2026-12-02-10.29.00AM.png" alt="Lagged Earth-System Links — What-If Scenario Interface" width="100%"/>
</p>

---

### Screenshot 2 — The Physics Confidence Check

After the tool gives its prediction, it immediately asks itself: *"Does this result actually make sense according to real Earth science?"*

This is not just a number-crunching check — the tool has a built-in library of physical laws and it cross-examines its own answer against them.

Here is what happens step by step:

**Step 1 — What season is it?**
October falls in the **post-monsoon period** (Oct–Nov). This matters because the same rainfall has different effects in June versus October. The tool knows that in post-monsoon, soils still hold moisture from the rainy season, so the land is already somewhat wet.

**Step 2 — Which physical law applies here?**
For the pair *rainfall → land temperature* in post-monsoon, the tool picks the **Penman–Monteith Equation** — a well-established law in hydrology. In simple terms: *more rain means more moisture in the soil, which means more water evaporates, and evaporation consumes heat energy — so the surface cools down.*

**Step 3 — Does the model agree with the physics?**
Physics expects the temperature to **fall** (because of that evaporation cooling effect).
The model also says temperature **fell** (by −0.053 SD).
They agree. ✅

**Step 4 — Verdict**
Since both the physics and the model point in the same direction, the tool reports **High Confidence** — meaning the prediction is not just statistically plausible, it is also consistent with how the real world works.

> This does **not** mean rainfall *causes* temperature to drop in some guaranteed way. It means the tool's answer lines up with a known scientific mechanism for this region and this season — which makes it worth taking seriously.

<p align="center">
  <img src="images/Screenshot-2026-12-02-10.29.57AM.png" alt="Physics Confidence Check — Penman–Monteith Equation" width="100%"/>
</p>

---

## 9. Methodology Summary

| Component | Technique |
|-----------|-----------|
| Preprocessing | Seasonal mean removal + Z-score standardization (per calendar month) |
| Core model | Ridge-regularized VAR(p), p ∈ {1, 2, 3} months |
| Regularization | Ridge L2, α = 1.0 |
| Scenario generation | Counterfactual impulse — baseline vs. perturbed path comparison |
| Causal screen | Conditional Granger F-test with Benjamini-Hochberg FDR correction (q ≤ 0.10) |
| Physics fusion | 36-rule library across 20 directed pairs × 4 seasons, governing 10 canonical Earth-science laws |
| Confidence scoring | Direction alignment + seasonally weighted physics strength → 5-tier verdict |
| Data | 126 months · Oct 2015 – Sep 2025 · Uttarakhand, India · 5 NASA signals |

---

---

# Pixel Hotspots — Where Anomalies Cluster

<p align="center">
  <img src="images/cluster1.png" alt="Pixel Hotspots Map — Recurring NDVI Anomalies" width="100%"/>
</p>

<p align="center">
  <img src="images/cluster2.png" alt="Pixel Hotspots Table — Cluster Summary" width="100%"/>
</p>

---

## What It Shows

This section identifies specific locations on Uttarakhand's satellite grid that repeatedly, or during a particular month, show unusually high or low readings — and determines whether nearby cells form meaningful geographic clusters.

In the screenshots:

- The **Vegetation Greenness** signal is selected, with the **"Higher than usual"** direction.
- The **Recurring Locations** mode is selected (rather than a single month).
- The result shows **3 clusters, 32 cells**, with the largest cluster containing **20 cells at Nainital (1,622.9 km²)**.
- The map displays colored square patches — these represent actual 9 km satellite grid cells.

---

## Core Technique: DBSCAN (Density-Based Spatial Clustering of Applications with Noise)

### Why DBSCAN instead of another algorithm?

Satellite anomaly points can have unpredictable shapes — sometimes elongated, sometimes circular. K-Means always produces round clusters and requires the number of clusters to be specified in advance.

DBSCAN requires neither a predefined cluster count nor a specific cluster shape, and it automatically rejects isolated noise points.

---

## Step-by-Step: How It Works

### Step 1 — Raw Data Filtering

From the spatial anomaly events table, retain only those rows where the selected variable's `robust_z` score exceeds the threshold.

In the screenshots, the threshold is **3.5σ** — meaning only pixels whose readings are at least 3.5 standard deviations away from their seasonal normal are retained.

- Direction **"Higher than usual"** → `z >= +3.5`
- Direction **"Lower than usual"** → `z <= -3.5`

### Step 2 — Recurrence Filter (in Recurring Mode)

When **"Recurring Locations"** mode is selected, count how many distinct months each grid cell (row, column) crossed the threshold.

In the screenshots, the minimum is set to **3 months** — a cell is retained only if it was anomalous in at least 3 distinct months.

This filters out transient spikes (one-time events) and helps identify structurally problematic zones.

### Step 3 — Coordinate Projection

Coordinates are projected into **EPSG:6933**, an equal-area projection measured in metres.

DBSCAN uses Euclidean distance, so latitude/longitude coordinates in degrees are unsuitable for this calculation. Using an equal-area projection ensures accurate distance calculations.

### Step 4 — DBSCAN Clustering

```
DBSCAN(
  eps         = 13 km × 1000 = 13,000 metres   # neighbourhood radius
  min_samples = 3                               # minimum nearby cells
  metric      = euclidean
)
```

- **eps = 13 km:** The native satellite grid spacing is approximately 9 km. A 13 km radius allows directly diagonal neighbouring cells to fall within the same cluster.
- **min_samples = 3:** An isolated pixel or a pair of cells cannot form a cluster — noise is rejected.
- **Output:** Every cell receives a cluster label or `-1` (noise = ignored).

### Step 5 — Footprint Calculation

For each cluster, create a square box extending ±half the pixel size from each cell's centre, then compute the `unary_union` of all boxes.

This produces the cluster's actual geographic footprint — the colored patches shown on the map.

### Step 6 — District Assignment

Compute the cluster centroid and check which district boundary contains it.

That district is assigned to the **"Centroid District"** column (H01 → Nainital, H03 → Pauri Garhwal, H02 → Dehradun).

### Step 7 — Ranking and Metrics

Clusters are ranked based on pixel count and mean anomaly strength.

| Column | Meaning |
|---|---|
| **Grid Cells** | Number of 9 km × 9 km cells in the cluster |
| **Pixel-Month Flags** | Total anomalous observations (cell × month) |
| **Mean Anomaly (σ)** | Average robust Z-score across the cells |
| **Strongest (σ)** | Maximum Z-score — peak intensity |
| **Approx. Area** | Footprint area in km² (union of cells) |

In the screenshots, H01 Nainital has a strongest anomaly of **7.08σ** — vegetation greenness approximately 7 standard deviations above its normal seasonal level, with **69 pixel-month flags across 20 cells**.

---

## What the Controls Mean

| Control | Effect |
|---|---|
| **View** | Single month = snapshot for one month; Recurring = chronically anomalous zones |
| **Satellite Signal** | LST / NDVI / SMAP-AM / SMAP-PM / GPM |
| **Direction** | Higher or lower than the seasonal normal |
| **Minimum Strength (3.5σ)** | Threshold — increasing it retains only more extreme pixels |
| **Neighbourhood (13 km)** | DBSCAN eps — increasing it allows more distant cells to merge |
| **Nearby Cells (3)** | DBSCAN min_samples — increasing it makes cluster formation stricter |
| **Min Flagged Months (3)** | Recurrence filter — increasing it retains only more chronically affected zones |

---

## Key Point

The colored squares on the map represent actual satellite measurement cells, not an interpolated heatmap. The cluster boundaries represent the exact pixels that were anomalous — making this a geographically honest representation.

---

## Methodology Workflow

<p align="center">
  <img src="images/Pixel%20Hotspots_%20DBSCAN%20Anomaly%20Workflow.png" alt="DBSCAN Pixel Hotspot Methodology Workflow" width="100%"/>
</p>

---

## Reading the Screenshots

<p align="center">
  <img src="images/cluster1.png" alt="Screenshot 1 — Controls and Map" width="100%"/>
</p>

<p align="center">
  <img src="images/cluster2.png" alt="Screenshot 2 — Cluster Table" width="100%"/>
</p>

### Screenshot 1 — Top Controls + Map

#### Selected Settings

**View = "Recurring Locations"**

This is not a single-month analysis. It examines the entire record (April 2015 – September 2025) to identify locations that have repeatedly shown anomalies.

**Satellite Signal = "Vegetation Greenness" (NDVI)**

Only NDVI anomalies are being analysed — not temperature or soil moisture.

**Direction = "Higher than usual"**

Only locations where NDVI was unusually high compared to its seasonal normal are included. This indicates unexpectedly dense or greener vegetation.

**Minimum Strength = 3.5σ**

A pixel is counted only when its reading is at least 3.5 standard deviations above its usual seasonal level. This is a very strict threshold — only genuinely extreme readings pass.

**Neighbourhood = 13 km**

Two pixels can be merged into the same cluster if they are within 13 km of each other. Since the native grid spacing is approximately 9 km, this distance also allows directly diagonal neighbouring cells to be included.

**Nearby Cells = 3**

A group can only qualify as a cluster if at least 3 nearby cells are present. An isolated pixel or a pair of cells is treated as noise and ignored.

**Minimum Flagged Months = 3 Months**

A location is considered recurring only if it crosses the 3.5σ threshold in at least 3 distinct months. A one-time spike is filtered out.

#### 4 Metric Cards

| Card | Value | Meaning |
|---|---|---|
| **Clusters** | 3 | Only 3 locations across Uttarakhand meet all these conditions |
| **Cells in Clusters** | 32 | A total of 32 satellite grid cells across these 3 clusters (each cell is approximately 9 km × 9 km) |
| **Largest Cluster** | 20 cells | The largest cluster contains 20 cells |
| **Largest Footprint** | 1,622.9 km² | The geographic area of that cluster — roughly equivalent to a large district in Uttarakhand |

#### What the Map Shows

The map displays Uttarakhand against a dark background, with three groups of colored patches:

- **Top-left green patch (circle marker)** → Pauri Garhwal area, a smaller cluster.
- **Middle olive/dark patch (circle marker)** → Dehradun area, a 3-cell cluster.
- **Lower-right reddish/brownish patches** → Nainital area, the largest cluster with 20 cells, visibly spread across the map.

Each colored square represents an actual 9 km satellite grid cell that recorded NDVI values above 3.5σ in at least 3 distinct months.

---

### Screenshot 2 — Table

3 clusters · Native 9 km satellite grid cells

| Hotspot | Centroid District | Grid Cells | Pixel-Month Flags | Mean Anomaly (σ) | Strongest (σ) | Approx. Area |
|---|---|---|---|---|---|---|
| H01 | Nainital | 20 | 69 | 4.26 | 7.08 | 1,622.9 km² |
| H03 | Pauri Garhwal | 9 | 33 | 4.31 | 5.99 | 730.3 km² |
| H02 | Dehradun | 3 | 10 | 4.44 | 6.93 | 243.4 km² |

#### Understanding H01 — Nainital

- **20 cells** — the cluster contains 20 grid cells.
- **69 pixel-month flags** — meaning the threshold was crossed 69 times across the cell-month observations. On average, this is approximately 69/20 = 3.5 flagged months per cell.
- **Mean Anomaly = 4.26σ** — the average reading was 4.26 standard deviations above the seasonal normal.
- **Strongest = 7.08σ** — one peak reading reached 7.08 standard deviations above normal, which is extremely unusual.
- **1,622.9 km²** — the footprint extends beyond Nainital district (which is why the note says "district is the cluster centre, footprint can cross boundaries").

**H02 Dehradun** contains only 3 cells but has a mean anomaly of 4.44σ — numerically, it is the most intense cluster on average, although geographically it is smaller.

**H03 Pauri Garhwal** sits in between — 9 cells, 33 flags, and approximately 730 km².

#### Meaning of the Bottom Caption

> *"Map markers show clustered native grid cells. Isolated points are excluded as noise. The district label is the cluster centre, and a footprint can cross district boundaries."*

- Cells that did not fit into any cluster (isolated cells or groups of only 2 nearby cells) are not shown on the map because DBSCAN classified them as noise and excluded them.
- The **"Nainital"** label means only that the cluster's centroid falls within Nainital district — its footprint may extend beyond the district boundary.

#### One-Line Summary

Across the entire 10-year record, only 3 geographic zones in Uttarakhand repeatedly showed significantly higher NDVI than their seasonal normal — Nainital is the largest (20 cells, 1,622 km²), Dehradun is the most intense on average (4.44σ), and Pauri Garhwal lies in between.
