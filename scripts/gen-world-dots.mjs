// Builds src/content/world-dots.json for the homepage visitor map.
// Land is a grid of dots (no borders drawn); each country gets one anchor point for its bubble.
// Run in a scratch folder: npm i d3-geo topojson-client world-atlas i18n-iso-countries && node gen.mjs <out.json>
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { geoEqualEarth, geoContains, geoCentroid, geoArea } from "d3-geo";
import { feature } from "topojson-client";
import iso from "i18n-iso-countries";
const require = createRequire(import.meta.url);
const land = require("world-atlas/land-110m.json");
const countries = require("world-atlas/countries-110m.json");

const W = 720, H = 350, STEP = 7;
const landF = feature(land, land.objects.land);
const proj = geoEqualEarth().fitExtent([[4, 4], [W - 4, H - 4]], { type: "Sphere" });
const r1 = (v) => Math.round(v * 10) / 10;

const dots = [];
for (let y = STEP / 2; y < H; y += STEP) {
  for (let x = STEP / 2; x < W; x += STEP) {
    const ll = proj.invert([x, y]);
    if (!ll || Math.abs(ll[1]) > 90 || ll[1] < -60) continue; // skip Antarctica
    const back = proj(ll);
    if (Math.abs(back[0] - x) > 0.5 || Math.abs(back[1] - y) > 0.5) continue; // outside the sphere
    if (geoContains(landF, ll)) dots.push([r1(x), r1(y)]);
  }
}

// Anchor: centroid of the country's largest polygon, so Alaska or French Guiana do not pull it off.
const points = {};
for (const f of feature(countries, countries.objects.countries).features) {
  const a2 = iso.numericToAlpha2(f.id);
  if (!a2) continue;
  let g = f.geometry;
  if (g.type === "MultiPolygon") {
    let best = null, bestA = -1;
    for (const c of g.coordinates) {
      const a = geoArea({ type: "Polygon", coordinates: c });
      if (a > bestA) { bestA = a; best = c; }
    }
    g = { type: "Polygon", coordinates: best };
  }
  const p = proj(geoCentroid(g));
  points[a2] = [r1(p[0]), r1(p[1])];
}
// Places too small for the 110m map, by [lon, lat].
const extra = { SG: [103.8, 1.35], HK: [114.17, 22.3], MO: [113.55, 22.17], MT: [14.4, 35.9], BH: [50.55, 26.07],
  MU: [57.55, -20.3], MV: [73.5, 4.2], LI: [9.55, 47.15], MC: [7.42, 43.74], AD: [1.52, 42.5], SM: [12.45, 43.94],
  BB: [-59.55, 13.15], SC: [55.45, -4.62], KM: [43.3, -11.7], CV: [-23.6, 15.1], WS: [-172.1, -13.8], TO: [-175.2, -21.2],
  GU: [144.75, 13.45], RE: [55.5, -21.1], GP: [-61.55, 16.25], MQ: [-61.0, 14.65], JE: [-2.13, 49.21], IM: [-4.5, 54.2],
  GI: [-5.35, 36.14], BM: [-64.75, 32.3], KY: [-81.25, 19.3], AW: [-69.97, 12.52], CW: [-68.99, 12.17] };
for (const [k, ll] of Object.entries(extra)) if (!points[k]) { const p = proj(ll); points[k] = [r1(p[0]), r1(p[1])]; }

writeFileSync(process.argv[2], JSON.stringify({ width: W, height: H, step: STEP, dots, points }));
console.log(dots.length, "dots", Object.keys(points).length, "points", points.CN, points.US, points.HK, points.TW);
