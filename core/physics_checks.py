"""
Physics-Aware Confidence Scoring for Lagged Earth-System Links.

Each rule encodes a known Earth-science relationship between a source signal,
a target signal, and the calendar season in which the scenario is set.

A rule returns:
  - expected_direction : +1 (target should rise) or -1 (target should fall)
  - confidence_weight  : 0.0–1.0 (how strongly physics expects this in this season)
  - explanation        : plain-English reason
  - season_note        : why this season strengthens or weakens the expectation

The scorer combines all matching rules and compares the model's output direction
with the physics expectation to produce a final confidence verdict.
"""

from __future__ import annotations
from dataclasses import dataclass, field


# ──────────────────────────────────────────────────────────────
# Season helpers
# ──────────────────────────────────────────────────────────────

def _season(month: int) -> str:
    """Return coarse season label for Uttarakhand / northern India."""
    if month in (6, 7, 8, 9):
        return "monsoon"       # Jun–Sep: heavy rain, peak greenery
    if month in (10, 11):
        return "post_monsoon"  # Oct–Nov: drying out, cooling
    if month in (12, 1, 2):
        return "winter"        # Dec–Feb: cold, dry, dormant vegetation
    return "pre_monsoon"       # Mar–May: hot, dry, pre-rain stress


# ──────────────────────────────────────────────────────────────
# Rule dataclass
# ──────────────────────────────────────────────────────────────

@dataclass
class PhysicsRule:
    source: str                     # signal key e.g. "GPM"
    target: str                     # signal key e.g. "NDVI"
    seasons: list[str]              # seasons where the rule is active
    expected_direction: int         # +1 = target rises with positive source, -1 = falls
    base_weight: float              # 0–1, how strong physics expects this link
    law_name: str                   # short name of the physical principle
    explanation: str                # why this link exists
    season_notes: dict[str, str] = field(default_factory=dict)
    # season_notes keys: season name → plain explanation of seasonal modulation


# ──────────────────────────────────────────────────────────────
# Rule library
# ──────────────────────────────────────────────────────────────

PHYSICS_RULES: list[PhysicsRule] = [

    # ══════════════════════════════════════════════
    # GPM (Precipitation) → targets
    # ══════════════════════════════════════════════

    # ── GPM → NDVI ────────────────────────────────
    PhysicsRule(
        source="GPM", target="NDVI",
        seasons=["monsoon", "pre_monsoon"],
        expected_direction=+1,
        base_weight=0.85,
        law_name="Liebig's Law of the Minimum",
        explanation=(
            "Liebig's Law states that plant growth is controlled by the scarcest essential "
            "resource. In Uttarakhand's dry seasons, water is that limiting resource. "
            "More rainfall replenishes soil water, removing the primary bottleneck for "
            "photosynthesis and leaf expansion → higher NDVI."
        ),
        season_notes={
            "monsoon": (
                "Strongest season. Plants are actively growing; even modest extra rainfall "
                "immediately translates to measurable greenness gain."
            ),
            "pre_monsoon": (
                "Moderate link. Soils are very dry; extra rain provides relief, "
                "but high temperatures increase evaporation competing with plant uptake."
            ),
        },
    ),
    PhysicsRule(
        source="GPM", target="NDVI",
        seasons=["post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.25,
        law_name="Liebig's Law of the Minimum (temperature-limited regime)",
        explanation=(
            "In post-monsoon and winter, temperature — not water — becomes the limiting "
            "resource per Liebig's Law. Plants are entering dormancy; extra rainfall "
            "cannot boost greenness when cold temperatures suppress photosynthesis regardless."
        ),
        season_notes={
            "post_monsoon": (
                "Weak link. Soils already have residual monsoon moisture; "
                "temperature drop is now the dominant control on NDVI."
            ),
            "winter": (
                "Very weak link. Most broadleaf vegetation is dormant. "
                "Rain cannot trigger greenness when temperatures are near or below 5°C."
            ),
        },
    ),

    # ── GPM → LST ─────────────────────────────────
    PhysicsRule(
        source="GPM", target="LST",
        seasons=["monsoon", "pre_monsoon", "post_monsoon"],
        expected_direction=-1,
        base_weight=0.75,
        law_name="Penman–Monteith Equation",
        explanation=(
            "The Penman–Monteith Equation governs evapotranspiration from wet surfaces. "
            "Rain increases soil moisture, which drives latent heat flux (evaporation). "
            "Energy that would otherwise heat the surface is consumed by evaporation instead, "
            "lowering land-surface temperature. More rain → higher ET → cooler land surface."
        ),
        season_notes={
            "monsoon": (
                "Strong link. Monsoon rains keep LST consistently suppressed; "
                "the evaporative cooling signal is robust and fast (within 1–2 months)."
            ),
            "pre_monsoon": (
                "Moderate link. Dry soils produce strong cooling from first rains, "
                "but the effect is short-lived until sustained rainfall follows."
            ),
            "post_monsoon": (
                "Moderate link. Soils still moist from monsoon; additional rain reinforces "
                "cooling but marginal returns diminish."
            ),
        },
    ),
    PhysicsRule(
        source="GPM", target="LST",
        seasons=["winter"],
        expected_direction=-1,
        base_weight=0.35,
        law_name="Stefan–Boltzmann Law (snow-albedo feedback)",
        explanation=(
            "The Stefan–Boltzmann Law relates radiative energy flux to surface temperature. "
            "Winter precipitation at higher elevations falls as snow, raising surface albedo "
            "and reflecting more incoming shortwave radiation. By Stefan–Boltzmann, "
            "reduced net radiation absorbed means lower equilibrium surface temperature."
        ),
        season_notes={
            "winter": (
                "Weak at regional scale. Snow-albedo cooling is strong locally "
                "but diluted in a district-wide average that includes low-elevation valleys."
            ),
        },
    ),

    # ── GPM → SMAP_AM ─────────────────────────────
    PhysicsRule(
        source="GPM", target="SMAP_AM",
        seasons=["monsoon", "pre_monsoon", "post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.90,
        law_name="Darcy's Law",
        explanation=(
            "Darcy's Law describes water flux through porous media: q = −K·(dh/dz). "
            "Precipitation infiltrates the soil column driven by gravity and capillary "
            "suction, increasing volumetric soil water content measured by SMAP at dawn "
            "(SMAP_AM). More rain → more infiltration flux → higher morning soil moisture."
        ),
        season_notes={
            "monsoon": (
                "Very strong link. Saturated monsoon soils respond rapidly to each rain event; "
                "the rainfall–soil-moisture coupling is near-instantaneous at monthly scale."
            ),
            "pre_monsoon": (
                "Strong link. Very dry soils have high matric suction, maximising "
                "infiltration rate per Darcy's Law when rain arrives."
            ),
            "post_monsoon": (
                "Moderate link. Soils still retain residual moisture; "
                "additional rain adds incrementally but drainage also increases."
            ),
            "winter": (
                "Moderate link. Frozen ground at high elevations can limit infiltration, "
                "reducing the rainfall-to-soil-moisture transfer efficiency."
            ),
        },
    ),

    # ── GPM → SMAP_PM ─────────────────────────────
    PhysicsRule(
        source="GPM", target="SMAP_PM",
        seasons=["monsoon", "pre_monsoon", "post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.85,
        law_name="Darcy's Law (afternoon drainage)",
        explanation=(
            "Darcy's Law governs both infiltration and redistribution of water in the "
            "soil column. SMAP_PM captures afternoon soil moisture after daytime "
            "evapotranspiration has drawn down the surface layer. More rainfall still "
            "results in higher afternoon soil moisture, though slightly less than dawn "
            "due to daytime ET losses."
        ),
        season_notes={
            "monsoon": (
                "Very strong link. Even after peak daytime ET, monsoon soils remain "
                "significantly wetter on high-rainfall days."
            ),
            "pre_monsoon": (
                "Strong link. High daytime temperatures and ET reduce afternoon soil "
                "moisture more aggressively, but the net rainfall signal remains positive."
            ),
            "post_monsoon": (
                "Moderate link. Cooler afternoons reduce ET losses, so SMAP_PM "
                "tracks SMAP_AM more closely in this season."
            ),
            "winter": (
                "Moderate link. Minimal ET in winter means afternoon soil moisture "
                "closely follows morning moisture and rainfall input."
            ),
        },
    ),

    # ══════════════════════════════════════════════
    # LST (Land Surface Temperature) → targets
    # ══════════════════════════════════════════════

    # ── LST → NDVI ────────────────────────────────
    PhysicsRule(
        source="LST", target="NDVI",
        seasons=["pre_monsoon"],
        expected_direction=-1,
        base_weight=0.80,
        law_name="Arrhenius Law (enzyme denaturation / heat stress)",
        explanation=(
            "Arrhenius Law describes how reaction rates change exponentially with temperature. "
            "Above ~38°C, photosynthetic enzymes (Rubisco) denature and their activity "
            "collapses. High LST also maximises vapour-pressure deficit, forcing stomatal "
            "closure. Both mechanisms reduce photosynthesis and cause leaf wilting → NDVI drops."
        ),
        season_notes={
            "pre_monsoon": (
                "Strongest season. Pre-monsoon temperatures in Uttarakhand can reach 40°C+ "
                "in valleys; heat stress is the primary driver of vegetation browning "
                "before the rains arrive."
            ),
        },
    ),
    PhysicsRule(
        source="LST", target="NDVI",
        seasons=["monsoon"],
        expected_direction=+1,
        base_weight=0.50,
        law_name="Arrhenius Law (photosynthesis optimum)",
        explanation=(
            "Per Arrhenius kinetics, photosynthesis accelerates with warming up to an "
            "optimum (~28–32°C). During monsoon, abundant water relieves drought stress, "
            "so moderate warmth drives the reaction-rate increase rather than heat damage. "
            "Warmer-than-usual monsoon months can slightly boost NDVI."
        ),
        season_notes={
            "monsoon": (
                "Mixed / moderate. If temperatures exceed ~32°C even in monsoon, the "
                "Arrhenius curve reverses and heat stress returns. Direction depends on "
                "whether warmth is moderate or extreme."
            ),
        },
    ),
    PhysicsRule(
        source="LST", target="NDVI",
        seasons=["post_monsoon", "winter"],
        expected_direction=-1,
        base_weight=0.65,
        law_name="Arrhenius Law (chilling / frost threshold)",
        explanation=(
            "At the cold end of the Arrhenius curve, photosynthetic reaction rates drop "
            "sharply as temperatures approach freezing. Cold snaps (very low LST) cause "
            "frost damage and accelerate leaf senescence, lowering NDVI. "
            "The dominant effect at Uttarakhand mid-elevations: colder → faster senescence."
        ),
        season_notes={
            "post_monsoon": (
                "Moderate link. Unusually warm post-monsoon slightly slows senescence "
                "(NDVI stays higher briefly)."
            ),
            "winter": (
                "Moderate link. Hard frost events cause visible foliage damage "
                "at lower elevations, dropping NDVI."
            ),
        },
    ),

    # ── LST → GPM ─────────────────────────────────
    PhysicsRule(
        source="LST", target="GPM",
        seasons=["monsoon", "pre_monsoon"],
        expected_direction=+1,
        base_weight=0.55,
        law_name="Clausius–Clapeyron Relation",
        explanation=(
            "The Clausius–Clapeyron Relation states that saturation vapour pressure "
            "increases ~7% per °C of warming. Hot land surfaces enhance low-level "
            "moisture convergence and convective available potential energy (CAPE), "
            "intensifying local thunderstorms and orographic rainfall over the Himalayas. "
            "Higher LST → more atmospheric moisture capacity → more convective precipitation."
        ),
        season_notes={
            "monsoon": (
                "Moderate link. The large-scale monsoon circulation is the dominant driver; "
                "local surface heating modulates it but does not control it."
            ),
            "pre_monsoon": (
                "Moderate link. Pre-monsoon thunderstorms over Uttarakhand are strongly "
                "tied to daytime surface heating — this is when the LST→rain link is most direct."
            ),
        },
    ),
    PhysicsRule(
        source="LST", target="GPM",
        seasons=["post_monsoon", "winter"],
        expected_direction=-1,
        base_weight=0.30,
        law_name="Clausius–Clapeyron Relation (western disturbance regime)",
        explanation=(
            "Post-monsoon and winter precipitation in Uttarakhand comes mainly from "
            "western disturbances — synoptic-scale baroclinic systems driven by jet-stream "
            "dynamics, not local surface heating. The Clausius–Clapeyron moisture-increase "
            "mechanism is dominated by large-scale dynamics; local LST has little "
            "predictive power over this rainfall type."
        ),
        season_notes={
            "winter": (
                "Weak / unreliable. Western disturbances are driven by jet-stream "
                "dynamics, not local land temperature."
            ),
        },
    ),

    # ── LST → SMAP_AM ─────────────────────────────
    PhysicsRule(
        source="LST", target="SMAP_AM",
        seasons=["monsoon", "pre_monsoon", "post_monsoon"],
        expected_direction=-1,
        base_weight=0.70,
        law_name="Stefan–Boltzmann Law (radiative drying)",
        explanation=(
            "The Stefan–Boltzmann Law relates emitted radiation to T⁴. High LST drives "
            "intense longwave emission and sensible heat flux, maximising evaporative "
            "demand (potential ET). This depletes soil water from the top layer, "
            "reducing dawn SMAP_AM soil moisture readings."
        ),
        season_notes={
            "monsoon": (
                "Moderate link. Even during monsoon, unusually high LST accelerates "
                "ET and depletes surface soil moisture between rain events."
            ),
            "pre_monsoon": (
                "Strong link. Peak LST drives maximum evaporative demand; "
                "soil dries rapidly without rain replenishment."
            ),
            "post_monsoon": (
                "Moderate link. Falling temperatures reduce radiative drying, "
                "but warm anomalies still accelerate ET and soil moisture loss."
            ),
        },
    ),
    PhysicsRule(
        source="LST", target="SMAP_AM",
        seasons=["winter"],
        expected_direction=-1,
        base_weight=0.40,
        law_name="Stefan–Boltzmann Law (freeze–thaw cycle)",
        explanation=(
            "In winter, the Stefan–Boltzmann radiative balance governs freeze–thaw dynamics. "
            "Very low LST freezes soil water, which SMAP interprets as low liquid-water "
            "content. Anomalously cold LST therefore corresponds to lower SMAP_AM readings "
            "as liquid soil moisture is converted to ice."
        ),
        season_notes={
            "winter": (
                "Moderate link at high elevations. At lower elevations where freezing is "
                "uncommon, the radiative drying mechanism still applies but is weaker."
            ),
        },
    ),

    # ── LST → SMAP_PM ─────────────────────────────
    PhysicsRule(
        source="LST", target="SMAP_PM",
        seasons=["monsoon", "pre_monsoon", "post_monsoon"],
        expected_direction=-1,
        base_weight=0.75,
        law_name="Stefan–Boltzmann Law (peak daytime ET)",
        explanation=(
            "High LST maximises the radiative energy available for evapotranspiration "
            "per the Stefan–Boltzmann Law. SMAP_PM measures afternoon soil moisture after "
            "a full day of solar-driven ET has acted on the surface layer. "
            "Higher LST → more energy for daytime ET → lower afternoon soil moisture."
        ),
        season_notes={
            "monsoon": (
                "Moderate link. High humidity during monsoon partially limits the "
                "vapour-pressure deficit driving ET, reducing the drying effect."
            ),
            "pre_monsoon": (
                "Strong link. Low humidity and peak LST combine for maximum "
                "daytime ET and strongest afternoon soil drying."
            ),
            "post_monsoon": (
                "Moderate link. Cooler afternoons and lower sun angle reduce "
                "the LST→ET→SMAP_PM drying signal."
            ),
        },
    ),
    PhysicsRule(
        source="LST", target="SMAP_PM",
        seasons=["winter"],
        expected_direction=-1,
        base_weight=0.40,
        law_name="Stefan–Boltzmann Law (freeze–thaw, afternoon)",
        explanation=(
            "In winter, low LST causes soil freezing, reducing liquid water content "
            "that SMAP_PM detects in the afternoon. The Stefan–Boltzmann energy balance "
            "determines whether the surface remains frozen through the afternoon "
            "or thaws partially under solar heating."
        ),
        season_notes={
            "winter": (
                "Moderate link. Partial afternoon thaw at mid-elevations means SMAP_PM "
                "can be slightly higher than SMAP_AM when LST rises above freezing by afternoon."
            ),
        },
    ),

    # ══════════════════════════════════════════════
    # NDVI (Vegetation Greenness) → targets
    # ══════════════════════════════════════════════

    # ── NDVI → LST ────────────────────────────────
    PhysicsRule(
        source="NDVI", target="LST",
        seasons=["monsoon", "pre_monsoon", "post_monsoon"],
        expected_direction=-1,
        base_weight=0.70,
        law_name="Bowen Ratio Law",
        explanation=(
            "The Bowen Ratio (β = H/LE) partitions available energy between sensible (H) "
            "and latent heat (LE) fluxes. Dense vegetation shifts the ratio toward latent "
            "heat (transpiration), consuming energy that would otherwise heat the surface. "
            "Higher NDVI → lower Bowen Ratio → more energy into ET → lower LST."
        ),
        season_notes={
            "monsoon": (
                "Strong link. Lush monsoon vegetation transpires maximally, providing "
                "peak latent cooling. The NDVI→LST cooling effect peaks in July–August."
            ),
            "pre_monsoon": (
                "Moderate link. Even sparse vegetation shifts the Bowen Ratio toward "
                "latent heat compared to bare soil."
            ),
            "post_monsoon": (
                "Moderate link. Senescent vegetation has higher Bowen Ratio; "
                "cooling effect diminishes as leaf area decreases."
            ),
        },
    ),

    # ── NDVI → GPM ────────────────────────────────
    PhysicsRule(
        source="NDVI", target="GPM",
        seasons=["monsoon", "pre_monsoon"],
        expected_direction=+1,
        base_weight=0.55,
        law_name="Dalton's Law of Evaporation",
        explanation=(
            "Dalton's Law states that evaporation rate is proportional to the vapour-pressure "
            "deficit between the surface and the overlying air. Dense vegetation "
            "(high NDVI) transpires heavily, adding water vapour to the boundary layer "
            "and reducing the vapour-pressure deficit. This increases boundary-layer "
            "humidity, enhancing convective triggering and local recycled rainfall."
        ),
        season_notes={
            "monsoon": (
                "Moderate link. High vegetation transpiration during monsoon contributes "
                "to moisture recycling and sustains local convective rainfall."
            ),
            "pre_monsoon": (
                "Moderate link. Sparse vegetation provides limited moisture recycling, "
                "but the small signal is still detectable at monthly scale."
            ),
        },
    ),
    PhysicsRule(
        source="NDVI", target="GPM",
        seasons=["post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.20,
        law_name="Dalton's Law of Evaporation (dormant season)",
        explanation=(
            "In dormant seasons, vegetation transpiration drops sharply as stomata close. "
            "Per Dalton's Law, reduced vapour flux from plants limits boundary-layer "
            "moisture recycling. The NDVI→rainfall feedback becomes very weak."
        ),
        season_notes={
            "post_monsoon": (
                "Weak link. Senescent vegetation provides minimal moisture recycling; "
                "large-scale circulation dominates rainfall."
            ),
            "winter": (
                "Very weak link. Dormant vegetation transpires negligibly; "
                "western disturbances control winter precipitation independently."
            ),
        },
    ),

    # ── NDVI → SMAP_AM ────────────────────────────
    PhysicsRule(
        source="NDVI", target="SMAP_AM",
        seasons=["monsoon", "pre_monsoon", "post_monsoon"],
        expected_direction=-1,
        base_weight=0.65,
        law_name="Richards' Equation (root water uptake)",
        explanation=(
            "Richards' Equation governs unsaturated flow in soil, including root water "
            "uptake as a sink term. Dense vegetation (high NDVI) has extensive root "
            "systems that extract soil moisture throughout the profile. "
            "Higher NDVI → greater root uptake sink → lower dawn soil moisture (SMAP_AM)."
        ),
        season_notes={
            "monsoon": (
                "Moderate link. High rainfall largely offsets root uptake; "
                "the net effect on soil moisture depends on rainfall minus transpiration."
            ),
            "pre_monsoon": (
                "Moderate link. Even sparse vegetation can deplete limited soil moisture "
                "reserves through root uptake in the absence of rainfall."
            ),
            "post_monsoon": (
                "Moderate link. Senescent roots reduce uptake, weakening this link "
                "as vegetation enters dormancy."
            ),
        },
    ),
    PhysicsRule(
        source="NDVI", target="SMAP_AM",
        seasons=["winter"],
        expected_direction=-1,
        base_weight=0.25,
        law_name="Richards' Equation (dormant root uptake)",
        explanation=(
            "In winter, root water uptake drops sharply as vegetation enters dormancy. "
            "Richards' Equation sink term approaches zero, meaning NDVI has minimal "
            "influence on soil moisture. The link is very weak in this season."
        ),
        season_notes={
            "winter": (
                "Very weak link. Dormant roots extract negligible soil moisture; "
                "soil moisture is controlled primarily by freeze–thaw and precipitation."
            ),
        },
    ),

    # ── NDVI → SMAP_PM ────────────────────────────
    PhysicsRule(
        source="NDVI", target="SMAP_PM",
        seasons=["monsoon", "pre_monsoon", "post_monsoon"],
        expected_direction=-1,
        base_weight=0.60,
        law_name="Richards' Equation (daytime transpiration)",
        explanation=(
            "Richards' Equation with a daytime transpiration sink predicts that "
            "dense vegetation depletes surface soil moisture more strongly during the "
            "day than at night. SMAP_PM captures afternoon soil moisture after a full "
            "day of stomatal transpiration has acted on the root zone. "
            "Higher NDVI → more daytime transpiration → lower SMAP_PM."
        ),
        season_notes={
            "monsoon": (
                "Moderate link. High rainfall input partially offsets the transpiration "
                "depletion; the net NDVI→SMAP_PM signal is moderate."
            ),
            "pre_monsoon": (
                "Moderate link. High solar radiation drives maximum stomatal transpiration "
                "even from stressed vegetation, depleting afternoon soil moisture."
            ),
            "post_monsoon": (
                "Moderate link. Senescent stomata reduce daytime transpiration, "
                "weakening this link as vegetation dries out."
            ),
        },
    ),
    PhysicsRule(
        source="NDVI", target="SMAP_PM",
        seasons=["winter"],
        expected_direction=-1,
        base_weight=0.20,
        law_name="Richards' Equation (dormant daytime)",
        explanation=(
            "In winter dormancy, stomatal transpiration is negligible. The Richards' "
            "Equation daytime sink term is near zero, so NDVI has very little "
            "influence on afternoon soil moisture."
        ),
        season_notes={
            "winter": (
                "Very weak link. Dormant vegetation transpires negligibly; "
                "SMAP_PM is controlled by freeze–thaw and precipitation input."
            ),
        },
    ),

    # ══════════════════════════════════════════════
    # SMAP_AM (Morning Soil Moisture) → targets
    # ══════════════════════════════════════════════

    # ── SMAP_AM → LST ─────────────────────────────
    PhysicsRule(
        source="SMAP_AM", target="LST",
        seasons=["monsoon", "pre_monsoon", "post_monsoon"],
        expected_direction=-1,
        base_weight=0.75,
        law_name="Penman–Monteith Equation (soil evaporation)",
        explanation=(
            "The Penman–Monteith Equation governs evapotranspiration as a function of "
            "available energy, vapour-pressure deficit, and surface resistance. "
            "High morning soil moisture (SMAP_AM) reduces surface resistance, "
            "allowing maximum latent heat flux during the day. This consumes energy "
            "that would otherwise raise LST — wetter soil → more evaporation → cooler surface."
        ),
        season_notes={
            "monsoon": (
                "Strong link. Wet monsoon soils sustain high daily evaporation, "
                "keeping LST significantly lower than in dry years."
            ),
            "pre_monsoon": (
                "Strong link. Even a modest increase in soil moisture from early rains "
                "strongly amplifies daytime evaporation and surface cooling."
            ),
            "post_monsoon": (
                "Moderate link. Residual soil moisture continues to drive evaporation "
                "but diminishing returns as the soil dries through the season."
            ),
        },
    ),
    PhysicsRule(
        source="SMAP_AM", target="LST",
        seasons=["winter"],
        expected_direction=-1,
        base_weight=0.35,
        law_name="Penman–Monteith Equation (frozen soil regime)",
        explanation=(
            "In winter, the Penman–Monteith evaporation term is suppressed because "
            "frozen soil water cannot evaporate. However, high liquid soil moisture "
            "in unfrozen areas still drives some latent cooling. The overall link "
            "is weak because low temperatures and solar radiation limit total ET."
        ),
        season_notes={
            "winter": (
                "Weak link. Limited solar energy and cold air temperatures suppress "
                "total ET regardless of soil moisture availability."
            ),
        },
    ),

    # ── SMAP_AM → NDVI ────────────────────────────
    PhysicsRule(
        source="SMAP_AM", target="NDVI",
        seasons=["monsoon", "pre_monsoon"],
        expected_direction=+1,
        base_weight=0.80,
        law_name="Fick's Law of Diffusion (CO₂ assimilation)",
        explanation=(
            "Fick's Law describes diffusion of CO₂ into leaves through stomata. "
            "Adequate soil moisture (high SMAP_AM) keeps stomata open, maximising "
            "CO₂ diffusion flux into mesophyll cells. More CO₂ assimilation drives "
            "greater photosynthesis and biomass production → higher NDVI."
        ),
        season_notes={
            "monsoon": (
                "Strong link. Well-watered soils allow maximum stomatal aperture and "
                "CO₂ uptake; the soil-moisture→greenness response is robust."
            ),
            "pre_monsoon": (
                "Strong link. Dry soils force stomatal closure; even a modest increase "
                "in SMAP_AM significantly opens stomata and boosts photosynthesis."
            ),
        },
    ),
    PhysicsRule(
        source="SMAP_AM", target="NDVI",
        seasons=["post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.30,
        law_name="Fick's Law of Diffusion (temperature-limited stomata)",
        explanation=(
            "In cold seasons, low temperatures reduce the CO₂ diffusion rate through "
            "Fick's Law and slow enzymatic carboxylation. Even with adequate soil "
            "moisture, cold limits stomatal conductance and CO₂ assimilation, "
            "making the SMAP_AM→NDVI link weak."
        ),
        season_notes={
            "post_monsoon": (
                "Weak link. Temperature is the dominant control; soil moisture adds "
                "little to greenness when vegetation is senescing."
            ),
            "winter": (
                "Very weak link. Dormant vegetation cannot respond to soil moisture "
                "signals; CO₂ diffusion is thermally suppressed."
            ),
        },
    ),

    # ── SMAP_AM → GPM ─────────────────────────────
    PhysicsRule(
        source="SMAP_AM", target="GPM",
        seasons=["monsoon", "pre_monsoon"],
        expected_direction=+1,
        base_weight=0.60,
        law_name="Budyko Framework (moisture recycling)",
        explanation=(
            "The Budyko Framework partitions precipitation into evapotranspiration and "
            "runoff based on the dryness ratio. High soil moisture (SMAP_AM) increases "
            "the ET fraction, returning water vapour to the atmosphere. "
            "This local moisture recycling increases boundary-layer humidity and can "
            "enhance convective precipitation — wet soil → more ET → more recycled rain."
        ),
        season_notes={
            "monsoon": (
                "Moderate link. High soil moisture sustains strong ET and moisture "
                "recycling, contributing to the persistence of monsoon rainfall."
            ),
            "pre_monsoon": (
                "Moderate link. Even modest soil moisture from early rains can "
                "trigger positive feedback through boundary-layer moistening."
            ),
        },
    ),
    PhysicsRule(
        source="SMAP_AM", target="GPM",
        seasons=["post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.25,
        law_name="Budyko Framework (dormant season recycling)",
        explanation=(
            "In post-monsoon and winter, the Budyko ET fraction falls sharply as "
            "temperatures drop and vegetation senesces. Moisture recycling from soil "
            "to atmosphere is minimal; large-scale circulation patterns dominate "
            "precipitation in these seasons."
        ),
        season_notes={
            "post_monsoon": (
                "Weak link. Reduced ET limits moisture recycling; "
                "synoptic circulation increasingly dominates rainfall."
            ),
            "winter": (
                "Very weak link. Western disturbances control winter precipitation; "
                "local soil moisture recycling is negligible."
            ),
        },
    ),

    # ── SMAP_AM → SMAP_PM ─────────────────────────
    PhysicsRule(
        source="SMAP_AM", target="SMAP_PM",
        seasons=["monsoon", "pre_monsoon", "post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.80,
        law_name="Darcy's Law (diurnal drainage)",
        explanation=(
            "Darcy's Law governs soil water redistribution throughout the day. "
            "Morning soil moisture (SMAP_AM) sets the initial condition; "
            "afternoon moisture (SMAP_PM) reflects that initial state minus daytime "
            "ET losses and plus any afternoon rainfall. Higher SMAP_AM almost always "
            "leads to higher SMAP_PM at monthly aggregation."
        ),
        season_notes={
            "monsoon": (
                "Strong link. High morning moisture persists through afternoon despite "
                "active ET; the AM–PM correlation is very robust during monsoon."
            ),
            "pre_monsoon": (
                "Moderate link. High daytime ET can deplete morning moisture significantly, "
                "reducing but not eliminating the AM→PM relationship."
            ),
            "post_monsoon": (
                "Strong link. Lower ET means afternoon moisture tracks morning moisture "
                "very closely; the Darcy drainage signal is clear."
            ),
            "winter": (
                "Strong link. Near-zero ET in cold conditions means SMAP_PM ≈ SMAP_AM; "
                "the morning-to-afternoon Darcy redistribution is minimal."
            ),
        },
    ),

    # ══════════════════════════════════════════════
    # SMAP_PM (Evening Soil Moisture) → targets
    # ══════════════════════════════════════════════

    # ── SMAP_PM → LST ─────────────────────────────
    PhysicsRule(
        source="SMAP_PM", target="LST",
        seasons=["monsoon", "pre_monsoon", "post_monsoon"],
        expected_direction=-1,
        base_weight=0.70,
        law_name="Penman–Monteith Equation (nocturnal soil heat flux)",
        explanation=(
            "High afternoon soil moisture (SMAP_PM) stores latent energy and "
            "increases soil thermal conductivity, moderating nocturnal cooling and "
            "next-day surface heating. Per Penman–Monteith, wet soils sustain "
            "overnight evaporation that suppresses minimum LST and prevents "
            "the surface from overheating the following day."
        ),
        season_notes={
            "monsoon": (
                "Moderate link. Wet soils throughout monsoon keep the daily LST "
                "range narrow; both max and min temperatures are moderated."
            ),
            "pre_monsoon": (
                "Strong link. Wet soil after rain events dramatically reduces next-day "
                "maximum LST through overnight evaporative cooling."
            ),
            "post_monsoon": (
                "Moderate link. Residual afternoon moisture continues to moderate LST "
                "but with diminishing strength as soils dry."
            ),
        },
    ),
    PhysicsRule(
        source="SMAP_PM", target="LST",
        seasons=["winter"],
        expected_direction=-1,
        base_weight=0.30,
        law_name="Penman–Monteith Equation (winter suppression)",
        explanation=(
            "In winter, low solar radiation and cold air temperatures strongly suppress "
            "the Penman–Monteith ET rate regardless of soil moisture. "
            "The SMAP_PM→LST cooling link is therefore weak; temperature is "
            "primarily controlled by large-scale radiation balance."
        ),
        season_notes={
            "winter": (
                "Weak link. Limited energy input in winter means soil moisture "
                "has little leverage over LST."
            ),
        },
    ),

    # ── SMAP_PM → NDVI ────────────────────────────
    PhysicsRule(
        source="SMAP_PM", target="NDVI",
        seasons=["monsoon", "pre_monsoon"],
        expected_direction=+1,
        base_weight=0.75,
        law_name="Fick's Law of Diffusion (overnight recharge)",
        explanation=(
            "High afternoon soil moisture (SMAP_PM) recharges the root zone overnight "
            "via Darcy capillary flow, ensuring plants start the next morning with "
            "adequate water. Well-hydrated plants open stomata fully, maximising "
            "CO₂ diffusion per Fick's Law and sustaining photosynthesis → higher NDVI."
        ),
        season_notes={
            "monsoon": (
                "Strong link. Overnight root-zone recharge from wet afternoon soils "
                "ensures plants are optimally hydrated for next-day photosynthesis."
            ),
            "pre_monsoon": (
                "Strong link. Even a modest increase in afternoon soil moisture "
                "can prevent overnight soil moisture depletion and reduce plant stress."
            ),
        },
    ),
    PhysicsRule(
        source="SMAP_PM", target="NDVI",
        seasons=["post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.25,
        law_name="Fick's Law of Diffusion (cold-season suppression)",
        explanation=(
            "In cold seasons, low temperatures dominate over soil moisture as the "
            "control on stomatal aperture and CO₂ diffusion. Even with adequate "
            "afternoon soil moisture, cold nights suppress the overnight root-zone "
            "recharge benefit for next-day photosynthesis."
        ),
        season_notes={
            "post_monsoon": (
                "Weak link. Temperature controls senescence more strongly than "
                "soil moisture in this transition season."
            ),
            "winter": (
                "Very weak link. Dormant vegetation cannot respond to soil moisture "
                "signals; the Fick's Law CO₂ diffusion pathway is thermally closed."
            ),
        },
    ),

    # ── SMAP_PM → GPM ─────────────────────────────
    PhysicsRule(
        source="SMAP_PM", target="GPM",
        seasons=["monsoon", "pre_monsoon"],
        expected_direction=+1,
        base_weight=0.55,
        law_name="Budyko Framework (afternoon convective trigger)",
        explanation=(
            "Per the Budyko Framework, high afternoon soil moisture maximises the ET "
            "fraction of the energy balance, pumping water vapour into the afternoon "
            "boundary layer when convective instability is at its daily peak. "
            "This afternoon moisture flux is especially effective at triggering "
            "convective storms, creating a positive soil-moisture–rainfall feedback."
        ),
        season_notes={
            "monsoon": (
                "Moderate link. Afternoon boundary-layer moistening from wet soils "
                "can help sustain and intensify monsoon convection."
            ),
            "pre_monsoon": (
                "Moderate link. Afternoon is the peak time for pre-monsoon "
                "thunderstorms; wet soils provide the moisture trigger."
            ),
        },
    ),
    PhysicsRule(
        source="SMAP_PM", target="GPM",
        seasons=["post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.20,
        law_name="Budyko Framework (suppressed recycling)",
        explanation=(
            "Post-monsoon and winter precipitation is dominated by large-scale "
            "synoptic systems. The Budyko moisture recycling feedback is suppressed "
            "as temperatures drop and ET rates fall. Afternoon soil moisture has "
            "minimal leverage on these large-scale rainfall events."
        ),
        season_notes={
            "post_monsoon": (
                "Very weak link. Synoptic circulation dominates; "
                "local afternoon ET recycling is minimal."
            ),
            "winter": (
                "Very weak link. Near-zero ET in winter means afternoon soil moisture "
                "adds negligible water vapour to the atmosphere."
            ),
        },
    ),

    # ── SMAP_PM → SMAP_AM ─────────────────────────
    PhysicsRule(
        source="SMAP_PM", target="SMAP_AM",
        seasons=["monsoon", "pre_monsoon", "post_monsoon", "winter"],
        expected_direction=+1,
        base_weight=0.75,
        law_name="Darcy's Law (overnight redistribution)",
        explanation=(
            "Darcy's Law governs overnight soil water redistribution and deep drainage. "
            "Afternoon soil moisture (SMAP_PM) sets the hydraulic gradient that drives "
            "overnight capillary and gravity drainage. At monthly scale, higher SMAP_PM "
            "reliably predicts higher SMAP_AM the following morning — the overnight "
            "loss through ET is minimal compared to the initial moisture state."
        ),
        season_notes={
            "monsoon": (
                "Strong link. Active overnight root uptake and gravity drainage still "
                "leave morning soil moisture tightly correlated with afternoon state."
            ),
            "pre_monsoon": (
                "Moderate link. High overnight ET rates in warm pre-monsoon nights "
                "can partially decouple SMAP_PM from next morning's SMAP_AM."
            ),
            "post_monsoon": (
                "Strong link. Low overnight ET means SMAP_AM closely tracks "
                "the previous afternoon's SMAP_PM."
            ),
            "winter": (
                "Strong link. Near-zero overnight ET means SMAP_AM ≈ SMAP_PM; "
                "the Darcy overnight redistribution changes moisture very little."
            ),
        },
    ),
]


# ──────────────────────────────────────────────────────────────
# Scorer
# ──────────────────────────────────────────────────────────────

@dataclass
class PhysicsCheckResult:
    source: str
    target: str
    source_month: int           # calendar month of the scenario
    source_direction: int       # +1 or -1 (sign of scenario_z)
    model_shift_z: float        # model's shift in SD units (scenario − baseline)
    matching_rules: list[PhysicsRule]
    season: str

    # filled by scorer
    expected_direction: int = 0
    combined_weight: float = 0.0
    alignment: str = "no_rule"  # "aligned" | "misaligned" | "neutral" | "no_rule"
    confidence_label: str = "Unknown"
    confidence_color: str = "#6B7B91"
    primary_law: str = ""
    primary_explanation: str = ""
    primary_season_note: str = ""
    all_rule_summaries: list[dict] = field(default_factory=list)
    caveat: str = ""


def evaluate_physics(
    source: str,
    target: str,
    source_month: int,
    scenario_z: float,
    model_shift_z: float,
) -> PhysicsCheckResult:
    """
    Compare model output direction with physics expectations.

    Parameters
    ----------
    source        : signal key ("GPM", "LST", "NDVI", "SMAP_AM", "SMAP_PM")
    target        : signal key
    source_month  : calendar month (1–12) of the scenario date
    scenario_z    : SD departure set by the user (positive = above usual)
    model_shift_z : model's target shift in SD units (scenario_target_z − baseline_target_z)
    """
    season = _season(source_month)
    source_direction = +1 if scenario_z >= 0 else -1

    matching = [
        rule for rule in PHYSICS_RULES
        if rule.source == source and rule.target == target and season in rule.seasons
    ]

    result = PhysicsCheckResult(
        source=source,
        target=target,
        source_month=source_month,
        source_direction=source_direction,
        model_shift_z=model_shift_z,
        matching_rules=matching,
        season=season,
    )

    if not matching:
        result.alignment = "no_rule"
        result.confidence_label = "No physics rule for this pair"
        result.confidence_color = "#6B7B91"
        result.caveat = (
            "No explicit physics rule is registered for this signal pair and season. "
            "The model output may still be valid — it just cannot be cross-checked against "
            "a known Earth-science expectation here."
        )
        return result

    # Weight rules by base_weight; take the strongest one as primary
    primary = max(matching, key=lambda r: r.base_weight)
    combined_weight = min(1.0, sum(r.base_weight for r in matching) / len(matching))

    # Physical expected direction = rule's expected direction × source_direction
    # (a rule says "source ↑ → target direction X"; if source is set negative, flip)
    phys_expected = primary.expected_direction * source_direction

    # Model direction
    model_direction = +1 if model_shift_z > 0.005 else (-1 if model_shift_z < -0.005 else 0)

    if model_direction == 0:
        alignment = "neutral"
    elif model_direction == phys_expected:
        alignment = "aligned"
    else:
        alignment = "misaligned"

    # Confidence label
    if alignment == "aligned":
        if combined_weight >= 0.75:
            label, color = "High confidence ✅", "#31C48D"
        elif combined_weight >= 0.50:
            label, color = "Moderate confidence 🟡", "#F5D842"
        else:
            label, color = "Low confidence ⚠️", "#E9A34B"
    elif alignment == "neutral":
        label, color = "Near-zero shift — inconclusive 🔵", "#35C9D0"
    elif alignment == "misaligned":
        label, color = "Physics mismatch ❌", "#EF6461"
    else:
        label, color = "Unknown", "#6B7B91"

    # Season note for primary rule
    season_note = primary.season_notes.get(season, "")

    # Collect summaries for all matching rules
    all_summaries = []
    for rule in matching:
        phys_dir_for_rule = rule.expected_direction * source_direction
        rule_align = (
            "aligned" if model_direction == phys_dir_for_rule and model_direction != 0
            else ("neutral" if model_direction == 0 else "misaligned")
        )
        all_summaries.append({
            "law": rule.law_name,
            "weight": rule.base_weight,
            "expected_direction": phys_dir_for_rule,
            "alignment": rule_align,
            "season_note": rule.season_notes.get(season, ""),
            "explanation": rule.explanation,
        })

    # Caveat
    if alignment == "misaligned":
        caveat = (
            f"The model predicts the target moves in the opposite direction from what "
            f"'{primary.law_name}' would suggest for {season.replace('_', '-')} conditions. "
            "Possible reasons: (1) another signal in the VAR model is dominating the response, "
            "(2) the 10-year regional average smooths out the mechanism, or "
            "(3) the lag depth selected does not match the physical timescale of this process. "
            "Treat this result with caution."
        )
    elif alignment == "neutral":
        caveat = (
            "The model's output is near zero — the scenario produces almost no change in the target. "
            "This is consistent with the physics weight for this season "
            f"({combined_weight:.0%} expected strength), "
            "which may simply be low enough that the VAR finds no detectable signal."
        )
    else:
        caveat = (
            f"The model's direction matches '{primary.law_name}'. "
            "This does not prove causation — it means the model's response is consistent with "
            "a known physical mechanism for this season."
        )

    result.expected_direction = phys_expected
    result.combined_weight = combined_weight
    result.alignment = alignment
    result.confidence_label = label
    result.confidence_color = color
    result.primary_law = primary.law_name
    result.primary_explanation = primary.explanation
    result.primary_season_note = season_note
    result.all_rule_summaries = all_summaries
    result.caveat = caveat
    return result


# ──────────────────────────────────────────────────────────────
# Season context helper (shown at top of section)
# ──────────────────────────────────────────────────────────────

SEASON_CONTEXT: dict[str, dict] = {
    "monsoon": {
        "label": "Monsoon (Jun–Sep)",
        "emoji": "🌧️",
        "color": "#35C9D0",
        "summary": (
            "Peak rainfall season. Vegetation is actively growing — NDVI is at its annual high. "
            "Evaporative cooling keeps LST suppressed. Water-driven links (rain→greenness, "
            "rain→cooling) are at maximum strength. Temperature-stress links are weaker "
            "because water is abundant."
        ),
    },
    "pre_monsoon": {
        "label": "Pre-monsoon (Mar–May)",
        "emoji": "🔥",
        "color": "#EF6461",
        "summary": (
            "Hot and dry. Vegetation is under heat and water stress — NDVI is near its annual low. "
            "LST peaks. Heat-stress links (high temperature → lower greenness) are strongest here. "
            "Even moderate rainfall brings a strong cooling and greenness response."
        ),
    },
    "post_monsoon": {
        "label": "Post-monsoon (Oct–Nov)",
        "emoji": "🍂",
        "color": "#E9A34B",
        "summary": (
            "Transition season. Soils still have residual moisture; vegetation starts senescing. "
            "Temperature is falling. Most links are moderate — the dominant story is the "
            "shift from water-control to temperature-control of vegetation."
        ),
    },
    "winter": {
        "label": "Winter (Dec–Feb)",
        "emoji": "❄️",
        "color": "#6C8EE6",
        "summary": (
            "Cold and dry. Vegetation is dormant at mid-to-high elevations. "
            "Temperature is the primary control on whatever greenness remains. "
            "Water-driven links (rain→greenness) are very weak. "
            "Western disturbance snowfall affects high-altitude albedo and LST."
        ),
    },
}


def get_season_context(month: int) -> dict:
    return SEASON_CONTEXT[_season(month)]
