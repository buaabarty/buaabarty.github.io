// Builds src/content/world-map.json for the homepage visitor map.
// Land is one filled outline from Natural Earth (public domain) with no country borders;
// each country gets one anchor point for its circle.
// Run in a scratch folder: npm i d3-geo topojson-client world-atlas i18n-iso-countries && node gen.mjs <out.json>
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { geoNaturalEarth1, geoPath, geoCentroid, geoArea } from "d3-geo";
import { feature } from "topojson-client";
import iso from "i18n-iso-countries";
const require = createRequire(import.meta.url);
const land = require("world-atlas/land-50m.json");
const countries = require("world-atlas/countries-110m.json");

const W = 720;
const landF = feature(land, land.objects.land);
// Drop Antarctica and specks too small to see at this size.
const polys = (landF.features ?? [landF]).flatMap((f) => f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [f.geometry.coordinates]);
const kept = polys.filter((c) => {
  const g = { type: "Polygon", coordinates: c };
  return geoCentroid(g)[1] > -60 && geoArea(g) > 2e-5;
});
const shape = { type: "MultiPolygon", coordinates: kept };
const proj = geoNaturalEarth1().fitWidth(W - 8, shape);
const [[x0, y0], [x1, y1]] = geoPath(proj).bounds(shape);
proj.translate([proj.translate()[0] - x0 + 4, proj.translate()[1] - y0 + 4]);
const H = Math.ceil(y1 - y0 + 8);
const r1 = (v) => Math.round(v * 10) / 10;
// d3 draws the outline, cutting it cleanly at the antimeridian. Then keep only points at least
// MIN px apart and drop specks, so the path stays small.
const MIN = 0.7;
const ringArea = (r) => Math.abs(r.reduce((a, p, i) => a + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0)) / 2;
let d = "";
for (const sub of geoPath(proj)(shape).split("M").filter(Boolean)) {
  const pts = sub.replace(/Z$/, "").split("L").map((t) => t.split(",").map(Number));
  const out = [];
  for (const p of pts) {
    const q = out[out.length - 1];
    if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) >= MIN) out.push(p);
  }
  if (out.length < 4 || ringArea(out) < 0.6) continue;
  d += "M" + out.map((p) => r1(p[0]) + "," + r1(p[1])).join("L") + "Z";
}

const points = {};
for (const f of feature(countries, countries.objects.countries).features) {
  const a2 = iso.numericToAlpha2(f.id);
  if (!a2) continue;
  let g = f.geometry;
  if (g.type === "MultiPolygon") {
    let best = null, bestA = -1;
    for (const c of g.coordinates) { const a = geoArea({ type: "Polygon", coordinates: c }); if (a > bestA) { bestA = a; best = c; } }
    g = { type: "Polygon", coordinates: best };
  }
  const p = proj(geoCentroid(g));
  points[a2] = [r1(p[0]), r1(p[1])];
}
const extra = { SG: [103.8, 1.35], HK: [114.17, 22.3], MO: [113.55, 22.17], MT: [14.4, 35.9], BH: [50.55, 26.07],
  MU: [57.55, -20.3], MV: [73.5, 4.2], LI: [9.55, 47.15], MC: [7.42, 43.74], AD: [1.52, 42.5], SM: [12.45, 43.94],
  BB: [-59.55, 13.15], SC: [55.45, -4.62], KM: [43.3, -11.7], CV: [-23.6, 15.1], WS: [-172.1, -13.8], TO: [-175.2, -21.2],
  GU: [144.75, 13.45], RE: [55.5, -21.1], GP: [-61.55, 16.25], MQ: [-61.0, 14.65], JE: [-2.13, 49.21], IM: [-4.5, 54.2],
  GI: [-5.35, 36.14], BM: [-64.75, 32.3], KY: [-81.25, 19.3], AW: [-69.97, 12.52], CW: [-68.99, 12.17] };
for (const [k, ll] of Object.entries(extra)) if (!points[k]) { const p = proj(ll); points[k] = [r1(p[0]), r1(p[1])]; }

writeFileSync(process.argv[2], JSON.stringify({ width: W, height: H, land: d, points }));
console.log(W, H, "path", d.length, "polys", kept.length, "of", polys.length, points.CN, points.US);
