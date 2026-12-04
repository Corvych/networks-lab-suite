export const DSSS_PRESETS = {
  wifi: {
    label: '⚡ Wi-Fi 802.11b · 1 Мбит/с',
    patch: { codeId: 'barker11', rb: 1, noise: 5, jamOn: false, jamAmp: 2, jamFreq: 3, chipErrors: 0, rxShift: 0, bitsStr: '10110010' }
  },
  jammer: {
    label: '⚡ Глушилка ×3',
    patch: { codeId: 'barker11', rb: 1, noise: 5, jamOn: true, jamAmp: 3, jamFreq: 2, chipErrors: 0, rxShift: 0, bitsStr: '10110010' }
  },
  chips3: {
    label: '⚡ 3 битых чипа на бит',
    patch: { codeId: 'barker11', rb: 1, noise: 0, jamOn: false, chipErrors: 3, rxShift: 0, bitsStr: '10110010' }
  },
  desync: {
    label: '⚡ Рассинхронизация +1 чип',
    patch: { codeId: 'barker11', rb: 1, noise: 0, jamOn: false, chipErrors: 0, rxShift: 1, bitsStr: '10110010' }
  },
  pn: {
    label: '⚡ PN-15 · дальняя связь',
    patch: { codeId: 'pn15', rb: 0.5, noise: 15, jamOn: true, jamAmp: 2.5, jamFreq: 4, chipErrors: 0, rxShift: 0, bitsStr: '11001010' }
  }
};

export const FHSS_BT_BAD = [10, 11, 12, 30, 31, 32, 55];
