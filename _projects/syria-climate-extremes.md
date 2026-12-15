---
layout: project
title: Drought and extreme rainfall in Syria under climate change
description: How droughts and extreme daily rainfall could change across Syria and the Euphrates–Tigris basin at +1.5, +2 and +3 °C of global warming, using CMIP6 climate projections and ERA5.
location: Syria · Euphrates–Tigris basin
short: Syria
lat: 35.0
lon: 38.5
sensor: CMIP6 · ERA5 climate data
img: assets/img/projects/syria/card.jpg
data_sources: C3S Climate Atlas (CMIP6, ERA5) · HydroBASINS
context: GeoHumanitarian Action · Copernicus Master in Digital Earth
status: Academic project
importance: 2
github: https://github.com/rociolopeth/syria-climate-extremes-projections
colab:
  - label: "Open the notebook in Colab"
    url: https://colab.research.google.com/github/rociolopeth/syria-climate-extremes-projections/blob/main/notebooks/syria_drought_extremes.ipynb
tools: [Python, Google Colab, xarray, regionmask, GeoPandas, SciPy, Copernicus Climate Data Store]
---

## Why it matters

Most of Syria's cereals depend on winter rain, so a dry winter quickly becomes a food crisis. In 2025 the country went through one of its worst droughts in decades, and the wheat harvest fell to a fraction of its pre-war level. Its water also comes largely from upstream: the Euphrates rises in Turkey and is regulated by dams before it reaches Syria and Iraq.

Syria has, in practice, two water systems. The east — the breadbasket, the Euphrates dams and Aleppo's drinking water — depends on the river and therefore on rain in the Turkish mountains. The west — Damascus, Homs, Hama and the coast — depends on local rain and springs. This analysis asks how both could change as the climate warms.

> Individual analysis developed in the context of a group assignment on water resources in Syria.

## Approach

- **Warming levels instead of dates.** Following the IPCC approach, each climate model is compared at the moment it reaches +1.5, +2 and +3 °C, rather than in a fixed future period.
- **A real drought as a yardstick.** The 2007/08 drought in the ERA5 reanalysis is used as a reference: how often would a drought like that one occur in a warmer world?
- **Regions that follow the water.** Syria is split by river basin into a western part and an eastern part (in the Euphrates–Tigris basin), and the basin is followed upstream into Turkey and downstream into Iraq.

<figure class="pf-figure pf-figure-wide">
  <img src="{{ '/assets/img/projects/syria/study-area.png' | relative_url }}" alt="Study area: rivers and the Euphrates–Tigris basin (left) and the analysis regions on the 1° grid (right)" loading="lazy">
  <figcaption>Study area (left) and analysis regions (right): western and eastern Syria, split by river basin, and the Euphrates–Tigris basin in Turkey and Iraq. Hatched cells have no drought index (hyper-arid desert, lakes).</figcaption>
</figure>

## Key findings

- **Heat makes drought the norm.** Including the higher evaporation of a warmer climate, the share of months in severe drought in Syria rises from about 9 % today to 37 % at +2 °C and 53 % at +3 °C.
- **Less rain alone already matters.** Counting rainfall only, a deficit like that of 2007/08 would become about three times more frequent at +2 °C.
- **The two halves of the country dry for different reasons.** Rainfall declines most, and most consistently across models, in the west and in the Euphrates headwaters. Heat-driven drying is strongest in the semi-arid interior.

<figure class="pf-figure pf-figure-wide">
  <img src="{{ '/assets/img/projects/syria/severe-drought-maps.png' | relative_url }}" alt="Maps of the share of months in severe drought today, at +2 °C and at +3 °C, for SPEI-6 and SPI-6" loading="lazy">
  <figcaption>Share of months in severe drought today, at +2 °C and at +3 °C. Top: including evaporative demand (SPEI-6). Bottom: rainfall only (SPI-6), with a different colour scale. Dots: at least 80 % of models agree on an increase.</figcaption>
</figure>

- **Drier on average, heavier when it rains.** Over Syria, today's 1-in-20-year daily rainfall extreme would occur about every 9 years at +2 °C and every 7 years at +3 °C. At +3 °C it would also be about 20–25 % more intense in eastern Syria and Iraq. On the Mediterranean coast, models show little change.

<figure class="pf-figure pf-figure-wide">
  <img src="{{ '/assets/img/projects/syria/extreme-rainfall-maps.png' | relative_url }}" alt="Maps of the change in annual maximum 1-day precipitation at +2 °C and +3 °C" loading="lazy">
  <figcaption>Change in the annual maximum 1-day precipitation at +2 °C and +3 °C compared with 1995–2014. Dots: at least 80 % of models agree.</figcaption>
</figure>

## Limitations

The analysis uses a 1° grid (about 100 km), so it shows regional tendencies rather than local projections. It is a meteorological analysis — it does not model river flow, groundwater or the operation of upstream dams — and it describes how the climate **hazard** may change, not the risk to people, which would also depend on exposure and vulnerability.
