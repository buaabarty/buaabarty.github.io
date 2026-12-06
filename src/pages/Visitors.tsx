import { useEffect, useState } from "react";
import world from "@/content/world-dots.json";
import { useLang, useT } from "@/i18n";

// Written by scripts/fetch-visitors.mjs on every deploy: page views per country since `from`.
type Data = { updated: string; from: string; total: number; countries: { code: string; count: number }[] };

const points = world.points as unknown as Record<string, [number, number]>;
const TOP = 9;

const special: Record<string, { en: string; zh: string }> = {
  HK: { en: "Hong Kong, China", zh: "中国香港" },
  MO: { en: "Macao, China", zh: "中国澳门" },
  TW: { en: "Taiwan, China", zh: "中国台湾" },
};

/** World map of visitors: land as a grid of dots, one circle per country sized by page views. */
export function Visitors() {
  const t = useT();
  const { lang } = useLang();
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    fetch("/data/visitors.json")
      .then((r) => (r.ok ? r.json() : null))
      .then(setData)
      .catch(() => {});
  }, []);

  if (!data) return null;

  const names = new Intl.DisplayNames(lang === "zh" ? "zh-CN" : "en", { type: "region" });
  const name = (code: string) => {
    if (special[code]) return t(special[code]);
    try { return names.of(code) ?? code; } catch { return code; }
  };
  const num = (n: number) => n.toLocaleString(lang === "zh" ? "zh-CN" : "en-US");
  const max = Math.max(1, ...data.countries.map((c) => c.count));
  // Area follows the count. Draw big circles first so small ones stay on top.
  const marks = data.countries.filter((c) => points[c.code]).map((c) => ({ ...c, r: 2.5 + 15 * Math.sqrt(c.count / max) }));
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
        <g className="visitors-land">
          {(world.dots as number[][]).map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r={1.3} />)}
        </g>
        <g className="visitors-marks">
          {marks.map((c) => (
            <circle key={c.code} cx={points[c.code][0]} cy={points[c.code][1]} r={c.r}>
              <title>{`${name(c.code)}: ${num(c.count)}`}</title>
            </circle>
          ))}
        </g>
      </svg>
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
