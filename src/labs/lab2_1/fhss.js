// FHSS: псевдослучайные скачки, помеха на каналах, адаптивные скачки (AFH)
import { rng } from './codes.js';

export const HOP_COUNT = 32;

export function makeSequence(channels, seed) {
  const rand = rng(seed);
  return Array.from({ length: HOP_COUNT }, () => Math.floor(rand() * channels));
}

export function goodChannels(channels, badSet) {
  const good = [];
  for (let c = 0; c < channels; c++) if (!badSet.has(c)) good.push(c);
  return good;
}

export function simulateFhss({ channels, sequence, badSet, afh }) {
  const good = goodChannels(channels, badSet);
  const hops = sequence.map((orig, i) => {
    let used = orig;
    let remapped = false;
    if (afh && badSet.has(orig) && good.length > 0) {
      used = good[(orig + i) % good.length];
      remapped = true;
    }
    return { i, orig, used, remapped, hit: badSet.has(used) };
  });

  const hitsRaw = sequence.filter(c => badSet.has(c)).length;
  const hits = hops.filter(h => h.hit).length;

  return {
    hops,
    total: hops.length,
    hitsRaw,
    hits,
    lossRaw: hops.length ? hitsRaw / hops.length : 0,
    loss: hops.length ? hits / hops.length : 0,
    allBad: good.length === 0
  };
}
