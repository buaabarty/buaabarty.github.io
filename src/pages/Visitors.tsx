import { useEffect, useState } from "react";
import { useLang, useT } from "@/i18n";

// Written by scripts/fetch-visitors.mjs on every deploy: a shading step per country, no counts.
type Data = { updated: string; from: string; steps: number; levels: Record<string, number>; recent?: string[] };
// Built by scripts/gen-world-map.mjs: one SVG path per country or region, plus a point for its dot.
type World = { width: number; height: number; shapes: Record<string, string>; other: string; points: Record<string, [number, number]> };

const special: Record<string, { en: string; zh: string }> = {
  HK: { en: "Hong Kong, China", zh: "中国香港" },
  MO: { en: "Macao, China", zh: "中国澳门" },
  TW: { en: "Taiwan, China", zh: "中国台湾" },
};

/** World map of visitors: countries shaded by how many visits came from them, and a dot on each
 *  country with a visitor in the hour before the last update. No numbers are shown. */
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

  if (!data?.levels || !world) return null;

  const locale = lang === "zh" ? "zh-CN" : "en-US";
  const names = new Intl.DisplayNames(locale, { type: "region" });
  const name = (code: string) => {
    if (special[code]) return t(special[code]);
    try { return names.of(code) ?? code; } catch { return code; }
  };
  const places = Object.keys(data.levels).length;
  const online = (data.recent ?? []).filter((c) => world.points[c]);
  const since = new Date(data.from + "T00:00:00Z").toLocaleDateString(locale, { year: "numeric", month: "short", timeZone: "UTC" });
  const updated = new Date(data.updated).toLocaleDateString(locale, { year: "numeric", month: "short", day: "numeric" });

  return (
    <section aria-labelledby="visitors">
      <h2 id="visitors">{t({ en: "Visitors", zh: "访客" })}</h2>
      <p className="visitors-summary">
        {t({
          en: `Visitors from ${places} countries and regions since ${since}.`,
          zh: `${since}以来，访客来自 ${places} 个国家和地区。`,
        })}
      </p>
      <svg className="visitors-map" viewBox={`0 0 ${world.width} ${world.height}`} role="img" aria-label={t({ en: "World map shaded by number of visitors", zh: "按访客多少着色的世界地图" })}>
        <path className="visitors-land" d={world.other} />
        {Object.entries(world.shapes).map(([code, d]) => (
          <path key={code} d={d} className={code in data.levels ? `visitors-land lv-${data.levels[code]}` : "visitors-land"}>
            <title>{name(code)}</title>
          </path>
        ))}
        <g className="visitors-online">
          {online.map((code) => (
            <circle key={code} cx={world.points[code][0]} cy={world.points[code][1]} r={4.5}>
              <title>{name(code)}</title>
            </circle>
          ))}
        </g>
      </svg>
      <p className="visitors-legend">
        <span>{t({ en: "Fewer", zh: "少" })}</span>
        {Array.from({ length: data.steps }, (_, i) => <i key={i} className={`lv-${i}`} />)}
        <span>{t({ en: "More", zh: "多" })}</span>
        <span className="visitors-key"><b />{t({ en: "Visitors in the last hour", zh: "最近一小时有访客" })}</span>
        <span className="visitors-note">{t({ en: `Updated ${updated}`, zh: `更新于 ${updated}` })}</span>
      </p>
    </section>
  );
}
