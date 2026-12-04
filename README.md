<p align="center"><img src="images/earthpulse-readme-banner.jpg" alt="EarthPulse-X — Uncertainty-Guided Earth System Intelligence, NASA Space Apps Challenge 2026, Uttarakhand, India. Collage of project images." width="100%"></p>

<p align="center">
  <a href="https://benevolent-pothos-a19117.netlify.app/">
    <img src="https://img.shields.io/badge/🚀%20Live%20Demo-Visit%20Now-00c853?style=for-the-badge&logoColor=white" alt="Live Demo"/>
  </a>
  &nbsp;
  <a href="https://github.com/Adirohansuyal/nasa2026">
    <img src="https://img.shields.io/badge/💻%20GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
</p>

<br/>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python&logoColor=white"/>
  &nbsp;
  <img src="https://img.shields.io/badge/NASA%20Satellites-4-1a73e8?style=flat-square&logo=nasa&logoColor=white"/>
  &nbsp;
  <img src="https://img.shields.io/badge/Variables-5-f57c00?style=flat-square"/>
  &nbsp;
  <img src="https://img.shields.io/badge/Analysis%20Period-10%20Years-7b1fa2?style=flat-square"/>
  &nbsp;
  <img src="https://img.shields.io/badge/Spatial%20Records-50%2C449%2B-2e7d32?style=flat-square"/>
</p>

---

## 🟢 Dashboard Navigation

> Click any button below to jump directly to that chapter.

<table>
<tr>
<td align="center" width="25%">
  <a href="#1-overview--live-satellite-orbit-tracker">
    <img src="https://img.shields.io/badge/01-LIVE%20SATELLITE%20ORBIT%20TRACKER-0d47a1?style=for-the-badge" alt="01" width="220"/>
  </a>
</td>
<td align="center" width="25%">
  <a href="#2-explore-world-trend--global-climate-signal-explorer">
    <img src="https://img.shields.io/badge/02-EXPLORE%20WORLD%20TREND-1565c0?style=for-the-badge" alt="02" width="220"/>
  </a>
</td>
<td align="center" width="25%">
  <a href="#3-uttarakhand-observation--multi-sensor-data-and-map-processing">
    <img src="https://img.shields.io/badge/03-UTTARAKHAND%20OBSERVATION-1976d2?style=for-the-badge" alt="03" width="220"/>
  </a>
</td>
<td align="center" width="25%">
  <a href="#4-land-cover--district-distribution-maps-and-trends">
    <img src="https://img.shields.io/badge/04-LAND%20COVER-2e7d32?style=for-the-badge" alt="04" width="220"/>
  </a>
</td>
</tr>
<tr><td colspan="4"><br/></td></tr>
<tr>
<td align="center" width="25%">
  <a href="#5-trends--comparative-estimation-using-ols-and-sens-slope">
    <img src="https://img.shields.io/badge/05-TRENDS-00695c?style=for-the-badge" alt="05" width="220"/>
  </a>
</td>
<td align="center" width="25%">
  <a href="#6-anomalies--anomaly-and-hazard-intelligence">
    <img src="https://img.shields.io/badge/06-ANOMALIES-e65100?style=for-the-badge" alt="06" width="220"/>
  </a>
</td>
<td align="center" width="25%">
  <a href="#7-connections--spatial-interaction-network">
    <img src="https://img.shields.io/badge/07-CONNECTIONS-6a1b9a?style=for-the-badge" alt="07" width="220"/>
  </a>
</td>
<td align="center" width="25%">
  <a href="#8-forecasts--seasonal-autoregressive-ridge-regression-with-uncertainty-bands">
    <img src="https://img.shields.io/badge/08-FORECASTS-283593?style=for-the-badge" alt="08" width="220"/>
  </a>
</td>
</tr>
<tr><td colspan="4"><br/></td></tr>
<tr>
<td align="center" width="25%">
  <a href="#8b-pixel-hotspots--where-anomalies-cluster">
    <img src="https://img.shields.io/badge/08B-PIXEL%20HOTSPOTS-bf360c?style=for-the-badge" alt="08b" width="220"/>
  </a>
</td>
<td align="center" width="25%">
  <a href="#9-causal-discovery--methodology">
    <img src="https://img.shields.io/badge/09-CAUSAL%20DISCOVERY-4527a0?style=for-the-badge" alt="09" width="220"/>
  </a>
</td>
<td align="center" width="25%">
  <a href="#10-global-live-monitoring--earthpulse-live-event-radar">
    <img src="https://img.shields.io/badge/10-GLOBAL%20LIVE%20MONITORING-00838f?style=for-the-badge" alt="10" width="220"/>
  </a>
</td>
<td align="center" width="25%"></td>
</tr>
</table>

---

## What is EARTHPULSE-X?

**EARTHPULSE-X is a research-oriented Earth-observation analysis platform built for NASA Space Apps Challenge 2026: “Be an Earth System Trend Detective.”** It brings satellite-derived environmental records, spatial analysis, statistical trend tests, physical plausibility checks, and evidence-grounded explanations into one workflow focused on Uttarakhand, India.

The project turns the challenge into four testable questions. It identifies the direction and magnitude of observed change, maps where that change occurs, evaluates whether the temporal evidence is statistically distinguishable from variability, and communicates uncertainty alongside results. The analysis reports associations and trends in the available observations; it does not infer causation from correlation alone.

| Challenge question | EARTHPULSE-X analysis |
|:---|:---|
| **What is changing?** | Estimates trends in land-surface temperature (LST), vegetation greenness (NDVI), soil moisture, and precipitation. In the current study summary, LST decreases by **0.173 K/year** and NDVI increases by **0.00314/year**. |
| **Where is it changing?** | Maps spatial patterns at pixel and district scales across Uttarakhand's 13 districts, allowing state-wide summaries to be inspected in geographic context. |
| **How much is it changing?** | Reports robust Sen-slope estimates and their units, with temporal and spatial summaries that retain the scale of each variable. |
| **How strong is the evidence?** | Uses autocorrelation-aware Modified Mann–Kendall tests and Benjamini–Hochberg false-discovery-rate (FDR) correction for families of tests. Statistical significance is interpreted with data coverage, quality, and physical consistency. |

**Study domain:** Uttarakhand, India, spanning Himalayan terrain and lower-elevation foothills. **Temporal coverage:** April 2015–September 2025 (126 monthly time steps). **Analysis grid:** approximately 9 km × 9 km, with more than 50,449 pixel-level records. Native source products have different resolutions; the analysis grid is a harmonized scale and should not be mistaken for each sensor's native resolution.

These headline trends are estimates for this study period and processing pipeline, not universal forecasts or causal claims. Their interpretation depends on temporal coverage, product quality, spatial aggregation, model assumptions, and multiple-testing control. The methods and diagnostic views below are intended to make those choices inspectable.

---

## 🧠 The UG-ESI Framework

**UG-ESI (Uncertainty-Guided Earth System Intelligence)** is EARTHPULSE-X's analysis framework for connecting data selection, trend estimation, relationship screening, and explanation while keeping uncertainty visible. Its four stages are:

| Stage | Method | Research role |
|:---|:---|:---|
| **1. Adaptive variable selection** | Two-pass greedy scoring of coverage, variability, trend characteristics, and objective relevance, with a redundancy penalty. | Selects informative signals without ranking them by statistical significance, reducing selection bias in downstream inference. |
| **2. Multi-scale trend intelligence** | OLS summaries, Mann–Kendall and Modified Mann–Kendall tests, Sen's slope, CUSUM change-point analysis, and FDR correction. | Separates estimated trend magnitude from evidence strength and examines temporal structure at more than one scale. |
| **3. Uncertainty-guided interaction graph** | Pairwise Spearman associations, FDR-adjusted significance, composite confidence, and partial-correlation diagnostics. | Screens for relationships while flagging edges that weaken after controlling for other measured signals; edges are associations, not proof of causation. |
| **4. Evidence-grounded AI reasoning** | Statistical outputs are passed as structured JSON context and explanations are constrained by explicit rules. | Uses language models to explain computed evidence; statistical routines, rather than the model, establish numerical results. |

Together, these stages form an auditable workflow: choose signals, quantify change, inspect relationships, then communicate findings with their limits. The framework supports investigation; it does not remove uncertainty inherent in remote sensing or observational analysis.

---

## 🛰️ Data Sources

| Mission | Instrument / product family | Variable used | Native product scale (approx.) |
|:---|:---|:---|:---|
| **Terra / Aqua** | MODIS | 🌡️ Land-surface temperature (LST, K) | ~1 km |
| **Terra / Aqua** | MODIS | 🌿 Vegetation index (NDVI, 0–1) | ~500 m |
| **SMAP** | L-band passive microwave | 💧 Soil moisture, AM and PM (m³/m³) | ~9 km |
| **GPM** | Multi-satellite precipitation observations | 🌧️ Monthly precipitation (mm) | ~10 km |

The project harmonizes the selected observations to monthly NetCDF grids in the EPSG:6933 equal-area projection, then derives district summaries using Uttarakhand boundary polygons. This common analysis grid supports comparison across products; resampling does not increase the native spatial detail of a source product. Quality screening and valid-observation coverage remain relevant to every derived estimate.


---


## 📸 Project Screenshots

<table>
<tr>
<td align="center" width="50%">
  <img src="assets/AERIAL.jpg" alt="Study Region — Aerial View" width="380"/><br/>
  <sub><b>Study Region</b> — Uttarakhand from above</sub>
</td>
<td align="center" width="50%">
  <img src="assets/LST_UTTARAKHABD.webp" alt="LST Trend Map" width="380"/><br/>
  <sub><b>Land Surface Temperature</b> trend map across districts</sub>
</td>
</tr>
<tr>
<td align="center" width="50%">
  <img src="assets/NDVI_UTTARAKHAND.jpeg" alt="NDVI Greenness Map" width="380"/><br/>
  <sub><b>NDVI</b> vegetation greenness — 10-year satellite composite</sub>
</td>
<td align="center" width="50%">
  <img src="assets/GRAPSH.jpeg" alt="Trend Analysis Charts" width="380"/><br/>
  <sub><b>Multi-method</b> statistical trend analysis output</sub>
</td>
</tr>
<tr>
<td colspan="2" align="center">
  <a href="https://benevolent-pothos-a19117.netlify.app/">
    <img src="https://img.shields.io/badge/OPEN_EARTHPULSE_LIVE_DASHBOARD-Visit_the_deployed_app-0f766e?style=for-the-badge&labelColor=102a36" alt="Open the EARTHPULSE-X live dashboard"/>
  </a><br/><br/>
  <sub>Explore the deployed Earth system intelligence dashboard</sub>
</td>
</tr>
</table>

---

## `index.html` — Browser Dashboard Pages

| # | Website navigation item | What It Does |
|:--:|:---|:---|
| 1 | **Overview** | Live satellite positions, ground tracks, observer location, and next-pass forecasts |
| 2 | **Explore world trend** | Opens the global Earth-system trend experience |
| 3 | **Uttarakhand Observation** | Satellite observations and regional measurements for Uttarakhand |
| 4 | **Land Cover** | Annual land-cover maps and class-transition exploration |
| 5 | **Trends** | Long-term environmental trend direction, magnitude, and significance |
| 6 | **Anomalies** | Spatial and temporal inspection of unusual observations |
| 7 | **Connections** | Relationships among environmental signals |
| 8 | **Forecasts** | Forward-looking environmental signal estimates |
| 9 | **Causal Discovery** | Time-lagged signal relationships with statistical controls |
| 10 | **Global live Monitoring** | Opens the global satellite monitoring view |

The page sections below follow the navigation order in `index.html`.

---

### 1. Overview — Live Satellite Orbit Tracker

The Overview combines current Terra, Aqua, and SMAP positions and ground tracks with an observer location, satellite summaries, and the next pass above a 10° elevation threshold. The pass card reports local start time, peak elevation, duration, and countdown.

<p align="center"><img src="images/Screenshot 2026-11-29 at 9.48.57 AM.png" alt="EARTHPULSE-X Overview satellite tracker" width="900"></p>

### 🔴 How tracking works

The app propagates the bundled CelesTrak orbital elements with **SGP4 in the browser** (`assets/satellite_orbits.js` and the satellite propagation library). It then converts the propagated positions into map coordinates and computes observer elevation over time to find pass windows. The displayed orbit and pass values are calculated locally; no tracking API returns precomputed positions. Accuracy depends on the element epoch, so the interface shows its source and date.

The following graphic summarizes the mathematical foundations and why speed is useful as a data-quality context parameter:

<p align="center"><img src="images/Satellite Tracking_ Mathematical Foundations.png" alt="Satellite tracking mathematical foundations" width="850"></p>

Speed can affect sampling time and, for imaging sensors, motion smear relative to exposure time and pixel size. It is a **contextual data-quality parameter**, not a standalone quality score or a correction applied to archived NASA observations. The figure's Keplerian equations explain the orbital mechanics; the live tracker uses SGP4 propagation from the provided orbital elements.

---

### 2. Explore World Trend — Global Climate Signal Explorer

The Explore World Trend page is a planetary-scale climate-trend dashboard. It lets anyone navigate the entire Earth — continent by continent, country by country, down to the city or district level — and read out how nine atmospheric and surface variables have shifted over the 1980–2025 period. The globe in the centre rotates and re-colours in real time as the selected variable and period change, painting a heat map of rising (warm tones) and falling (cool tones) trends directly on the Earth's surface.

<p align="center">
  <img src="images/images/explore_world_dashboard.png" alt="EarthPulse-X Explore World Trend dashboard — global wind speed trend map on rotating 3-D globe" width="900"/>
</p>

<p align="center">
  <img src="images/images/dashboard2.png" alt="EarthPulse-X Explore World Trend — Time Travel mode showing year-by-year humidity anomaly on globe" width="900"/>
</p>

#### 🔴 What the dashboard shows

The left panel lists the nine tracked variables — Air temperature, Humidity, Wind speed, Precipitation, Evaporation, Surface runoff, Soil moisture, Snow amount, and Aerosols (haze). Selecting any variable immediately re-renders the globe with that variable's trend colour scale. The right panel opens a location card with three stacked sections:

| Panel section | What it reports |
|:---|:---|
| **01 — Variable trend** | The area-weighted average rate of change for the selected region (land and sea), expressed per decade and as a total. A confidence band spans "no clear change → likely → clear change" to communicate statistical certainty. |
| **02 — Climate fingerprint** | All 9 variables shown together with their per-decade rates and trend confidence (none / possible / strong), giving the complete multi-variable picture of how that location's climate is shifting. The fingerprint score (e.g. 2/9 or 3/9) counts how many variables show a clearly changing trend. |
| **03 — Similar places** | Ranks other regions — within the same country and around the world — whose combined climate fingerprints most closely match the selected location, expressed as a similarity percentage. |

The period strip at the top-left (1980–2025 by default) can be narrowed to any sub-range, and the **Tile view** toggle switches from the smooth 3-D globe to a flat equal-area tile grid for easier country comparison.

---

#### 🔴 Any country, any location — worldwide trend drill-down

Because the dataset covers every grid cell on Earth, the page can zoom to any country and any administrative region. The map highlights the selected boundary in cyan and the right panel immediately updates with that location's trend card.

<p align="center">
  <img src="images/images/up.png" alt="EarthPulse-X Explore World Trend — Uttar Pradesh, India selected, showing humidity trend +0.501 g/kg per decade with climate fingerprint and similar places panel" width="900"/>
</p>

As an example, drilling into **World → Asia → India → Uttar Pradesh** on the Humidity variable shows:

- **Clear change** classification — the trend is statistically unambiguous.
- **+0.501 g/kg per decade**, meaning the air over Uttar Pradesh has become about **+2.25 g/kg more humid in total** over 1980–2025.
- The true rate most likely falls between **0.29 and 0.69 g/kg per decade**, with less than 1-in-1,000 chance of being a statistical fluke.
- A detected **pace change around 1990**: before 1990 humidity was falling at −1.310 g/kg/decade; after 1990 it reversed to +0.656 g/kg/decade (p < 0.01) — a sharp structural shift captured automatically.
- The **Climate fingerprint (3/9)** shows all nine variables simultaneously: Humidity +0.501 g/kg strong, Soil moisture +1.25% possible, Evaporation +0.086 mm/day possible, while Air temperature, Precipitation, Surface runoff, Snow amount, and Aerosols show no statistically clear trend for this region.
- The **Similar places** panel ranks Jharkhand, Bihar, and Haryana as the closest climate-fingerprint matches inside India (all 99% alike), and Pakistan, Botswana, and Namibia as the closest global matches (98%, 98%, 95%).

This drill-down works for every country and sub-national unit in the dataset — the same workflow applies whether you are inspecting a Himalayan state, a desert country, or a coastal city.

---

#### 🔴 Trend features — variable trends, fingerprints, and similar places

<p align="center">
  <img src="images/images/f1.png" alt="EarthPulse-X trend card — variable trend section with per-decade rate, confidence band, and clear/likely/no-change classification" width="560"/>
</p>

<p align="center">
  <img src="images/images/f2.png" alt="EarthPulse-X trend card — climate fingerprint showing all 9 variables with rates and confidence, plus similar places ranking by fingerprint similarity" width="560"/>
</p>

The trend card for each location is built from three features:

**Variable trend (section 01).** The headline number is the per-decade rate for the selected variable. A horizontal confidence bar spans the three possible verdicts — *No clear change*, *Likely change*, *Clear change* — and an underlined explanation translates the statistical result into plain language (e.g. "The air is getting more humid"). Toggle between **Per decade** and **Total** to switch between rate and cumulative change since 1980.

**Climate fingerprint (section 02).** All nine variables are listed with their individual per-decade rates and a bar showing how that rate compares to a typical large change worldwide. The confidence label beside each — *none*, *possible*, *strong* — reflects how clearly the trend stands above natural variability. The fingerprint score (e.g. 3/9) is the count of variables with a *clearly changing* trend for that location. Selecting any row switches the globe to that variable without leaving the panel.

**Similar places (section 03).** The panel computes a multi-variable fingerprint similarity score and ranks other regions by how closely they match — both within the same country and globally. This helps identify whether a region's observed pattern of change is unusual or shared by places with comparable geography and climate.

---

#### 🔴 Seasonal breakdown — All year, Winter, Spring, Summer, Autumn

<p align="center">
  <img src="images/images/f3.png" alt="EarthPulse-X seasonal filter tabs — All year, Winter, Spring, Summer, Autumn" width="600"/>
</p>

Every trend card can be filtered by season using the tab bar at the top of the location panel. Switching between **All year**, **Winter**, **Spring**, **Summer**, and **Autumn** re-computes the trend using only observations from that season's months, so you can see whether a signal is driven by one part of the year or is consistent year-round.

For example, selecting Summer for Shanxi (China) or Saudi Arabia narrows the humidity and temperature trend to June–August only, often revealing stronger or weaker signals than the annual aggregate. This seasonal decomposition is available for all nine variables and all locations on the globe.

---

#### 🔴 Time Travel — year-by-year animation

<p align="center">
  <img src="images/images/timeline.png" alt="EarthPulse-X Time Travel mode — animated year-by-year humidity anomaly on 3-D globe with playback controls and 1980–2025 timeline scrubber" width="900"/>
</p>

The **Time Travel** button (top-right of the dashboard) replaces the long-term trend map with a year-by-year animation of the selected variable's anomaly — the departure from the 1991–2020 baseline for each year. The globe re-colours every frame, turning the 45-year record into a visual time-lapse of how the Earth's surface signal has evolved.

The timeline scrubber at the bottom of the screen shows the full 1980–2025 strip as a colour-coded bar (blue for below-normal, red for above-normal years). Playback speed can be set to **1×, 2×, or 4×**, and a **5-year average** smoothing option reduces year-to-year noise to make the longer-term drift more visible. The year counter and current anomaly value update live in the top-left corner of the globe — for instance, displaying *2001 · Humidity · −0.07 g/kg difference from the 1991–2020 normal* while the animation plays.

Hovering or scrubbing to any year pauses the animation and shows that year's anomaly map, letting you compare specific events (e.g. an El Niño year) against the baseline.

---

### 3. Uttarakhand Observation — Multi-Sensor Data and Map Processing

The Uttarakhand Observation page is the regional data-inspection view. It lets a user choose an environmental signal and month, inspect its spatial pattern over the state, compare valid-pixel coverage and quality-screening options, and review regional or district summaries. The map combines a gridded observation layer with Uttarakhand's state and district boundaries. The boundaries provide geographic context; the raster cells carry the measured or derived signal values.

### 🔴 Data provenance

The analysis uses NASA mission products distributed through the relevant NASA data archives. Product families, instruments, and native scales differ, so each signal needs its own conversion and quality interpretation before it can be compared on a common grid.

| Signal | Source and measurement | Temporal input used in the analysis | Product reference |
|:---|:---|:---|:---|
| **LST** | Terra MODIS land-surface temperature, daytime or nighttime layer as selected by the source series | 8-day composites aggregated to monthly values | [NASA/USGS LP DAAC MOD11A2 product documentation](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MOD11A2) |
| **NDVI** | MODIS vegetation-index products from Terra/Aqua; normalized difference vegetation index | Composite observations aggregated to monthly values | [Terra MOD13A1](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MOD13A1) · [Aqua MYD13A1](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MYD13A1) |
| **SMAP AM / PM** | L-band passive microwave retrievals of near-surface soil moisture | Morning and evening retrieval streams summarized monthly | [NASA NSIDC DAAC SMAP data products](https://nsidc.org/data/smap/data) |
| **GPM precipitation** | Integrated Multi-satellitE Retrievals for GPM (IMERG), combining satellite precipitation estimates | Monthly precipitation accumulation | [NASA GPM IMERG](https://gpm.nasa.gov/data/imerg) |

The cited pages describe the mission product families and their native sampling. Exact collection/version, band, temporal window, and quality policy should be recorded with each exported dataset, because these can differ between product versions and analysis runs. The common 9 km grid is a harmonized analysis scale; it does not give finer information than the source product contains.

### 🔴 LST example: from MODIS observations to a regional map and trend

<p align="center"><img src="assets/how-much-changing-map.png" alt="Uttarakhand land-surface temperature map visualization" width="850"></p>

The map shows a spatial LST surface overlaid with district boundaries. Color communicates the value range of the selected layer; the boundary lines help compare spatial patterns across administrative units. The map is not a ground-station surface, and a displayed color difference should be interpreted alongside valid-pixel coverage and the selected date or summary period.

<p align="center"><img src="images/MODIS LST Workflow for Uttarakhand.png" alt="MODIS-based LST processing workflow for Uttarakhand" width="850"></p>

The LST workflow proceeds as follows:

1. **Acquire and subset the observations.** Use Terra MODIS 8-day LST composites covering Uttarakhand and the study period. The MOD11A2 family provides an 8-day, nominal 1 km grid. Its encoded LST values use a scale factor of 0.02 K; convert valid digital values to Kelvin before aggregation. The corresponding Celsius value, when needed for display, is $T_{°C}=T_K-273.15$. Apply fill-value handling and the chosen quality/validity screen before computing summaries. [MOD11A2 product details](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MOD11A2) · [MODIS LST user guide](https://modis-land.gsfc.nasa.gov/pdf/MOD11_User_Guide_V61.pdf)
2. **Aggregate in time.** Group valid 8-day observations by calendar month and calculate the monthly pixel value using the selected aggregation statistic (the workflow figure illustrates a monthly mean). Retain missing values as missing; do not treat them as zero. Monthly coverage can vary with clouds, retrieval quality, and the number of valid composite observations.
3. **Align and aggregate in space.** Reproject the raster to the analysis coordinate system (EPSG:6933), clip it to the Uttarakhand boundary, and aggregate the nominal 1 km cells to the approximately 9 km analysis grid. This supports comparison with coarser products such as SMAP while reducing spatial detail; it is aggregation, not downscaling.
4. **Derive display and summary layers.** Calculate pixel-level descriptive statistics (mean, minimum, maximum, standard deviation, and valid-observation count) for the selected time window. If a normalized color scale is used, Min–Max scaling maps the selected layer's range to 0–1 for visualization; the normalized color index is not a temperature in Kelvin and should not replace the physical-value series in analysis.
5. **Estimate temporal change.** For each grid cell with sufficient valid monthly observations, fit an OLS model $T_t=\beta_0+\beta_1t+\epsilon_t$. The slope $\beta_1$ expresses the fitted rate of change per unit time. Map the slope to show spatial variation in the estimated trend; report it with coverage and statistical diagnostics before describing a region as warming or cooling.
6. **Overlay geographic boundaries.** Draw state and district outlines over the georeferenced raster after both layers are aligned to the same map coordinate system. Raster values remain attached to cells; the administrative boundaries are vector overlays for orientation and district-level comparison.

### 🔴 Applying the workflow to the other signals

The same broad sequence—quality-aware input selection, temporal aggregation, reprojection, common-grid alignment, spatial summaries, map rendering, and time-series analysis—is used for NDVI, SMAP soil moisture, and GPM precipitation. Their science-specific handling differs: NDVI uses vegetation-index scale and quality information; SMAP retains distinct morning/evening soil-moisture observations and retrieval flags; GPM precipitation is accumulated over the month using its precipitation units and product conventions. The MODIS LST scale factor and temperature conversion apply **only to the relevant MODIS LST band**. Product-specific masks, units, and valid-observation counts must be preserved rather than assuming one conversion or quality rule works for every sensor.

Across signals, the page supports a consistent spatial comparison without implying identical measurement physics or native resolution. A 9 km cell represents an area summary of available input observations, not a new 9 km measurement from every sensor. Cloud gaps, terrain, retrieval uncertainty, differing overpass times, and spatial aggregation can affect the resulting patterns and trends.

### 🔴 Spatiotemporal trend analysis using OLS

EARTHPULSE-X uses Ordinary Least Squares (OLS) regression on monthly regional means to estimate the direction and rate of long-term change in MODIS LST, NDVI, SMAP soil moisture, and GPM IMERG precipitation across Uttarakhand. The Earth Observation page pairs the selected-month regional-mean signal with the full time-series trend, making short-term movement and longer-term patterns visible together. Sen’s slope is also shown as a robust trend comparison.

<p align="center"><img src="images/Generalised Earth-System Trend Analysis Flowchart.png" alt="Generalised Earth-system trend analysis workflow" width="850"></p>

### 🔴 Observation Validity Map

<p align="center"><img src="images/Observation Validity Map Infographic.png" alt="Observation Validity Map infographic" width="850"></p>

The Observation Validity Map shows where satellite readings are available for the selected month, variable, and quality filter. Each grid cell inside Uttarakhand is marked **teal** when it contains a valid observation or **red** when the reading is missing; areas outside the state boundary are left blank. The map reports valid and missing cell counts, while the monthly coverage view summarizes the share of in-state cells with valid data over time. This helps users judge data completeness before interpreting spatial patterns or trends. The map reports observation availability—it does not fill missing cells or present estimated values as direct satellite measurements.

### 🔴 Physics-Guided Validation and Noise Filtering of NASA Satellite Observations

##### From relaxed observations to physically consistent Earth-system data

<p align="center"><img src="images/EARTHPULSE-X_ Physics-Guided NASA Data Validation.png" alt="EARTHPULSE-X physics-guided NASA data validation workflow" width="850"></p>

The physics-guided validation framework assesses NASA satellite observations using variable-specific physical and environmental constraints. These include radiative-transfer plausibility for LST, reflectance constraints for NDVI, and hydrological consistency between SMAP soil moisture and GPM precipitation. In the pixel-wise workflow shown, observations that satisfy the applicable checks are retained for analysis, while suspect or unavailable values are flagged for exclusion. This helps distinguish usable observations from missing or questionable data before downstream spatiotemporal analysis.

The workflow moves from relaxed observations through physical checks and a pixel-wise retain-or-flag decision to a dataset for further analysis. In the Earth Observation page, **Strict** and **Relaxed** maps compare the source product's quality masks. The broader physics engine also reports plausibility, seasonal, cross-sensor, uncertainty, and strict-versus-relaxed sensitivity diagnostics; these diagnostics should not be confused with the map's source-quality mask.

##### Badrinath Case Study: Assessing Atmospheric Effects on Satellite Data Reliability

<p align="center"><img src="images/Badrinath Satellite Data Validation Infographic.png" alt="Badrinath satellite data validation case study" width="850"></p>

Badrinath provides a Himalayan case study for examining how local atmospheric conditions may affect satellite observations. During the tourist season, vehicle activity and associated emissions may contribute to aerosols or haze. These particles can scatter or absorb radiation and may influence satellite-derived LST and vegetation reflectance (NDVI). Physics-guided checks can flag observations that conflict with relevant physical constraints, helping assess data reliability in this complex environment. The case study illustrates a possible source of measurement uncertainty; it does not by itself establish that tourism caused a specific observed change.

---

### 4. Land Cover — District Distribution, Maps, and Trends

The Land Cover page combines annual district-level class-area estimates, year-to-year maps, and trend summaries for Uttarakhand. Its classification source is Google Dynamic World V1, derived from Copernicus Sentinel-2 imagery—not a NASA land-cover product. Use the year and district controls to explore how mapped classes and their estimated areas vary across the state.

### 🔴 Annual map data and processing

The annual map timeline compares pixel labels from consecutive years for Uttarakhand and its districts. The downloadable frames are generated by this project from annual label rasters; the land-cover classifications themselves are supplied by Google Dynamic World V1.

```mermaid
flowchart LR
    subgraph ROW1[ ]
        direction LR
        A[Copernicus Sentinel-2<br/>Level-1C observations] --> B[Google Dynamic World V1<br/>per-scene model inference] --> C[Class probabilities<br/>and 9-class labels] --> D[Google Earth Engine<br/>Dynamic World collection] --> E[Filter by Uttarakhand<br/>and calendar year] --> F[Per-pixel annual mode<br/>2015–2025; 2015 partial]
    end
    subgraph ROW2[ ]
        direction RL
        G[Annual categorical rasters<br/>100 m · EPSG:32644] --> H[Clip to state and<br/>district boundaries] --> I[Compare selected class<br/>between adjacent years] --> J[Encode lossless WebP<br/>frames and manifest] --> K[Leaflet playback over<br/>OpenStreetMap basemap]
    end
    F --> G
```

**Transition symbology:** pixels labelled as the selected class in both adjacent years retain the class color; newly labelled pixels are green; pixels that leave the class are blue.

### 🔴 Provenance and interpretation

- **Satellite input:** Dynamic World V1 is derived from **Copernicus Sentinel-2** imagery. Sentinel-2 is an ESA mission in the European Union's Copernicus programme; these land-cover frames should not be described as NASA-satellite observations. EARTHPULSE-X's other modules use NASA mission datasets, while this specific land-cover layer uses Dynamic World. [ESA Sentinel-2 mission](https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-2) · [Dynamic World V1 catalog](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_DYNAMICWORLD_V1)
- **Classification provider:** Dynamic World is produced by Google in partnership with the National Geographic Society and the World Resources Institute. Its model assigns per-observation probabilities to nine land-cover classes and provides a label for the highest-probability class. The workflow here uses those labels; it does not train a new classifier.
- **Annual compositing:** for each calendar year, the `label` band of all available Dynamic World observations intersecting the study region is reduced with a per-pixel mode in Earth Engine. The resulting annual map represents the most frequently assigned class among available observations, not a single-date image. Dynamic World begins on 27 June 2015, so the 2015 composite covers only part of that year.
- **Spatial export and frame rendering:** annual categorical labels are exported at 100 m nominal scale in EPSG:32644, cropped to FAO GAUL 2025 state/district geometries, colored, and encoded as lossless WebP files. For each selected class, the display marks pixels labelled as that class in both adjacent years in the class color, newly labelled pixels in green, and pixels no longer labelled as that class in blue. Pixels with missing labels are transparent.
- **Display resolution:** 100 m is the export grid used for this timeline; it is not the native resolution of Sentinel-2 or Dynamic World, whose source classifications are nominally 10 m. The timeline's WebP images are pre-rendered products; the browser displays them and does not rerun Earth Engine analysis during playback. OpenStreetMap tiles provide geographic context and are separate from the land-cover data.
- **Caveat:** annual modes can vary with observation availability, cloud and seasonal conditions, and classifier uncertainty. A displayed class transition is a change in annual model labels, not by itself field-verified land conversion.

The reproducible pipeline is [`research/download_dynamic_world_maps.py`](research/download_dynamic_world_maps.py) (Earth Engine raster export) followed by [`tools/build_static_landcover_frames.py`](tools/build_static_landcover_frames.py) (district clipping, symbology, year-to-year overlays, and WebP encoding). The interface loads these products through [`assets/landcover.js`](assets/landcover.js).

### 🔴 What the panels show

**District class areas.** The colored bars compare the estimated area of each land-cover class across all 13 districts for the selected year. Choose area (hectares) or share of valid mapped area; the year slider and playback update the class summaries together. These are mapped estimates, not ground-survey totals.

<p align="center"><img src="images/landcover-district-class-area.jpg" alt="Annual land-cover class area by district" width="900"></p>

**Year-to-year map.** Select a district and class, then play or scrub the annual map timeline. The class color marks pixels classified as that class in both adjacent years, green marks pixels newly classified into it, and cyan marks pixels no longer classified as it. This shows changes in annual model labels; it does not identify every destination class or confirm land conversion in the field.

<p align="center"><img src="images/landcover-year-to-year-map.jpg" alt="Land-cover class map showing change between years" width="900"></p>

**Annual area and fitted trend.** The line shows the selected class’s estimated area in each year. The 2015 point is partial and excluded from the dashed Sen-slope fit, which uses complete years 2016–2025. Summary cards report the estimated direction and rate, plus the selected district’s share of the corresponding statewide class area in the latest shared year.

<p align="center"><img src="images/landcover-annual-area-trend.jpg" alt="Annual land-cover area and fitted trend" width="900"></p>

**All class trends in one district.** The diverging bars compare each class’s annual Sen slope relative to its median 2016–2025 area, expressed as percent per year. Positive and negative bars indicate estimated increases and decreases. The table provides area and share slopes, fitted change, and FDR-adjusted q-values; q < 0.05 indicates evidence that remains supported after multiple-test correction.

<p align="center"><img src="images/landcover-district-class-trends.jpg" alt="Land-cover trends across classes for a selected district" width="900"></p>

**Rankings across districts.** For each class, the cards and tables rank all 13 districts by estimated Sen slope over 2016–2025. They highlight the strongest increase and decrease and show area change, change in district share, fitted percent change, and FDR q-value. A large estimated slope is not automatically statistically supported; check the q-value alongside it.

<p align="center"><img src="images/landcover-district-rankings.jpg" alt="District rankings for land-cover class trends" width="900"></p>

<p align="center">
  <img src="assets/shrub:scrub.png" alt="Workflow for attributing positive NDVI trends to tree cover, grass, and shrub/scrub in Uttarakhand" width="100%" />
</p>
<p align="center"><sub>Conceptual workflow illustration; the current implementation uses a multi-year cover composite for each season and does not export annual land-cover rows.</sub></p>

---

### 5. Trends — Comparative Estimation Using OLS and Sen’s Slope

### 🔴 Robust temporal trend assessment across Earth-system variables

<p align="center"><img src="images/trend-detective-ndvi-timeseries.jpg" alt="Trend Detective monthly NDVI observations, 12-month mean, OLS, and Sen slope" width="900"></p>

<p align="center"><img src="images/Earth-System Trend Estimation Infographic.png" alt="Earth-system trend estimation workflow" width="850"></p>

The Trends page applies the same comparative method to land-surface temperature (LST), vegetation index (NDVI), SMAP soil moisture, and GPM precipitation. Faint lines show monthly regional observations; the bright line shows the 12-month mean, which makes the slower pattern easier to see. OLS fits a linear regression to estimate the overall rate and direction of change. Sen’s slope takes the median of pairwise slopes, giving a robust estimate that is less sensitive to extreme values. Comparing the two helps show whether the estimated trend is sensitive to outliers.

Sen’s slope does not, by itself, correct missing data or seasonal dependence. The 12-month mean is a visual smoother; it does not replace seasonal adjustment or statistical tests. Trend direction and slope should be interpreted alongside the page’s significance results, data coverage, and the limits of the observation record.

### 🔴 Reading the seasonal anomaly comparison

<p align="center"><img src="images/trend-detective-seasonal-anomalies.jpg" alt="Trend Detective standardized seasonal anomalies for five Earth-system signals" width="900"></p>

These aligned panels show whether each signal is unusually high or low for that time of year. The page first calculates a separate baseline for each calendar month (all Januaries, all Februaries, and so on), subtracts the matching month’s baseline from each observation, then centers and divides those departures by that signal’s standard deviation. Values are therefore shown in standard-deviation units (σ), so temperature, vegetation, soil moisture, and precipitation can be compared by how unusual they are relative to their own seasonal patterns—not by their raw physical values.

The **grey band** (−0.5σ to +0.5σ) marks the chart’s near-normal range. A **red area** is above +0.5σ; a **blue area** is below −0.5σ. Read each row independently, then compare the timing of excursions: signals rising or falling in the same months co-occurred, but that alone does not show that one caused another. The ±0.5σ band is a visual guide, not a statistical-significance threshold.

```mermaid
flowchart LR
    A[Monthly regional or district means<br/>LST · NDVI · SMAP AM/PM · GPM] --> B[Group observations by calendar month]
    B --> C[Calculate each month's long-term baseline<br/>Jan with Jan · Feb with Feb · etc.]
    A --> D[Subtract the matching calendar-month baseline]
    C --> D
    D --> E[Standardize each signal's departures<br/>in standard-deviation units σ]
    E --> F[Plot five signals on aligned timelines]
    F --> G{Departure from zero}
    G -->|−0.5σ to +0.5σ| H[Grey band · near normal]
    G -->|Above +0.5σ| I[Red · higher than its seasonal norm]
    G -->|Below −0.5σ| J[Blue · lower than its seasonal norm]
    H --> K[Compare timing across rows<br/>co-occurrence is not causation]
    I --> K
    J --> K
```

---

### 🔴 Key Findings

| Variable | Trend | Annual Rate | Significance |
|:---|:---:|:---|:---|
| 🌡️ Land Surface Temperature | **↓ Decreasing** | −0.173 K / year | ✅ FDR p = 0.003 |
| 🌿 Vegetation (NDVI) | **↑ Increasing** | +0.00314 / year | ✅ FDR p ≈ 1.5 × 10⁻⁶ |
| 💧 Soil Moisture AM | No significant trend | — | ⚪ Not significant |
| 💧 Soil Moisture PM | No significant trend | — | ⚪ Not significant |
| 🌧️ Precipitation | No significant trend | — | ⚪ Not significant |

> All trends computed with Modified Mann-Kendall (Hamed & Rao 1998) + Benjamini–Hochberg FDR correction over 126 months of data.

### 🔴 Start-Year Sensitivity of the LST Cooling Trend

*Is the cooling an artifact of the April 2015 baseline (post-El Niño)? Recomputed, verified: it is not.*

The study window opens in April 2015, months after the peak of the 2015–16 El Niño and the 2015 Uttarakhand drought, so a reasonable concern is that the LST cooling trend is anchored on an unusually warm first year. To test this, the regional (relaxed-quality) LST series was re-fitted with OLS and Sen's slope from four alternative full-year start points:

| Start month | n | OLS slope | Sen's slope |
|:---|:---:|:---:|:---:|
| Apr 2015 (study window) | 126 | −0.190 K/yr | −0.172 K/yr |
| Apr 2016 | 114 | −0.202 K/yr | −0.192 K/yr |
| Apr 2017 | 102 | −0.166 K/yr | −0.164 K/yr |
| Apr 2018 | 90 | −0.102 K/yr | −0.148 K/yr |
| Apr 2019 | 78 | −0.183 K/yr | −0.222 K/yr |

**Result: the cooling direction and approximate magnitude are robust to the start year.** Every alternative window keeps a negative LST slope in the −0.10 to −0.22 K/yr band. The trend is therefore not an artifact of the 2015 El Niño baseline, though its magnitude is period-dependent (weakest when the window drops the 2015–16 extremes, strongest from 2016 or 2019). The simultaneous NDVI greening (+0.00314/yr) is consistent with an evapotranspiration-driven local cooling mechanism (Penman–Monteith), which the Physics Confidence Engine grades as a High-confidence link. The cooling estimate is conditional on the 10-year study period and this processing pipeline; it is not a long-term climate projection.

### 🔴 District-Level Spatiotemporal Trend Detection and Statistical Assessment across Uttarakhand

*Identifying environmental change patterns using SARIMA, Mann–Kendall, Sen’s slope, and FDR correction*

EARTHPULSE-X identifies spatial variations and long-term environmental changes across Uttarakhand’s 13 districts. Satellite grid-cell observations are aggregated to district-level monthly series for LST, NDVI, SMAP soil moisture, and GPM precipitation. SARIMA models seasonal patterns; the Mann–Kendall test detects monotonic trend direction and statistical significance; Sen’s slope estimates the magnitude and rate of change; and Benjamini–Hochberg FDR correction addresses multiple comparisons across districts and variables. Together, these methods support district-wise identification and mapping of increasing, decreasing, and statistically insignificant trends.

<p align="center"><img src="images/trend-district-map.jpg" alt="District-level trend map for land-surface temperature" width="850"></p>

The map locates the estimated direction by district. Bright red and cyan mark increases and decreases that pass the adjusted **q < 0.05** threshold; muted colors show estimated directions that do not pass that threshold, and dark districts have no clear direction. The legend also marks districts where the selected signal moves alongside another signal (score ≥ +0.50); this is co-movement, not evidence of causation. Hover details report Sen slope, adjusted q-value, and valid-month count.

<p align="center"><img src="images/trend-district-table-seasonal-profile.jpg" alt="District trend comparison table and seasonal profile" width="850"></p>

The district table ranks areas by the selected signal and reports direction, Sen slope per decade, adjusted q-value, and number of valid months. A row can be selected to inspect that district. The seasonal profile at right shows the usual mean for each calendar month across the available years; it describes the recurring annual cycle, not a long-term trend.

**Methods at a glance:**

| Technique | What it does here |
|:---|:---|
| SARIMA | Models seasonal patterns in monthly time series. |
| Mann–Kendall | Detects monotonic trends and their statistical significance. |
| Sen’s slope | Estimates the size and direction of change, shown here per decade. |
| Benjamini–Hochberg FDR | Adjusts the 65 district-variable tests to limit false discoveries. |

The output is a district map and comparison table for 13 districts, with variable-specific trend directions, estimated rates, adjusted evidence, and valid-month counts. These are trends in the satellite-derived record, not causal explanations or ground-station measurements.

<p align="center"><img src="images/Uttarakhand Trend Detection Framework.png" alt="Uttarakhand district-level trend detection framework" width="850"></p>

### 🔴 Seasonal Mann–Kendall Test for District-Level Environmental Trend Detection

*Non-parametric assessment of monotonic trends in environmental time series*

EARTHPULSE-X uses the Mann–Kendall test to assess the direction and statistical significance of trends in monthly district-level LST, NDVI, SMAP soil moisture, and GPM precipitation. The test compares observations over time to determine whether values show a consistent increasing or decreasing pattern. Where seasonal effects matter, corresponding calendar months are compared across years. The test statistic (**S**), standardised **Z-score**, and **p-value** describe the trend evidence. Mann–Kendall assesses whether a trend is present and its direction; Sen’s slope, described above, estimates its rate of change.

<p align="center"><img src="images/Mann%E2%80%93Kendall%20Environmental%20Trend%20Infographic.png" alt="Seasonal Mann–Kendall environmental trend analysis" width="850"></p>


---


### 🔴 NDVI Greening Attribution to Tree Cover, Grass, and Shrub/Scrub

Rising NDVI indicates increasing vegetation greenness, but does not identify the vegetation type. To investigate whether greening pixels are labelled as tree cover, grass, or shrub/scrub, EARTHPULSE-X includes an exploratory Google Earth Engine workflow using 10 m source imagery: [`tools/forest_grass_attribution_gee.js`](tools/forest_grass_attribution_gee.js).

##### Data and method

- **Sentinel-2 Harmonized Level-1C (TOA) + Cloud Score+:** seasonal NDVI composites for the requested 2015–2025 period, with low-clear-sky-quality pixels masked using `cs_cdf >= 0.60`. Both collections begin on June 27, 2015, so pre-monsoon 2015 is unavailable. Actual first usable observations can vary by season and pixel; empty year-season windows are masked and skipped by the trend fit. [Sentinel-2 dataset](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_HARMONIZED) · [Cloud Score+ documentation](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_CLOUD_SCORE_PLUS_V1_S2_HARMONIZED)
- **Google Dynamic World V1:** per-pixel probabilities and labels for nine land-cover classes at 10 m. The analysis groups labels into **trees**, **grass**, and **shrub/scrub**, and retains pixels whose top-class probability is at least **0.60**. [Dynamic World dataset documentation](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_DYNAMICWORLD_V1)
- **District boundaries:** FAO GAUL 2025 level-2 administrative units. [GAUL dataset documentation](https://developers.google.com/earth-engine/datasets/catalog/FAO_GAUL_2025_level2)

For each district, season, and cover class, the export reports mean NDVI, estimated class area, area with a positive 2015–2025 seasonal NDVI trend, and the positive-trend area as a share of the class and district. The NDVI trend uses annual seasonal composites, while the land-cover labels are a single multi-year seasonal median composite. These summaries help answer which mapped cover classes overlap with long-term greening; they do not by themselves establish what caused the greening.

The source imagery and Dynamic World class probabilities are 10 m. They are aggregated to a common 100 m nominal-scale EPSG:6933 equal-area grid before trend and district calculations to keep the 2015–2025 analysis computationally tractable. Pixel areas are calculated from `pixelArea`; exported district areas are 100 m grid estimates, not 10 m measurements.

##### Analysis procedure: how the attribution is calculated

1. **Build seasonal NDVI composites:** for every available year from 2015 through 2025, the script filters harmonized Sentinel-2 imagery to Uttarakhand and the selected season. It links Cloud Score+ by Sentinel-2 scene ID, masks pixels with `cs_cdf < 0.60`, calculates NDVI from the near-infrared and red bands, then takes a per-pixel seasonal median. Pre-monsoon 2015 is omitted because these satellite records begin in late June 2015; masked fallback composites safely handle any other year-season window with no local scenes.
2. **Measure the NDVI trend:** for each pixel and season, it fits an ordinary least-squares line to the annual NDVI composites available in that season (2016–2025 pre-monsoon; 2015–2025 monsoon and post-monsoon). The fitted slope is NDVI change per year; pixels with slope greater than zero are marked as greening pixels.
3. **Map the period-level cover class:** for each season, it takes the median Dynamic World class probability across the available 2015–2025 observations, selects the class with the highest median probability, and keeps only pixels where that top median probability is at least 0.60. The retained labels are trees, grass, and shrub/scrub.
4. **Attribute greening pixels:** it intersects each season's period-level class map with the positive-trend mask. For every district and class, it sums the mapped class area and the area where NDVI slope is positive on the 100 m EPSG:6933 analysis grid, then calculates the positive-trend area as a percentage of the class area and district area.
5. **Compare seasons:** separate pre-monsoon, monsoon, and post-monsoon rows show whether the cover class overlapping positive NDVI trends differs by season. The export does not estimate annual land-cover transitions. “Trees” means the Dynamic World land-cover label; it is not a direct measurement of tree height or forest structure.

##### Run the analysis

1. Open [`tools/forest_grass_attribution_gee.js`](tools/forest_grass_attribution_gee.js) in the [Google Earth Engine Code Editor](https://code.earthengine.google.com/) while signed into an Earth Engine account.
2. Click **Run** and check the Console for the district list and export-ready status message. The expensive district table is evaluated by the batch CSV export rather than previewed in the interactive Console.
3. In the **Tasks** tab, start the CSV export and download the resulting table from Google Drive.

##### Interpretation and limitations

This is a **screening estimate**, not a validated forest-type map. Dynamic World's **trees** class is not an official forest boundary and does not prove forest recovery, plantation success, or woody biomass increase. Mixed pixels, cloud gaps, seasonal snow, steep slopes, and confusion between grass and shrubs can affect class labels. The 0.60 probability cutoff is a transparent analysis choice, not a locally calibrated accuracy threshold. Validate important locations against higher-resolution imagery, authoritative forest data, or field observations before making management claims.

An earlier export was generated in Earth Engine, but its map-preview layers showed a projection error. The script now sets the source projection before aggregation and uses an explicit equal-area output grid; rerun the updated script and export before relying on the earlier CSV's area estimates.

---

### 6. Anomalies — Anomaly and Hazard Intelligence

### 🔴 Physics-informed anomaly intelligence for multi-variable environmental risk detection

*Integrating satellite-derived indicators and spatial analysis for environmental anomaly assessment*

The Anomaly Intelligence page examines unusual satellite-observed conditions across Uttarakhand using monthly LST, NDVI, SMAP morning/evening soil moisture, and GPM precipitation records. It applies six multi-sensor hazard rules—flood/excess runoff, drought/water stress, heat wave, vegetation loss, cold stress, and compound anomalies—and summarizes detected pixel-level events by month and district.

### 🔴 Reading the district exposure panels

The selected-hazard panel begins with four summary cards: regional months triggered, districts with detected exposure, the highest-ranked district, and its risk score. The map colors districts by the selected hazard's intensity or score; the adjacent ranking orders districts by the dashboard's risk score. Hovering over a district shows its score, exposed months, mean anomaly intensity in standard-deviation units (σ), and worst month.

For **Flood / Excess Runoff**, the first example shows the district exposure map and ranking. In the screenshot, all 13 districts have exposure in four regional trigger months; Almora ranks highest with a score of 100/100. These are outputs for the selected hazard and period, not a general flood forecast.

For **Drought / Water Stress**, the second example shows the same district comparison for a different rule. The amber map encodes drought-signal intensity, while the ranking reports the districts with the strongest combined exposure. The ranking can change between hazards because each hazard uses its own signal rule and score inputs.

The **District Footprints** panel gives a compact map outline for each district, alongside its rank, score, exposed-month count, and mean intensity. It supports quick comparison across all 13 districts; a high score means stronger relative exposure within this dashboard's scoring system, not a probability of drought, flood, or damage.

<table>
<tr>
<td align="center" width="50%"><img src="images/anomaly-district-footprints.png" alt="District footprint cards ranked by drought and water-stress exposure" width="100%"><br><sub>District footprints · drought / water-stress exposure</sub></td>
<td align="center" width="50%"><img src="images/anomaly-heat-wave-exposure.png" alt="Heat-wave and thermal-stress exposure map and district ranking" width="100%"><br><sub>District exposure map · heat wave / thermal stress</sub></td>
</tr>
</table>

### 🔴 How the detector works

```mermaid
flowchart LR
    A[Monthly satellite signals<br/>LST · NDVI · SMAP AM/PM · GPM] --> B[Standardize observations<br/>against the historical record]
    B --> C[Apply six hazard-specific<br/>multi-sensor rules]
    C --> D[Flag pixel-level events<br/>and triggered months]
    D --> E[Summarize by district<br/>frequency · intensity · worst month]
    E --> F[Rank and map exposure<br/>with hazard-specific score]
    F --> G[Inspect district footprints<br/>and month-by-month records]
```

The catalogue cards show how often each hazard rule triggered regionally. Selecting a card updates the district map, ranking, footprints, reasons, and month-by-month and district tables. District scores combine exposure frequency and mean signal intensity, with a hazard-specific geographic multiplier for selected hazards. Thus map color and ranking are summaries of the detector's inputs, not independent measurements of impacts on the ground.

| Component | Role in the dashboard |
|:---|:---|
| Standardized satellite anomalies | Express unusual observations relative to the signal's historical variability. |
| Hazard rules | Combine variable thresholds into flood, drought, heat, vegetation-loss, cold-stress, or compound event flags. |
| Mean / maximum intensity | Summarize the strength of flagged satellite signals in σ units. |
| District exposure score | Combines exposed-month frequency, signal intensity, and (for selected hazards) a geographic multiplier to rank districts. |

<p align="center"><img src="images/EarthPulse-X Anomaly Intelligence Infographic.png" alt="EarthPulse-X anomaly intelligence framework infographic" width="850"></p>

The infographic presents the broader physics-informed concept. In the current browser dashboard, the implemented detector is based on the six hazard rules and district summaries described above; it does not run a P-CAST spatial transformer or calculate a weighted Composite Drought Index (CDI). SMAP morning and evening values are used as separate signals; a standalone diurnal difference, ΔSM = SM<sub>day</sub> − SM<sub>night</sub>, is not currently shown as a detector input. The risk score is an anomaly-monitoring index—not a disaster probability, forecast, official warning, or measured impact—and should be validated against independent observations before operational interpretation.

---

### 7. Connections — Spatial Interaction Network

### 🔴 Regional Environmental Interaction Network and Lag-Based Anomaly Analysis

*Quantifying the Direction, Magnitude and Temporal Lag of Environmental Associations Across Haldwani, Ramnagar and Rudrapur.*

The Connections page explores whether environmental signals tend to vary together across time and nearby locations. Its interaction network compares five monthly satellite signals—LST, NDVI, SMAP morning soil moisture, SMAP evening soil moisture, and GPM precipitation—using Spearman rank correlations at selected time lags. Filters let readers inspect lag, minimum association strength, and whether results pass Benjamini–Hochberg false-discovery-rate (FDR) correction. The graph, correlation matrix, and relationship table summarize direction, strength, sample size, and adjusted significance. These are observed associations; they do not demonstrate that one signal or place caused another to change.

### 🔴 Place-to-place comparison: does a Haldwani signal show up nearby?

<table>
<tr>
<td align="center" width="50%"><img src="images/connection-haldwani-nearby-controls.png" alt="Haldwani nearby-place comparison controls" width="100%"><br><sub>Place-to-place comparison controls</sub></td>
<td align="center" width="50%"><img src="images/connection-haldwani-nearby-results.png" alt="Lag comparison chart and Haldwani–Kathgodam comparison-area map" width="100%"><br><sub>Lag comparison and nearby analysis areas</sub></td>
</tr>
</table>

<p align="center"><img src="images/connection-haldwani-kathgodam-summary.png" alt="Haldwani source rainfall and Kathgodam vegetation response summary, with anomaly and historical pattern scores" width="100%"></p>

**How to read this example**

In the selected example, Haldwani rainfall in December 2019 was **+2.96σ** above its usual December level. The nearby Kathgodam vegetation reading one month later, in January 2020, was **+0.90σ** above its usual January level. The locations are **5.9 km apart**, and each value summarizes **9 satellite grid cells within 15 km** of its location. The displayed measurements are **+79.484 mm/month** for Haldwani rainfall and **+0.026 index** for Kathgodam vegetation.

The **+0.34 past pattern score** summarizes 125 historical monthly comparisons—about ten years—at this one-month timing. Its positive value indicates a **mild repeating association**: across those months, unusually high or low Haldwani rainfall tended to be followed by a Kathgodam vegetation reading departing in the same direction from its usual level. The selected example follows that pattern: Haldwani rainfall was well above its usual December level, and Kathgodam vegetation was also above its usual January level. This gives a useful indication that changes observed around Haldwani may be associated with later changes around nearby Kathgodam. The score describes the strength of that historical pattern; it does not mean that a particular rainfall increase produced a specific vegetation increase, or establish cause and effect.

**Research-level explanation**

EARTHPULSE-X develops a multi-variable spatial interaction framework to investigate how environmental changes in Haldwani are associated with corresponding responses in neighbouring regions, Ramnagar and Rudrapur. Monthly satellite observations of Land Surface Temperature (LST), vegetation index (NDVI), soil moisture (SMAP), and precipitation (GPM IMERG) are spatially extracted and aggregated for each selected location.

Seasonal ARIMA (SARIMA) is employed to model historical temporal patterns and estimate expected seasonal behaviour for individual environmental variables. Seasonal Z-Score analysis further identifies unusual deviations by comparing observations against historical calendar-month means and standard deviations. These seasonally informed signals are subsequently used in lagged interaction analysis to examine relationships between Haldwani and the two neighbouring locations across different temporal offsets.

The framework quantifies the direction and strength of inter-regional associations, identifies the time lag at which relationships are strongest, and evaluates their statistical significance. The resulting interaction network represents statistically supported environmental relationships, providing insights into regional dependencies and the spatiotemporal distribution of environmental changes across the three locations.

**Mathematical foundation**

**A. Seasonal Z-Score**

$$
Z_{v,t}=\frac{X_{v,t}-\mu_{v,m}}{\sigma_{v,m}}
$$

**B. Lagged cross-correlation**

$$
\rho_s(k)=\text{corr}(\text{rank}(X_t),\text{rank}(Y_{t+k}))
$$

**C. Interaction strength**

$$
W_{ij}=r_{ij}(k^*)
$$

Here, \(k^*\) is the selected lag with the strongest statistically supported association.

**Final workflow**

<table>
<tr>
<td align="center" width="32%"><strong>1 · Spatial extraction and aggregation</strong><br>Haldwani, Ramnagar and Rudrapur</td>
<td align="center" width="4%">→</td>
<td align="center" width="32%"><strong>2 · Multi-variable time-series</strong><br>LST, NDVI, SMAP and GPM</td>
<td align="center" width="4%">→</td>
<td align="center" width="28%"><strong>3 · SARIMA seasonal modelling</strong><br>Estimate expected seasonal behaviour</td>
</tr>
<tr>
<td align="center"><strong>6 · Statistical assessment and network</strong><br>Direction, strength, lag and significance</td>
<td align="center">←</td>
<td align="center"><strong>5 · Lagged interaction analysis</strong><br>Compare locations across monthly lags</td>
<td align="center">←</td>
<td align="center"><strong>4 · Seasonal Z-Score analysis</strong><br>Identify unusual monthly deviations</td>
</tr>
</table>

<p align="center"><sub>Workflow snakes across the first row, turns down at step 3, then runs right-to-left across the second row.</sub></p>

<p align="center"><img src="images/EARTHPULSE-X Regional Environmental Network.png" alt="Regional environmental interaction network and analysis workflow for Haldwani, Ramnagar, and Rudrapur" width="100%"></p>

**Implementation note:** the infographic and workflow above describe the broader research framework. In the current place-to-place panel, the recurring pattern score is calculated as a lagged Spearman rank correlation of calendar-month standardized anomalies. That panel does not run SARIMA or calculate statistical significance for the selected Haldwani-to-nearby-place score; interpret it as an exploratory association, not a causal effect.

---

### 8. Forecasts — Seasonal Autoregressive Ridge Regression with Uncertainty Bands

<p align="center">
  <img src="images/img1.png" alt="EARTHPULSE-X Forecasting Dashboard" width="900"/>
</p>

<p align="center">
  <img src="images/img2.png" alt="LST Full Forecast Table with Prediction Intervals" width="900"/>
</p>

The Forecasts page produces forward-looking estimates for five environmental signals — **LST, NDVI, SMAP-AM, SMAP-PM, and GPM** — with 80% and 95% prediction intervals. Instead of heavy neural-network or probabilistic models, it uses a lightweight **Seasonal Autoregressive Ridge Regression (SeasonalAR)** framework trained on 126 monthly observations (April 2015–September 2025).

### 🔴 How the model is built

Each forecast is a Ridge Regression trained on three groups of features:

| Feature group | What it captures |
|:---|:---|
| **AR lags** at t−1, t−2, t−3, t−6, t−12 | Recent history and the same month last year |
| **Fourier harmonics** (k = 1, 2, 3) | Recurring annual seasonal cycles (monsoon / non-monsoon) |
| **Linear trend index** t/n | Gradual long-term drift |

Ridge L2 regularization stabilizes the lag coefficients, which are often correlated. The regularization strength α and the specific lag/harmonic combination are chosen automatically through **expanding-window cross-validation** across four candidate configurations, selecting the one with the lowest validation MAE independently for each variable.

<p align="center">
  <img src="images/Earth-System Forecasting Workflow.png" alt="Earth-System Forecasting Workflow" width="900"/>
</p>

### 🔴 Uncertainty quantification

A single point forecast does not communicate how much the future could vary. EARTHPULSE-X addresses this with **Empirical Residual Bootstrap** (1,000 simulated paths):

1. Fit the model and compute historical residuals $e_t = Y_t - \hat{Y}_t$.
2. For each of 1,000 simulations, randomly resample residuals with replacement and add them to recursive forecasts across the full horizon.
3. Aggregate the simulated trajectories into empirical percentiles.

| Interval | Bounds |
|:---|:---|
| **80% PI** | 10th – 90th percentile of simulated paths |
| **95% PI** | 2.5th – 97.5th percentile of simulated paths |

Bootstrap intervals are further **calibrated** using walk-forward conformal prediction (12 expanding splits). The final interval radius is the larger of the bootstrap and cross-validation estimates, preventing unrealistically narrow bands.

### 🔴 Drought risk and forecast explainability

Alongside individual signal forecasts, the page computes a **PDSI-inspired composite drought index** by standardizing each variable into Z-scores, weighting them (SMAP 0.35, NDVI −0.25, LST +0.20, GPM −0.20), and transforming the composite into a 0–100 score via logistic scaling. Higher values indicate stronger drought-related environmental signals.

To improve interpretability, **Forecast Echoes** identify the historical month whose environmental pattern most closely resembles the predicted future state. For every forecasted month, the five-variable standardized forecast vector is compared against all historical same-calendar-month vectors using Euclidean distance; the nearest match is returned as a historical analogue.

> Forecast Echoes are explanatory analogues — they show a similar past period, not a prediction that the same outcome will repeat.

### 🔴 Method summary

| Component | Technique |
|:---|:---|
| Core model | Seasonal Autoregressive Ridge Regression |
| Seasonality | Fourier harmonics (k = 1, 2, 3) |
| Regularization | Ridge L2 (α via rolling CV) |
| Uncertainty | Empirical residual bootstrap · 1,000 paths |
| Interval calibration | Walk-forward conformal prediction · 12 splits |
| Model selection | Expanding-window MAE across 4 configurations |
| Drought index | Weighted Z-score + logistic scaling (0–100) |
| Explainability | Forecast Echoes via Euclidean nearest-neighbour |

---

---

### 8c. Physics-Fused Lagged Earth-System Links — What Can Lead What?

<p align="center">
  <img src="images/Screenshot-2026-12-02-10.29.00AM.png" alt="Lagged Earth-System Links — What-If Scenario Interface" width="900"/>
</p>

<p align="center">
  <img src="images/Screenshot-2026-12-02-10.29.57AM.png" alt="Physics Confidence Check — Penman–Monteith Equation" width="900"/>
</p>

This module asks a different question from point forecasting: *if rainfall increases by one standard deviation today, what happens to land surface temperature two months from now?* It couples two layers to answer this.

**Statistical Layer — Ridge-Regularized VAR(p)**
A Vector Autoregression model learns the joint dynamics of all five NASA signals simultaneously. The user injects a manual departure into one signal (the "source") and reads off the downstream response in any other signal (the "target") at a chosen lag of 1–6 months. The counterfactual path is compared against a free-running baseline — the gap between the two lines on the chart is the what-if shift.

**Physics Confidence Engine**
After the model produces a numerical result, a rule library of 10 canonical Earth-science laws (Penman–Monteith, Clausius–Clapeyron, Arrhenius, Darcy's Law, Bowen Ratio, etc.) evaluates whether the direction of the response is consistent with known physical mechanisms for the active signal pair and the current calendar season. It does not adjust the model — it cross-examines it.

<p align="center">
  <img src="images/laws_diagram.png" alt="Physics Law Library — All 20 Signal Pair Mappings" width="900"/>
</p>

The 36-rule library covers all 20 directed pairs among the five signals across four seasons (monsoon, pre-monsoon, post-monsoon, winter). For each scenario the engine returns a verdict — **High / Moderate / Low confidence, Inconclusive, or Physics mismatch** — with a plain-language explanation of the governing law and why it applies.

**Granger Causality Screen**
A conditional Granger F-test runs across all 20 directed pairs at the selected lag depth. Because 20 pairs are tested simultaneously, raw p-values are adjusted with Benjamini–Hochberg FDR (q ≤ 0.10). A passing test means one signal's past adds predictive power for another's future — it does not establish physical causation.

> This framework is an **exploratory hypothesis-generation tool**. Statistical association + physical consistency together make a result worth investigating further; they do not constitute causal proof.

#### 🔴 End-to-End Walkthrough — Reading the Screenshots

**Screenshot 1 — The Scenario Interface**

<p align="center">
  <img src="images/Screenshot-2026-12-02-10.29.00AM.png" alt="Lagged Earth-System Links — What-If Scenario Interface" width="900"/>
</p>

You're asking: *"Imagine rainfall was one standard deviation above its usual October level. What happens to land surface temperature two months later?"*

- **Look-back depth (3 months)** — the model uses the past 3 months of satellite data as context before predicting.
- **Set a signal: Precipitation (GPM)** — rainfall is the variable you are pushing.
- **Source vs usual (+1.00 SD)** — roughly 20% above normal October rainfall.
- **Check target after: 2 months** — you want the December response, not an immediate effect.

The chart shows two lines diverging after the injection point: the dashed baseline (no change) and the solid teal what-if path. The what-if line dips slightly below baseline — more rain leads to a slightly cooler ground surface (−0.08 SD).

**Screenshot 2 — The Physics Confidence Check**

<p align="center">
  <img src="images/Screenshot-2026-12-02-10.29.57AM.png" alt="Physics Confidence Check — Penman–Monteith Equation" width="900"/>
</p>

After the model answers, the Physics Confidence Engine automatically asks: *does this result make sense according to real Earth science?*

- **Season: Post-monsoon (Oct–Nov)** — soils still hold monsoon moisture, so evaporation cooling is active.
- **Governing law: Penman–Monteith** — more rain → more soil moisture → more evaporation → surface cools. Physics expects a temperature fall.
- **Model says:** temperature fell (−0.053 SD). ✅ Both agree.
- **Verdict: High Confidence** — the prediction is not just statistically plausible, it lines up with a known physical mechanism for this region and season.

---

### 8b. Pixel Hotspots — Where Anomalies Cluster

<table>
<tr>
<td align="center" width="50%">
  <img src="images/cluster1.png" alt="Pixel Hotspots Map — Recurring NDVI Anomalies" width="100%"/><br/>
  <sub>Map view — clustered satellite grid cells</sub>
</td>
<td align="center" width="50%">
  <img src="images/cluster2.png" alt="Pixel Hotspots Table — Cluster Summary" width="100%"/><br/>
  <sub>Cluster summary table</sub>
</td>
</tr>
</table>

This section identifies specific locations on Uttarakhand's satellite grid that repeatedly, or during a particular month, show unusually high or low readings — and determines whether nearby cells form meaningful geographic clusters.

In the screenshots:
- The **Vegetation Greenness** signal is selected, with the **"Higher than usual"** direction.
- **Recurring Locations** mode is selected (rather than a single month).
- The result shows **3 clusters, 32 cells**, with the largest cluster containing **20 cells at Nainital (1,622.9 km²)**.
- The map displays colored square patches — these represent actual **9 km satellite grid cells**.

### 🔴 How it works: DBSCAN clustering (Density-Based Spatial Clustering of Applications with Noise)

Standard K-Means requires a fixed cluster count and always produces round shapes. Satellite anomaly patches can be elongated or irregular, so EARTHPULSE-X uses **DBSCAN** (Density-Based Spatial Clustering of Applications with Noise), which needs neither a preset count nor a shape assumption, and automatically discards isolated noise pixels.

**Pipeline:**

| Step | What happens |
|:---|:---|
| **1. Filter anomalies** | Keep pixels whose `robust_z` exceeds the threshold (default 3.5σ). Higher = more extreme. |
| **2. Recurrence filter** | In Recurring mode, keep only cells anomalous in ≥ N distinct months (default 3). Removes one-off spikes. |
| **3. Project to equal-area** | Convert lat/lon to EPSG:6933 (metres) for accurate distance calculations. |
| **4. DBSCAN** | `eps = 13 km` (allows diagonal 9 km neighbours), `min_samples = 3`. Cells closer than 13 km with ≥ 3 mutual neighbours form a cluster; the rest are noise and hidden from the map. |
| **5. Footprint** | Union of ±½ pixel-size squares around each cell centre → actual cluster area in km². |
| **6. District label** | Cluster centroid determines the district name; footprint can cross district boundaries. |

### 🔴 Reading the cluster table

The example output for NDVI "Higher than usual":

| Hotspot | District | Grid Cells | Pixel-Month Flags | Mean (σ) | Strongest (σ) | Area |
|:---|:---|:---:|:---:|:---:|:---:|:---|
| H01 | Nainital | 20 | 69 | 4.26 | **7.08** | 1,622.9 km² |
| H03 | Pauri Garhwal | 9 | 33 | 4.31 | 5.99 | 730.3 km² |
| H02 | Dehradun | 3 | 10 | **4.44** | 6.93 | 243.4 km² |

- **H01 Nainital** is the largest cluster (20 cells, 1,622 km²) with a peak of 7.08σ — vegetation ~7 standard deviations above its seasonal normal.
- **H02 Dehradun** is the most intense on average (4.44σ) despite being the smallest.
- Each colored square on the map is a real 9 km satellite cell, not an interpolated heatmap.

### 🔴 Controls at a glance

| Control | Effect |
|:---|:---|
| **View** | Single month snapshot vs. recurring anomaly zones |
| **Satellite Signal** | LST / NDVI / SMAP-AM / SMAP-PM / GPM |
| **Direction** | Higher or lower than seasonal normal |
| **Min Strength** | Anomaly threshold in σ — higher = more extreme pixels only |
| **Neighbourhood** | DBSCAN eps — larger allows more distant cells to merge |
| **Nearby Cells** | DBSCAN min_samples — higher makes cluster formation stricter |
| **Min Flagged Months** | Recurrence filter — higher keeps only chronically affected zones |

<p align="center">
  <img src="images/Pixel Hotspots_ DBSCAN Anomaly Workflow.png" alt="DBSCAN Pixel Hotspot Methodology Workflow" width="900"/>
</p>

---

### 🔴 Reading the Screenshots

**Screenshot 1 — Controls and Map**

<p align="center">
  <img src="images/cluster1.png" alt="Pixel Hotspots — Controls and Map" width="900"/>
</p>

**Selected Settings**

| Setting | Value | What it means |
|:---|:---|:---|
| View | Recurring Locations | Examines the entire 2015–2025 record — not a single month |
| Satellite Signal | Vegetation Greenness (NDVI) | Only NDVI anomalies are analysed |
| Direction | Higher than usual | Locations where NDVI was unexpectedly dense/green |
| Minimum Strength | 3.5σ | Only pixels 3.5 standard deviations above seasonal normal pass — a very strict threshold |
| Neighbourhood | 13 km | Two pixels can merge into one cluster if within 13 km (covers diagonal 9 km neighbours) |
| Nearby Cells | 3 | A group needs at least 3 cells to qualify — isolated pixels are discarded as noise |
| Min Flagged Months | 3 months | A location must cross the threshold in ≥ 3 distinct months — one-off spikes are filtered out |

**4 Metric Cards**

| Card | Value | Meaning |
|:---|:---|:---|
| Clusters | 3 | Only 3 geographic zones in Uttarakhand meet all conditions |
| Cells in Clusters | 32 | 32 satellite grid cells across those 3 clusters (~9 km × 9 km each) |
| Largest Cluster | 20 cells | The biggest cluster holds 20 cells |
| Largest Footprint | 1,622.9 km² | Roughly the size of a large Uttarakhand district |

**What the map shows:** Three groups of colored patches on Uttarakhand — top-left (Pauri Garhwal, smaller cluster), middle (Dehradun, 3-cell cluster), and lower-right (Nainital, the largest with 20 cells spread across the map). Each colored square is a real 9 km satellite grid cell that recorded NDVI above 3.5σ in at least 3 distinct months.

---

**Screenshot 2 — Cluster Table**

<p align="center">
  <img src="images/cluster2.png" alt="Pixel Hotspots — Cluster Summary Table" width="900"/>
</p>

| Hotspot | District | Grid Cells | Pixel-Month Flags | Mean Anomaly (σ) | Strongest (σ) | Area |
|:---|:---|:---:|:---:|:---:|:---:|:---|
| H01 | Nainital | 20 | 69 | 4.26 | **7.08** | 1,622.9 km² |
| H03 | Pauri Garhwal | 9 | 33 | 4.31 | 5.99 | 730.3 km² |
| H02 | Dehradun | 3 | 10 | **4.44** | 6.93 | 243.4 km² |

- **H01 Nainital** — largest cluster (20 cells, 1,622 km²). 69 pixel-month flags means the threshold was crossed 69 times across all cell-month pairs (~3.5 flagged months per cell on average). Peak reading of 7.08σ is extremely unusual.
- **H02 Dehradun** — only 3 cells but the highest mean anomaly (4.44σ) — the most intense cluster on average despite being the smallest geographically.
- **H03 Pauri Garhwal** — sits in between at 9 cells, 33 flags, ~730 km².

> Isolated cells that did not fit into any cluster are excluded as noise. The district label marks the cluster centroid — the footprint can cross district boundaries.

**One-line summary:** Across the entire 10-year record, only 3 geographic zones in Uttarakhand repeatedly showed significantly higher NDVI than their seasonal normal — Nainital is the largest (20 cells, 1,622 km²), Dehradun is the most intense on average (4.44σ), and Pauri Garhwal lies in between.

---

### 9. Causal Discovery — Methodology

The Causal Discovery page explores how four monthly satellite signals move together across Uttarakhand and whether a change in one signal is associated with a change in another signal in a later month.

**Signals used:**

| Short Name | Signal |
|:---|:---|
| GPM | Precipitation (rainfall) |
| SMAP_AM | Morning soil moisture |
| NDVI | Vegetation greenness |
| LST | Land surface temperature |

**Key methodological points:**
- **Partial correlation** accounts for other measured signals before measuring any two-signal relationship.
- **Time-lagged** analysis checks lags 0–6 months. At lag 2, January source values are compared with March target values.
- **Benjamini–Hochberg correction** controls the false discovery rate across all tested pairs and lags, with q-values replacing raw p-values.
- Results are **lagged statistical associations** and do not prove causation. All calculations run in-browser in `assets/causal.js` using ordinary JavaScript math.

<table>
<tr>
<td align="center" width="50%">
  <img src="assets/causal/Time-Lagged%20Correlation.png" alt="Time-Lagged Correlation Concept" width="360"/><br/>
  <sub>Time-lagged correlation concept</sub>
</td>
<td align="center" width="50%">
  <img src="assets/causal/Uttrakhand-wide-graph.png" alt="Uttarakhand-wide Graph" width="360"/><br/>
  <sub>State-wide relationship graph</sub>
</td>
</tr>
<tr>
<td align="center" width="50%">
  <img src="assets/causal/District-wise.png" alt="District Drill-down" width="360"/><br/>
  <sub>District-level drill-down</sub>
</td>
<td align="center" width="50%">
  <img src="assets/causal/Benjamin-Hochberg.png" alt="Benjamini-Hochberg Correction" width="360"/><br/>
  <sub>Benjamini–Hochberg FDR overview</sub>
</td>
</tr>
</table>

### 🔴 Interpreting District-Level Signal Relationships

The app shows a table for every district that lists which signals are linked, by how much, and with what delay. Here is what that table looks like:

<p align="center">
  <img src="assets/causal/whateach.png" alt="What each district relationship means" width="900"/><br/>
  <sub>District relationship table — Chamoli district, real output from the app</sub>
</p>

Here is how to read it, using real rows from the data.

---

**The table has three columns:**

| Column | What it means |
|:---|:---|
| **Signals** | Which two things are connected, and in which direction (→ means one comes before the other; ↔ means they move together in the same month) |
| **Approximate Usual-Swing Change** | If the first signal goes up by its normal amount, how much does the second signal shift — expressed as a share of *its* normal range of movement |
| **When** | How many months later the second signal responds |

---

**Worked examples from Chamoli district:**

> **Surface temperature → Vegetation greenness · 40% lower · 1 month later**

In a typical month, surface temperature swings by a certain amount. When it rises by that usual amount in Chamoli, vegetation greenness tends to be about **40% lower than its own normal swing** — one month after. Hotter land this month usually means noticeably less green vegetation next month. In a high-altitude district like Chamoli, where glaciers and snowmelt influence ground temperature, this heat-stress on vegetation is particularly significant.

---

> **Precipitation (GPM) ↔ Soil moisture (morning) · 45% higher · Same month**

When rainfall goes up by its usual amount in Chamoli, morning soil moisture in that same month tends to be about **45% higher than its normal swing** — no delay. The ground soaks up the rain immediately. This is intuitive: more rain, wetter soil, right away. In Chamoli's steep Himalayan terrain, rapid soil saturation is also what makes the district prone to flash floods and landslides during heavy monsoon months.

---

> **Surface temperature → Vegetation greenness · 35% lower · 2 months later**

The same heat-stress relationship, but the effect shows up **two months later** instead of one. The land gets hot, and two months down the line the vegetation is still feeling it — greenness is about 35% below its normal variation. This lagged effect likely reflects the time it takes for heat stress to work through the growing cycle in Chamoli's mid-to-high altitude forests.

---

> **Vegetation greenness → Surface temperature · 32% lower · 2 months later**

This one runs the other direction: when vegetation greenness rises by its usual amount, surface temperature tends to be about **32% lower than normal** two months later. More plants → more shade and evapotranspiration → cooler land. This is the ecosystem feedback loop working in reverse — and it shows up clearly in Chamoli, where dense forest cover in the lower valleys actively moderates land temperature.

---

> **Soil moisture (morning) → Precipitation (GPM) · 54% lower · 6 months later**

A wetter-than-usual soil in Chamoli today is linked to **54% less rainfall six months later**. This is a slower, seasonal feedback — possibly reflecting how moisture gets locked into soil and snowpack during one phase of the year before the following dry season sets in. This is the longest lag detected in Chamoli's signal chain.

---

**What "usual swing" means — the key concept**

Each satellite signal fluctuates month to month. "Usual swing" is roughly the normal size of that fluctuation (think of it as one standard deviation of the signal's monthly anomaly). The percentage in the table does **not** mean "40% less rainfall in millimetres." It means: given a one-standard-deviation rise in the source, the target shifts by 40% of *its own* standard deviation. It is a relative, standardised measure — which is why you can compare a temperature relationship and a rainfall relationship on the same scale.

---

**What these results are — and are not**

- ✅ These are statistically significant associations after multiple-testing correction (Benjamini–Hochberg FDR, q < 0.05).
- ✅ The time direction (→) shows which signal leads, based on the lag at which the association was strongest.
- ❌ They do **not** prove that one signal *causes* the other. Unmeasured factors, seasonality, and district-level averaging can all create apparent links.
- ❌ The percentages are not prediction accuracy scores. They describe the typical *size* of the association, not how reliably it repeats every month.

Use these links as a starting point for investigation — they tell you *where to look*, not *what is definitely true*.

---

### 10. Global Live Monitoring — EarthPulse Live Event Radar

### 🔴 Real-Time Earth Anomaly Detection and Future Threat Forecasting

EARTHPULSE-X goes beyond Uttarakhand: its **Global Live Monitoring** view connects to live satellite feeds and near-real-time event databases to track, identify, and forecast Earth-system anomalies — volcanoes, forest fires, droughts, floods, earthquakes, and more — as they unfold anywhere on the planet.

The dashboard is powered by **EarthPulse · Live Event Radar**, which ingests global sources refreshed every few hours:

| Feed | Coverage | Refresh |
|:---|:---|:---|
| **NASA FIRMS** | Wildfire hotspots (thermal detections) | Past 24 hours |
| **GDACS** | Multi-hazard event alerts — floods, earthquakes, cyclones, droughts, volcanoes | Past 7 days |
| **USGS** | Earthquake magnitude and depth | Past 7 days |
| **OpenAQ** | City-level air-pollution measurements (PM2.5, PM10, gases) | Live monitoring stations |
| **NASA MODIS** | 3-day floodwater expansion (observed satellite water surface) | Near real-time |
| **Sentinel-2 / TROPOMI** | Global NO₂ satellite layer | Daily column data |

### 🔴 What the Live Event Radar Shows

The radar panel classifies every incoming event by hazard type and severity. Three alert levels — **RED** (high impact), **ORANGE** (significant), **GREEN** (lower alert) — are applied consistently across all event categories, making it easy to prioritize at a glance.

<p align="center"><img src="images/global-live-monitoring-dashboard.png" alt="EarthPulse-X Global Live Monitoring — Live Event Radar dashboard showing worldwide hazard categories, fire hotspots, earthquake counts, and pollution spike status" width="900"></p>

At the time of this screenshot, the radar reported:
- **71,018 FIRMS fire hotspot detections** in the past 24 hours — status: **ACTIVE**
- **2,156 earthquake events** in the past 7 days — status: GREEN
- **19 flood-risk reported events** in the past 7 days
- **2 severe storm events** — status: Green
- Volcanic activity and pollution spike monitors running — no current alerts at that moment

Hazard categories monitored include **Earthquakes, Tsunamis, Cyclones & severe storms, Floods, Volcanoes, Wildfires, Air pollution, Droughts,** and **Landslides** — each sourced from the most authoritative real-time feed for that hazard type.

### 🔴 Worldwide Drought Monitoring in Real Time

One of the most critical capabilities is global drought tracking. The system pulls drought alerts from GDACS and displays them region by region across the entire planet — letting users see at a single glance which parts of the world are under active drought stress and at what severity.

The list below shows **13 simultaneous drought alerts** active at the time of data capture, spanning six continents:

<details>
<summary><strong>Active Global Drought Alerts (expand to view full list)</strong></summary>

| Severity | Region |
|:---|:---|
| 🟢 GREEN | Drought in Madagascar |
| 🟢 GREEN | Drought in United States |
| 🟢 GREEN | Drought in Brunei, Indonesia, Cambodia, Laos, Malaysia, Papua New Guinea, Philippines, Singapore, Vietnam |
| 🟠 ORANGE | Drought in Aruba, Brazil, Colombia, Costa Rica, French Guiana, Guyana, Panama, Suriname, Venezuela |
| 🟢 GREEN | Drought in Angola, DR Congo, Republic of Congo, Cameroon, Gabon, Equatorial Guinea |
| 🟢 GREEN | Drought in Brazil |
| 🟢 GREEN | Drought in Bangladesh, Bhutan, China, India, Laos, Myanmar, Nepal, Vietnam |
| 🟢 GREEN | Drought in New Zealand |
| 🟠 ORANGE | Drought across Central & Eastern Europe (Albania, Austria, Bosnia, Belgium, Bulgaria, Belarus, Czech Republic, Germany, Denmark, Spain, France, Croatia, Hungary, Ireland, Italy, Liechtenstein, Luxembourg, Montenegro, Poland, Romania, Serbia, Sweden, Slovenia, Slovakia, Ukraine) |
| 🟠 ORANGE | Drought in Belize, Costa Rica, Cuba, Dominican Republic, Guatemala, Honduras, Mexico, Nicaragua, El Salvador, United States |
| 🟠 ORANGE | Drought in Burundi, DR Congo, Central African Republic, Cameroon, Eritrea, Ethiopia, Kenya, Rwanda, Sudan, South Sudan, Chad, Tanzania, Uganda |
| 🟢 GREEN | Drought in China, Kazakhstan, Mongolia |
| 🟢 GREEN | Drought in India |

</details>

### 🔴 Worldwide Drought Alert List

The sidebar enumerates every active drought event pulled from GDACS with its alert severity. At a glance, a user can read which countries are affected and at what impact level, before even looking at the map.

<p align="center"><img src="images/global-drought-list.png" alt="Global drought alert list showing 13 simultaneous active drought events across six continents — Madagascar, United States, Southeast Asia, South America, Africa, Europe, Central America, and India — with GREEN and ORANGE severity labels from GDACS" width="750"></p>

The 13 active drought entries shown span six continents: Africa, North America, Asia, South America, Europe, and Oceania. Four carry **ORANGE** severity (Central America/Mexico/US, South America/Caribbean, East Africa/Horn of Africa, and Central/Eastern Europe) — meaning significant human or agricultural impact is estimated by GDACS. The rest are **GREEN** lower alerts, still tracked but not yet at critical thresholds.

### 🔴 Globe Visualization — Drought Locations Pinned Worldwide

Every event in the alert list is simultaneously pinned on the **interactive 3D globe**. When drought monitoring is active, colored pins mark each affected region: **orange pins** for ORANGE-severity events and **green pins** for lower-alert areas. Users can rotate the globe to any angle and hover over a pin to see the alert label instantly.

<p align="center"><img src="images/global-drought-globe.png" alt="Interactive 3D globe showing worldwide drought pin locations — orange pins mark significant drought events across Central America and the Amazon basin, green pins mark lower-alert areas including the United States" width="700"></p>

The Americas view shown here displays ORANGE-severity drought pins over Central America and the northern Amazon basin alongside a GREEN pin for the United States, illustrating how the system differentiates impact levels spatially across a continent.

### 🔴 Zoom In — Satellite View at Any Location

Clicking any event pin on the globe automatically flies the camera to that location and switches to live **high-resolution satellite imagery**. The view transitions from the full 3D globe all the way down to roughly 56 km above ground, revealing terrain, vegetation, rivers, and land-use patterns at the drought-affected location.

<p align="center"><img src="images/global-drought-zoom.png" alt="Zoomed-in satellite view at 56.1 km altitude showing dense forest cover, agricultural patches, rivers, and the drought event green pin marker at the United States location" width="900"></p>

This zoom capability is not just visual — it connects the abstract alert data to the actual landscape on the ground. A user investigating a drought event can see river systems, forest coverage, and agricultural land at the affected coordinates, without leaving the dashboard. The altitude shown here (56.1 km) gives a regional overview; the user can continue zooming further for finer detail.

### 🔴 NASA Global Forecast & Outlook

Beyond real-time monitoring, the **Forecast & Outlook** tab delivers forward-looking model guidance directly from NASA's operational prediction systems. The globe switches to a forecast-colored view — each dot on the globe represents a NASA model grid point, colored by the selected forecast variable:

<p align="center"><img src="images/forecast.png" alt="EarthPulse-X Forecast & Outlook — globe colored by NASA GEOS-CF PM₂.₅ forecast with hundreds of colored grid points, alongside location forecast cards showing 0.00 mm 3-hour precipitation, 124 µg/m³ PM₂.₅, and NASA LHASA landslide hazard value 0.001060 for the selected grid point" width="900"></p>

| Model | Variable | Coverage | Horizon |
|:---|:---|:---|:---|
| **NASA GEOS-FP** | Global precipitation rate | Global grid (10° × 15° sampled) | +3 hours, +6 hours |
| **NASA GEOS-CF** | Air quality — PM₂.₅ and atmospheric pollutants | Global | 5 days |
| **NASA LHASA** | Landslide hazard (rainfall + soil moisture + terrain) | 60°S to 60°N | Daily |

The globe in this view is colored by the selected forecast layer. In the screenshot, **NASA GEOS-CF PM₂.₅** is active — each of 408 global grid points is colored by forecast PM₂.₅ concentration (blue = <5 µg/m³ clean air, yellow-orange = moderate, red = 75+ µg/m³ hazardous). Clicking any point on the globe inspects the nearest model grid cell and reports its forecast value.

For the selected point (Global model grid: 30.00°N, 120.00°E):
- **NASA next 3-hour precipitation:** 0.00 mm
- **NASA +6h PM₂.₅:** 124 µg/m³
- **NASA LHASA landslide hazard:** Today 0.001060 · Tomorrow 0.001060

**Important:** NASA model guidance is not an evacuation instruction. For immediate danger, follow official local warnings and emergency services.

### 🔴 Earthquake Intelligence — Magnitude-Ranked List and Seismic Cluster Detection

The earthquake feed goes beyond listing raw USGS events. Two layers of intelligence are applied every time the feed refreshes:

**1. Magnitude-sorted display**
Earthquakes are reordered from highest to lowest magnitude — M 6.4 at the top, down to M 0.7 at the bottom — so the most significant events are always immediately visible without scrolling through a time-ordered stream.

**2. Seismic cluster detection**
Every earthquake is bucketed into an approximately 50 km × 50 km geographic grid cell. If the same cell records multiple events within the 7-day window, the dashboard automatically flags those locations:

| Events in cell (7 days) | Badge shown | Color |
|:---|:---|:---|
| 3–4 earthquakes | `RECURRING ACTIVITY · Nx in 7d` | 🟠 Orange |
| 5 or more earthquakes | `⚠ HIGHLY PRONE · Nx in 7d` | 🔴 Red |

The count `N` reflects how many USGS-reported earthquakes occurred within that 50 km cell in the past week — giving immediate context about whether a location is experiencing an isolated event or a persistent seismic sequence.

<p align="center"><img src="images/earthquake-cluster-detection.png" alt="EarthPulse-X earthquake list showing magnitude-sorted USGS events with HIGHLY PRONE and RECURRING ACTIVITY cluster badges — M 6.0 Alaska tagged as HIGHLY PRONE · 19x in 7d, M 5.6 Alaska as HIGHLY PRONE · 59x in 7d, and M 5.5 New Zealand as RECURRING ACTIVITY · 4x in 7d" width="900"></p>

In the screenshot above, the Attu Station, Alaska region carries `⚠ HIGHLY PRONE · 59x in 7d` on two separate events — meaning 59 USGS-logged earthquakes hit that ~50 km cell in a single week, flagging it as an active seismic sequence rather than a one-off event. Hicks Bay, New Zealand shows `RECURRING ACTIVITY · 4x in 7d`, a lower but still noteworthy clustering pattern.

This feature helps users distinguish **isolated earthquakes** from **seismically restless zones** without requiring any knowledge of the underlying tectonics — the data speaks for itself.

### 🔴 Why This Matters

| Capability | Real-World Value |
|:---|:---|
| Live fire hotspot feed (71K+ detections / 24 h) | Enables forest-fire early warning at global scale |
| Simultaneous multi-hazard monitoring | One dashboard covers earthquakes, droughts, floods, volcanoes, cyclones — no switching between services |
| Globe-to-ground zoom | Connects abstract alert data to real terrain in seconds |
| NASA forecast integration | Bridges observed anomalies with what comes next — not just what is happening now |
| Severity classification (RED / ORANGE / GREEN) | Prioritizes attention without requiring expert knowledge of each data feed |
| Earthquake cluster detection | Identifies seismically restless zones automatically — no tectonic expertise needed |

The Global Live Monitoring view transforms EARTHPULSE-X from a regional analysis tool into a **planetary Earth-system intelligence platform** — one that watches the whole Earth in real time, identifies anomalies as they emerge, and uses NASA's operational forecast models to anticipate what those anomalies may mean in the coming hours and days.

---

## Shared Research Methods

### Scientific Rigor — What Sets This Apart

### 🔴 1 · Autocorrelation-Corrected Significance Testing
Environmental time series are serially correlated — naive Mann-Kendall over-rejects the null.  
For LST (lag-1 autocorrelation = **0.549**):

| Test | p-value |
|:---|:---|
| Naive Mann-Kendall | 4 × 10⁻⁵ |
| Modified MK (Hamed & Rao 1998) | **p = 0.003** |

120× more conservative. Still significant — but honestly so. Both values are displayed side by side in the app.

### 🔴 2 · FDR Correction on All Tests
Benjamini–Hochberg FDR correction applied to trend tests (5 variables) and all 70+ Spearman interaction graph edges. Without this, false positives are mathematically guaranteed.

### 🔴 3 · No Selection Bias in Variable Ranking
Variables are scored on **data quality and signal properties — never on p-values**. Selecting variables for significance would invalidate all downstream inference (Freedman's paradox). The two-pass greedy algorithm also penalizes redundancy between correlated variables.

### 🔴 4 · Partial Correlations for Spurious Edge Detection
Interaction graph edges are flagged as "potentially spurious" when the partial correlation (controlling for the strongest confounder) drops below 50% of the raw Spearman ρ.

### 🔴 5 · Physics Engine
Physical plausibility bounds (LST 250–330 K, SMAP 0–0.60 m³/m³), cross-sensor diurnal consistency checks (SMAP AM vs PM), and sensitivity analysis under strict vs. relaxed quality thresholds.

---

## 🤖 AI Stack

| Client | Model | Usage |
|:---|:---|:---|
| **Groq** | `openai/gpt-oss-120b` | Trend explainer, variable selection, interaction graph, research reports |
| **Google Gemini** | `gemini-3.8-flash` | Shared explanation client |
| **OpenRouter** | `meta-llama/llama-3.3-70b-instruct` | Vision-grounded chart explanations |

> All AI responses are **evidence-grounded** — actual statistical outputs are JSON-serialized and injected into every system prompt. The models explain; they do not invent.

---

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- API keys for Groq, Google Gemini, and OpenRouter

### 1. Clone and set up

```bash
git clone https://github.com/Adirohansuyal/nasa2026.git
cd nasa2026

python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Configure environment

```bash
cp .env.example .env
# Add your API keys to .env
```

```env
GROQ_API_KEY=your_groq_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
OPENROUTER_API_KEY=your_openrouter_api_key_here
EARTHPULSE_PROJECT_ROOT=/path/to/your/EARTHPULSE_X/data/directory
```

### 3. Run the `index.html` dashboard

```bash
# Terminal 1: API for AI explanations
uvicorn api_server:app --host 127.0.0.1 --port 8001

# Terminal 2: serve the browser dashboard
python -m http.server 5500
```

Open `http://localhost:5500`. Land Cover → District trends uses pre-rendered, class-colored WebP frames in `assets/landcover_frames/`; playback loads these images without rerunning Earth Engine. To refresh the source rasters, run `research/.venv/bin/python research/download_dynamic_world_maps.py` with Earth Engine access, then rebuild the frames with `research/.venv/bin/python tools/build_static_landcover_frames.py`. OpenStreetMap tiles and the Leaflet library load over the network.

### 🔴 Deploy the lightweight API on Vercel

The serverless API lives in `vercel_backend/` so Vercel installs only the API dependencies, not the full Streamlit and geospatial stack.

1. Import this repository into Vercel and set **Root Directory** to `vercel_backend`.
2. Add the environment variables needed by the endpoints you use:
   - `EARTHPULSE_ALLOWED_ORIGINS`: the exact public origin serving `index.html` (for example, `https://your-dashboard.pages.dev`).
   - `FIRMS_MAP_KEY`: required for NASA FIRMS fire monitoring.
   - `OPENAQ_API_KEY`: required for OpenAQ air-quality monitoring.
   - `OPENROUTER_API_KEY`: required for AI explanations; `OPENROUTER_MODEL` is optional.
3. Deploy, then open `https://<your-vercel-domain>/api/health`; a working deployment returns `{"ok":true,...}`.
4. Replace the API URL assigned to `window.EARTHPULSE_API_BASE` in `index.html` with the Vercel domain, then redeploy the dashboard. The Vercel API package omits `/api/landcover/map-timeline`; the dashboard uses its pre-rendered land-cover frames instead.

Vercel serves the API endpoints as serverless functions. They can pause between requests, so the first request after idle may take longer. Keep API keys in Vercel environment settings; do not put them in `index.html`.

---

## 📁 Project Structure

```
nasa2026/
│
├── app.py                              # Entry point, page registration
├── config.py                           # Data paths, study region, constants
├── api_server.py                       # OpenRouter proxy (FastAPI)
├── requirements.txt
│
├── pages/
│   ├── 01_Mission_Control.py           # UG-ESI interactive 4-step workflow
│   ├── 02_Earth_Observation.py         # Satellite data heatmaps & validity
│   ├── 03_Trend_Detective.py           # NASA 4 questions answered
│   ├── 04_Anomaly_Intelligence.py      # District anomaly choropleth maps
│   ├── 05_Interaction_Network.py       # FDR-corrected variable network
│   ├── 06_Physics_Uncertainty.py       # Data quality & physics checks
│   ├── 07_AI_Scientist.py              # Evidence-grounded AI chat
│   ├── 08_Predictive_Intelligence.py   # AR-Fourier forecast + VAR
│   ├── 09_Early_Warning_System.py      # 6-hazard multi-sensor EWS
│   └── 10_Causal_Discovery.py          # Time-lagged partial correlations
│
├── core/
│   ├── ai_agent.py                     # Centralized AI prompt functions
│   ├── anomaly_engine.py               # UG-ESI C1: Variable selection
│   ├── trend_engine.py                 # UG-ESI C2: Multi-method trend analysis
│   ├── interaction_engine.py           # UG-ESI C3: Interaction graph
│   ├── early_warning_engine.py         # 6-hazard detection rules
│   ├── forecast_engine.py              # AR-Fourier Ridge forecasting
│   ├── lagged_dynamics.py              # Cross-variable VAR lag model
│   ├── physics_engine.py               # Physical plausibility checks
│   ├── spatial_hotspot_engine.py       # DBSCAN pixel clustering
│   ├── spatial_trend_engine.py         # District-scale NetCDF trends
│   ├── data_loader.py                  # Cached CSV/NetCDF loaders
│   ├── gemini_client.py                # Google Gemini client
│   └── openrouter_client.py            # OpenRouter / Llama vision client
│
├── components/
│   ├── theme.py                        # Custom dark UI theme
│   ├── charts.py                       # Reusable Plotly chart functions
│   ├── maps.py                         # GeoPandas → Plotly map utilities
│   └── sidebar.py                      # Shared sidebar component
│
└── assets/                             # Images, JS bundles, precomputed data
```

---

## Team

<p align="center">
  <img src="https://img.shields.io/badge/NASA_Space_Apps_Challenge-2026-0B3D91?style=for-the-badge&logo=nasa&logoColor=white" alt="NASA Space Apps 2026"/>
  &nbsp;
  <img src="https://img.shields.io/badge/Uttarakhand%2C_India-🏔️-2e7d32?style=for-the-badge" alt="Uttarakhand India"/>
</p>

<br/>

<table align="center" cellspacing="0" cellpadding="0" border="0">
  <tr>
    <td align="center" style="padding: 16px 20px;">
      <img src="assets/aditya_corporate.png" alt="Aditya Suyal" width="140" height="140"
        style="border-radius:12px; object-fit:cover; border:3px solid #4A90D9; box-shadow:0 4px 15px rgba(74,144,217,0.4);"/><br/><br/>
      <strong>Aditya Suyal</strong><br/>
      <sub>Lead & Researcher</sub>
    </td>
    <td align="center" style="padding: 16px 20px;">
      <img src="assets/gaurav_negi.jpeg" alt="Gaurav Negi" width="140" height="140"
        style="border-radius:12px; object-fit:cover; border:3px solid #00BCD4; box-shadow:0 4px 15px rgba(0,188,212,0.4);"/><br/><br/>
      <strong>Gaurav Negi</strong><br/>
      <sub>Web Designer</sub>
    </td>
    <td align="center" style="padding: 16px 20px;">
      <img src="assets/Nisha_Kumari.jpeg" alt="Nisha Kumari" width="140" height="140"
        style="border-radius:12px; object-fit:cover; border:3px solid #E91E63; box-shadow:0 4px 15px rgba(233,30,99,0.4);"/><br/><br/>
      <strong>Nisha Kumari</strong><br/>
      <sub>Project Manager & Presenter</sub>
    </td>
    <td align="center" style="padding: 16px 20px;">
      <img src="assets/ritesh.jpeg" alt="Ritesh" width="140" height="140"
        style="border-radius:12px; object-fit:cover; border:3px solid #FF9800; box-shadow:0 4px 15px rgba(255,152,0,0.4);"/><br/><br/>
      <strong>Ritesh</strong><br/>
      <sub>Co-Designer & Developer</sub>
    </td>
  </tr>
</table>

<br/>

<p align="center">
  🏔️ &nbsp;<em>Four minds from Uttarakhand — analyzing the land we call home.</em>
</p>

---

<p align="center">
  <a href="https://benevolent-pothos-a19117.netlify.app/">
    <img src="https://img.shields.io/badge/🚀%20LIVE%20DEMO-Open%20EarthPulse--X-00c853?style=for-the-badge&labelColor=0d1f2d" alt="Live Demo"/>
  </a>
</p>

<br/>
