# Rocío López Peco: ePortfolio

Personal portfolio of Rocío López Peco, bioengineer and Earth Observation scientist, built for the *Big Earth Data* course of the
[Copernicus Master in Digital Earth](https://www.master-cde.eu/) (University of Salzburg).

**Live site:** <https://rociolopeth.github.io/>

## What is on the site

- **About and CV:** background in bioengineering and signal analysis, and the move into Earth Observation.
- **Projects:**
  - [Milne Ice Shelf 2020: timeline of a collapse](https://rociolopeth.github.io/projects/milne-ice-shelf-2020/), an interactive Google Earth Engine story map. Code: [milne-ice-shelf-gee](https://github.com/rociolopeth/milne-ice-shelf-gee).
  - [SAR-based avalanche activity mapping in Svalbard](https://rociolopeth.github.io/projects/svalbard-avalanche-sar/)
  - [Drought and extreme rainfall in Syria under climate change](https://rociolopeth.github.io/projects/syria-climate-extremes/)
  - [A changing landscape in Hebron: collaborative story map](https://rociolopeth.github.io/projects/hebron-story-map/)
- **Fieldwork and contact.**

## How it is built

The site is a [Jekyll](https://jekyllrb.com/) site published with GitHub Pages. It starts from the open-source
[al-folio](https://github.com/alshedivat/al-folio) template (MIT licence, see [LICENSE](LICENSE)), with its own content, layout and style.

Project pages live in `_projects/`, and their images in `assets/img/projects/`.

To run it locally:

```bash
bundle install
bundle exec jekyll serve
```

## Credits

Template: [al-folio](https://github.com/alshedivat/al-folio) by Maruan Al-Shedivat and contributors. Site content and images: Rocío López Peco, unless
stated otherwise on each page.
