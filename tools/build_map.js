// Builds js/map-texas.js (run: npm i us-atlas@3 world-atlas@2 topojson-client d3-geo polygon-clipping@0.15, download Natural Earth's
// ne_10m_rivers_lake_centerlines.geojson here as rivers10.json, then node build_map.js ../js/map-texas.js) for Legendary Kombat from public-domain data:
// US states: us-atlas states-10m (US Census Bureau cartographic boundaries); Mexico: world-atlas countries-10m and
// rivers: ne_10m_rivers_lake_centerlines (both Natural Earth). Albers equal-area conic, parallels 29.5 and 45.5.
// Drawn circa 1836: the Republic of Texas with the boundary it claimed in December 1836 (the Rio Grande to its source,
// north from there, the Arkansas River east to 100 W, then the 1819 Adams-Onis line: 100 W, the Red River, the Sabine).
// Only the states and borders that existed in 1836 (Virginia still whole), the land west of Texas left blank.
const topo = require('topojson-client'), d3 = require('d3-geo'), pc = require('polygon-clipping');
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
// a closed ring (first point repeated at the end, as polygon-clipping writes them) is simplified in two halves
const line = cs => { let q = cs.map(P); const n = q.length;
  if (n > 3 && q[0][0] === q[n - 1][0] && q[0][1] === q[n - 1][1]) { const m = n >> 1; q = [...dp(q.slice(0, m + 1), TOL), ...dp(q.slice(m), TOL).slice(1)]; return q.flat(); }
  return dp(q, TOL).flat(); };
const lines = geom => { const L = geom.type === 'MultiLineString' ? geom.coordinates : geom.type === 'LineString' ? [geom.coordinates] : geom.type === 'Polygon' ? geom.coordinates : geom.coordinates.flat(); return L.filter(l => l.map(P).some(inBox)).map(line).filter(l => l.length >= 4); };
const st = topo.feature(us, us.objects.states).features, byName = n => st.find(f => f.properties.name === n);
const SKIP = new Set(['Alaska', 'Hawaii', 'Puerto Rico', 'Guam', 'American Samoa', 'Commonwealth of the Northern Mariana Islands', 'United States Virgin Islands']);
const lower = st.filter(f => !SKIP.has(f.properties.name));
const usLand = topo.merge(us, us.objects.states.geometries.filter(g => !SKIP.has(g.properties.name)));
const mex = topo.feature(world, world.objects.countries).features.find(f => f.properties.name === 'Mexico');
// ---- 1836 ----
const rseg = (n, i) => { const out = []; for (const f of riv.features) if (f.properties.name === n && f.geometry) { const g = f.geometry; out.push(...(g.type === 'LineString' ? [g.coordinates] : g.coordinates)); } return out; };
const RG = rseg('Rio Grande'), AR = rseg('Arkansas');
const segOf = (L, a) => L.find(l => Math.abs(l[0][0] - a[0]) < 1e-3 && Math.abs(l[0][1] - a[1]) < 1e-3);
const ends = [[-107.426584, 37.775946], [-107.181386, 33.173163], [-107.293446, 32.910346]];
// the upper Rio Grande, source down to El Paso (Natural Earth breaks it at the reservoirs)
const s1 = segOf(RG, ends[0]), s2 = RG.filter(l => Math.abs(l[0][0] - ends[1][0]) < 1e-3 && l.length === 11)[0], s3 = RG.filter(l => Math.abs(l[0][0] - ends[1][0]) < 1e-3 && l.length === 7)[0];
const s4 = RG.filter(l => Math.abs(l[0][0] - ends[2][0]) < 1e-3 && l.length === 7)[0], s5 = RG.filter(l => Math.abs(l[0][0] - ends[2][0]) < 1e-3 && l.length === 62)[0];
const upperRG = [...s1, ...s2.slice().reverse(), ...s3, ...s4.slice().reverse(), ...s5];   // source to El Paso
const EP = upperRG[upperRG.length - 1];
const ark = AR.find(l => l.length > 100), arkW = []; for (const c of ark) { if (c[0] > -100) break; arkW.push(c); }
const ark100 = arkW[arkW.length - 1][1];
const claimExt = [[...upperRG.slice().reverse(), [upperRG[0][0], 40.5], [-106.38, 40.5], ...arkW, [-100, ark100], [-100, 36.3], [-102.8, 36.3], [-102.8, 31.9], [EP[0] - 0.02, 31.9], EP]];
const txModern = byName('Texas').geometry.coordinates;
const tx1836 = pc.union(byName('Texas').geometry.type === 'Polygon' ? [txModern] : txModern, [claimExt]);
const WEST = [[...upperRG, [upperRG[0][0], 41], [-114, 41], [-114, 18], [EP[0], 18], EP]];
const landAll = pc.union(usLand.type === 'Polygon' ? [usLand.coordinates] : usLand.coordinates, mex.geometry.type === 'Polygon' ? [mex.geometry.coordinates] : mex.geometry.coordinates);
const land1836 = pc.difference(landAll, [WEST]);
const MP = c => ({ type: 'MultiPolygon', coordinates: c });
const S1836 = new Set(['Tennessee', 'Kentucky', 'Alabama', 'Mississippi', 'Louisiana', 'Missouri', 'Arkansas', 'Georgia', 'Florida', 'South Carolina', 'North Carolina', 'Virginia', 'West Virginia', 'Ohio', 'Indiana', 'Illinois', 'Maryland', 'Delaware', 'Pennsylvania', 'New Jersey']);
const EDGE = new Set(['Oklahoma', 'Kansas', 'Nebraska', 'Iowa']);
const keep1836 = (a, c) => { if (a === c) return false; const x = a.properties.name, y = c.properties.name;
  if (x === 'Texas' || y === 'Texas') return false; if ((x === 'Virginia' && y === 'West Virginia') || (y === 'Virginia' && x === 'West Virginia')) return false;
  return (S1836.has(x) && (S1836.has(y) || EDGE.has(y))) || (S1836.has(y) && EDGE.has(x)); };
const out = {
  w: +WID.toFixed(1), h: +HGT.toFixed(1),
  land: lines(MP(land1836)), west: lines(MP(pc.intersection([WEST], [[[-110, 22], [-78, 22], [-78, 41], [-110, 41], [-110, 22]]]))),
  borders: lines(topo.mesh(us, us.objects.states, keep1836)),
  tn: lines(byName('Tennessee').geometry), tx: lines(MP(tx1836)),
  rivers: {}, grat: [], labels: {}
};
const R = { Mississippi: 1, Ohio: 1, Tennessee: 1, Cumberland: 1, Arkansas: 1, Red: 1, 'Prairie Dog Town Fork Red': 1, 'Rio Grande': 1, Pecos: 1, Brazos: 1, 'Double Mountain Fork Brazos': 1, Sabine: 1, Canadian: 1 };
for (const f of riv.features) { const n = f.properties.name; if (R[n] && f.geometry) (out.rivers[n] = out.rivers[n] || []).push(...lines(f.geometry)); }
for (let lat = 25; lat <= 40; lat += 5) { const cs = []; for (let lon = -110; lon <= -78; lon += 0.5) cs.push([lon, lat]); out.grat.push({ lat, l: line(cs) }); }
for (let lon = -105; lon <= -80; lon += 5) { const cs = []; for (let lat = 24; lat <= 40; lat += 0.5) cs.push([lon, lat]); out.grat.push({ lon, l: line(cs) }); }
const L = { TEXAS: [-100.2, 30.9], TENNESSEE: [-85.9, 35.8], ARKANSAS: [-92.4, 34.8], LOUISIANA: [-92.4, 31.0], MISSISSIPPI: [-89.7, 32.7], ALABAMA: [-86.8, 32.7], KENTUCKY: [-85.3, 37.5], MISSOURI: [-92.5, 37.9], 'INDIAN TERR.': [-97.2, 35.6], 'FLORIDA TERR.': [-82.3, 29.6], GEORGIA: [-83.4, 32.7], MEXICO: [-104.6, 29.3], 'GULF OF MEXICO': [-89.6, 27.7],
  'RED R.': [-96.6, 34.05], 'RIO GRANDE': [-101.5, 29.55], 'MISSISSIPPI R.': [-91.2, 33.5], NASHVILLE: [-86.78, 36.16], MEMPHIS: [-90.05, 35.15] };
out.home = P([-88.9, 35.95]); out.splat = P([-97.4, 32.4]);
out.mi = +(Math.hypot(...[0, 1].map(i => P([-94, 32])[i] - P([-94, 31])[i])) / 69.1).toFixed(4);
for (const k in L) out.labels[k] = P(L[k]);
out.rose = P([-83.0, 27.3]);
require('fs').writeFileSync(process.argv[2], `// Map data for Davy Crockett's GO TO TEXAS (built by tools/build_map.js, do not edit by hand).\n// Sources, all public domain: US Census Bureau cartographic boundary states (via us-atlas 3), Natural Earth 1:10m\n// Mexico (via world-atlas 2) and 1:10m rivers. Drawn circa 1836 (see tools/build_map.js). Albers equal-area conic, standard parallels 29.5 and 45.5, central meridian 94 W.\nwindow.LK_MAP_TX = ${JSON.stringify(out)};\n`);
console.log(WID.toFixed(1), HGT.toFixed(1), require('fs').statSync(process.argv[2]).size);
