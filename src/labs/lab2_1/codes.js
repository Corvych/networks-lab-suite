// Коды расширения спектра: Баркер-11 (Wi-Fi), Уолш-8 (CDMA), PN-15 (m-последовательность)

export const BARKER_11_BITS = [1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 0];
// Биполярное отображение: 1 -> +1, 0 -> -1 (инверсия всего кода свойства не меняет)
export const BARKER_11 = BARKER_11_BITS.map(b => (b === 1 ? 1 : -1));

export function walsh(n) {
  let H = [[1]];
  while (H.length < n) {
    H = [
      ...H.map(row => [...row, ...row]),
      ...H.map(row => [...row, ...row.map(x => -x)])
    ];
  }
  return H;
}

export const WALSH_8 = walsh(8);

// m-последовательность длины 15: полином x^15 + x^14 + 1 (PRBS15)
export function mSequence15() {
  const state = Array(15).fill(1);
  const out = [];
  for (let i = 0; i < 15; i++) {
    out.push(state[14] === 1 ? 1 : -1);
    const fb = state[13] ^ state[14];
    state.pop();
    state.unshift(fb);
  }
  return out;
}

export const PN_15 = mSequence15();

export const CODES = {
  barker11: { id: 'barker11', label: 'Баркер-11 (Wi-Fi 802.11)', chips: BARKER_11 },
  walsh8:   { id: 'walsh8',   label: 'Уолш-8 (строка 3, CDMA)',  chips: WALSH_8[3] },
  pn15:     { id: 'pn15',     label: 'PN-15 (m-последовательность)', chips: PN_15 }
};

export function shiftCode(code, shift) {
  const n = code.length;
  const s = ((shift % n) + n) % n;
  return [...code.slice(s), ...code.slice(0, s)];
}

export function invertCode(code) {
  return code.map(x => -x);
}

export function correlate(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

// Детерминированный PRNG (mulberry32) — результаты стабильны при тех же параметрах
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function gaussian(rand) {
  const u = 1 - rand();
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
