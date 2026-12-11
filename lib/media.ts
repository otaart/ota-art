import manifest from '@/content/media-manifest.json';

type Entry = { w: number; h: number; widths: number[] };
const IMAGES = manifest.images as Record<string, Entry>;

export interface Img {
  /** JPEG fallback / default src */
  src: string;
  srcSet: string;
  width: number;
  height: number;
  /** true when the master is missing and a stand-in is used */
  standIn?: boolean;
}

const FALLBACKS: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^(w\d\d)$/, (m) => `${m[1]}_g`],          // full scan -> Works image
  [/^(w\d\d)_x$/, (m) => `${m[1]}_g`],        // close-up -> Works image
  [/^(scene_\d\d)$/, (m) => `${m[1]}_m`],     // desktop scene -> phone copy
  [/^(scene_\d\d)_m$/, (m) => m[1]],          // phone scene -> desktop scene
];

/** Responsive image set for a master name (e.g. "w01", "scene_02_m", "author"), or null if none exists. */
export function img(name: string): Img | null {
  let key = name, standIn = false;
  if (!IMAGES[key]) {
    for (const [re, to] of FALLBACKS) {
      const m = name.match(re);
      if (m && IMAGES[to(m)]) { key = to(m); standIn = true; break; }
    }
  }
  const e = IMAGES[key];
  if (!e) return null;
  return {
    src: `/media/${key}.jpg`,
    srcSet: e.widths.map((w) => `/media/${key}-${w}.webp ${w}w`).join(', '),
    width: e.w,
    height: e.h,
    ...(standIn ? { standIn } : {}),
  };
}

export const media = (file: string) => `/media/${file}`;

/** Works-wall image with the larger copies of the full scan added on top (same picture, 11 Dec), so a wide
 *  work such as Christ, shown almost screen-wide, is never enlarged from the 1100 px wall copy. */
export function wallImg(name: string): Img | null {
  const wall = img(`${name}_g`), full = IMAGES[name];
  if (!wall || !full) return wall || img(name);
  const top = Math.max(...wall.srcSet.split(', ').map((x) => parseInt(x.split(' ')[1], 10)));
  const more = full.widths.filter((w) => w > top).map((w) => `/media/${name}-${w}.webp ${w}w`);
  return more.length ? { ...wall, srcSet: [wall.srcSet, ...more].join(', ') } : wall;
}
