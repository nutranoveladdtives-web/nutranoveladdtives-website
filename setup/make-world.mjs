// Builds lib/world.json (country outlines + default pin positions for the Distribution Network map).
// Run from a folder with: npm i world-atlas@2 d3-geo@3 topojson-client@3 topojson-simplify@3, then: node make-world.mjs 0.02 && cp world.json <site>/lib/
// Projection matches public/assets/img/dn/world.svg: Natural Earth, scale 183.557, centre (500, 292.89) on a 1000×520 map.
import fs from 'fs';
import { geoNaturalEarth1, geoPath, geoCentroid, geoArea } from 'd3-geo';
import { feature } from 'topojson-client';
import { presimplify, simplify } from 'topojson-simplify';
const W = +process.argv[2];
let topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
topo = simplify(presimplify(topo), W);
const fc = feature(topo, topo.objects.countries);
const proj = geoNaturalEarth1().scale(183.55736057526278).translate([500, 292.89024712277876]);
const path = geoPath(proj).digits(1);
const out = {};
for (const f of fc.features) {
  const name = f.properties.name;
  if (!name || name === 'Antarctica') continue;
  let d = path(f); if (!d) continue;
  d = d.replace(/(\d)\.0(?=\D|$)/g, '$1');
  // pin: centroid of the biggest polygon
  const polys = f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates];
  const big = polys.map(c => ({ type: 'Polygon', coordinates: c })).sort((a, b) => geoArea(b) - geoArea(a))[0];
  const [x, y] = proj(geoCentroid(big)).map(v => +v.toFixed(1));
  out[name] = { d, pin: [x, y] };
}
const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync('world.json', JSON.stringify(sorted));
const n = s => (s.match(/L/g) || []).length;
console.log(Object.keys(sorted).length, 'countries', (fs.statSync('world.json').size/1024).toFixed(0)+'KB', 'Mexico pts', n(sorted.Mexico.d), 'Russia', n(sorted.Russia.d), 'Taiwan', n(sorted.Taiwan.d));
