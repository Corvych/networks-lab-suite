import { CODES, WALSH_8, shiftCode, correlate } from './codes.js';
import { parseBits, simulateDsss, sinc2 } from './dsss.js';
import { makeSequence, simulateFhss, HOP_COUNT } from './fhss.js';
import { DSSS_PRESETS, FHSS_BT_BAD } from './presets.js';

const C = {
  cyan: '#00f0ff', purple: '#a855f7', emerald: '#10b981', rose: '#f43f5e',
  amber: '#f59e0b', sky: '#38bdf8', blue: '#3b82f6',
  bg: '#030712', grid: 'rgba(148,163,184,0.10)', text: '#e2e8f0', dim: '#64748b'
};
const MONO = '"JetBrains Mono", monospace';

function fitCanvas(canvas) {
  if (!canvas) return null;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (w <= 0 || h <= 0) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.floor(w * dpr), H = Math.floor(h * dpr);
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

export class SpreadWorkbench {
  constructor(container) {
    this.container = container;
    this.mode = 'dsss';
    this.playing = true;
    this.speed = 1;
    this.scan = 0;
    this.shimmer = 0;

    this.d = {
      bitsStr: '10110010', codeId: 'barker11', rb: 1, noise: 5,
      jamOn: false, jamAmp: 2, jamFreq: 3, chipErrors: 0, rxShift: 0, seed: 42
    };
    this.f = {
      channels: 8, afh: false, seed: 7, bad: new Set([5]),
      sequence: makeSequence(8, 7), cursor: 0, acc: 0, speed: 1
    };
    this.c = { rowA: 1, rowB: 2, bitA: 1, bitB: -1, desync: 0 };

    this.buildUI();
    this.bind();
    this.computeDsss();
    this.computeFhss();
    this.computeCdma();
    this.syncControls();
    this.updateReadouts();

    this.resizeHandler = () => this.refresh();
    window.addEventListener('resize', this.resizeHandler);
    this.lastTs = 0;
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
  }

  /* ---------------- UI ---------------- */

  buildUI() {
    const presetOpts = Object.entries(DSSS_PRESETS)
      .map(([id, p]) => `<option value="${id}">${p.label}</option>`).join('');
    const codeOpts = Object.values(CODES)
      .map(c => `<option value="${c.id}">${c.label}</option>`).join('');
    const walshOpts = WALSH_8.map((_, i) => `<option value="${i}">Уолш W${i}</option>`).join('');

    this.container.innerHTML = `
      <div class="l2-workbench">
        <div class="l2-mode-tabs">
          <button class="l2-mode-btn active" data-l2mode="dsss">📡 DSSS · Баркер-11</button>
          <button class="l2-mode-btn" data-l2mode="fhss">🔀 FHSS · Bluetooth</button>
          <button class="l2-mode-btn" data-l2mode="cdma">👥 CDMA · Уолш</button>
          <div class="l2-transport">
            <button class="l2-btn l2-btn-ghost" id="l2-play" title="Пауза / продолжить анимацию">⏸ Пауза</button>
          </div>
        </div>

        <!-- ============ DSSS ============ -->
        <div class="l2-pane active" id="l2-pane-dsss">
          <div class="l2-layout">
            <aside class="l2-controls l2-scroll">
              <div class="l2-ctrl-group">
                <div class="l2-ctrl-title">Источник и код</div>
                <label class="l2-label">Битовая последовательность</label>
                <div class="l2-row">
                  <input class="l2-input" id="l2-bits" maxlength="16" spellcheck="false" value="10110010" />
                  <button class="l2-btn l2-btn-icon" id="l2-rand" title="Случайные биты">🎲</button>
                </div>
                <label class="l2-label">Код расширения</label>
                <select class="l2-select" id="l2-code">${codeOpts}</select>
                <label class="l2-label">Скорость данных Rb: <b id="l2-rb-val">1.00 Мбит/с</b></label>
                <input type="range" class="l2-range" id="l2-rb" min="0.25" max="2" step="0.25" value="1" />
              </div>

              <div class="l2-ctrl-group">
                <div class="l2-ctrl-title">Канал</div>
                <label class="l2-label">Шум (AWGN): <b id="l2-noise-val">5%</b></label>
                <input type="range" class="l2-range" id="l2-noise" min="0" max="50" step="1" value="5" />
                <label class="l2-check"><input type="checkbox" id="l2-jam" /> Узкополосная помеха (глушилка)</label>
                <label class="l2-label">Амплитуда помехи: <b id="l2-jam-amp-val">×2.0</b></label>
                <input type="range" class="l2-range l2-range-rose" id="l2-jam-amp" min="0" max="5" step="0.1" value="2" />
                <label class="l2-label">Сдвиг частоты помехи: <b id="l2-jam-f-val">+3.0 МГц</b></label>
                <input type="range" class="l2-range l2-range-rose" id="l2-jam-f" min="-10" max="10" step="0.5" value="3" />
                <label class="l2-label">Битые чипы на бит: <b id="l2-err-val">0</b></label>
                <input type="range" class="l2-range l2-range-amber" id="l2-err" min="0" max="11" step="1" value="0" />
              </div>

              <div class="l2-ctrl-group">
                <div class="l2-ctrl-title">Приёмник</div>
                <label class="l2-label">Сдвиг кода приёмника: <b id="l2-shift-val">0 чипов</b></label>
                <input type="range" class="l2-range l2-range-purple" id="l2-shift" min="0" max="10" step="1" value="0" />
                <div class="l2-hint" id="l2-shift-hint">Трафарет лег точно — корреляция ±N.</div>
              </div>

              <div class="l2-ctrl-group">
                <div class="l2-ctrl-title">Анимация и пресеты</div>
                <label class="l2-label">Скорость анимации: <b id="l2-speed-val">×1.0</b></label>
                <input type="range" class="l2-range" id="l2-speed" min="0.25" max="3" step="0.25" value="1" />
                <select class="l2-select" id="l2-preset">${presetOpts}</select>
                <div class="l2-row">
                  <button class="l2-btn" id="l2-preset-load">Загрузить</button>
                  <button class="l2-btn l2-btn-ghost" id="l2-reset">Сброс</button>
                </div>
              </div>
            </aside>

            <div class="l2-viz">
              <div class="l2-metrics" id="l2-metrics"></div>
              <div class="l2-card">
                <div class="l2-card-head">Осциллограф тракта: данные → код → эфир → приём</div>
                <canvas class="l2-canvas l2-canvas-wave" id="l2-wave"></canvas>
              </div>
              <div class="l2-spec-row">
                <div class="l2-card">
                  <div class="l2-card-head l2-head-rose">В канале · ДО коррелятора</div>
                  <canvas class="l2-canvas l2-canvas-spec" id="l2-spec-before"></canvas>
                </div>
                <div class="l2-card">
                  <div class="l2-card-head l2-head-emerald">ПОСЛЕ коррелятора</div>
                  <canvas class="l2-canvas l2-canvas-spec" id="l2-spec-after"></canvas>
                </div>
              </div>
              <div class="l2-card">
                <div class="l2-card-head">Корреляция по битам (трафарет)</div>
                <canvas class="l2-canvas l2-canvas-corr" id="l2-corr"></canvas>
                <div class="l2-decoded" id="l2-decoded"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- ============ FHSS ============ -->
        <div class="l2-pane" id="l2-pane-fhss">
          <div class="l2-layout">
            <aside class="l2-controls l2-scroll">
              <div class="l2-ctrl-group">
                <div class="l2-ctrl-title">Скачки</div>
                <label class="l2-label">Число каналов</label>
                <select class="l2-select" id="l2-ch">
                  <option value="8">8 · учебная модель</option>
                  <option value="16">16 · учебная модель</option>
                  <option value="79">79 · Bluetooth Classic</option>
                </select>
                <label class="l2-check"><input type="checkbox" id="l2-afh" /> AFH · адаптивные скачки</label>
                <label class="l2-label">Скорость анимации: <b id="l2-fspeed-val">×1.0</b></label>
                <input type="range" class="l2-range" id="l2-fspeed" min="0.25" max="4" step="0.25" value="1" />
                <div class="l2-row">
                  <button class="l2-btn" id="l2-seq-regen">🎲 Новое расписание</button>
                </div>
                <div class="l2-row">
                  <button class="l2-btn l2-btn-ghost" id="l2-bt-preset">Bluetooth-подобный</button>
                  <button class="l2-btn l2-btn-ghost" id="l2-bad-clear">Чистый эфир</button>
                </div>
              </div>
              <div class="l2-ctrl-group">
                <div class="l2-ctrl-title">Помеха · кликните каналы</div>
                <div class="l2-bad-strip l2-scroll" id="l2-bad-strip"></div>
                <div class="l2-hint">Красные каналы заняты глушилкой / Wi-Fi.</div>
              </div>
            </aside>
            <div class="l2-viz">
              <div class="l2-metrics" id="l2-fhss-stats"></div>
              <div class="l2-card">
                <div class="l2-card-head">Сетка «частота × время» · ${HOP_COUNT} скачков</div>
                <canvas class="l2-canvas l2-canvas-fhss" id="l2-fhss-canvas"></canvas>
                <div class="l2-hint" id="l2-fhss-note"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- ============ CDMA ============ -->
        <div class="l2-pane" id="l2-pane-cdma">
          <div class="l2-layout">
            <aside class="l2-controls l2-scroll">
              <div class="l2-ctrl-group">
                <div class="l2-ctrl-title">Абонент A</div>
                <label class="l2-label">Код</label>
                <select class="l2-select" id="l2-wa">${walshOpts}</select>
                <button class="l2-btn l2-bit-btn" id="l2-bita">Бит A: +1</button>
              </div>
              <div class="l2-ctrl-group">
                <div class="l2-ctrl-title">Абонент B</div>
                <label class="l2-label">Код</label>
                <select class="l2-select" id="l2-wb">${walshOpts}</select>
                <button class="l2-btn l2-bit-btn" id="l2-bitb">Бит B: −1</button>
                <label class="l2-label">Сдвиг B (рассинхронизация): <b id="l2-desync-val">0 чипов</b></label>
                <input type="range" class="l2-range l2-range-amber" id="l2-desync" min="0" max="7" step="1" value="0" />
              </div>
              <div class="l2-ctrl-group">
                <div class="l2-ctrl-title">Пояснение</div>
                <div class="l2-hint">Оба абонента передают в одной полосе и в одно время. Приёмник каждого прикладывает свой код-трафарет к общей сумме.</div>
              </div>
            </aside>
            <div class="l2-viz">
              <div class="l2-card">
                <div class="l2-card-head">Чипы в эфире: A + B = сумма</div>
                <div class="l2-cdma-rows" id="l2-cdma-rows"></div>
                <div class="l2-cdma-gauges" id="l2-cdma-gauges"></div>
                <div class="l2-hint" id="l2-cdma-note"></div>
              </div>
              <div class="l2-card">
                <div class="l2-card-head">Матрица взаимной корреляции Уолш-8 (нулевой сдвиг)</div>
                <canvas class="l2-canvas l2-canvas-matrix" id="l2-walsh-matrix"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  $ (id) { return this.container.querySelector('#' + id); }

  bind() {
    this.container.querySelectorAll('.l2-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.mode = btn.dataset.l2mode;
        this.container.querySelectorAll('.l2-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
        this.container.querySelectorAll('.l2-pane').forEach(p => p.classList.remove('active'));
        this.$('l2-pane-' + this.mode).classList.add('active');
        this.refresh();
      });
    });

    this.$('l2-play').addEventListener('click', () => {
      this.playing = !this.playing;
      this.$('l2-play').textContent = this.playing ? '⏸ Пауза' : '▶ Анимация';
    });

    // DSSS
    this.$('l2-bits').addEventListener('input', e => {
      const v = e.target.value.replace(/[^01]/g, '').slice(0, 16);
      if (v !== e.target.value) e.target.value = v;
      if (v.length) { this.d.bitsStr = v; this.computeDsss(); this.updateReadouts(); }
    });
    this.$('l2-rand').addEventListener('click', () => {
      const n = 8;
      let s = '';
      for (let i = 0; i < n; i++) s += Math.random() < 0.5 ? '0' : '1';
      this.d.bitsStr = s; this.$('l2-bits').value = s;
      this.computeDsss(); this.updateReadouts();
    });
    this.$('l2-code').addEventListener('change', e => {
      this.d.codeId = e.target.value;
      const N = CODES[this.d.codeId].chips.length;
      const sh = this.$('l2-shift'); sh.max = N - 1;
      if (this.d.rxShift > N - 1) { this.d.rxShift = 0; sh.value = 0; }
      const er = this.$('l2-err'); er.max = N;
      if (this.d.chipErrors > N) { this.d.chipErrors = 0; er.value = 0; }
      this.computeDsss(); this.syncControls(); this.updateReadouts();
    });
    const range = (id, key, fmt, after) => {
      this.$(id).addEventListener('input', e => {
        this.d[key] = Number(e.target.value);
        this.$(id + '-val').textContent = fmt(this.d[key]);
        if (after) after();
        this.computeDsss(); this.updateReadouts();
      });
    };
    range('l2-rb', 'rb', v => v.toFixed(2) + ' Мбит/с');
    range('l2-noise', 'noise', v => v + '%');
    range('l2-jam-amp', 'jamAmp', v => '×' + v.toFixed(1));
    range('l2-jam-f', 'jamFreq', v => (v >= 0 ? '+' : '') + v.toFixed(1) + ' МГц');
    range('l2-err', 'chipErrors', v => String(v));
    range('l2-shift', 'rxShift', v => v + ' чипов', () => {
      this.$('l2-shift-hint').textContent = this.d.rxShift === 0
        ? 'Трафарет лег точно — корреляция ±N.'
        : 'Трафарет съехал — корреляция схлопывается, приём ломается.';
    });
    this.$('l2-jam').addEventListener('change', e => {
      this.d.jamOn = e.target.checked; this.computeDsss(); this.updateReadouts();
    });
    this.$('l2-speed').addEventListener('input', e => {
      this.speed = Number(e.target.value);
      this.$('l2-speed-val').textContent = '×' + this.speed.toFixed(2).replace(/0$/, '');
    });
    this.$('l2-preset-load').addEventListener('click', () => {
      const p = DSSS_PRESETS[this.$('l2-preset').value];
      if (!p) return;
      Object.assign(this.d, p.patch);
      const N = CODES[this.d.codeId].chips.length;
      this.$('l2-shift').max = N - 1; this.$('l2-err').max = N;
      this.computeDsss(); this.syncControls(); this.updateReadouts();
    });
    this.$('l2-reset').addEventListener('click', () => {
      Object.assign(this.d, {
        bitsStr: '10110010', codeId: 'barker11', rb: 1, noise: 5,
        jamOn: false, jamAmp: 2, jamFreq: 3, chipErrors: 0, rxShift: 0
      });
      this.$('l2-shift').max = 10; this.$('l2-err').max = 11;
      this.computeDsss(); this.syncControls(); this.updateReadouts();
    });

    // FHSS
    this.$('l2-ch').addEventListener('change', e => {
      this.f.channels = Number(e.target.value);
      this.f.bad = new Set([...this.f.bad].filter(c => c < this.f.channels));
      this.f.sequence = makeSequence(this.f.channels, this.f.seed);
      this.f.cursor = 0;
      this.computeFhss(); this.renderBadStrip(); this.updateReadouts();
    });
    this.$('l2-afh').addEventListener('change', e => {
      this.f.afh = e.target.checked; this.computeFhss(); this.updateReadouts();
    });
    this.$('l2-fspeed').addEventListener('input', e => {
      this.f.speed = Number(e.target.value);
      this.$('l2-fspeed-val').textContent = '×' + this.f.speed.toFixed(2).replace(/0$/, '');
    });
    this.$('l2-seq-regen').addEventListener('click', () => {
      this.f.seed = Math.floor(Math.random() * 1e6);
      this.f.sequence = makeSequence(this.f.channels, this.f.seed);
      this.f.cursor = 0;
      this.computeFhss(); this.updateReadouts();
    });
    this.$('l2-bt-preset').addEventListener('click', () => {
      this.f.channels = 79;
      this.f.bad = new Set(FHSS_BT_BAD);
      this.f.afh = false;
      this.f.sequence = makeSequence(79, this.f.seed);
      this.f.cursor = 0;
      this.computeFhss(); this.syncControls(); this.renderBadStrip(); this.updateReadouts();
    });
    this.$('l2-bad-clear').addEventListener('click', () => {
      this.f.bad = new Set();
      this.computeFhss(); this.renderBadStrip(); this.updateReadouts();
    });

    // CDMA
    this.$('l2-wa').addEventListener('change', e => { this.c.rowA = Number(e.target.value); this.computeCdma(); this.updateReadouts(); });
    this.$('l2-wb').addEventListener('change', e => { this.c.rowB = Number(e.target.value); this.computeCdma(); this.updateReadouts(); });
    this.$('l2-bita').addEventListener('click', () => { this.c.bitA = -this.c.bitA; this.computeCdma(); this.syncControls(); this.updateReadouts(); });
    this.$('l2-bitb').addEventListener('click', () => { this.c.bitB = -this.c.bitB; this.computeCdma(); this.syncControls(); this.updateReadouts(); });
    this.$('l2-desync').addEventListener('input', e => {
      this.c.desync = Number(e.target.value);
      this.$('l2-desync-val').textContent = this.c.desync + ' чипов';
      this.computeCdma(); this.updateReadouts();
    });

    this.renderBadStrip();
  }

  renderBadStrip() {
    const strip = this.$('l2-bad-strip');
    strip.innerHTML = '';
    strip.classList.toggle('compact', this.f.channels > 16);
    for (let ch = 0; ch < this.f.channels; ch++) {
      const b = document.createElement('button');
      b.className = 'l2-bad-cell' + (this.f.bad.has(ch) ? ' bad' : '');
      b.textContent = ch;
      b.title = 'Канал ' + ch;
      b.addEventListener('click', () => {
        if (this.f.bad.has(ch)) this.f.bad.delete(ch); else this.f.bad.add(ch);
        b.classList.toggle('bad', this.f.bad.has(ch));
        this.computeFhss(); this.updateReadouts();
      });
      strip.appendChild(b);
    }
  }

  syncControls() {
    this.$('l2-bits').value = this.d.bitsStr;
    this.$('l2-code').value = this.d.codeId;
    this.$('l2-rb').value = this.d.rb; this.$('l2-rb-val').textContent = this.d.rb.toFixed(2) + ' Мбит/с';
    this.$('l2-noise').value = this.d.noise; this.$('l2-noise-val').textContent = this.d.noise + '%';
    this.$('l2-jam').checked = this.d.jamOn;
    this.$('l2-jam-amp').value = this.d.jamAmp; this.$('l2-jam-amp-val').textContent = '×' + this.d.jamAmp.toFixed(1);
    this.$('l2-jam-f').value = this.d.jamFreq; this.$('l2-jam-f-val').textContent = (this.d.jamFreq >= 0 ? '+' : '') + this.d.jamFreq.toFixed(1) + ' МГц';
    this.$('l2-err').value = this.d.chipErrors; this.$('l2-err-val').textContent = String(this.d.chipErrors);
    this.$('l2-shift').value = this.d.rxShift; this.$('l2-shift-val').textContent = this.d.rxShift + ' чипов';
    this.$('l2-shift-hint').textContent = this.d.rxShift === 0
      ? 'Трафарет лег точно — корреляция ±N.'
      : 'Трафарет съехал — корреляция схлопывается, приём ломается.';
    this.$('l2-ch').value = String(this.f.channels);
    this.$('l2-afh').checked = this.f.afh;
    this.$('l2-wa').value = String(this.c.rowA);
    this.$('l2-wb').value = String(this.c.rowB);
    this.$('l2-bita').textContent = 'Бит A: ' + (this.c.bitA > 0 ? '+1' : '−1');
    this.$('l2-bitb').textContent = 'Бит B: ' + (this.c.bitB > 0 ? '+1' : '−1');
    this.$('l2-desync').value = this.c.desync;
    this.$('l2-desync-val').textContent = this.c.desync + ' чипов';
  }

  /* ---------------- Compute ---------------- */

  computeDsss() {
    this.sim = simulateDsss({ ...this.d, bits: parseBits(this.d.bitsStr) });
  }
  computeFhss() {
    this.fsim = simulateFhss({
      channels: this.f.channels, sequence: this.f.sequence,
      badSet: this.f.bad, afh: this.f.afh
    });
  }
  computeCdma() {
    const A = WALSH_8[this.c.rowA];
    const B = shiftCode(WALSH_8[this.c.rowB], this.c.desync);
    const chipsA = A.map(x => x * this.c.bitA);
    const chipsB = B.map(x => x * this.c.bitB);
    const sum = chipsA.map((x, i) => x + chipsB[i]);
    const zA = correlate(sum, A) / 8;
    const zB = correlate(sum, WALSH_8[this.c.rowB]) / 8;
    const cross = correlate(A, B);
    this.csim = {
      A, B, chipsA, chipsB, sum, zA, zB, cross,
      decA: zA > 0 ? 1 : -1, decB: zB > 0 ? 1 : -1
    };
  }

  /* ---------------- DOM readouts ---------------- */

  updateReadouts() {
    const s = this.sim;
    const metric = (label, value, cls = '') =>
      `<div class="l2-metric ${cls}"><span class="l2-metric-val">${value}</span><span class="l2-metric-label">${label}</span></div>`;
    this.$('l2-metrics').innerHTML =
      metric('N · чипов/бит', s.N) +
      metric('Rc · Мчип/с', s.rc.toFixed(2)) +
      metric('Gp · дБ', s.gp.toFixed(1), 'l2-metric-purple') +
      metric('B ≈ 2Rc · МГц', s.bandwidth.toFixed(1)) +
      metric('Ошибок', s.errors + ' / ' + s.bits.length, s.errors ? 'l2-metric-rose' : 'l2-metric-emerald') +
      metric('BER', (s.ber * 100).toFixed(1) + '%', s.ber ? 'l2-metric-rose' : 'l2-metric-emerald');

    this.$('l2-decoded').innerHTML = s.results.map((r, i) => `
      <div class="l2-dec-chip ${r.ok ? (r.weak ? 'weak' : 'ok') : 'bad'}" title="Бит ${i + 1}: z = ${r.z.toFixed(2)}">
        <span class="l2-dec-tx">${r.bit}</span>
        <span class="l2-dec-arrow">→</span>
        <span class="l2-dec-rx">${r.decoded}</span>
        <span class="l2-dec-z">${r.z >= 0 ? '+' : ''}${r.z.toFixed(1)}</span>
      </div>`).join('');

    const f = this.fsim;
    const pct = x => (x * 100).toFixed(1) + '%';
    this.$('l2-fhss-stats').innerHTML =
      metric('Скачков', f.total) +
      metric('Попаданий без AFH', f.hitsRaw + ' (' + pct(f.lossRaw) + ')', f.hitsRaw ? 'l2-metric-rose' : 'l2-metric-emerald') +
      metric('Попаданий сейчас', f.hits + ' (' + pct(f.loss) + ')', f.hits ? 'l2-metric-rose' : 'l2-metric-emerald') +
      metric('AFH', this.f.afh ? 'ВКЛ' : 'выкл', this.f.afh ? 'l2-metric-emerald' : '') +
      metric('Dwell', this.f.channels === 79 ? '625 мкс' : 'учебный');
    this.$('l2-fhss-note').textContent = this.f.channels === 79
      ? 'Bluetooth Classic: 79 каналов по 1 МГц, 1600 скачков/с. Красные строки — занятые каналы; жёлтые клетки — скачки, перенаправленные AFH.'
      : 'Учебная модель. Красные строки — помеха. Включите AFH: скачки на плохие каналы перенаправляются на свободные (жёлтая обводка).';

    const cs = this.csim;
    const row = (label, chips, cls) => `
      <div class="l2-cdma-row">
        <span class="l2-cdma-label">${label}</span>
        ${chips.map(v => `<span class="l2-chip ${v > 0 ? 'pos' : v < 0 ? 'neg' : 'zero'} ${cls || ''}">${v > 0 ? '+' : v < 0 ? '−' : '0'}</span>`).join('')}
      </div>`;
    this.$('l2-cdma-rows').innerHTML =
      row('A · W' + this.c.rowA, cs.chipsA) +
      row('B · W' + this.c.rowB + (this.c.desync ? ' ⟶' + this.c.desync : ''), cs.chipsB) +
      row('Σ эфир', cs.sum, 'sum');

    const gauge = (name, z, dec, tx) => {
      const ok = dec === tx;
      const w = Math.min(100, Math.abs(z) / 2 * 100);
      return `
        <div class="l2-gauge ${ok ? 'ok' : 'bad'}">
          <div class="l2-gauge-head">Приёмник ${name}: z = ${z >= 0 ? '+' : ''}${z.toFixed(2)} → бит ${dec > 0 ? '+1' : '−1'} ${ok ? '✓' : '✗'}</div>
          <div class="l2-gauge-track"><div class="l2-gauge-fill" style="width:${w}%"></div></div>
        </div>`;
    };
    this.$('l2-cdma-gauges').innerHTML = gauge('A', cs.zA, cs.decA, this.c.bitA) + gauge('B', cs.zB, cs.decB, this.c.bitB);
    this.$('l2-cdma-note').textContent = this.c.rowA === this.c.rowB
      ? 'Абоненты выбрали один код — это не CDMA, а коллизия: приёмники видят сумму.'
      : this.c.desync === 0
        ? 'Коды ортогональны (взаимная корреляция = 0): каждый приёмник видит только свой бит.'
        : 'Сдвиг ' + this.c.desync + ' чип(ов) ломает ортогональность: взаимная корреляция = ' + cs.cross + '. Абоненты мешают друг другу.';

    this.drawCorr();
    this.drawWave();
    this.drawSpectra();
    this.drawFhss();
    this.drawMatrix();
  }

  /* ---------------- Canvas ---------------- */

  refresh() {
    this.drawWave(); this.drawSpectra(); this.drawCorr(); this.drawFhss(); this.drawMatrix();
  }

  drawWave() {
    const f = fitCanvas(this.$('l2-wave'));
    if (!f) return;
    const { ctx, w, h } = f;
    const s = this.sim;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);

    const lanes = [
      { name: 'ДАННЫЕ', color: C.cyan },
      { name: 'КОД TX', color: C.purple },
      { name: 'ЭФИР (чипы)', color: C.sky },
      { name: 'ПРИЁМ + помеха', color: C.emerald }
    ];
    const padL = 118, padR = 14;
    const laneH = (h - 16) / lanes.length;
    const plotW = w - padL - padR;
    const total = s.tx.length;
    const chipW = plotW / total;

    lanes.forEach((lane, li) => {
      const y0 = 8 + li * laneH;
      const mid = y0 + laneH / 2;
      const amp = laneH * 0.32;
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padL, mid); ctx.lineTo(w - padR, mid); ctx.stroke();
      ctx.fillStyle = lane.color; ctx.font = '700 10px ' + MONO; ctx.textAlign = 'left';
      ctx.fillText(lane.name, 10, mid + 3);

      const drawStep = (vals, analog = false) => {
        ctx.save();
        ctx.strokeStyle = lane.color; ctx.shadowColor = lane.color; ctx.shadowBlur = 8; ctx.lineWidth = 1.8;
        ctx.beginPath();
        if (analog) {
          vals.forEach((v, i) => {
            const x = padL + i * chipW + chipW / 2;
            const y = mid - Math.max(-1.6, Math.min(1.6, v)) * amp / 1.6;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          });
        } else {
          let prevY = mid - vals[0] * amp;
          ctx.moveTo(padL, prevY);
          vals.forEach((v, i) => {
            const x1 = padL + (i + 1) * chipW;
            const y = mid - v * amp;
            ctx.lineTo(x1 - chipW * 0.001, prevY);
            ctx.lineTo(x1, y);
            prevY = y;
          });
        }
        ctx.stroke();
        ctx.restore();
      };

      if (li === 0) {
        const vals = [];
        s.bits.forEach(b => { for (let i = 0; i < s.N; i++) vals.push(b === 1 ? 1 : -1); });
        drawStep(vals);
        ctx.fillStyle = 'rgba(226,232,240,0.85)'; ctx.font = '700 10px ' + MONO; ctx.textAlign = 'center';
        s.bits.forEach((b, bi) => ctx.fillText(String(b), padL + (bi + 0.5) * s.N * chipW, y0 + 12));
      } else if (li === 1) {
        const vals = [];
        for (let i = 0; i < total; i++) vals.push(s.code[i % s.N]);
        drawStep(vals);
      } else if (li === 2) {
        drawStep(s.tx);
      } else {
        drawStep(s.rx, true);
        ctx.fillStyle = C.rose;
        s.flipped.forEach(pos => {
          const x = padL + pos * chipW + chipW / 2;
          ctx.beginPath(); ctx.arc(x, y0 + laneH - 6, 2.4, 0, Math.PI * 2); ctx.fill();
        });
      }

      // границы битов
      ctx.strokeStyle = 'rgba(148,163,184,0.14)';
      for (let b = 1; b < s.bits.length; b++) {
        const x = padL + b * s.N * chipW;
        ctx.beginPath(); ctx.moveTo(x, y0 + 2); ctx.lineTo(x, y0 + laneH - 2); ctx.stroke();
      }
    });

    // сканирующий курсор
    const cx = padL + this.scan * plotW;
    ctx.strokeStyle = 'rgba(0,240,255,0.55)'; ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx, 6); ctx.lineTo(cx, h - 6); ctx.stroke();
    ctx.setLineDash([]);
  }

  drawSpectra() {
    this.drawSpec(this.$('l2-spec-before'), false);
    this.drawSpec(this.$('l2-spec-after'), true);
  }

  drawSpec(canvas, after) {
    const f = fitCanvas(canvas);
    if (!f) return;
    const { ctx, w, h } = f;
    const s = this.sim;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);

    const fMax = Math.max(16, s.rc * 1.25);
    const yBase = h - 24, top = 26;
    const fToX = fr => (fr + fMax) / (2 * fMax) * w;

    ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    ctx.fillStyle = C.dim; ctx.font = '600 9px ' + MONO; ctx.textAlign = 'center';
    for (let i = -4; i <= 4; i++) {
      const fr = i * fMax / 4;
      const x = fToX(fr);
      ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, yBase); ctx.stroke();
      ctx.fillText(fr.toFixed(0), x, yBase + 14);
    }
    ctx.fillText('МГц', w - 16, yBase + 14);

    const noiseFloor = 0.03 + (s.noise / 100) * 0.12 * (after ? 1 / s.N * 3 : 1);
    const curve = (fn, color, fill) => {
      ctx.save();
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const fr = (x / w) * 2 * fMax - fMax;
        const v = Math.max(0.004, fn(fr));
        const y = yBase - Math.min(1, v) * (yBase - top);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 9; ctx.lineWidth = 2;
      ctx.stroke();
      if (fill) {
        ctx.lineTo(w, yBase); ctx.lineTo(0, yBase); ctx.closePath();
        ctx.shadowBlur = 0; ctx.fillStyle = fill; ctx.fill();
      }
      ctx.restore();
    };

    // шумовой пол с живым дрожанием
    ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const n = noiseFloor * (0.6 + 0.4 * Math.sin(x * 0.7 + this.shimmer * 3) * Math.sin(x * 0.13 + this.shimmer));
      ctx.lineTo(x, yBase - Math.abs(n) * (yBase - top));
    }
    ctx.stroke();

    const jam = this.d.jamOn ? this.d.jamAmp : 0;
    if (!after) {
      curve(fr => sinc2(fr / s.rc) * 0.85, C.sky, 'rgba(56,189,248,0.10)');
      if (jam > 0) {
        curve(fr => jam * 0.55 * Math.exp(-0.5 * Math.pow((fr - this.d.jamFreq) / 0.45, 2)), C.rose, 'rgba(244,63,94,0.14)');
      }
      ctx.fillStyle = C.sky; ctx.font = '700 9.5px ' + MONO; ctx.textAlign = 'left';
      ctx.fillText('DSSS: широкий, под шумом', 10, 16);
      if (jam > 0) { ctx.fillStyle = C.rose; ctx.fillText('помеха ×' + jam.toFixed(1), 10, 16 + 11); }
    } else {
      curve(fr => sinc2(fr / s.rb) * 0.9, C.emerald, 'rgba(16,185,129,0.12)');
      if (jam > 0) {
        curve(fr => (jam * 0.55 / s.N) * sinc2((fr - this.d.jamFreq * 0.2) / s.rc) * 2.2, C.rose, 'rgba(244,63,94,0.07)');
      }
      ctx.fillStyle = C.emerald; ctx.font = '700 9.5px ' + MONO; ctx.textAlign = 'left';
      ctx.fillText('сигнал собран обратно', 10, 16);
      if (jam > 0) { ctx.fillStyle = C.rose; ctx.fillText('помеха размазана ÷N', 10, 16 + 11); }
    }
  }

  drawCorr() {
    const f = fitCanvas(this.$('l2-corr'));
    if (!f) return;
    const { ctx, w, h } = f;
    const s = this.sim;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
    const mid = h / 2;
    const scale = (h / 2 - 22) / Math.max(s.N, 4);
    const bw = w / s.results.length;

    ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(w, mid); ctx.stroke();
    ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(148,163,184,0.2)';
    [s.N, -s.N].forEach(v => {
      const y = mid - v * scale;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.fillStyle = C.dim; ctx.font = '600 9px ' + MONO; ctx.textAlign = 'left';
    ctx.fillText('+' + s.N, 4, mid - s.N * scale - 3);
    ctx.fillText('−' + s.N, 4, mid + s.N * scale + 9);

    s.results.forEach((r, i) => {
      const x = i * bw + bw * 0.22;
      const barW = bw * 0.56;
      const y = mid - r.z * scale;
      const color = r.ok ? (r.weak ? C.amber : C.emerald) : C.rose;
      ctx.save();
      ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 10;
      ctx.fillRect(x, Math.min(mid, y), barW, Math.max(2, Math.abs(r.z * scale)));
      ctx.restore();
      ctx.fillStyle = C.text; ctx.font = '700 9.5px ' + MONO; ctx.textAlign = 'center';
      ctx.fillText((r.z >= 0 ? '+' : '') + r.z.toFixed(1), i * bw + bw / 2, r.z >= 0 ? y - 5 : y + 12);
    });
  }

  drawFhss() {
    const f = fitCanvas(this.$('l2-fhss-canvas'));
    if (!f) return;
    const { ctx, w, h } = f;
    const fs = this.fsim;
    const ch = this.f.channels;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);

    const padL = ch <= 16 ? 34 : 26;
    const rowH = (h - 10) / ch;
    const colW = (w - padL - 8) / HOP_COUNT;

    // строки-помехи
    this.f.bad.forEach(b => {
      ctx.fillStyle = 'rgba(244,63,94,0.13)';
      ctx.fillRect(padL, 5 + b * rowH, w - padL - 8, rowH);
    });

    if (rowH >= 13) {
      ctx.fillStyle = C.dim; ctx.font = '600 9px ' + MONO; ctx.textAlign = 'right';
      for (let c = 0; c < ch; c++) ctx.fillText(String(c), padL - 5, 5 + c * rowH + rowH / 2 + 3);
    } else {
      ctx.fillStyle = C.dim; ctx.font = '600 8px ' + MONO; ctx.textAlign = 'right';
      for (let c = 0; c < ch; c += 10) ctx.fillText(String(c), padL - 4, 5 + c * rowH + rowH / 2 + 3);
    }

    const cursor = Math.floor(this.f.cursor);
    fs.hops.forEach((hop, i) => {
      const x = padL + i * colW;
      const past = i <= cursor;
      const yU = 5 + hop.used * rowH;
      const cellH = Math.max(2, rowH - 2);
      const cellW = Math.max(2, colW - 2);

      if (hop.remapped) {
        const yO = 5 + hop.orig * rowH;
        ctx.strokeStyle = 'rgba(245,158,11,0.5)'; ctx.setLineDash([2, 2]); ctx.lineWidth = 1;
        ctx.strokeRect(x + 1, yO + 1, cellW, cellH);
        ctx.setLineDash([]);
      }
      const color = hop.hit ? C.rose : hop.remapped ? C.amber : (this.f.afh ? C.emerald : C.cyan);
      ctx.save();
      ctx.globalAlpha = past ? 1 : 0.28;
      ctx.fillStyle = color;
      if (i === cursor) { ctx.shadowColor = color; ctx.shadowBlur = 12; }
      ctx.fillRect(x + 1, yU + 1, cellW, cellH);
      ctx.restore();
    });

    // курсор
    const cx = padL + cursor * colW;
    ctx.strokeStyle = 'rgba(226,232,240,0.5)'; ctx.lineWidth = 1;
    ctx.strokeRect(cx, 4, colW, h - 8);
  }

  drawMatrix() {
    const f = fitCanvas(this.$('l2-walsh-matrix'));
    if (!f) return;
    const { ctx, w, h } = f;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
    const n = 8;
    const pad = 26;
    const cell = Math.min((w - pad - 10) / n, (h - pad - 10) / n);
    const ox = (w - cell * n) / 2, oy = (h - cell * n) / 2;

    ctx.fillStyle = C.dim; ctx.font = '600 9px ' + MONO; ctx.textAlign = 'center';
    for (let i = 0; i < n; i++) {
      ctx.fillText('W' + i, ox + (i + 0.5) * cell, oy - 6);
      ctx.fillText('W' + i, ox - 14, oy + (i + 0.5) * cell + 3);
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const v = correlate(WALSH_8[i], WALSH_8[j]) / 8;
        const x = ox + j * cell, y = oy + i * cell;
        const sel = (i === this.c.rowA && j === this.c.rowB) || (i === this.c.rowB && j === this.c.rowA);
        ctx.fillStyle = v === 1 ? 'rgba(16,185,129,0.75)' : v === 0 ? 'rgba(148,163,184,0.08)' : 'rgba(244,63,94,0.6)';
        ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        if (sel) { ctx.strokeStyle = C.amber; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, cell - 2, cell - 2); }
        if (cell >= 26) {
          ctx.fillStyle = v === 0 ? C.dim : '#fff';
          ctx.font = '700 10px ' + MONO;
          ctx.fillText(String(v), x + cell / 2, y + cell / 2 + 3);
        }
      }
    }
  }

  /* ---------------- Loop / lifecycle ---------------- */

  loop(ts) {
    const dt = this.lastTs ? Math.min(0.1, (ts - this.lastTs) / 1000) : 0.016;
    this.lastTs = ts;
    if (this.playing) {
      this.scan = (this.scan + dt * 0.12 * this.speed) % 1;
      this.shimmer += dt * this.speed;
      this.f.acc += dt * this.f.speed;
      const hopDur = 0.45;
      while (this.f.acc >= hopDur) {
        this.f.acc -= hopDur;
        this.f.cursor = (this.f.cursor + 1) % HOP_COUNT;
      }
    }
    if (this.mode === 'dsss') { this.drawWave(); this.drawSpectra(); }
    else if (this.mode === 'fhss') { this.drawFhss(); }
    this.raf = requestAnimationFrame(this.loop);
  }

  getReportData() {
    const s = this.sim, f = this.fsim, cs = this.csim;
    return {
      dsss: {
        bits: s.bits.join(''), code: s.codeDef.label, N: s.N,
        rb: this.d.rb, rc: s.rc, gp: s.gp, bw: s.bandwidth,
        noise: this.d.noise, jamOn: this.d.jamOn, jamAmp: this.d.jamAmp, jamFreq: this.d.jamFreq,
        chipErrors: this.d.chipErrors, rxShift: this.d.rxShift,
        decoded: s.results.map(r => r.decoded).join(''),
        corr: s.results.map(r => r.z.toFixed(1)).join(', '),
        errors: s.errors, ber: s.ber
      },
      fhss: {
        channels: this.f.channels, afh: this.f.afh,
        bad: [...this.f.bad].sort((a, b) => a - b).join(', ') || '—',
        sequence: this.f.sequence.join(' '),
        total: f.total, hitsRaw: f.hitsRaw, hits: f.hits,
        lossRaw: f.lossRaw, loss: f.loss
      },
      cdma: {
        rowA: this.c.rowA, rowB: this.c.rowB, bitA: this.c.bitA, bitB: this.c.bitB,
        desync: this.c.desync, cross: cs.cross, zA: cs.zA, zB: cs.zB,
        okA: cs.decA === this.c.bitA, okB: cs.decB === this.c.bitB
      }
    };
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resizeHandler);
  }
}
