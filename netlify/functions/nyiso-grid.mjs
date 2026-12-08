// Live "New York grid today" data for the Microgrids page.
// Reads NYISO's public CSV files (no account needed), summarizes them,
// and returns small JSON. Netlify's CDN caches the answer for 5 minutes.
//   GET /api/nyiso-grid

const BASE = 'http://mis.nyiso.com/public/csv';
const TZ = 'America/New_York';

function etParts(d) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(d).map((x) => [x.type, x.value]),
  );
  return { ds: p.year + p.month + p.day, mins: +p.hour * 60 + +p.minute };
}

async function csv(path) {
  const r = await fetch(`${BASE}/${path}`, { headers: { 'User-Agent': 'nrg-concepts.com grid panel' } });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  const rows = (await r.text()).trim().split(/\r?\n/).map((l) => l.split(',').map((x) => x.replace(/^"|"$/g, '')));
  return { head: rows[0], rows: rows.slice(1).filter((x) => x.length > 2) };
}

// "12/08/2026 14:55:00" -> minutes after midnight
const minsOf = (ts) => { const [h, m] = ts.split(' ')[1].split(':'); return +h * 60 + +m; };
const label = (mins) => {
  const h = Math.floor(mins / 60), m = mins % 60, ap = h < 12 ? 'AM' : 'PM', x = h % 12 || 12;
  return m ? `${x}:${String(m).padStart(2, '0')} ${ap}` : `${x} ${ap}`;
};
const hourlyAvg = (pts) => { // pts: [mins, value]
  const H = {};
  pts.forEach(([m, v]) => { const h = Math.floor(m / 60); (H[h] = H[h] || []).push(v); });
  return Object.keys(H).map((h) => [+h, H[h].reduce((a, b) => a + b, 0) / H[h].length]);
};

async function build(ds, nowMins) {
  // Fuel mix: latest 5-minute interval
  const fm = await csv(`rtfuelmix/${ds}rtfuelmix.csv`);
  if (!fm.rows.length) throw new Error('fuel mix empty');
  const lastTs = fm.rows[fm.rows.length - 1][0];
  const fuel = fm.rows.filter((x) => x[0] === lastTs).map((x) => [x[2], Math.round(+x[3])]).sort((a, b) => b[1] - a[1]);

  // Actual load: sum of zones per 5-minute stamp
  const pal = await csv(`pal/${ds}pal.csv`);
  const T = {};
  pal.rows.forEach((x) => { const v = +x[4]; if (isFinite(v)) T[x[0]] = (T[x[0]] || 0) + v; });
  const stamps = Object.keys(T).filter((t) => minsOf(t) <= nowMins);
  const loadPts = stamps.map((t) => [minsOf(t), T[t]]);
  const lastLoad = loadPts[loadPts.length - 1];

  // Forecast for today, NYISO total column
  const lf = await csv(`isolf/${ds}isolf.csv`);
  const ni = lf.head.indexOf('NYISO');
  const day = ds.slice(4, 6) + '/' + ds.slice(6, 8) + '/' + ds.slice(0, 4);
  const fc = lf.rows.filter((x) => x[0].startsWith(day)).map((x) => [+x[0].split(' ')[1].split(':')[0], Math.round(+x[ni])]);

  // NYC real-time price: only intervals that have already happened
  const rt = await csv(`realtime/${ds}realtime_zone.csv`);
  const nyc = rt.rows.filter((x) => x[1] === 'N.Y.C.' && minsOf(x[0]) <= nowMins).map((x) => [minsOf(x[0]), +x[3]]);
  const lastPrice = nyc[nyc.length - 1];

  return {
    live: true,
    date: day,
    asof: label(minsOf(lastTs)),
    fm: fuel,
    load: hourlyAvg(loadPts).map(([h, v]) => [h, Math.round(v)]),
    loadNow: lastLoad ? [label(lastLoad[0]), Math.round(lastLoad[1])] : null,
    fc,
    nyc: hourlyAvg(nyc).map(([h, v]) => [h, Math.round(v * 100) / 100]),
    nycNow: lastPrice ? [label(lastPrice[0]), Math.round(lastPrice[1] * 100) / 100] : null,
  };
}

export default async () => {
  const now = new Date();
  let { ds, mins } = etParts(now);
  let data;
  try {
    data = await build(ds, mins);
  } catch (e) {
    // Just after midnight today's files can be empty: fall back to yesterday, whole day.
    try {
      ({ ds } = etParts(new Date(now.getTime() - 24 * 3600 * 1000)));
      data = await build(ds, 24 * 60);
    } catch (e2) {
      return new Response(JSON.stringify({ live: false, error: String(e2.message || e2) }), {
        status: 502, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
      });
    }
  }
  return new Response(JSON.stringify(data), {
    headers: {
      'content-type': 'application/json',
      'cache-control': 'public, max-age=60',
      'netlify-cdn-cache-control': 'public, max-age=300, stale-while-revalidate=600',
    },
  });
};

export const config = { path: '/api/nyiso-grid' };
