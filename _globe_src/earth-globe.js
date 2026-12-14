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

  const markers = locations.concat(sites).map((loc) => {
    const isSite = loc.kind === "site";
    const g = el(
      "g",
      {
        class: isSite ? "globe-marker globe-marker-site" : "globe-marker",
        tabindex: "0",
        role: "link",
        "aria-label": isSite ? `Study site: ${loc.name}` : `Fieldwork: ${loc.name}, ${loc.country}`,
      },
      markerLayer
    );
    if (isSite) {
      const diamond = el("g", { transform: "rotate(45)" }, g);
      el("rect", { x: -11, y: -11, width: 22, height: 22, class: "globe-marker-pulse" }, diamond);
      el("rect", { x: -6, y: -6, width: 12, height: 12, class: "globe-marker-dot" }, diamond);
    } else {
      el("circle", { r: 15, class: "globe-marker-pulse" }, g);
      el("circle", { r: 6.5, class: "globe-marker-dot" }, g);
    }
    const label = el("text", { class: "globe-marker-label", x: 12, y: -10 }, g);
    label.textContent = loc.short || loc.name;
    const activate = () => {
      if (isSite) {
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
      g.classList.toggle("is-selected", loc.id === selectedId);
    });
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
  function flyTo(loc, instant) {
    const target = [-loc.lon, -loc.lat * 0.6, 0];
    if (instant || reduceMotion) {
      rotation = target;
      render();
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
      else animating = null;
    };
    requestAnimationFrame(step);
  }

  // --- Fieldwork page: details panel + location tabs -------------------------
  const root = container.closest("[data-fieldwork]");
  function select(id, userAction) {
    const loc = locations.find((l) => l.id === id);
    if (!loc) return;
    selectedId = id;
    autoRotate = false;
    flyTo(loc, !userAction);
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
