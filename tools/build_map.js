// Builds js/map-texas.js (run: npm i us-atlas@3 world-atlas@2 topojson-client d3-geo, download Natural Earth's
// ne_10m_rivers_lake_centerlines.geojson here as rivers10.json, then node build_map.js ../js/map-texas.js) for Legendary Kombat from public-domain data:
// US states: us-atlas states-10m (US Census Bureau cartographic boundaries); Mexico: world-atlas countries-10m and
// rivers: ne_10m_rivers_lake_centerlines (both Natural Earth). Albers equal-area conic, parallels 29.5 and 45.5.
const topo = require('topojson-client'), d3 = require('d3-geo');
const us = require('us-atlas/states-10m.json'), world = require('world-atlas/countries-10m.json'), riv = require('./rivers10.json');
const H = 200;                                   // the map body is 200 units tall; the game scales it
const proj = d3.geoAlbers().parallels([29.5, 45.5]).rotate([94, 0]).center([0, 31.6]);
const ext = { type: 'Polygon', coordinates: [[[-107.2, 25.2], [-80.4, 25.2], [-80.4, 38.6], [-107.2, 38.6], [-107.2, 25.2]]] };
proj.fitExtent([[0, 0], [10000, H]], { type: 'MultiPoint', coordinates: [[-107.2, 25.2], [-80.4, 25.2], [-80.4, 38.6], [-107.2, 38.6], [-93.8, 38.6], [-93.8, 25.2]] });
const b = d3.geoPath(proj).bounds({ type: 'MultiPoint', coordinates: [[-106.5, 25.2], [-81.2, 25.2], [-81.2, 38.6], [-106.5, 38.6], [-93.8, 38.6], [-93.8, 25.2]] });
const ox = b[0][0], oy = b[0][1], WID = b[1][0] - b[0][0], HGT = b[1][1] - b[0][1];
const P = c => { const p = proj(c); return [+(p[0] - ox).toFixed(1), +(p[1] - oy).toFixed(1)]; };
function dp(pts, tol) {
  if (pts.length < 3) return pts; const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const st = [[0, pts.length - 1]];
  while (st.length) { const [a, z] = st.pop(); let mx = 0, mi = -1; const [x1, y1] = pts[a], [x2, y2] = pts[z], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    for (let i = a + 1; i < z; i++) { const dd = Math.abs((pts[i][0] - x1) * dy - (pts[i][1] - y1) * dx) / L; if (dd > mx) { mx = dd; mi = i; } }
    if (mx > tol) { keep[mi] = 1; st.push([a, mi], [mi, z]); } }
  return pts.filter((_, i) => keep[i]);
}
const inBox = p => p[0] > -60 && p[0] < WID + 60 && p[1] > -60 && p[1] < HGT + 60;
const TOL = 0.25;
const line = cs => { const p = dp(cs.map(P), TOL); return p.flat(); };
const lines = geom => { const L = geom.type === 'MultiLineString' ? geom.coordinates : geom.type === 'LineString' ? [geom.coordinates] : geom.type === 'Polygon' ? geom.coordinates : geom.coordinates.flat(); return L.filter(l => l.map(P).some(inBox)).map(line).filter(l => l.length >= 4); };
const st = topo.feature(us, us.objects.states).features, byName = n => st.find(f => f.properties.name === n);
const SKIP = new Set(['Alaska', 'Hawaii', 'Puerto Rico', 'Guam', 'American Samoa', 'Commonwealth of the Northern Mariana Islands', 'United States Virgin Islands']);
const lower = st.filter(f => !SKIP.has(f.properties.name));
const usLand = topo.merge(us, us.objects.states.geometries.filter(g => !SKIP.has(g.properties.name)));
const mex = topo.feature(world, world.objects.countries).features.find(f => f.properties.name === 'Mexico');
const out = {
  w: +WID.toFixed(1), h: +HGT.toFixed(1),
  land: [...lines(usLand), ...lines(mex.geometry)],
  borders: lines(topo.mesh(us, us.objects.states, (a, c) => a !== c && !SKIP.has(a.properties.name))),
  tn: lines(byName('Tennessee').geometry), tx: lines(byName('Texas').geometry),
  rivers: {}, grat: [], labels: {}
};
const R = { Mississippi: 1, Ohio: 1, Tennessee: 1, Cumberland: 1, Arkansas: 1, Red: 1, 'Prairie Dog Town Fork Red': 1, 'Rio Grande': 1, Pecos: 1, Brazos: 1, 'Double Mountain Fork Brazos': 1, Sabine: 1, Canadian: 1 };
for (const f of riv.features) { const n = f.properties.name; if (R[n] && f.geometry) (out.rivers[n] = out.rivers[n] || []).push(...lines(f.geometry)); }
for (let lat = 25; lat <= 40; lat += 5) { const cs = []; for (let lon = -110; lon <= -78; lon += 0.5) cs.push([lon, lat]); out.grat.push({ lat, l: line(cs) }); }
for (let lon = -105; lon <= -80; lon += 5) { const cs = []; for (let lat = 24; lat <= 40; lat += 0.5) cs.push([lon, lat]); out.grat.push({ lon, l: line(cs) }); }
const L = { TEXAS: [-100.2, 30.9], TENNESSEE: [-85.9, 35.8], ARKANSAS: [-92.4, 34.8], LOUISIANA: [-92.4, 31.0], MISSISSIPPI: [-89.7, 32.7], ALABAMA: [-86.8, 32.7], KENTUCKY: [-85.3, 37.5], MISSOURI: [-92.5, 37.9], OKLAHOMA: [-97.5, 35.5], 'NEW MEXICO': [-105.6, 34.3], GEORGIA: [-83.4, 32.7], MEXICO: [-104.6, 29.3], 'GULF OF MEXICO': [-89.6, 27.7],
  'RED R.': [-96.6, 34.05], 'RIO GRANDE': [-101.5, 29.55], 'MISSISSIPPI R.': [-91.2, 33.5], NASHVILLE: [-86.78, 36.16], MEMPHIS: [-90.05, 35.15] };
out.home = P([-88.9, 35.95]); out.splat = P([-97.4, 32.4]);
out.mi = +(Math.hypot(...[0, 1].map(i => P([-94, 32])[i] - P([-94, 31])[i])) / 69.1).toFixed(4);
for (const k in L) out.labels[k] = P(L[k]);
out.rose = P([-83.0, 27.3]);
require('fs').writeFileSync(process.argv[2], `// Map data for Davy Crockett's GO TO TEXAS (built by tools/build_map.js, do not edit by hand).\n// Sources, all public domain: US Census Bureau cartographic boundary states (via us-atlas 3), Natural Earth 1:10m\n// Mexico (via world-atlas 2) and 1:10m rivers. Albers equal-area conic, standard parallels 29.5 and 45.5, central meridian 94 W.\nwindow.LK_MAP_TX = ${JSON.stringify(out)};\n`);
console.log(WID.toFixed(1), HGT.toFixed(1), require('fs').statSync(process.argv[2]).size);
