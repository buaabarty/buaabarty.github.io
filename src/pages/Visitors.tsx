import { useEffect, useState } from "react";
import { useLang, useT } from "@/i18n";

// Written by scripts/fetch-visitors.mjs on every deploy: page views per country since `from`.
type Data = { updated: string; from: string; total: number; countries: { code: string; count: number }[] };

// Built by scripts/gen-world-map.mjs: one SVG path per country or region, plus a point for its circle.
type World = { width: number; height: number; shapes: Record<string, string>; other: string; points: Record<string, [number, number]> };
// Steps of the shading. A log scale, so one busy country does not flatten the rest.
const LEVELS = 6;
const TOP = 9;

const special: Record<string, { en: string; zh: string }> = {
  HK: { en: "Hong Kong, China", zh: "中国香港" },
  MO: { en: "Macao, China", zh: "中国澳门" },
  TW: { en: "Taiwan, China", zh: "中国台湾" },
};

/** World map of visitors: countries shaded by page views, with a circle sized by the same count. */
export function Visitors() {
  const t = useT();
  const { lang } = useLang();
  const [data, setData] = useState<Data | null>(null);
  const [world, setWorld] = useState<World | null>(null);

  useEffect(() => {
    const get = (url: string) => fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    get("/data/visitors.json").then(setData);
    get("/data/world-map.json").then(setWorld);
  }, []);

  if (!data || !world) return null;
  const points = world.points;

  const names = new Intl.DisplayNames(lang === "zh" ? "zh-CN" : "en", { type: "region" });
  const name = (code: string) => {
    if (special[code]) return t(special[code]);
    try { return names.of(code) ?? code; } catch { return code; }
  };
  const num = (n: number) => n.toLocaleString(lang === "zh" ? "zh-CN" : "en-US");
  const max = Math.max(1, ...data.countries.map((c) => c.count));
  const count = Object.fromEntries(data.countries.map((c) => [c.code, c.count]));
  const level = (n: number) => Math.min(LEVELS - 1, Math.floor((Math.log(n + 1) / Math.log(max + 1)) * LEVELS));
  const label = (code: string) => `${name(code)}: ${num(count[code] ?? 0)}`;
  // Area follows the count. Big circles are drawn first so small ones stay on top.
  const marks = data.countries.filter((c) => points[c.code]).map((c) => ({ ...c, r: 2 + 11 * Math.sqrt(c.count / max) }));
  const since = new Date(data.from + "T00:00:00Z").toLocaleDateString(lang === "zh" ? "zh-CN" : "en-US", { year: "numeric", month: "short", timeZone: "UTC" });
  const updated = new Date(data.updated).toLocaleDateString(lang === "zh" ? "zh-CN" : "en-US", { year: "numeric", month: "short", day: "numeric" });

  return (
    <section aria-labelledby="visitors">
      <h2 id="visitors">{t({ en: "Visitors", zh: "访客" })}</h2>
      <p className="visitors-summary">
        {t({
          en: `${num(data.total)} page views from ${data.countries.length} countries and regions since ${since}.`,
          zh: `${since}以来，共有来自 ${data.countries.length} 个国家和地区的 ${num(data.total)} 次访问。`,
        })}
      </p>
      <svg className="visitors-map" viewBox={`0 0 ${world.width} ${world.height}`} role="img" aria-label={t({ en: "World map of visitors by country", zh: "各国家和地区访客分布图" })}>
        <path className="visitors-land" d={world.other} />
        {Object.entries(world.shapes).map(([code, d]) => (
          <path key={code} d={d} className={count[code] ? `visitors-land lv-${level(count[code])}` : "visitors-land"}>
            <title>{label(code)}</title>
          </path>
        ))}
        <g className="visitors-marks">
          {marks.map((c) => (
            <circle key={c.code} cx={points[c.code][0]} cy={points[c.code][1]} r={c.r}>
              <title>{label(c.code)}</title>
            </circle>
          ))}
        </g>
      </svg>
      <p className="visitors-legend" aria-hidden="true">
        <span>{t({ en: "Fewer", zh: "少" })}</span>
        {Array.from({ length: LEVELS }, (_, i) => <i key={i} className={`lv-${i}`} />)}
        <span>{t({ en: "More", zh: "多" })}</span>
      </p>
      <ol className="visitors-top">
        {data.countries.slice(0, TOP).map((c) => (
          <li key={c.code}>
            <span>{name(c.code)}</span>
            <span className="visitors-count">{num(c.count)}</span>
          </li>
        ))}
      </ol>
      <p className="visitors-note">{t({ en: `Updated ${updated}.`, zh: `更新于 ${updated}。` })}</p>
    </section>
  );
}
