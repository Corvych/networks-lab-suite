// DSSS: расширение, канал (шум + узкополосная помеха + битые чипы), корреляционный прием
import { CODES, shiftCode, rng, gaussian } from './codes.js';

export function bitToSymbol(bit) { return bit === 1 ? 1 : -1; }

export function parseBits(str, max = 16) {
  const clean = String(str || '').replace(/[^01]/g, '').slice(0, max);
  return clean.length ? clean.split('').map(Number) : [1, 0, 1, 1, 0, 0, 1, 0];
}

export function spreadBits(bits, code) {
  const chips = [];
  for (const bit of bits) {
    const s = bitToSymbol(bit);
    for (const c of code) chips.push(s * c);
  }
  return chips;
}

/**
 * Полная модель тракта. Возвращает все, что нужно стенду и отчету.
 * params: { bits, codeId, rb (Мбит/с), noise (%), jamOn, jamAmp, jamFreq (МГц),
 *           chipErrors (шт/бит), rxShift (чипов), seed }
 */
export function simulateDsss(params) {
  const codeDef = CODES[params.codeId] || CODES.barker11;
  const code = codeDef.chips;
  const N = code.length;
  const bits = params.bits;
  const rc = N * params.rb;                 // Мчип/с
  const gp = 10 * Math.log10(N);            // дБ
  const bandwidth = 2 * rc;                 // МГц, главный лепесток

  const tx = spreadBits(bits, code);
  const rand = rng(params.seed || 42);
  const sigma = (params.noise / 100) * 1.0;

  const rx = [];
  const flipped = [];                       // индексы битых чипов (для подсветки)
  const total = tx.length;

  for (let i = 0; i < total; i++) {
    let v = tx[i];
    if (sigma > 0) v += gaussian(rand) * sigma;
    if (params.jamOn && params.jamAmp > 0) {
      const tUs = i / rc;                   // время в мкс
      v += params.jamAmp * Math.cos(2 * Math.PI * params.jamFreq * tUs + 0.7);
    }
    rx.push(v);
  }

  // Битые чипы: k случайных инверсий в каждом битовом блоке
  const k = Math.min(params.chipErrors || 0, N);
  for (let b = 0; b < bits.length; b++) {
    const idx = Array.from({ length: N }, (_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    for (let e = 0; e < k; e++) {
      const pos = b * N + idx[e];
      rx[pos] = -rx[pos];
      flipped.push(pos);
    }
  }

  const local = shiftCode(code, params.rxShift || 0);
  const results = bits.map((bit, b) => {
    let z = 0;
    for (let i = 0; i < N; i++) z += rx[b * N + i] * local[i];
    const decoded = z > 0 ? 1 : 0;
    return {
      bit, decoded, z,
      ok: decoded === bit,
      weak: Math.abs(z) < 2
    };
  });

  const errors = results.filter(r => !r.ok).length;

  return {
    codeDef, code, local, N, bits, tx, rx, flipped, results,
    rc, gp, bandwidth,
    ber: bits.length ? errors / bits.length : 0,
    errors
  };
}

// Аналитические огибающие спектра (учебная модель, sinc^2)
export function sinc2(x) {
  if (Math.abs(x) < 1e-9) return 1;
  const p = Math.PI * x;
  const s = Math.sin(p) / p;
  return s * s;
}
