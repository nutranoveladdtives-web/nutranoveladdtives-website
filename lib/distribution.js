import { cache } from 'react';
import { sanity } from './sanity';
import world from './world.json';

/* Export countries for the Distribution Network page, edited in Sanity.
   lib/world.json holds every country's outline and a default pin position, already projected onto the
   1000×520 map (Natural Earth projection, built from world-atlas 50m with setup/make-world.mjs). */

const HOME = [714.2, 223.4]; // India pin
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => r1(v).toFixed(1).replace(/\.0$/, '');

export const getCountries = cache(async () => {
  const docs = (await sanity(`*[_type == "distributionCountry"] | order(order asc, country asc){
    country, label, code, labelPosition, pinX, pinY, labelNudge }`)) || [];
  return docs.filter(d => world[d.country]).map((d, i) => {
    const name = d.label?.trim() || d.country;
    const [x, y] = d.pinX != null && d.pinY != null ? [d.pinX, d.pinY] : world[d.country].pin;
    // curved route from India: control point halfway across, lifted by a third of the distance (at least 36)
    const lift = Math.max(36, 0.32 * Math.hypot(x - HOME[0], y - HOME[1]));
    const arc = `M${HOME[0]} ${HOME[1]}Q${((HOME[0] + x) / 2).toFixed(1)} ${(Math.min(y, HOME[1]) - lift).toFixed(1)} ${f1(x)} ${f1(y)}`;
    const w = Math.floor(name.length * 6.5 + 17);
    const tag = { above: [0, -16], below: [0, 24], right: [w / 2 + 6, 4], left: [-(w / 2 + 6), 4] }[d.labelPosition || 'above'];
    return {
      i, name, code: (d.code || '').toUpperCase(), outline: world[d.country].d,
      pin: `translate(${f1(x)} ${f1(y)})`, arc, w,
      tag: `translate(${f1(tag[0] + (d.labelNudge || 0))} ${tag[1]})`,
      dur: `${(2.6 + 0.15 * i).toFixed(2)}s`, begin: `${(1.6 + 0.22 * i).toFixed(2)}s`,
    };
  });
});

export const listNames = names => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);
