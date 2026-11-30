import { state } from '../../core/state.js';
import { icons } from '../../core/icons.js';
import { t, getLang } from '../../core/i18n.js';

const PN_CODES = {
  barker7: {
    nameRu: 'Код Баркера-7 (N=7)',
    nameEn: 'Barker-7 Code (N=7)',
    chips: [1, 1, 1, -1, -1, 1, -1]
  },
  barker11: {
    nameRu: 'Код Баркера-11 (N=11, IEEE 802.11b)',
    nameEn: 'Barker-11 Code (N=11, IEEE 802.11b)',
    chips: [1, -1, 1, 1, -1, 1, 1, 1, -1, -1, -1]
  },
  mseq15: {
    nameRu: 'm-последовательность (N=15)',
    nameEn: 'm-Sequence (N=15)',
    chips: [1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, 1]
  }
};

const FHSS_PATTERNS = {
  prnA: [2, 6, 1, 5, 0, 7, 3, 4, 2, 5, 7, 1, 4, 0, 6, 3],
  prnB: [5, 1, 7, 2, 6, 0, 4, 3, 7, 2, 0, 6, 3, 5, 1, 4],
  sweep: [0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7]
};

const TEXT = {
  ru: {
    breadcrumb: 'Работа №7: Метод расширения спектра (DSSS / FHSS)',
    title: 'Лабораторная работа №7: Исследование методов расширения спектра (DSSS и FHSS)',
    tab1: '1. Теоретические основы',
    tab2: '2. Интерактивный симулятор DSSS / FHSS',
    tab3: '3. Задания и самоконтроль',
    tab4: '4. Отчет студента',
    modeDsss: 'DSSS — Прямое расширение спектра',
    modeFhss: 'FHSS — ППРЧ (Перестройка частоты)',
    btnPause: '⏸ Пауза',
    btnStart: '▶ Старт',
    statusLive: '● В ЭФИРЕ',
    statusPaused: '❚❚ ПАУЗА',
    speedLabel: 'Скорость:',
    bitsLabel: 'Входная битовая последовательность (4–12 бит)',
    btnRandom: 'Случайные биты',
    pnLabel: 'Псевдослучайная последовательность (ПСП / PN-код)',
    jammerLabel: 'Амплитуда узкополосной помехи',
    noiseLabel: 'Уровень шума (AWGN)',
    channelsLabel: 'Количество частотных каналов (N)',
    patternLabel: 'Закон перестройки частот (Hop Pattern)',
    jamChanLabel: 'Канал с узкополосной помехой',
    noJammer: 'Без помехи',
    channelPrefix: 'Канал f',
    patternPrnA: 'Псевдослучайный A',
    patternPrnB: 'Псевдослучайный B',
    patternSweep: 'Линейный перебор',
    metricGp: 'Выигрыш обработки Gp',
    metricSpread: 'Коэффициент расширения',
    metricBer: 'Ошибки (BER)',
    metricRecovered: 'Принятые биты',
    metricCollisions: 'Коллизии с помехой',
    canvasData: '1. Информационный сигнал d(t) — NRZ (±1)',
    canvasPn: '2. Расширяющая ПСП c(t) — чипы (±1)',
    canvasSpread: '3. Расширенный сигнал в канале r(t) = d(t)·c(t) + помеха + шум',
    canvasDespread: '4. Сжатый сигнал (коррелятор) и восстановленные биты d̂(t)',
    canvasPsd: '5. Спектральная плотность мощности (PSD): узкополосный vs расширенный спектр',
    canvasFhss: 'Частотно-временная матрица ППРЧ (FHSS Spectrogram)',
    canvasFhssWave: 'Несущая FHSS в текущем слоте (живой ВЧ-сигнал)',
    psdLegendData: 'Исходный сигнал (узкий)',
    psdLegendSpread: 'DSSS сигнал (расширенный)',
    psdLegendJammer: 'Узкополосная помеха',
    checkQuiz: 'Проверить ответы',
    resetQuiz: 'Сбросить',
    quizScorePrefix: 'Результат самоконтроля:',
    reportTitle: 'Отчет по лабораторной работе №7: Метод расширения спектра',
    reportStudent: 'Студент:',
    reportDate: 'Дата выполнения:',
    reportMode: 'Исследованный режим:',
    reportBits: 'Переданные биты:',
    reportRecovered: 'Восстановленные биты:',
    reportGp: 'Выигрыш обработки (Gp):',
    reportBer: 'Коэффициент ошибок (BER):',
    reportQuiz: 'Тест самоконтроля:',
    reportConclusions: 'Выводы по работе:',
    reportPlaceholder: 'Опишите, как расширение спектра (DSSS/FHSS) влияет на помехозащищенность канала и ширину полосы...',
    btnPrint: 'Печать / Сохранить PDF',
    btnCopy: 'Скопировать отчет',
    copiedMsg: 'Отчет скопирован в буфер обмена!'
  },
  en: {
    breadcrumb: 'Lab #7: Spread Spectrum Techniques (DSSS / FHSS)',
    title: 'Laboratory Work #7: Spread Spectrum Techniques (DSSS & FHSS)',
    tab1: '1. Theoretical Foundations',
    tab2: '2. Interactive DSSS / FHSS Simulator',
    tab3: '3. Tasks & Self-Check',
    tab4: '4. Student Report',
    modeDsss: 'DSSS — Direct Sequence Spread Spectrum',
    modeFhss: 'FHSS — Frequency Hopping Spread Spectrum',
    btnPause: '⏸ Pause',
    btnStart: '▶ Start',
    statusLive: '● LIVE',
    statusPaused: '❚❚ PAUSED',
    speedLabel: 'Speed:',
    bitsLabel: 'Input Binary Sequence (4–12 bits)',
    btnRandom: 'Random Bits',
    pnLabel: 'Pseudo-Noise Spreading Code (PN Sequence)',
    jammerLabel: 'Narrowband Jammer Amplitude',
    noiseLabel: 'AWGN Noise Level',
    channelsLabel: 'Number of Frequency Channels (N)',
    patternLabel: 'Frequency Hopping Pattern',
    jamChanLabel: 'Jammed Frequency Channel',
    noJammer: 'No Jammer',
    channelPrefix: 'Channel f',
    patternPrnA: 'Pseudo-Random A',
    patternPrnB: 'Pseudo-Random B',
    patternSweep: 'Linear Sweep',
    metricGp: 'Processing Gain Gp',
    metricSpread: 'Spreading Factor',
    metricBer: 'Bit Error Rate (BER)',
    metricRecovered: 'Recovered Bits',
    metricCollisions: 'Jammer Collisions',
    canvasData: '1. Baseband Data Signal d(t) — NRZ (±1)',
    canvasPn: '2. Spreading PN Sequence c(t) — Chips (±1)',
    canvasSpread: '3. Channel Signal r(t) = d(t)·c(t) + Jammer + AWGN',
    canvasDespread: '4. Despread Correlator Output & Recovered Bits d̂(t)',
    canvasPsd: '5. Power Spectral Density (PSD): Narrowband vs Spread Spectrum',
    canvasFhss: 'FHSS Time-Frequency Hop Spectrogram',
    canvasFhssWave: 'Active Slot FHSS Carrier (Live RF Waveform)',
    psdLegendData: 'Original Data (Narrowband)',
    psdLegendSpread: 'DSSS Signal (Spread)',
    psdLegendJammer: 'Narrowband Jammer',
    checkQuiz: 'Check Answers',
    resetQuiz: 'Reset',
    quizScorePrefix: 'Self-Check Score:',
    reportTitle: 'Laboratory Work #7 Report: Spread Spectrum Techniques',
    reportStudent: 'Student:',
    reportDate: 'Completion Date:',
    reportMode: 'Simulated Mode:',
    reportBits: 'Transmitted Bits:',
    reportRecovered: 'Recovered Bits:',
    reportGp: 'Processing Gain (Gp):',
    reportBer: 'Bit Error Rate (BER):',
    reportQuiz: 'Self-Check Quiz:',
    reportConclusions: 'Conclusions:',
    reportPlaceholder: 'Describe how DSSS/FHSS spread spectrum improves jamming immunity and affects channel bandwidth...',
    btnPrint: 'Print / Save PDF',
    btnCopy: 'Copy Report',
    copiedMsg: 'Report copied to clipboard!'
  }
};

function getTheoryHtml(lang) {
  if (lang === 'en') {
    return `
      <div class="theory-wrapper">
        <div class="theory-section">
          <h2 class="theory-heading">1. Core Principle of Spread Spectrum</h2>
          <p class="theory-p">
            <strong>Spread Spectrum (SS)</strong> is a physical-layer transmission technique in which a signal is deliberately spread over a frequency bandwidth W that is much wider than the minimum bandwidth R required to transmit the information. This trade-off is governed by the <strong>Shannon–Hartley theorem</strong>:
          </p>
          <div class="ss-formula-box">C = B · log₂(1 + S / N)</div>
          <p class="theory-p">
            By expanding the bandwidth B, reliable communication can be maintained even when the signal-to-noise ratio S/N is very low (even below the noise floor). The key performance metric is the <strong>Processing Gain (Gp)</strong>:
          </p>
          <div class="ss-formula-box">Gp = 10 · log₁₀(W / R) = 10 · log₁₀(N)  [dB]</div>
          <p class="theory-p">
            where N is the spreading factor (chips per bit in DSSS, or number of hop channels in FHSS).
          </p>
        </div>

        <div class="theory-section">
          <h2 class="theory-heading">2. DSSS (Direct Sequence Spread Spectrum)</h2>
          <p class="theory-p">
            In <strong>DSSS</strong>, each information bit d(t) ∈ {−1, +1} is multiplied (XORed in binary) by a high-rate pseudo-noise (PN) sequence c(t) consisting of N <em>chips</em> (e.g., the 11-chip Barker code used in IEEE 802.11b Wi-Fi).
          </p>
          <p class="theory-p">
            At the receiver, the incoming signal r(t) = d(t)c(t) + j(t) + n(t) is multiplied by the exact same synchronized PN code c(t). Because c(t)² = 1, the desired data collapses back to its original narrowband form, while any narrowband jammer j(t) is spread across the wide bandwidth and largely filtered out by the integrator.
          </p>
        </div>

        <div class="theory-section">
          <h2 class="theory-heading">3. FHSS (Frequency Hopping Spread Spectrum)</h2>
          <p class="theory-p">
            In <strong>FHSS</strong>, the carrier frequency rapidly switches ("hops") among N discrete frequency channels according to a pseudo-random sequence known to both transmitter and receiver (used in Bluetooth, military tactical radios, and drones). If a narrowband jammer occupies one channel, only a small fraction (1/N) of transmitted symbols experience interference.
          </p>
        </div>

        <div class="theory-section">
          <h2 class="theory-heading">4. Comparison: DSSS vs. FHSS</h2>
          <table class="ss-table">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>DSSS</th>
                <th>FHSS</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Spreading mechanism</td><td>Multiplication by high-rate PN code (chips)</td><td>Carrier frequency hopping across N channels</td></tr>
              <tr><td>Power spectral density</td><td>Continuous, low, noise-like across band W</td><td>Instantaneously narrowband, wide on average</td></tr>
              <tr><td>Narrowband jammer immunity</td><td>Spreads jammer energy by factor N during despreading</td><td>Avoids jammed channel on (N−1)/N hops</td></tr>
              <tr><td>Real-world standards</td><td>IEEE 802.11b, GPS, CDMA (IS-95 / 3G)</td><td>Bluetooth (79 channels), LoRa/tactical radio</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  return `
    <div class="theory-wrapper">
      <div class="theory-section">
        <h2 class="theory-heading">1. Принцип расширения спектра (Spread Spectrum)</h2>
        <p class="theory-p">
          <strong>Метод расширения спектра</strong> — это способ передачи информации на физическом уровне, при котором ширина полосы частот передаваемого сигнала W искусственно делается много больше минимально необходимой полосы R. Теоретической основой служит <strong>теорема Шеннона–Хартли</strong>:
        </p>
        <div class="ss-formula-box">C = B · log₂(1 + S / N)</div>
        <p class="theory-p">
          Расширяя полосу пропускания B, можно обеспечить надежную связь даже при крайне низком отношении сигнал/шум S/N (вплоть до работы «под уровнем шума»). Главной характеристикой является <strong>выигрыш обработки (Processing Gain, Gp)</strong>:
        </p>
        <div class="ss-formula-box">Gp = 10 · log₁₀(W / R) = 10 · log₁₀(N)  [дБ]</div>
        <p class="theory-p">
          где N — база сигнала (количество чипов на один бит в DSSS или число частотных каналов в FHSS).
        </p>
      </div>

      <div class="theory-section">
        <h2 class="theory-heading">2. Прямое расширение спектра (DSSS)</h2>
        <p class="theory-p">
          В методе <strong>DSSS (Direct Sequence Spread Spectrum)</strong> каждый информационный бит d(t) ∈ {−1, +1} перемножается (операция XOR в двоичном виде) с высокочастотной псевдослучайной последовательностью (ПСП) c(t) из N элементарных импульсов — <em>чипов</em> (например, 11-чиповый код Баркера в Wi-Fi IEEE 802.11b).
        </p>
        <p class="theory-p">
          На приемной стороне принятый сигнал r(t) = d(t)c(t) + j(t) + n(t) повторно перемножается с синхронизированной копией ПСП c(t). Так как c(t)² = 1, полезный сигнал «сжимается» обратно в узкую полосу, а узкополосная помеха j(t) наоборот расширяется по всему диапазону и эффективно подавляется интегратором.
        </p>
      </div>

      <div class="theory-section">
        <h2 class="theory-heading">3. Псевдослучайная перестройка рабочей частоты (FHSS / ППРЧ)</h2>
        <p class="theory-p">
          В методе <strong>FHSS (Frequency Hopping Spread Spectrum)</strong> несущая частота скачкообразно перестраивается между N дискретными каналами по псевдослучайному закону, известному передатчику и приемнику (применяется в Bluetooth и защищенных радиолиниях). Если в одном из каналов действует узкополосная помеха, искажению подвергается лишь доля 1/N передаваемых символов.
        </p>
      </div>

      <div class="theory-section">
        <h2 class="theory-heading">4. Сравнение DSSS и FHSS</h2>
        <table class="ss-table">
          <thead>
            <tr>
              <th>Параметр</th>
              <th>DSSS (Прямое расширение)</th>
              <th>FHSS (ППРЧ)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Механизм расширения</td><td>Умножение на высокоскоростную ПСП (чипы)</td><td>Скачкообразная смена несущей частоты по N каналам</td></tr>
            <tr><td>Спектральная плотность</td><td>Непрерывная, низкая, шумоподобная по всей полосе W</td><td>Мгновенно узкополосная, в среднем широкополосная</td></tr>
            <tr><td>Подавление узкополосной помехи</td><td>Помеха «размазывается» в N раз при сжатии спектра</td><td>Сигнал уходит от помехи в (N−1)/N интервалов времени</td></tr>
            <tr><td>Применение в стандартах</td><td>IEEE 802.11b, GPS, CDMA (IS-95 / 3G)</td><td>Bluetooth (79 каналов), защищенные радиоканалы</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function getQuizData(lang) {
  if (lang === 'en') {
    return [
      {
        q: '1. What is the Processing Gain Gp (in dB) of a DSSS system using the 11-chip Barker code?',
        options: ['~3.0 dB', '~10.4 dB (10·log₁₀(11))', '~22.0 dB', '0 dB'],
        correct: 1
      },
      {
        q: '2. What happens to a narrowband jammer signal during DSSS despreading at the receiver?',
        options: [
          'It is amplified by a factor of N',
          'It is spread across the wide chip bandwidth, reducing its power inside the data passband',
          'It is shifted to DC',
          'It cancels out the PN code'
        ],
        correct: 1
      },
      {
        q: '3. Which real-world wireless standard uses Frequency Hopping Spread Spectrum (FHSS) across 79 channels?',
        options: ['Bluetooth Classic', 'Ethernet 100BASE-TX', 'AM Radio', 'IEEE 802.11b'],
        correct: 0
      },
      {
        q: '4. According to the Shannon–Hartley theorem C = B·log₂(1 + S/N), why can spread spectrum operate at very low S/N?',
        options: [
          'Because it increases carrier amplitude infinitely',
          'Because it trades wider bandwidth B for lower required S/N',
          'Because it removes thermal noise from the channel',
          'Because it uses analog AM modulation'
        ],
        correct: 1
      },
      {
        q: '5. In DSSS, what is the result of multiplying the spread signal d(t)·c(t) by the synchronized PN sequence c(t) ∈ {-1, +1}?',
        options: ['0', 'c(t)', 'd(t), because c(t)² = 1', 'd(t)²'],
        correct: 2
      }
    ];
  }
  return [
    {
      q: '1. Чему равен выигрыш обработки Gp (в дБ) для системы DSSS с 11-чиповым кодом Баркера?',
      options: ['~3.0 дБ', '~10.4 дБ (10·log₁₀(11))', '~22.0 дБ', '0 дБ'],
      correct: 1
    },
    {
      q: '2. Что происходит с узкополосной помехой на этапе сжатия спектра (despreading) в приемнике DSSS?',
      options: [
        'Она усиливается в N раз',
        'Она расширяется по всей широкой полосе чипов, и её мощность в полосе полезного сигнала резко падает',
        'Она преобразуется в постоянный ток',
        'Она синхронизирует ПСП'
      ],
      correct: 1
    },
    {
      q: '3. Какой из перечисленных стандартов использует метод ППРЧ (FHSS) по 79 частотным каналам?',
      options: ['Bluetooth Classic', 'Ethernet 100BASE-TX', 'AM-радиовещание', 'IEEE 802.11b'],
      correct: 0
    },
    {
      q: '4. Почему согласно теореме Шеннона–Хартли C = B·log₂(1 + S/N) системы с расширением спектра способны работать при очень низком S/N?',
      options: [
        'За счет бесконечного увеличения мощности передатчика',
        'За счет обмена избыточной ширины полосы B на снижение требуемого отношения S/N',
        'За счет полного устранения теплового шума',
        'За счет использования аналоговой АМ'
      ],
      correct: 1
    },
    {
      q: '5. Что получается при перемножении расширенного сигнала d(t)·c(t) с синхронизированной ПСП c(t) ∈ {-1, +1} на приемнике?',
      options: ['0', 'c(t)', 'd(t), так как c(t)² = 1', 'd(t)²'],
      correct: 2
    }
  ];
}

// Deterministic pseudo-random noise helper for any integer chip index
function chipNoise(chipIdx) {
  let x = (chipIdx * 374761393 + 668265263) ^ 0x5bf03635;
  x = Math.imul(x ^ (x >>> 13), 1274126177);
  x = x ^ (x >>> 16);
  return ((x >>> 0) / 4294967295) * 2 - 1;
}

export function createSpreadSpectrumLab() {
  let mode = 'dsss'; // 'dsss' | 'fhss'
  let bitString = '10110100';
  let pnKey = 'barker11';
  let jammerAmp = 0.8;
  let noiseAmp = 0.25;
  let fhssChannels = 8;
  let fhssPatternKey = 'prnA';
  let jammedChannel = 2; // -1 for none
  let lastMetrics = { gp: 10.41, ber: 0, recovered: '10110100', collisions: 0 };
  let quizScoreText = '—';
  let activeTab = 'sim';
  let quizSelections = {};
  let quizChecked = false;
  let reportConclusions = '';
  let rootContainer = null;

  // Real-time animation state
  let isRunning = true;
  let speed = 1.0; // 0.5 | 1.0 | 2.0
  let simTime = 0; // continuous time in seconds
  let lastFrameTs = null;
  let rafId = null;

  function parseBits(str) {
    const cleaned = (str || '').replace(/[^01]/g, '').slice(0, 12);
    return cleaned.length >= 4 ? cleaned : '10110100';
  }

  // Compute DSSS metrics over one full bit frame at current simTime
  function evaluateDsssMetrics() {
    const bitsStr = parseBits(bitString);
    const bits = bitsStr.split('').map(b => (b === '1' ? 1 : -1));
    const chips = PN_CODES[pnKey].chips;
    const N = chips.length;
    const chipOffset = Math.floor(simTime * 10);

    let errors = 0;
    const recoveredBits = [];
    const errFlags = [];

    for (let b = 0; b < bits.length; b++) {
      let acc = 0;
      for (let c = 0; c < N; c++) {
        const globalChip = chipOffset + b * N + c;
        const d = bits[b];
        const p = chips[c];
        const jam = jammerAmp * Math.sin((2 * Math.PI * globalChip) / (N * 2.2));
        const noise = noiseAmp * chipNoise(globalChip);
        const rx = d * p + jam + noise;
        acc += rx * p;
      }
      const recBit = acc >= 0 ? 1 : -1;
      recoveredBits.push(recBit === 1 ? '1' : '0');
      const isErr = recBit !== bits[b];
      errFlags.push(isErr);
      if (isErr) errors++;
    }

    const gp = 10 * Math.log10(N);
    const ber = (errors / bits.length) * 100;
    lastMetrics = {
      gp: Number(gp.toFixed(2)),
      ber: Number(ber.toFixed(1)),
      recovered: recoveredBits.join(''),
      collisions: errors
    };

    return { bitsStr, bits, chips, N, recoveredBits, errFlags };
  }

  function simulateFhss() {
    const bitsStr = parseBits(bitString);
    const pattern = FHSS_PATTERNS[fhssPatternKey];
    const hops = [];
    let collisions = 0;
    const recovered = [];

    for (let i = 0; i < bitsStr.length; i++) {
      const ch = pattern[i % pattern.length] % fhssChannels;
      const hit = jammedChannel >= 0 && ch === jammedChannel;
      if (hit) collisions++;
      hops.push({ bitIndex: i, bit: bitsStr[i], channel: ch, hit });
      recovered.push(hit ? (bitsStr[i] === '1' ? '0' : '1') : bitsStr[i]);
    }

    const gp = 10 * Math.log10(fhssChannels);
    const ber = (collisions / bitsStr.length) * 100;
    lastMetrics = {
      gp: Number(gp.toFixed(2)),
      ber: Number(ber.toFixed(1)),
      recovered: recovered.join(''),
      collisions
    };

    return { bitsStr, hops };
  }

  // Smooth scrolling DSSS waveform renderer (sub-pixel horizontal scroll)
  function drawScrollingDsssCanvases(canvasesEl, dsssState, labels) {
    const { bits, chips, N } = dsssState;
    const numBits = bits.length;
    const totalWindowChips = numBits * N;

    // Scroll rate: ~8 chips/sec at 1x speed
    const scrollChips = simTime * 8.0;
    const startChipFloat = scrollChips;
    const startChipInt = Math.floor(startChipFloat);
    const frac = startChipFloat - startChipInt;

    const cData = canvasesEl.querySelector('#c-data');
    const cPn = canvasesEl.querySelector('#c-pn');
    const cRx = canvasesEl.querySelector('#c-rx');
    const cDesp = canvasesEl.querySelector('#c-desp');
    const cPsd = canvasesEl.querySelector('#c-psd');
    if (!cData || !cPn || !cRx || !cDesp || !cPsd) return;

    // Precompute chip values across visible window + 1 extra chip for smooth scrolling
    const dataVals = [];
    const pnVals = [];
    const rxVals = [];
    const despVals = [];
    const bitMeta = []; // tracks bit boundaries & errors for visible bits

    // Determine error status for each visible bit index
    const firstBitIndex = Math.floor(startChipInt / N);
    const lastBitIndex = Math.floor((startChipInt + totalWindowChips) / N);
    const bitErrorMap = new Map();

    for (let gBit = firstBitIndex; gBit <= lastBitIndex; gBit++) {
      const bitIdx = ((gBit % numBits) + numBits) % numBits;
      const d = bits[bitIdx];
      let acc = 0;
      for (let c = 0; c < N; c++) {
        const gChip = gBit * N + c;
        const p = chips[c];
        const jam = jammerAmp * Math.sin((2 * Math.PI * gChip) / (N * 2.2));
        const noise = noiseAmp * chipNoise(gChip);
        acc += (d * p + jam + noise) * p;
      }
      const rec = acc >= 0 ? 1 : -1;
      bitErrorMap.set(gBit, rec !== d);
      bitMeta.push({
        gBit,
        bitVal: d === 1 ? '1' : '0',
        recVal: rec === 1 ? '1' : '0',
        isErr: rec !== d
      });
    }

    for (let i = 0; i <= totalWindowChips + 1; i++) {
      const gChip = startChipInt + i;
      const gBit = Math.floor(gChip / N);
      const bitIdx = ((gBit % numBits) + numBits) % numBits;
      const chipIdx = ((gChip % N) + N) % N;

      const d = bits[bitIdx];
      const p = chips[chipIdx];
      const jam = jammerAmp * Math.sin((2 * Math.PI * gChip) / (N * 2.2));
      const noise = noiseAmp * chipNoise(gChip);
      const rx = d * p + jam + noise;
      const desp = rx * p;

      dataVals.push(d);
      pnVals.push(p);
      rxVals.push(rx);
      despVals.push(desp);
    }

    function renderTrace(canvas, vals, color, yMax, showBitLabels = false, highlightErrors = false) {
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const stepW = w / totalWindowChips;

      // Center zero line
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // Bit boundary lines, error shading, and bit labels
      for (const bm of bitMeta) {
        const xStart = (bm.gBit * N - startChipFloat) * stepW;
        const bitW = N * stepW;

        if (highlightErrors && bm.isErr) {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.18)';
          ctx.fillRect(xStart, 0, bitW, h);
        }

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(xStart, 0);
        ctx.lineTo(xStart, h);
        ctx.stroke();
        ctx.setLineDash([]);

        if (showBitLabels) {
          ctx.font = 'bold 11px "JetBrains Mono", monospace';
          ctx.fillStyle = highlightErrors
            ? (bm.isErr ? '#ef4444' : '#34d399')
            : 'rgba(0, 240, 255, 0.85)';
          const lbl = highlightErrors ? `d̂=${bm.recVal}` : `d=${bm.bitVal}`;
          ctx.fillText(lbl, xStart + 6, 14);
        }
      }

      // Draw scrolling stepped signal
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < vals.length; i++) {
        const x1 = (i - frac) * stepW;
        const x2 = (i + 1 - frac) * stepW;
        const norm = Math.max(-yMax, Math.min(yMax, vals[i])) / yMax;
        const y = h / 2 - norm * (h * 0.38);
        if (i === 0) ctx.moveTo(x1, y);
        else ctx.lineTo(x1, y);
        ctx.lineTo(x2, y);
      }
      ctx.stroke();
    }

    renderTrace(cData, dataVals, '#00f0ff', 1.4, true, false);
    renderTrace(cPn, pnVals, '#a855f7', 1.4, false, false);
    renderTrace(cRx, rxVals, '#f59e0b', 3.5, false, false);
    renderTrace(cDesp, despVals, '#10b981', 3.5, true, true);
    drawPsd(cPsd, N, jammerAmp, noiseAmp, simTime, {
      data: labels.psdLegendData,
      spread: labels.psdLegendSpread,
      jammer: labels.psdLegendJammer
    });
  }

  function drawPsd(canvas, N, jamAmp, nAmp, tSec, labels) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const baseLine = h - 24;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(20, baseLine);
    ctx.lineTo(w - 20, baseLine);
    ctx.stroke();

    const cx = w / 2;
    const maxH = h - 48;

    // Animated noise floor ripple
    if (nAmp > 0.01) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 20; x <= w - 20; x += 6) {
        const nVal = Math.abs(Math.sin(x * 0.17 + tSec * 7.3) * Math.cos(x * 0.07 - tSec * 5.1));
        const ny = baseLine - nVal * nAmp * 18;
        if (x === 20) ctx.moveTo(x, ny);
        else ctx.lineTo(x, ny);
      }
      ctx.stroke();
    }

    // 1. Original Narrowband sinc^2
    ctx.strokeStyle = '#00f0ff';
    ctx.fillStyle = 'rgba(0, 240, 255, 0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, baseLine);
    for (let x = 20; x <= w - 20; x += 2) {
      const f = (x - cx) / 26;
      const sinc = f === 0 ? 1 : Math.sin(Math.PI * f) / (Math.PI * f);
      const y = baseLine - Math.pow(sinc, 2) * maxH;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w - 20, baseLine);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 2. Spread DSSS sinc^2 (wider by N, lower peak)
    const spreadScale = 26 * Math.min(N, 12) * 0.45;
    const spreadHeight = maxH / Math.max(2.2, Math.sqrt(N));
    ctx.strokeStyle = '#10b981';
    ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, baseLine);
    for (let x = 20; x <= w - 20; x += 2) {
      const f = (x - cx) / spreadScale;
      const sinc = f === 0 ? 1 : Math.sin(Math.PI * f) / (Math.PI * f);
      const jitter = nAmp * 2.5 * Math.sin(x * 0.12 + tSec * 9.0);
      const y = Math.min(baseLine, baseLine - Math.pow(sinc, 2) * spreadHeight + jitter);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w - 20, baseLine);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3. Narrowband Jammer spike with subtle pulse
    if (jamAmp > 0.05) {
      const jx = cx + 48;
      const pulse = 1 + 0.04 * Math.sin(tSec * 12);
      const jh = Math.min(maxH, (jamAmp / 2.5) * maxH * pulse);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(jx, baseLine);
      ctx.lineTo(jx, baseLine - jh);
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(jx, baseLine - jh, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Legend
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00f0ff';
    ctx.fillText('■ ' + labels.data, 24, 16);
    ctx.fillStyle = '#10b981';
    ctx.fillText('■ ' + labels.spread, 220, 16);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('■ ' + labels.jammer, 440, 16);
  }

  function drawFhssGrid(canvas, hops, numChannels, jamCh, tSec) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const padLeft = 52;
    const padBottom = 28;
    const padTop = 14;
    const padRight = 14;
    const gridW = w - padLeft - padRight;
    const gridH = h - padTop - padBottom;
    const cellW = gridW / hops.length;
    const cellH = gridH / numChannels;

    // Active hop position in continuous time (~1.4 hops/sec at 1x)
    const hopFloat = (tSec * 1.4) % hops.length;
    const activeSlot = Math.floor(hopFloat);
    const cursorX = padLeft + hopFloat * cellW;

    // Jammed channel band
    if (jamCh >= 0 && jamCh < numChannels) {
      const jy = padTop + (numChannels - 1 - jamCh) * cellH;
      ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
      ctx.fillRect(padLeft, jy, gridW, cellH);
    }

    // Active column highlight
    ctx.fillStyle = 'rgba(0, 240, 255, 0.08)';
    ctx.fillRect(padLeft + activeSlot * cellW, padTop, cellW, gridH);

    // Grid lines & labels
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.lineWidth = 1;
    ctx.font = '11px "JetBrains Mono", monospace';
    for (let c = 0; c < numChannels; c++) {
      const y = padTop + (numChannels - 1 - c) * cellH;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(padLeft + gridW, y);
      ctx.stroke();
      ctx.fillStyle = c === jamCh ? '#ef4444' : '#94a3b8';
      ctx.fillText(`f${c}`, 12, y + cellH / 2 + 4);
    }

    for (let i = 0; i <= hops.length; i++) {
      const x = padLeft + i * cellW;
      ctx.beginPath();
      ctx.moveTo(x, padTop);
      ctx.lineTo(x, padTop + gridH);
      ctx.stroke();
      if (i < hops.length) {
        ctx.fillStyle = i === activeSlot ? '#00f0ff' : '#94a3b8';
        ctx.fillText(`t${i} (${hops[i].bit})`, x + 6, h - 8);
      }
    }

    // Draw hops
    hops.forEach((hop, i) => {
      const x = padLeft + i * cellW + 4;
      const y = padTop + (numChannels - 1 - hop.channel) * cellH + 3;
      const bw = Math.max(8, cellW - 8);
      const bh = Math.max(8, cellH - 6);
      const isActive = i === activeSlot;

      ctx.fillStyle = hop.hit
        ? (isActive ? '#ef4444' : 'rgba(239, 68, 68, 0.65)')
        : (isActive ? '#34d399' : 'rgba(16, 185, 129, 0.65)');
      ctx.fillRect(x, y, bw, bh);

      if (isActive) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 1, y - 1, bw + 2, bh + 2);
      }

      ctx.fillStyle = '#0b0f19';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillText(hop.hit ? 'ERR' : `b=${hop.bit}`, x + 6, y + bh / 2 + 4);
    });

    // Moving time playhead cursor
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cursorX, padTop);
    ctx.lineTo(cursorX, padTop + gridH);
    ctx.stroke();

    return hops[activeSlot];
  }

  function drawFhssCarrierWave(canvas, activeHop, numChannels, tSec) {
    if (!canvas || !activeHop) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    const freqCycles = 4 + activeHop.channel * 2.2;
    ctx.strokeStyle = activeHop.hit ? '#ef4444' : '#34d399';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const u = x / w;
      let val = Math.sin(2 * Math.PI * (freqCycles * u - tSec * 3.5));
      if (activeHop.hit) {
        val = val * 0.6 + 0.55 * Math.sin(2 * Math.PI * (freqCycles * 1.37 * u + tSec * 5.2));
      }
      const y = h / 2 - val * (h * 0.36);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillStyle = activeHop.hit ? '#ef4444' : '#00f0ff';
    ctx.fillText(
      `Slot t${activeHop.bitIndex} | f${activeHop.channel} | bit=${activeHop.bit}${activeHop.hit ? ' [JAMMED]' : ''}`,
      12,
      16
    );
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastFrameTs = null;
  }

  function render(container) {
    rootContainer = container;
    stopLoop();
    const lang = getLang();
    const L = TEXT[lang];
    const isCompleted = state.isLabCompleted('lab-7');
    const quiz = getQuizData(lang);

    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-shell-header">
          <div>
            <div class="lab-shell-breadcrumbs">
              <button class="breadcrumb-back" id="btn-back-catalog">
                ${icons.arrowLeft} ${t('backToCatalog')}
              </button>
              <span class="breadcrumb-sep">/</span>
              <span class="breadcrumb-current">${L.breadcrumb}</span>
            </div>
            <h1 class="lab-shell-title">${L.title}</h1>
          </div>

          <div class="lab-shell-actions">
            <button class="btn-secondary" id="btn-toggle-complete">
              ${icons.check} <span id="complete-btn-text">${isCompleted ? t('completedCheck') : t('markComplete')}</span>
            </button>
          </div>
        </div>

        <div class="lab-nav-tabs">
          <button class="lab-tab-btn ${activeTab === 'theory' ? 'active' : ''}" data-tab="theory">${icons.book} ${L.tab1}</button>
          <button class="lab-tab-btn ${activeTab === 'sim' ? 'active' : ''}" data-tab="sim">${icons.waveform} ${L.tab2}</button>
          <button class="lab-tab-btn ${activeTab === 'tasks' ? 'active' : ''}" data-tab="tasks">${icons.target} ${L.tab3}</button>
          <button class="lab-tab-btn ${activeTab === 'report' ? 'active' : ''}" data-tab="report">${icons.fileText} ${L.tab4}</button>
        </div>

        <!-- Tab 1: Theory -->
        <div class="lab-tab-pane ${activeTab === 'theory' ? 'active' : ''}" id="ss-pane-theory">
          ${getTheoryHtml(lang)}
        </div>

        <!-- Tab 2: Simulator -->
        <div class="lab-tab-pane ${activeTab === 'sim' ? 'active' : ''}" id="ss-pane-sim">
          <div class="ss-sim-layout">
            <div class="ss-mode-bar">
              <div class="ss-mode-group">
                <button class="ss-mode-btn ${mode === 'dsss' ? 'active' : ''}" data-mode="dsss">${L.modeDsss}</button>
                <button class="ss-mode-btn ${mode === 'fhss' ? 'active' : ''}" data-mode="fhss">${L.modeFhss}</button>
              </div>

              <div class="ss-playback-bar">
                <button class="ss-play-btn ${isRunning ? 'running' : 'paused'}" id="ss-play-toggle">
                  ${isRunning ? L.btnPause : L.btnStart}
                </button>
                <span class="ss-live-badge ${isRunning ? 'live' : 'paused'}" id="ss-live-badge">
                  ${isRunning ? L.statusLive : L.statusPaused}
                </span>
                <div class="ss-speed-group">
                  <span class="ss-speed-label">${L.speedLabel}</span>
                  <button class="ss-speed-btn ${speed === 0.5 ? 'active' : ''}" data-speed="0.5">0.5×</button>
                  <button class="ss-speed-btn ${speed === 1.0 ? 'active' : ''}" data-speed="1">1×</button>
                  <button class="ss-speed-btn ${speed === 2.0 ? 'active' : ''}" data-speed="2">2×</button>
                </div>
              </div>
            </div>

            <div class="ss-controls-grid" id="ss-controls-panel"></div>
            <div class="ss-metrics-row" id="ss-metrics-panel"></div>
            <div class="ss-canvases-stack" id="ss-canvases-panel"></div>
          </div>
        </div>

        <!-- Tab 3: Quiz -->
        <div class="lab-tab-pane ${activeTab === 'tasks' ? 'active' : ''}" id="ss-pane-tasks">
          <div class="tasks-container">
            ${quiz.map((item, idx) => `
              <div class="task-card" data-qidx="${idx}">
                <div class="task-question">${item.q}</div>
                <div class="quiz-options">
                  ${item.options.map((opt, oIdx) => `
                    <label class="quiz-option-label">
                      <input type="radio" name="ss-q-${idx}" value="${oIdx}" ${quizSelections[idx] === oIdx ? 'checked' : ''} />
                      <span>${opt}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            `).join('')}
            <div style="display:flex; gap:1rem; align-items:center; margin-top:1rem;">
              <button class="btn-primary" id="ss-check-quiz">${L.checkQuiz}</button>
              <button class="btn-secondary" id="ss-reset-quiz">${L.resetQuiz}</button>
              <span id="ss-quiz-result" style="font-family:var(--font-mono); color:var(--accent-cyan); font-weight:700;"></span>
            </div>
          </div>
        </div>

        <!-- Tab 4: Report -->
        <div class="lab-tab-pane ${activeTab === 'report' ? 'active' : ''}" id="ss-pane-report">
          <div class="theory-wrapper" id="ss-report-box">
            <h2 class="theory-heading">${L.reportTitle}</h2>
            <div class="ss-report-meta" id="ss-report-meta"></div>
            <div style="margin-top:1.25rem;">
              <label style="display:block; margin-bottom:0.5rem; font-weight:600; color:var(--text-primary);">${L.reportConclusions}</label>
              <textarea id="ss-report-conclusions" rows="5" class="ss-textarea" placeholder="${L.reportPlaceholder}">${reportConclusions}</textarea>
            </div>
            <div style="display:flex; gap:0.75rem; margin-top:1.25rem;">
              <button class="btn-primary" id="ss-btn-print">${L.btnPrint}</button>
              <button class="btn-secondary" id="ss-btn-copy">${L.btnCopy}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Navigation & Complete
    container.querySelector('#btn-back-catalog').addEventListener('click', () => {
      stopLoop();
      window.location.hash = '#/';
    });

    const completeBtn = container.querySelector('#btn-toggle-complete');
    const completeText = container.querySelector('#complete-btn-text');
    completeBtn.addEventListener('click', () => {
      const isDone = state.toggleLabCompleted('lab-7');
      completeText.textContent = isDone ? t('completedCheck') : t('markComplete');
    });

    // Playback Start / Pause button
    const playToggleBtn = container.querySelector('#ss-play-toggle');
    const liveBadge = container.querySelector('#ss-live-badge');

    function syncPlaybackUi() {
      playToggleBtn.textContent = isRunning ? L.btnPause : L.btnStart;
      playToggleBtn.classList.toggle('running', isRunning);
      playToggleBtn.classList.toggle('paused', !isRunning);
      liveBadge.textContent = isRunning ? L.statusLive : L.statusPaused;
      liveBadge.classList.toggle('live', isRunning);
      liveBadge.classList.toggle('paused', !isRunning);
    }

    playToggleBtn.addEventListener('click', () => {
      isRunning = !isRunning;
      lastFrameTs = null;
      syncPlaybackUi();
      renderFrame();
    });

    // Speed buttons
    const speedBtns = container.querySelectorAll('.ss-speed-btn');
    speedBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        speed = parseFloat(btn.dataset.speed);
        speedBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Tabs
    const tabBtns = container.querySelectorAll('.lab-tab-btn');
    const panes = {
      theory: container.querySelector('#ss-pane-theory'),
      sim: container.querySelector('#ss-pane-sim'),
      tasks: container.querySelector('#ss-pane-tasks'),
      report: container.querySelector('#ss-pane-report')
    };

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        Object.values(panes).forEach(p => p.classList.remove('active'));
        activeTab = btn.dataset.tab;
        panes[activeTab].classList.add('active');
        if (btn.dataset.tab === 'report') updateReportMeta();
      });
    });

    // Mode switcher
    const modeBtns = container.querySelectorAll('.ss-mode-btn');
    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mode = btn.dataset.mode;
        renderSimControls();
        setupCanvases();
        renderMetricsAndFrame();
      });
    });

    function renderSimControls() {
      const panel = container.querySelector('#ss-controls-panel');
      if (mode === 'dsss') {
        panel.innerHTML = `
          <div class="ss-ctrl-card">
            <label>${L.bitsLabel}</label>
            <div style="display:flex; gap:0.5rem;">
              <input type="text" id="ss-bits-input" class="ss-input" value="${bitString}" maxlength="12" />
              <button class="btn-secondary" id="ss-rand-bits" style="white-space:nowrap;">${L.btnRandom}</button>
            </div>
          </div>
          <div class="ss-ctrl-card">
            <label>${L.pnLabel}</label>
            <select id="ss-pn-select" class="ss-input">
              ${Object.entries(PN_CODES).map(([k, v]) => `
                <option value="${k}" ${pnKey === k ? 'selected' : ''}>${lang === 'en' ? v.nameEn : v.nameRu}</option>
              `).join('')}
            </select>
          </div>
          <div class="ss-ctrl-card">
            <label>${L.jammerLabel}: <strong id="ss-jam-val">${jammerAmp.toFixed(2)}</strong></label>
            <input type="range" id="ss-jam-slider" min="0" max="3" step="0.1" value="${jammerAmp}" />
          </div>
          <div class="ss-ctrl-card">
            <label>${L.noiseLabel}: <strong id="ss-noise-val">${noiseAmp.toFixed(2)}</strong></label>
            <input type="range" id="ss-noise-slider" min="0" max="1.5" step="0.05" value="${noiseAmp}" />
          </div>
        `;

        panel.querySelector('#ss-bits-input').addEventListener('input', (e) => {
          bitString = e.target.value;
          renderMetricsAndFrame();
        });
        panel.querySelector('#ss-rand-bits').addEventListener('click', () => {
          bitString = Array.from({ length: 8 }, () => (Math.random() > 0.5 ? '1' : '0')).join('');
          panel.querySelector('#ss-bits-input').value = bitString;
          renderMetricsAndFrame();
        });
        panel.querySelector('#ss-pn-select').addEventListener('change', (e) => {
          pnKey = e.target.value;
          renderMetricsAndFrame();
        });
        panel.querySelector('#ss-jam-slider').addEventListener('input', (e) => {
          jammerAmp = parseFloat(e.target.value);
          panel.querySelector('#ss-jam-val').textContent = jammerAmp.toFixed(2);
          renderMetricsAndFrame();
        });
        panel.querySelector('#ss-noise-slider').addEventListener('input', (e) => {
          noiseAmp = parseFloat(e.target.value);
          panel.querySelector('#ss-noise-val').textContent = noiseAmp.toFixed(2);
          renderMetricsAndFrame();
        });
      } else {
        panel.innerHTML = `
          <div class="ss-ctrl-card">
            <label>${L.bitsLabel}</label>
            <div style="display:flex; gap:0.5rem;">
              <input type="text" id="ss-bits-input" class="ss-input" value="${bitString}" maxlength="12" />
              <button class="btn-secondary" id="ss-rand-bits" style="white-space:nowrap;">${L.btnRandom}</button>
            </div>
          </div>
          <div class="ss-ctrl-card">
            <label>${L.channelsLabel}</label>
            <select id="ss-chan-select" class="ss-input">
              <option value="8" ${fhssChannels === 8 ? 'selected' : ''}>8</option>
              <option value="16" ${fhssChannels === 16 ? 'selected' : ''}>16</option>
            </select>
          </div>
          <div class="ss-ctrl-card">
            <label>${L.patternLabel}</label>
            <select id="ss-pat-select" class="ss-input">
              <option value="prnA" ${fhssPatternKey === 'prnA' ? 'selected' : ''}>${L.patternPrnA}</option>
              <option value="prnB" ${fhssPatternKey === 'prnB' ? 'selected' : ''}>${L.patternPrnB}</option>
              <option value="sweep" ${fhssPatternKey === 'sweep' ? 'selected' : ''}>${L.patternSweep}</option>
            </select>
          </div>
          <div class="ss-ctrl-card">
            <label>${L.jamChanLabel}</label>
            <select id="ss-jamchan-select" class="ss-input">
              <option value="-1" ${jammedChannel === -1 ? 'selected' : ''}>${L.noJammer}</option>
              ${Array.from({ length: fhssChannels }, (_, c) => `
                <option value="${c}" ${jammedChannel === c ? 'selected' : ''}>${L.channelPrefix}${c}</option>
              `).join('')}
            </select>
          </div>
        `;

        panel.querySelector('#ss-bits-input').addEventListener('input', (e) => {
          bitString = e.target.value;
          renderMetricsAndFrame();
        });
        panel.querySelector('#ss-rand-bits').addEventListener('click', () => {
          bitString = Array.from({ length: 8 }, () => (Math.random() > 0.5 ? '1' : '0')).join('');
          panel.querySelector('#ss-bits-input').value = bitString;
          renderMetricsAndFrame();
        });
        panel.querySelector('#ss-chan-select').addEventListener('change', (e) => {
          fhssChannels = parseInt(e.target.value, 10);
          if (jammedChannel >= fhssChannels) jammedChannel = 0;
          renderSimControls();
          setupCanvases();
          renderMetricsAndFrame();
        });
        panel.querySelector('#ss-pat-select').addEventListener('change', (e) => {
          fhssPatternKey = e.target.value;
          renderMetricsAndFrame();
        });
        panel.querySelector('#ss-jamchan-select').addEventListener('change', (e) => {
          jammedChannel = parseInt(e.target.value, 10);
          renderMetricsAndFrame();
        });
      }
    }

    function setupCanvases() {
      const canvasesEl = container.querySelector('#ss-canvases-panel');
      if (mode === 'dsss') {
        canvasesEl.innerHTML = `
          <div class="ss-canvas-card"><div class="ss-canvas-title">${L.canvasData}</div><canvas id="c-data" width="900" height="92"></canvas></div>
          <div class="ss-canvas-card"><div class="ss-canvas-title">${L.canvasPn}</div><canvas id="c-pn" width="900" height="86"></canvas></div>
          <div class="ss-canvas-card"><div class="ss-canvas-title">${L.canvasSpread}</div><canvas id="c-rx" width="900" height="110"></canvas></div>
          <div class="ss-canvas-card"><div class="ss-canvas-title">${L.canvasDespread}</div><canvas id="c-desp" width="900" height="110"></canvas></div>
          <div class="ss-canvas-card"><div class="ss-canvas-title">${L.canvasPsd}</div><canvas id="c-psd" width="900" height="160"></canvas></div>
        `;
      } else {
        canvasesEl.innerHTML = `
          <div class="ss-canvas-card">
            <div class="ss-canvas-title">${L.canvasFhss}</div>
            <canvas id="c-fhss" width="900" height="${fhssChannels === 16 ? 340 : 240}"></canvas>
          </div>
          <div class="ss-canvas-card">
            <div class="ss-canvas-title">${L.canvasFhssWave}</div>
            <canvas id="c-fhss-wave" width="900" height="100"></canvas>
          </div>
        `;
      }
    }

    function updateMetricsPanel(extraInfo) {
      const metricsEl = container.querySelector('#ss-metrics-panel');
      if (!metricsEl) return;
      if (mode === 'dsss') {
        metricsEl.innerHTML = `
          <div class="ss-metric-box"><span>${L.metricGp}</span><strong>${lastMetrics.gp} dB</strong></div>
          <div class="ss-metric-box"><span>${L.metricSpread}</span><strong>${extraInfo.N}×</strong></div>
          <div class="ss-metric-box"><span>${L.metricRecovered}</span><strong style="color:${lastMetrics.ber > 0 ? '#ef4444' : '#10b981'}">${lastMetrics.recovered}</strong></div>
          <div class="ss-metric-box"><span>${L.metricBer}</span><strong style="color:${lastMetrics.ber > 0 ? '#ef4444' : '#10b981'}">${lastMetrics.ber}%</strong></div>
        `;
      } else {
        metricsEl.innerHTML = `
          <div class="ss-metric-box"><span>${L.metricGp}</span><strong>${lastMetrics.gp} dB</strong></div>
          <div class="ss-metric-box"><span>${L.metricSpread}</span><strong>${fhssChannels} ch</strong></div>
          <div class="ss-metric-box"><span>${L.metricCollisions}</span><strong style="color:${lastMetrics.collisions > 0 ? '#ef4444' : '#10b981'}">${lastMetrics.collisions} / ${extraInfo.bitsStr.length}</strong></div>
          <div class="ss-metric-box"><span>${L.metricBer}</span><strong style="color:${lastMetrics.ber > 0 ? '#ef4444' : '#10b981'}">${lastMetrics.ber}%</strong></div>
        `;
      }
    }

    function renderFrame() {
      const canvasesEl = container.querySelector('#ss-canvases-panel');
      if (!canvasesEl) return;
      if (mode === 'dsss') {
        const dsssState = evaluateDsssMetrics();
        drawScrollingDsssCanvases(canvasesEl, dsssState, L);
      } else {
        const fhssState = simulateFhss();
        const activeHop = drawFhssGrid(
          canvasesEl.querySelector('#c-fhss'),
          fhssState.hops,
          fhssChannels,
          jammedChannel,
          simTime
        );
        drawFhssCarrierWave(
          canvasesEl.querySelector('#c-fhss-wave'),
          activeHop,
          fhssChannels,
          simTime
        );
      }
    }

    function renderMetricsAndFrame() {
      if (mode === 'dsss') {
        const dsssState = evaluateDsssMetrics();
        updateMetricsPanel(dsssState);
      } else {
        const fhssState = simulateFhss();
        updateMetricsPanel(fhssState);
      }
      renderFrame();
    }

    let lastMetricsTick = 0;
    function animationLoop(ts) {
      if (!document.body.contains(container)) {
        stopLoop();
        return;
      }

      if (isRunning && panes.sim.classList.contains('active')) {
        if (lastFrameTs !== null) {
          const dt = Math.min(0.1, (ts - lastFrameTs) / 1000);
          simTime += dt * speed;
        }
        lastFrameTs = ts;
        renderFrame();

        // Refresh metrics panel ~4 times/sec so BER/recovered bits stay live without heavy DOM churn
        if (ts - lastMetricsTick > 250) {
          lastMetricsTick = ts;
          if (mode === 'dsss') {
            updateMetricsPanel(evaluateDsssMetrics());
          } else {
            updateMetricsPanel(simulateFhss());
          }
        }
      } else {
        lastFrameTs = null;
      }

      rafId = requestAnimationFrame(animationLoop);
    }

    // Persist quiz selections & report conclusions across language switches
    container.querySelectorAll('#ss-pane-tasks input[type="radio"]').forEach(r => {
      r.addEventListener('change', () => {
        const idx = parseInt(r.name.replace('ss-q-', ''), 10);
        quizSelections[idx] = parseInt(r.value, 10);
      });
    });

    const conclInput = container.querySelector('#ss-report-conclusions');
    if (conclInput) {
      conclInput.addEventListener('input', (e) => {
        reportConclusions = e.target.value;
      });
    }

    function applyQuizFeedback() {
      let score = 0;
      quiz.forEach((item, idx) => {
        const card = container.querySelector(`.task-card[data-qidx="${idx}"]`);
        const checked = card.querySelector(`input[name="ss-q-${idx}"]:checked`);
        card.style.borderColor = 'var(--bg-card-border)';
        if (checked && parseInt(checked.value, 10) === item.correct) {
          score++;
          card.style.borderColor = '#10b981';
        } else {
          card.style.borderColor = '#ef4444';
        }
      });
      quizScoreText = `${score} / ${quiz.length}`;
      container.querySelector('#ss-quiz-result').textContent = `${L.quizScorePrefix} ${quizScoreText}`;
    }

    if (quizChecked) {
      applyQuizFeedback();
    }

    // Quiz handlers
    container.querySelector('#ss-check-quiz').addEventListener('click', () => {
      quizChecked = true;
      applyQuizFeedback();
    });

    container.querySelector('#ss-reset-quiz').addEventListener('click', () => {
      container.querySelectorAll('#ss-pane-tasks input[type="radio"]').forEach(r => (r.checked = false));
      container.querySelectorAll('#ss-pane-tasks .task-card').forEach(c => (c.style.borderColor = 'var(--bg-card-border)'));
      quizSelections = {};
      quizChecked = false;
      quizScoreText = '—';
      container.querySelector('#ss-quiz-result').textContent = '';
    });

    function updateReportMeta() {
      const metaEl = container.querySelector('#ss-report-meta');
      const now = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'ru-RU');
      metaEl.innerHTML = `
        <div><strong>${L.reportStudent}</strong> ${state.get('studentName')}</div>
        <div><strong>${L.reportDate}</strong> ${now}</div>
        <div><strong>${L.reportMode}</strong> ${mode.toUpperCase()}</div>
        <div><strong>${L.reportBits}</strong> <code>${parseBits(bitString)}</code></div>
        <div><strong>${L.reportRecovered}</strong> <code>${lastMetrics.recovered}</code></div>
        <div><strong>${L.reportGp}</strong> <code>${lastMetrics.gp} dB</code></div>
        <div><strong>${L.reportBer}</strong> <code>${lastMetrics.ber}%</code></div>
        <div><strong>${L.reportQuiz}</strong> <code>${quizScoreText}</code></div>
      `;
    }

    container.querySelector('#ss-btn-print').addEventListener('click', () => window.print());
    container.querySelector('#ss-btn-copy').addEventListener('click', () => {
      const conclusions = container.querySelector('#ss-report-conclusions').value || '—';
      const text = [
        L.reportTitle,
        `${L.reportStudent} ${state.get('studentName')}`,
        `${L.reportMode} ${mode.toUpperCase()}`,
        `${L.reportBits} ${parseBits(bitString)}`,
        `${L.reportRecovered} ${lastMetrics.recovered}`,
        `${L.reportGp} ${lastMetrics.gp} dB`,
        `${L.reportBer} ${lastMetrics.ber}%`,
        `${L.reportQuiz} ${quizScoreText}`,
        `${L.reportConclusions}\n${conclusions}`
      ].join('\n');
      navigator.clipboard?.writeText(text).then(() => alert(L.copiedMsg));
    });

    renderSimControls();
    setupCanvases();
    renderMetricsAndFrame();
    updateReportMeta();
    rafId = requestAnimationFrame(animationLoop);
  }

  function onLangChange() {
    if (rootContainer) {
      render(rootContainer);
    }
  }

  return { render, onLangChange, destroy: stopLoop };
}
