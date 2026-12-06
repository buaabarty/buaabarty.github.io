// Builds public/data/world-map.json for the homepage visitor map: one SVG path per country or
// region and one anchor point for its circle.
//
// Source: Natural Earth 10m "admin 0 countries", China point-of-view edition (public domain):
//   https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries_chn.geojson
// Run in a scratch folder: npm i d3-geo && node gen-world-map.mjs <that file> <out.json>
import { readFileSync, writeFileSync } from "node:fs";
import { geoNaturalEarth1, geoPath, geoCentroid, geoArea } from "d3-geo";

const [src, out] = process.argv.slice(2);
const W = 720, MIN = 1, MIN_AREA = 0.6;
const r1 = (v) => Math.round(v * 10) / 10;

// d3 wants exterior rings clockwise. A polygon wound the other way covers the rest of the globe.
const rewind = (coords) => (geoArea({ type: "Polygon", coordinates: coords }) > 2 * Math.PI ? coords.map((r) => r.slice().reverse()) : coords);
const feats = JSON.parse(readFileSync(src, "utf8")).features
  .filter((f) => f.properties.ADM0_A3 !== "ATA")
  .map((f) => {
    const polys = (f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [f.geometry.coordinates]).map(rewind);
    const code = /^[A-Z]{2}$/.test(f.properties.ISO_A2_EH) ? f.properties.ISO_A2_EH : null;
    return { code, polys };
  });

const all = { type: "MultiPolygon", coordinates: feats.flatMap((f) => f.polys) };
const proj = geoNaturalEarth1().fitWidth(W - 8, all);
const [[x0, y0], [, y1]] = geoPath(proj).bounds(all);
proj.translate([proj.translate()[0] - x0 + 4, proj.translate()[1] - y0 + 4]);
const H = Math.ceil(y1 - y0 + 8);
const path = geoPath(proj);

// Keep only points at least MIN px apart and drop specks, so the file stays small.
const ringArea = (r) => Math.abs(r.reduce((a, p, i) => a + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0)) / 2;
function thin(d) {
  let res = "";
  for (const sub of (d ?? "").split("M").filter(Boolean)) {
    const pts = sub.replace(/Z$/, "").split("L").map((t) => t.split(",").map(Number));
    const keep = [];
    for (const p of pts) {
      const q = keep[keep.length - 1];
      if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) >= MIN) keep.push(p);
    }
    if (keep.length < 3 || ringArea(keep) < MIN_AREA) continue;
    res += "M" + keep.map((p) => r1(p[0]) + "," + r1(p[1])).join("L") + "Z";
  }
  return res;
}

const shapes = {}, points = {}, best = {};
let other = "";
for (const f of feats) {
  const d = thin(path({ type: "MultiPolygon", coordinates: f.polys }));
  if (!f.code) { other += d; continue; }
  shapes[f.code] = (shapes[f.code] ?? "") + d;
  // Anchor: centroid of the largest polygon, so Alaska or French Guiana do not pull it off.
  // Several features can share a code (Australia and its island territories), so the biggest polygon wins.
  for (const poly of f.polys) {
    const a = geoArea({ type: "Polygon", coordinates: poly });
    if (a <= (best[f.code] ?? 0)) continue;
    best[f.code] = a;
    const p = proj(geoCentroid({ type: "Polygon", coordinates: poly }));
    points[f.code] = [r1(p[0]), r1(p[1])];
  }
}
for (const k of Object.keys(shapes)) if (!shapes[k]) delete shapes[k];

writeFileSync(out, JSON.stringify({ width: W, height: H, shapes, other, points }));
const size = Object.values(shapes).reduce((a, d) => a + d.length, 0);
console.log(W, H, Object.keys(shapes).length, "shapes", Object.keys(points).length, "points", size, "chars", "TW" in shapes, points.CN, points.HK, points.SG);
