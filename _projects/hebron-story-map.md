---
layout: project
title: A changing landscape in Hebron — collaborative story map
description: A group project that brings together Earth Observation analyses and reference information on land-cover change in the Hebron Governorate (2020–2026), communicated through an interactive story map.
location: Hebron Governorate, West Bank
short: Hebron
lat: 31.53
lon: 35.1
sensor: Sentinel-2 · Story map
img: assets/img/projects/hebron/card.jpg
data_sources: Sentinel-2 · ESA WorldCover · reference data compiled by the group
context: GeoHumanitarian Action · University of Salzburg
status: Collaborative project
importance: 2
storymap: https://tommihab.github.io/Hebron-StoryMap/
github: https://github.com/tommihab/Hebron-Analysis-Earth-Observation
github_label: Group repository
tools: [Google Earth Engine, Python, Sentinel-2, MSAVI2, ESA WorldCover, QGIS]
---

## The project

*A changing landscape in Hebron* is an interactive story map created by the students of the GeoHumanitarian Action course, organised in four teams: context, existing products, optical Earth Observation and SAR. Each team contributed its own analyses, which were brought together into a single story about how the landscape of the Hebron Governorate has changed between 2020 and 2026.

The project was as much about collaboration as about analysis: combining very different datasets and methods, agreeing on a shared narrative and communicating the results, with their limitations, to a non-specialist audience.

## My contribution

I was part of the **optical Earth Observation team**, where I developed two analyses that are included in the story map:

<ul class="pf-contribution">
  <li>
    <h3>Vegetation change classification</h3>
    <p>Sentinel-2 and MSAVI2 classification of vegetation change, comparing a 2020–2022 baseline with 2025–2026.</p>
    <a href="https://tommihab.github.io/Hebron-StoryMap/#vegetation-classes" target="_blank" rel="noopener">See it in the story map ↗</a>
  </li>
  <li>
    <h3>Olives and vineyards</h3>
    <p>Mapping of olive groves and vineyards in 2020 and 2026 and of the changes between both years.</p>
    <a href="https://tommihab.github.io/Hebron-StoryMap/#crops" target="_blank" rel="noopener">See it in the story map ↗</a>
  </li>
</ul>

<div class="pf-figure-grid">
  <figure class="pf-figure pf-figure-dark">
    <img src="{{ '/assets/img/projects/hebron/crops-2020.jpg' | relative_url }}" alt="Olive groves and vineyards mapped in 2020" loading="lazy">
    <figcaption>Olive groves and vineyards, 2020.</figcaption>
  </figure>
  <figure class="pf-figure pf-figure-dark">
    <img src="{{ '/assets/img/projects/hebron/crops-2026.jpg' | relative_url }}" alt="Olive groves and vineyards mapped in 2026" loading="lazy">
    <figcaption>Olive groves and vineyards, 2026.</figcaption>
  </figure>
</div>

<figure class="pf-figure pf-figure-dark pf-figure-wide">
  <img src="{{ '/assets/img/projects/hebron/crops-change.jpg' | relative_url }}" alt="Mapped change in olive groves and vineyards between 2020 and 2026" loading="lazy">
  <figcaption>Mapped change in olive groves and vineyards, 2020–2026.</figcaption>
</figure>
