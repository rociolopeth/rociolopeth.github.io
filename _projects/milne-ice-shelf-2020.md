---
layout: project
title: "Milne Ice Shelf 2020: timeline of a collapse"
description: An interactive Earth Engine story map that follows the July 2020 break-up of the Milne Ice Shelf, in the Canadian High Arctic, with Sentinel-2 optical images, Sentinel-1 radar change composites and a MODIS regional overview.
location: Milne Fiord, Ellesmere Island, Nunavut
short: Milne
img: assets/img/projects/milne/card.jpg
lat: 82.65
lon: -80.7
sensor: Sentinel-1 SAR · Sentinel-2 · MODIS
data_sources: Sentinel-2 (SWIR false colour) · Sentinel-1 GRD HH · MODIS MOD09GA · 2019–2024
context: Big Earth Data · Copernicus Master in Digital Earth
status: Academic project
importance: 3
storymap: https://rociolopeth.users.earthengine.app/view/milne-ice-shelf-2020
github: https://github.com/rociolopeth/milne-ice-shelf-gee
github_label: Code on GitHub
tools: [Google Earth Engine, JavaScript, Earth Engine Apps, Sentinel-2, Sentinel-1 SAR, MODIS]
---

## The event

On 30–31 July 2020 the Milne Ice Shelf, on the north coast of Ellesmere Island (Nunavut, Canada), lost 45 % of its area. The shelf had dammed an epishelf lake in Milne Fiord, a layer of freshwater floating on seawater, and after the break-up the lake drained into the Arctic Ocean.

## The app

The app follows the event in 10 steps, from a regional overview to the fjord. It combines optical images (Sentinel-2, SWIR false colour), radar change composites (Sentinel-1) and a MODIS summer composite for context. The story is based on Bonneau et al. (2026), *Scientific Reports*.

<p>
  <a href="https://rociolopeth.users.earthengine.app/view/milne-ice-shelf-2020" target="_blank" rel="noopener">Open the app ↗</a>
  ·
  <a href="https://github.com/rociolopeth/milne-ice-shelf-gee" target="_blank" rel="noopener">Code on GitHub ↗</a>
</p>

## What I did

- Selected the image dates for each stage of the event and checked that every date has data over the ice shelf and the lake site.
- Clipped all optical images to the area they share, so that every step shows exactly the same view.
- Built Sentinel-1 radar change composites (before in red, after in green and blue), choosing for each date the closest pass that covers the area and reporting which passes were used.
- Designed the story map navigation (slider, buttons, timeline) and the zoom from the regional overview to the fjord.

## Key images

<figure class="pf-figure pf-figure-wide">
  <img src="{{ '/assets/img/projects/milne/overview.jpg' | relative_url }}" alt="MODIS summer 2019 composite of northern Ellesmere Island with the ice shelf and the epishelf lake marked" loading="lazy">
  <figcaption>Step 1: MODIS (NASA) natural-colour composite of summer 2019. The red point marks the ice shelf and the yellow point the epishelf lake site in Milne Fiord.</figcaption>
</figure>

<div class="pf-figure-grid">
  <figure class="pf-figure">
    <img src="{{ '/assets/img/projects/milne/fjord-2020-06-29.jpg' | relative_url }}" alt="Sentinel-2 SWIR false colour image of Milne Fiord on 29 June 2020" loading="lazy">
    <figcaption>29 June 2020, before the break-up (Sentinel-2, SWIR false colour: cyan = ice and snow, black = open water, brown = rock).</figcaption>
  </figure>
  <figure class="pf-figure">
    <img src="{{ '/assets/img/projects/milne/fjord-2020-08-18.jpg' | relative_url }}" alt="Sentinel-2 SWIR false colour image of Milne Fiord on 18 August 2020" loading="lazy">
    <figcaption>18 August 2020, after the break-up, with open water and ice fragments in front of the remaining ice.</figcaption>
  </figure>
</div>

<div class="pf-figure-grid">
  <figure class="pf-figure">
    <img src="{{ '/assets/img/projects/milne/radar-2020-breakup.jpg' | relative_url }}" alt="Sentinel-1 radar change composite for 28 July to 4 August 2020" loading="lazy">
    <figcaption>Sentinel-1 change composite, 28 July → 4 August 2020: red = decrease (ice to open water), cyan = increase (drifting or rough ice), grey = no change.</figcaption>
  </figure>
  <figure class="pf-figure">
    <img src="{{ '/assets/img/projects/milne/radar-2020-2024.jpg' | relative_url }}" alt="Sentinel-1 radar change composite for July 2020 to July 2024" loading="lazy">
    <figcaption>Sentinel-1 change composite, 18 July 2020 → 23 July 2024, same colour scale.</figcaption>
  </figure>
</div>

## Data

- **Sentinel-2** (`COPERNICUS/S2_HARMONIZED`): SWIR false colour (B11–B8–B4).
- **Sentinel-1 GRD** (`COPERNICUS/S1_GRD`): HH polarisation, in dB.
- **MODIS MOD09GA v061**: true-colour summer composite for the regional overview.
- **Period:** July 2019 – August 2024.

## What I learned

- **Choosing and checking the data.** Optical images from different dates cover slightly different areas, so I computed the area shared by all of them. Radar passes do not occur every day, so the app selects the nearest pass and tells the user which ones it used.
- **Comparing radar over time.** The 2020 radar images come mainly from a wider-swath, lower-resolution mode (EW, 40 m), while the 2024 image comes from IW mode (10 m). I used calibrated backscatter in dB, which is comparable across modes, and noted the difference in the app.
- **Making the app usable.** Earth Engine computes tiles on demand, so loading many layers at once made the first view slow. I changed the app to load the current layer first and prepare the rest in the background.
- **What I would improve.** Add sea-ice and melt context from other datasets, and test other dates to reduce cloud and sea-ice effects in the optical steps.

## References

- Bonneau J, Hamilton AK, Mueller D, Laval BE, Forrest AL, Crawford AJ, Antropova YK, Shoapik J, Pijamini S & Vincent WF (2026). Regime shift in high arctic fjord signals the vulnerability of the Arctic's Last Ice Area. *Scientific Reports*. <https://doi.org/10.1038/s41598-026-68201-6>
- Gorelick N, Hancher M, Dixon M, Ilyushchenko S, Thau D & Moore R (2017). Google Earth Engine: planetary-scale geospatial analysis for everyone. *Remote Sensing of Environment*, 202, 18–27.
- Contains modified Copernicus Sentinel data (2019–2024). MODIS data: NASA LP DAAC.
