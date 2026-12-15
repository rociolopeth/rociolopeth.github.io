// Interactive Earth globe for the portfolio (hero + Fieldwork page).
// Source file: bundled into assets/js/earth-globe.js with
//   npx esbuild _globe_src/earth-globe.js --bundle --minify --format=iife --outfile=assets/js/earth-globe.js
// Land polygons: Natural Earth 1:110m (public domain), assets/json/land-110m.json.
import { geoOrthographic, geoPath, geoGraticule10, geoDistance, geoInterpolate } from "d3-geo";

const SVG_NS = "http://www.w3.org/2000/svg";
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(name, attrs = {}, parent) {
  const node = document.createElementNS(SVG_NS, name);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  if (parent) parent.appendChild(node);
  return node;
}

let landPromise;
function loadLand(url) {
  if (!landPromise) {
    landPromise = fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
  }
  return landPromise;
}

function createGlobe(container) {
  const mode = container.dataset.globeMode || "hero";
  const landUrl = container.dataset.landUrl;
  const locations = JSON.parse(container.dataset.locations || "[]").map((l) => ({ ...l, kind: "fieldwork" }));
  const sites = JSON.parse(container.dataset.sites || "[]").map((l) => ({ ...l, kind: "site" }));
  const conferences = JSON.parse(container.dataset.conferences || "[]").map((l) => ({ ...l, kind: "conference" }));
  const linkBase = container.dataset.linkBase || "";
  const uid = Math.random().toString(36).slice(2, 8);

  const size = 600;
  const radius = 268;
  const projection = geoOrthographic()
    .scale(radius)
    .translate([size / 2, size / 2])
    .clipAngle(90)
    .precision(0.3);
  const path = geoPath(projection);
  let rotation = [55, -8, 0];
  if (mode === "hero") rotation = [55, -24, -8];
  projection.rotate(rotation);

  const svg = el("svg", {
    viewBox: `0 0 ${size} ${size}`,
    class: "globe-svg",
    role: "img",
    "aria-label":
      mode === "hero"
        ? "Rotating Earth globe marking fieldwork locations"
        : "Interactive Earth globe. Drag to rotate, select a marker to see details.",
  });
  const defs = el("defs", {}, svg);
  const ocean = el("radialGradient", { id: `ocean-${uid}`, cx: "38%", cy: "32%", r: "75%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#15607e" }, ocean);
  el("stop", { offset: "55%", "stop-color": "#0c3555" }, ocean);
  el("stop", { offset: "100%", "stop-color": "#061224" }, ocean);
  const glow = el("radialGradient", { id: `glow-${uid}`, cx: "50%", cy: "50%", r: "50%" }, defs);
  el("stop", { offset: "86%", "stop-color": "#20b8c5", "stop-opacity": "0.28" }, glow);
  el("stop", { offset: "100%", "stop-color": "#20b8c5", "stop-opacity": "0" }, glow);
  const shade = el("radialGradient", { id: `shade-${uid}`, cx: "35%", cy: "30%", r: "80%" }, defs);
  el("stop", { offset: "55%", "stop-color": "#000", "stop-opacity": "0" }, shade);
  el("stop", { offset: "100%", "stop-color": "#020812", "stop-opacity": "0.55" }, shade);

  el("circle", { cx: size / 2, cy: size / 2, r: radius * 1.1, fill: `url(#glow-${uid})` }, svg);
  const sphere = el("path", { class: "globe-sphere", fill: `url(#ocean-${uid})` }, svg);
  const graticule = el("path", { class: "globe-graticule" }, svg);
  const land = el("path", { class: "globe-land" }, svg);
  el("circle", { cx: size / 2, cy: size / 2, r: radius, fill: `url(#shade-${uid})`, "pointer-events": "none" }, svg);
  el("circle", { cx: size / 2, cy: size / 2, r: radius, class: "globe-rim" }, svg);
  const markerLayer = el("g", { class: "globe-markers" }, svg);

  const gratData = geoGraticule10();
  let landData = null;
  let selectedId = null;

  const STAR = "M0,-11 L2.6,-2.6 L11,0 L2.6,2.6 L0,11 L-2.6,2.6 L-11,0 L-2.6,-2.6Z";
  const markers = locations.concat(sites, conferences).map((loc) => {
    const kind = loc.kind;
    const labels = {
      fieldwork: `Fieldwork: ${loc.name}, ${loc.country}`,
      site: `Study site: ${loc.name}`,
      conference: `Conference: ${loc.name}, ${loc.place}`,
    };
    const g = el(
      "g",
      {
        class: {
          fieldwork: "globe-marker globe-marker-fieldwork",
          site: "globe-marker globe-marker-site",
          conference: "globe-marker globe-marker-conference",
        }[kind],
        tabindex: "0",
        role: kind === "conference" ? "button" : "link",
        "aria-label": labels[kind],
      },
      markerLayer
    );
    if (kind === "site") {
      el("circle", { r: 16, class: "globe-marker-pulse" }, g);
      el("circle", { r: 8, class: "globe-marker-ring" }, g);
      [
        [0, -13, 0, -5],
        [0, 5, 0, 13],
        [-13, 0, -5, 0],
        [5, 0, 13, 0],
      ].forEach(([x1, y1, x2, y2]) => el("line", { x1, y1, x2, y2, class: "globe-marker-tick" }, g));
      el("circle", { r: 2.6, class: "globe-marker-dot" }, g);
    } else if (kind === "conference") {
      el("circle", { r: 14, class: "globe-marker-hit" }, g);
      el("path", { d: STAR, class: "globe-marker-star" }, g);
    } else {
      el("circle", { r: 15, class: "globe-marker-pulse" }, g);
      el("circle", { r: 6.5, class: "globe-marker-dot" }, g);
    }
    // optional label position per marker ("left" | "below"), to avoid overlaps between nearby sites
    const lp = { left: { x: -12, y: 5, "text-anchor": "end" }, below: { x: 12, y: 24 } }[loc.label] || { x: 12, y: -10 };
    const label = el("text", { class: "globe-marker-label", ...lp }, g);
    label.textContent = loc.short || loc.name;
    const activate = () => {
      if (kind === "conference") {
        openPopover(loc);
      } else if (kind === "site") {
        window.location.href = loc.url;
      } else if (mode === "hero") {
        window.location.href = `${linkBase}#${loc.id}`;
      } else {
        select(loc.id, true);
      }
    };
    g.addEventListener("click", (e) => {
      e.stopPropagation();
      activate();
    });
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
    return { loc, g };
  });

  // --- Conference popover ----------------------------------------------------
  let popover = null;
  let popoverLoc = null;
  const host = container.parentElement;

  function closePopover() {
    if (popover) popover.remove();
    popover = null;
    popoverLoc = null;
    render();
  }

  function positionPopover() {
    if (!popover || !popoverLoc) return;
    const k = container.clientWidth / size;
    const [x, y] = projection([popoverLoc.lon, popoverLoc.lat]);
    const cx = container.offsetLeft + x * k;
    const cy = container.offsetTop + y * k;
    const w = popover.offsetWidth;
    const h = popover.offsetHeight;
    const hostW = host.clientWidth;
    let left = cx + 18;
    if (left + w > hostW) left = cx - 18 - w;
    left = Math.max(0, Math.min(hostW - w, left));
    const top = Math.max(0, Math.min(container.offsetTop + container.clientHeight - h, cy - h / 2));
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  }

  function openPopover(loc) {
    closePopover();
    autoRotate = false;
    popoverLoc = loc;
    popover = document.createElement("div");
    popover.className = "globe-popover";
    popover.setAttribute("role", "dialog");
    popover.setAttribute("aria-label", loc.name);
    const close = document.createElement("button");
    close.type = "button";
    close.className = "globe-popover-close";
    close.setAttribute("aria-label", "Close");
    close.textContent = "×";
    close.addEventListener("click", closePopover);
    const kicker = document.createElement("p");
    kicker.className = "globe-popover-kicker";
    kicker.textContent = `✦ ${loc.topic || "Conference"}`;
    const title = document.createElement("h3");
    title.textContent = loc.name;
    const meta = document.createElement("p");
    meta.className = "globe-popover-meta";
    meta.textContent = `${loc.place} · ${loc.dates}`;
    const role = document.createElement("p");
    role.className = "globe-popover-role";
    role.textContent = loc.role + (loc.online ? " · online" : "");
    const summary = document.createElement("p");
    summary.className = "globe-popover-summary";
    summary.textContent = loc.summary || "";
    popover.append(close, kicker, title, meta, role, summary);
    if (loc.url) {
      const a = document.createElement("a");
      a.href = loc.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Event website ↗";
      popover.appendChild(a);
    }
    host.appendChild(popover);
    render();
    positionPopover();
    close.focus({ preventScroll: true });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popover) closePopover();
  });
  document.addEventListener("click", (e) => {
    if (popover && !popover.contains(e.target)) closePopover();
  });

  function render() {
    projection.rotate(rotation);
    const sphereD = path({ type: "Sphere" });
    sphere.setAttribute("d", sphereD);
    graticule.setAttribute("d", path(gratData) || "");
    if (landData) land.setAttribute("d", path(landData) || "");
    const center = [-rotation[0], -rotation[1]];
    markers.forEach(({ loc, g }) => {
      const coords = [loc.lon, loc.lat];
      const visible = geoDistance(coords, center) < Math.PI / 2 - 0.05;
      const [x, y] = projection(coords);
      g.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
      g.style.display = visible ? "" : "none";
      g.classList.toggle("is-selected", loc.id === selectedId || loc === popoverLoc);
    });
    if (popover) {
      const visible = geoDistance([popoverLoc.lon, popoverLoc.lat], center) < Math.PI / 2 - 0.05;
      if (visible) positionPopover();
      else closePopover();
    }
  }

  // --- Auto rotation -------------------------------------------------------
  let autoRotate = !reduceMotion;
  let lastTime = null;
  let animating = null;
  const speed = mode === "hero" ? 6 : 4; // degrees per second

  function tick(time) {
    if (lastTime !== null && autoRotate && !dragging && !animating) {
      rotation[0] = (rotation[0] + ((time - lastTime) / 1000) * speed) % 360;
      render();
    }
    lastTime = time;
    if (isVisible) requestAnimationFrame(tick);
    else lastTime = null;
  }

  let isVisible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      const wasVisible = isVisible;
      isVisible = entries[0].isIntersecting;
      if (isVisible && !wasVisible) requestAnimationFrame(tick);
    }).observe(container);
  }

  // --- Drag to rotate ------------------------------------------------------
  let dragging = false;
  let dragStart = null;
  svg.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".globe-marker")) return;
    dragging = true;
    animating = null;
    dragStart = { x: e.clientX, y: e.clientY, rot: rotation.slice() };
    svg.setPointerCapture(e.pointerId);
    container.classList.add("is-dragging");
  });
  svg.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const k = 180 / (Math.PI * radius) / (svg.getBoundingClientRect().width / size);
    rotation[0] = dragStart.rot[0] + (e.clientX - dragStart.x) * k;
    rotation[1] = Math.max(-75, Math.min(75, dragStart.rot[1] - (e.clientY - dragStart.y) * k));
    render();
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    container.classList.remove("is-dragging");
  };
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);

  // --- Fly to a location ---------------------------------------------------
  function flyTo(loc, instant, done) {
    const target = [-loc.lon, -loc.lat * 0.6, 0];
    if (instant || reduceMotion) {
      rotation = target;
      render();
      if (done) done();
      return;
    }
    const from = [-rotation[0], -rotation[1]];
    const to = [-target[0], -target[1]];
    const interp = geoInterpolate(from, to);
    const duration = 1100;
    const start = performance.now();
    const token = {};
    animating = token;
    const step = (now) => {
      if (animating !== token) return;
      const t = Math.min(1, (now - start) / duration);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const p = interp(e);
      rotation = [-p[0], -p[1], 0];
      render();
      if (t < 1) requestAnimationFrame(step);
      else {
        animating = null;
        if (done) done();
      }
    };
    requestAnimationFrame(step);
  }

  // --- Site view: zoom from the globe into a Sentinel-2 view of the place ----
  const tileUrl =
    container.dataset.tileUrl || "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg";
  let siteView = null;
  let siteLoc = null;
  let siteToken = null;

  function mercator(lat, lon, z) {
    const n = 256 * Math.pow(2, z);
    const sin = Math.sin((lat * Math.PI) / 180);
    return [((lon + 180) / 360) * n, (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * n];
  }

  function niceScale(lat, z, maxPx) {
    const mpp = (156543.03392 * Math.cos((lat * Math.PI) / 180)) / Math.pow(2, z);
    const maxM = mpp * maxPx;
    const pow = Math.pow(10, Math.floor(Math.log10(maxM)));
    const m = [5, 2, 1].map((f) => f * pow).find((v) => v <= maxM) || pow;
    return { px: m / mpp, label: m >= 1000 ? `${m / 1000} km` : `${m} m` };
  }

  // Lower the zoom (max 3 levels) until every site sits comfortably inside the frame.
  function fittedView(loc, W, H) {
    const base = loc.view;
    const sites = loc.sites || [];
    for (let z = base.zoom; z >= base.zoom - 3; z--) {
      const [cx, cy] = mercator(base.lat, base.lon, z);
      const fits = sites.every((site) => {
        const [x, y] = mercator(site.lat, site.lon, z);
        const px = x - cx + W / 2;
        const py = y - cy + H / 2;
        return px > W * 0.1 && px < W * 0.9 && py > H * 0.2 && py < H * 0.72;
      });
      if (fits) return { lat: base.lat, lon: base.lon, zoom: z };
    }
    return { lat: base.lat, lon: base.lon, zoom: base.zoom - 3 };
  }

  function buildSiteView(loc) {
    const W = container.clientWidth;
    const H = container.clientHeight;
    const v = fittedView(loc, W, H);
    const wrap = document.createElement("div");
    wrap.className = "site-view";
    const layer = document.createElement("div");
    layer.className = "site-view-layer";
    wrap.appendChild(layer);

    const [cx, cy] = mercator(v.lat, v.lon, v.zoom);
    const left = cx - W / 2;
    const top = cy - H / 2;
    const n = Math.pow(2, v.zoom);
    for (let ty = Math.max(0, Math.floor(top / 256)); ty <= Math.min(n - 1, Math.floor((top + H) / 256)); ty++) {
      for (let tx = Math.floor(left / 256); tx <= Math.floor((left + W) / 256); tx++) {
        const img = document.createElement("img");
        img.className = "site-view-tile";
        img.alt = "";
        img.decoding = "async";
        img.src = tileUrl
          .replace("{z}", v.zoom)
          .replace("{y}", ty)
          .replace("{x}", ((tx % n) + n) % n);
        img.style.left = `${tx * 256 - left}px`;
        img.style.top = `${ty * 256 - top}px`;
        layer.appendChild(img);
      }
    }

    (loc.sites || []).forEach((site, i) => {
      const [x, y] = mercator(site.lat, site.lon, v.zoom);
      const m = document.createElement("div");
      m.className = "site-view-marker";
      const placeClass = { top: "is-top", bottom: "is-bottom", left: "is-left", right: "is-right" }[site.place];
      if (placeClass) m.classList.add(placeClass);
      else if (x - left > W * 0.62) m.classList.add("is-left");
      m.style.left = `${x - left}px`;
      m.style.top = `${y - top}px`;
      m.style.animationDelay = `${0.35 + i * 0.15}s`;
      const dot = document.createElement("span");
      dot.className = "site-view-dot";
      const label = document.createElement("span");
      label.className = "site-view-label";
      const name = document.createElement("strong");
      name.textContent = site.name;
      label.appendChild(name);
      if (site.note) {
        const note = document.createElement("span");
        note.textContent = site.note;
        label.appendChild(note);
      }
      m.appendChild(dot);
      m.appendChild(label);
      layer.appendChild(m);
    });

    const head = document.createElement("div");
    head.className = "site-view-head";
    const back = document.createElement("button");
    back.type = "button";
    back.className = "site-view-back";
    back.textContent = "← Globe";
    back.addEventListener("click", () => exitSite(true));
    const title = document.createElement("span");
    title.className = "site-view-title";
    title.textContent = loc.short || loc.name;
    head.appendChild(back);
    head.appendChild(title);
    wrap.appendChild(head);

    const scale = niceScale(v.lat, v.zoom, W * 0.22);
    const bar = document.createElement("div");
    bar.className = "site-view-scale";
    bar.innerHTML = `<span style="width:${scale.px.toFixed(0)}px"></span>${scale.label}`;
    wrap.appendChild(bar);

    const attr = document.createElement("div");
    attr.className = "site-view-attribution";
    attr.innerHTML =
      '<a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> by ' +
      '<a href="https://eox.at" target="_blank" rel="noopener">EOX IT Services GmbH</a> ' +
      "(Contains modified Copernicus Sentinel data 2024)";
    wrap.appendChild(attr);
    return wrap;
  }

  function exitSite(userAction) {
    siteToken = null;
    if (siteView) {
      const old = siteView;
      old.classList.remove("is-visible");
      setTimeout(() => old.remove(), userAction ? 450 : 0);
    }
    siteView = null;
    siteLoc = null;
    container.classList.remove("is-site", "is-zooming");
    projection.scale(radius);
    render();
  }

  function enterSite(loc) {
    if (!loc.view) return;
    const token = {};
    siteToken = token;
    siteView = buildSiteView(loc);
    siteLoc = loc;
    container.appendChild(siteView);
    container.classList.add("is-zooming");
    const reveal = () => {
      if (siteToken !== token) return;
      siteView.classList.add("is-visible");
      container.classList.add("is-site");
    };
    if (reduceMotion) {
      reveal();
      return;
    }
    const duration = 1000;
    const start = performance.now();
    let revealed = false;
    const step = (now) => {
      if (siteToken !== token) return;
      const t = Math.min(1, (now - start) / duration);
      const e = t * t * t;
      projection.scale(radius * (1 + e * 7));
      render();
      if (!revealed && t > 0.55) {
        revealed = true;
        reveal();
      }
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  if (mode !== "hero") {
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (siteLoc) {
          const loc = siteLoc;
          if (siteView) siteView.remove();
          siteView = buildSiteView(loc);
          siteLoc = loc;
          container.appendChild(siteView);
          siteView.classList.add("is-visible");
        }
      }, 200);
    });
  }

  // --- Fieldwork page: details panel + location tabs -------------------------
  const root = container.closest("[data-fieldwork]");
  function select(id, userAction) {
    const loc = locations.find((l) => l.id === id);
    if (!loc) return;
    selectedId = id;
    autoRotate = false;
    if (siteView) exitSite(false);
    flyTo(loc, !userAction, () => {
      if (selectedId !== id) return;
      setTimeout(() => {
        if (selectedId === id && !siteView) enterSite(loc);
      }, userAction ? 150 : 900);
    });
    if (root) {
      root.querySelectorAll("[data-location-tab]").forEach((tab) => {
        const on = tab.dataset.locationTab === id;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", String(on));
      });
      root.querySelectorAll("[data-location-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.locationPanel !== id;
      });
      if (userAction && history.replaceState) history.replaceState(null, "", `#${id}`);
    }
    render();
  }

  if (root) {
    root.querySelectorAll("[data-location-tab]").forEach((tab) => {
      tab.addEventListener("click", () => select(tab.dataset.locationTab, true));
    });
    const fromHash = window.location.hash.replace("#", "");
    const initial = locations.find((l) => l.id === fromHash) ? fromHash : locations[0] && locations[0].id;
    if (initial) select(initial, false);
  }

  container.appendChild(svg);
  render();
  loadLand(landUrl).then((data) => {
    if (data) {
      landData = data;
      render();
    }
    container.classList.add("is-ready");
  });
  requestAnimationFrame(tick);
}

function init() {
  document.querySelectorAll("[data-earth-globe]").forEach(createGlobe);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
