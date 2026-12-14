---
layout: project
title: Sentinel-1 radar-based avalanche detection
description: Investigating potential avalanche-related surface changes near Longyearbyen, Svalbard, by comparing Sentinel-1 SAR acquisitions before and after an event.
location: Longyearbyen, Svalbard
sensor: Sentinel-1 SAR · HH
data_sources: Sentinel-1 GRD (HH), November 2016 · Copernicus DEM
context: Academic project · Copernicus Master in Digital Earth
status: In progress
importance: 1
github:
tools: [Python, Google Colab, ESA SNAP 14.0.0, esa_snappy / jpy, Rasterio, QGIS, Copernicus DEM]
---

## Scientific context

Snow avalanches are a natural hazard in steep Arctic terrain, but they are often difficult to observe directly: polar night, cloud cover and remote locations limit optical observations and field surveys. Synthetic Aperture Radar (SAR) is independent of daylight and clouds, and avalanche debris changes the surface roughness of the snowpack, which can be detected as a change in radar backscatter between two acquisitions.

## Objective

To develop a reproducible workflow that compares two Sentinel-1 acquisitions from November 2016, before and after a potential avalanche event near Longyearbyen, and identifies candidate areas of avalanche-related surface change.

## Methodology

<ol class="pf-pipeline">
  <li>
    <span class="pf-pipeline-step">01</span>
    <div>
      <h3>Pre-processing</h3>
      <p>Sentinel-1 GRD scenes in HH polarisation: orbit correction, thermal noise removal and radiometric calibration to σ⁰.</p>
    </div>
  </li>
  <li>
    <span class="pf-pipeline-step">02</span>
    <div>
      <h3>Speckle filtering</h3>
      <p>Refined Lee filter to reduce speckle while preserving edges.</p>
    </div>
  </li>
  <li>
    <span class="pf-pipeline-step">03</span>
    <div>
      <h3>Coregistration &amp; terrain correction</h3>
      <p>DEM-assisted coregistration of the two acquisitions and terrain correction using the Copernicus DEM.</p>
    </div>
  </li>
  <li>
    <span class="pf-pipeline-step">04</span>
    <div>
      <h3>Change detection</h3>
      <p>Temporal comparison through backscatter ratio analysis and RGB temporal composites.</p>
    </div>
  </li>
  <li>
    <span class="pf-pipeline-step">05</span>
    <div>
      <h3>Candidate identification</h3>
      <p>Slope-based terrain filtering and interpretation of candidate avalanche areas using radar imagery and terrain information.</p>
    </div>
  </li>
</ol>

## Results

The methodology and results are still being developed and evaluated as part of an academic assignment. Radar composites, change maps and candidate areas will be added here once the analysis is complete.

<p class="pf-note">
  This is an academic research project. It is not an operational avalanche warning system or a validated automatic detection service.
</p>
