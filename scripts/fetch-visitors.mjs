// Updates the homepage visitor counts from Cloudflare Web Analytics.
//
//   node scripts/fetch-visitors.mjs <state.json> <public.json>
//
// <state.json> is the running record kept on the `visitor-data` branch: a fixed baseline copied
// from MapMyVisitors when the site switched over, plus Cloudflare page views per UTC day and country.
// <public.json> is the small file the homepage reads. Needs CF_API_TOKEN and CF_ACCOUNT_ID.
// A failed query leaves the state as it was, so a Cloudflare outage never breaks a deploy.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const [statePath, publicPath] = process.argv.slice(2);
const HOST = "buaabarty.github.io";
// Days re-read on every run. Cloudflare keeps settling recent counts for a while.
const REFRESH_DAYS = 3;

// MapMyVisitors totals at the switch-over, read from its public page. Cloudflare counts start at `since`.
const BASELINE = {
  source: "MapMyVisitors",
  from: "2026-11-11",
  since: "2026-12-06T03:27:46Z",
  total: 392,
  countries: { US: 103, IR: 24, HK: 8, CA: 8, AU: 5, UA: 5, SG: 3, DE: 3, TR: 2, IE: 2, CH: 1, IT: 1 },
};

const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, "utf8")) : { days: {} };
state.baseline = BASELINE;
state.days ??= {};

async function query() {
  const { CF_API_TOKEN: token, CF_ACCOUNT_ID: account } = process.env;
  if (!token || !account) throw new Error("CF_API_TOKEN or CF_ACCOUNT_ID is not set");
  const now = new Date();
  const start = new Date(Math.max(Date.parse(BASELINE.since), Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - REFRESH_DAYS + 1)));
  const body = {
    query: `query ($account: String!, $filter: AccountRumPageloadEventsAdaptiveGroupsFilter_InputObject!) {
      viewer { accounts(filter: { accountTag: $account }) {
        rumPageloadEventsAdaptiveGroups(limit: 5000, filter: $filter) { count dimensions { date countryName } }
      } }
    }`,
    variables: { account, filter: { datetime_geq: start.toISOString(), datetime_leq: now.toISOString(), requestHost: HOST, bot: 0 } },
  };
  const res = await fetch("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok || json.errors?.length) throw new Error(`Cloudflare query failed (${res.status}): ${JSON.stringify(json.errors ?? json).slice(0, 400)}`);
  const rows = json.data.viewer.accounts[0]?.rumPageloadEventsAdaptiveGroups ?? [];
  // Replace every day in the queried window, including days that now have no rows.
  for (let t = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate()); t <= now.getTime(); t += 86400000) {
    state.days[new Date(t).toISOString().slice(0, 10)] = {};
  }
  for (const r of rows) {
    const day = (state.days[r.dimensions.date] ??= {});
    const code = /^[A-Z]{2}$/.test(r.dimensions.countryName) ? r.dimensions.countryName : "??";
    day[code] = (day[code] ?? 0) + r.count;
  }
  state.updated = now.toISOString();
  console.log(`Cloudflare: ${rows.length} rows since ${start.toISOString()}`);
}

try {
  await query();
} catch (e) {
  console.warn(`::warning::Visitor counts not refreshed: ${e.message}`);
}

// Totals: baseline plus every recorded day. Codes that are not a place (unknown, Tor) count toward the total only.
const counts = { ...BASELINE.countries };
let total = BASELINE.total;
for (const day of Object.values(state.days)) {
  for (const [code, n] of Object.entries(day)) {
    total += n;
    if (code !== "??" && code !== "XX" && code !== "T1") counts[code] = (counts[code] ?? 0) + n;
  }
}
const countries = Object.entries(counts).map(([code, count]) => ({ code, count })).sort((a, b) => b.count - a.count || a.code.localeCompare(b.code));

writeFileSync(statePath, JSON.stringify(state, null, 1) + "\n");
writeFileSync(publicPath, JSON.stringify({ updated: state.updated ?? BASELINE.since, from: BASELINE.from, total, countries }) + "\n");
console.log(`total ${total}, ${countries.length} countries, top: ${countries.slice(0, 5).map((c) => `${c.code} ${c.count}`).join(", ")}`);
