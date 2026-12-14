---
layout: project
title: SAR-based avalanche activity mapping in Svalbard
description: Exploratory detection of avalanche-related backscatter changes after the November 2016 rain-on-snow event in Longyearbyen, using Sentinel-1 SAR processed with ESA SNAP from Python.
location: Longyearbyen, Svalbard
short: Svalbard
lat: 78.22
lon: 15.65
sensor: Sentinel-1 SAR · HH
img: assets/img/projects/svalbard/card.jpg
data_sources: Sentinel-1A/B GRD, IW, HH · 6 & 12 Nov 2016 · Copernicus DEM GLO-30
context: Advanced Remote Sensing · Copernicus Master in Digital Earth
status: Academic project
importance: 1
github: https://github.com/rociolopeth/svalbard-avalanche-sar
colab:
  - label: "Notebook 01 · Pre-processing"
    url: https://colab.research.google.com/github/rociolopeth/svalbard-avalanche-sar/blob/main/notebooks/01_sar_preprocessing.ipynb
  - label: "Notebook 02 · Candidates"
    url: https://colab.research.google.com/github/rociolopeth/svalbard-avalanche-sar/blob/main/notebooks/02_change_candidates.ipynb
tools: [Python, Google Colab, ESA SNAP 14.0.0, esa_snappy / jpy, NumPy, SciPy, scikit-image, Rasterio, QGIS, Copernicus DEM]
---

<figure class="pf-figure pf-figure-wide">
  <img src="{{ '/assets/img/projects/svalbard/08_rgb_temporal_composite.jpg' | relative_url }}" alt="Sentinel-1 multi-temporal RGB composite of the Longyearbyen area, 6 and 12 November 2016" loading="lazy">
  <figcaption>Multi-temporal RGB composite (R = 6 Nov, G = 12 Nov, B = 6 Nov). Green tones show higher backscatter after the event.</figcaption>
</figure>

## Scientific context

Between 7 and 8 November 2016, abnormally high temperatures over Svalbard brought rain instead of snow. Rain penetrating the snowpack increases its liquid water content and weakens layers and interfaces — a phenomenon known as **rain on snow (ROS)** — and more than 50 avalanches were triggered around Longyearbyen. ESA documented the event with Sentinel-1 imagery, and ROS events are expected to become more frequent with a warming climate.

## Objective

To learn how to carry out a SAR-based analysis of a ROS avalanche event — from raw Sentinel-1 products to candidate avalanche areas — so that the workflow can be applied to future events.

## Data

Two Sentinel-1 GRD products in Interferometric Wide swath mode, HH polarisation, ascending pass (relative orbit 14): **Sentinel-1B on 6 November 2016** (pre-event) and **Sentinel-1A on 12 November 2016** (post-event). Elevation data: Copernicus DEM GLO-30.

## Methodology

<ol class="pf-pipeline">
  <li>
    <span class="pf-pipeline-step">01</span>
    <div>
      <h3>SNAP in Python</h3>
      <p>ESA SNAP 14.0.0 installed in Google Colab and connected to Python through <code>esa_snappy</code>; AOI subset over Longyearbyen and the surrounding valleys.</p>
    </div>
  </li>
  <li>
    <span class="pf-pipeline-step">02</span>
    <div>
      <h3>Pre-processing</h3>
      <p>Orbit correction, thermal noise removal, radiometric calibration to σ⁰ and Refined Lee speckle filtering.</p>
    </div>
  </li>
  <li>
    <span class="pf-pipeline-step">03</span>
    <div>
      <h3>Coregistration</h3>
      <p>Orbit- and DEM-assisted coregistration of the pre- and post-event acquisitions.</p>
    </div>
  </li>
  <li>
    <span class="pf-pipeline-step">04</span>
    <div>
      <h3>Change analysis</h3>
      <p>Pixel-wise post/pre backscatter ratio computed block-wise with NumPy, histogram-based thresholds and a multi-temporal RGB composite.</p>
    </div>
  </li>
  <li>
    <span class="pf-pipeline-step">05</span>
    <div>
      <h3>Terrain correction</h3>
      <p>Range-Doppler terrain correction with the Copernicus 30 m DEM to EPSG:32633 (UTM 33N) at 10 m, exported as GeoTIFF.</p>
    </div>
  </li>
  <li>
    <span class="pf-pipeline-step">06</span>
    <div>
      <h3>Candidate mapping</h3>
      <p>Green-dominant pixels grouped into connected components of at least 50 pixels with elongation ≥ 2, then filtered to slopes ≥ 3° derived from the Copernicus DEM.</p>
    </div>
  </li>
</ol>

## Results

<div class="pf-figure-grid">
  <figure class="pf-figure">
    <img src="{{ '/assets/img/projects/svalbard/06_backscatter_ratio.jpg' | relative_url }}" alt="Post/pre-event backscatter ratio map" loading="lazy">
    <figcaption>Backscatter ratio (12 Nov / 6 Nov). Blue: strong decrease (≤ 0.67); red: strong increase (≥ 1.5).</figcaption>
  </figure>
  <figure class="pf-figure">
    <img src="{{ '/assets/img/projects/svalbard/09_rgb_zoom_candidates.jpg' | relative_url }}" alt="Zoom on elongated green features in the RGB composite" loading="lazy">
    <figcaption>Elongated green features along the slopes, possibly associated with avalanche debris.</figcaption>
  </figure>
</div>

<figure class="pf-figure pf-figure-wide">
  <img src="{{ '/assets/img/projects/svalbard/10_change_candidates.jpg' | relative_url }}" alt="Map of SAR change candidates around Longyearbyen" loading="lazy">
  <figcaption>SAR change candidates (minimum object size 50 pixels, slope ≥ 3°).</figcaption>
</figure>

The pre-processing produced two comparable images in which changes in backscatter, in both shape and intensity, are consistent with the avalanches reported by ESA. The candidate areas appear to correlate spatially with the regions identified by ESA, and the shape of the structures matches the phenomenon studied. However, the results still contain a significant amount of noise from areas not associated with avalanches, and the identification step needs further refinement.

<p class="pf-note">
  This is an academic learning project and a preliminary analysis. It is not an operational avalanche warning system or a validated detection service.
</p>
