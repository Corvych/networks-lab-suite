import './lab2_1.css';
import { SpreadWorkbench } from './workbench.js';
import { renderTheory } from './theory.js';
import { state } from '../../core/state.js';
import { icons } from '../../core/icons.js';

const TASKS = [
  {
    tag: 'DSSS · расширение',
    q: 'Бит «0» (биполярный символ −1) расширяется кодом Баркера-11: + − + + − + + + − − −. Что полетит в эфир?',
    opts: [
      'Тот же код без изменений: + − + + − + + + − − −',
      'Инвертированный код: − + − − + − − − + + +',
      'Одиннадцать нулей подряд'
    ],
    correct: 1,
    why: 'Расширение — умножение знака: символ −1 переворачивает каждый чип кода (XOR бита с кодом).'
  },
  {
    tag: 'Скорости',
    q: 'Данные передаются со скоростью Rb = 1 Мбит/с, код содержит N = 11 чипов на бит. Какова чиповая скорость Rc?',
    opts: ['Rc = 1 Мчип/с', 'Rc = 11 Мчип/с', 'Rc = 0,09 Мчип/с'],
    correct: 1,
    why: 'Rc = N · Rb = 11 · 1 = 11 Мчип/с. Именно так работал Wi-Fi 802.11b.'
  },
  {
    tag: 'Выигрыш обработки',
    q: 'Чему равен выигрыш обработки Gp для кода длины N = 11?',
    opts: ['Gp = 10·lg(11) ≈ 10,4 дБ', 'Gp = 11 дБ ровно', 'Gp = 22 дБ'],
    correct: 0,
    why: 'Gp = 10·lg(N). Для N = 11 это ≈ 10,4 дБ — во столько раз корреляция ослабляет узкополосную помеху.'
  },
  {
    tag: 'Корреляционный приём',
    q: 'Приёмник умножил 11 принятых чипов на свой код и сложил: сумма z = −11. Какой бит передан?',
    opts: ['Бит 1', 'Бит 0', 'Бит определить нельзя'],
    correct: 1,
    why: 'z = −N означает, что пришёл инвертированный код, а это символ −1, то есть бит 0.'
  },
  {
    tag: 'Синхронизация',
    q: 'Код приёмника сдвинут на 1 чип относительно пришедшего сигнала Баркера-11. Что покажет коррелятор?',
    opts: ['Сумму ≈ 0 (у Баркера −1): приём ломается', 'Сумму +11: сдвиг не важен', 'Сумму +22: сигнал удвоится'],
    correct: 0,
    why: 'Автокорреляция Баркера вне нулевого сдвига равна −1. Без точной синхронизации трафарет не работает.'
  },
  {
    tag: 'Помеха',
    q: 'Что происходит с узкополосной помехой при despreading (умножении на код) в приёмнике DSSS?',
    opts: [
      'Она собирается в узкий пик и усиливается',
      'Она размазывается по широкой полосе, и в полосу данных попадает лишь ≈ 1/N её мощности',
      'Она исчезает полностью и мгновенно'
    ],
    correct: 1,
    why: 'Помеха не знает кода, поэтому операция «сборки» сигнала растягивает её. Это и есть «двойной фокус» DSSS.'
  },
  {
    tag: 'FHSS',
    q: '8 каналов, расписание скачков: 3, 7, 1, 5, 0, 6, 2, 4. Глушилка заняла канал 5. Сколько скачков поражено?',
    opts: ['Ни одного', '1 из 8', 'Все 8'],
    correct: 1,
    why: 'В расписании канал 5 встречается один раз. FHSS побеждает помеху уклонением, а не подавлением.'
  },
  {
    tag: 'AFH',
    q: 'Что изменится, если включить адаптивные скачки (AFH) и исключить канал 5 из расписания?',
    opts: [
      'Скачки на канал 5 исчезнут, поражённых фрагментов станет меньше',
      'Сигнал станет широкополосным, как в DSSS',
      'Скорость передачи удвоится'
    ],
    correct: 0,
    why: 'AFH вычёркивает занятые каналы из расписания — так Bluetooth сосуществует с Wi-Fi в 2,4 ГГц.'
  },
  {
    tag: 'DSSS vs FHSS',
    q: 'Чем принципиально отличается DSSS от FHSS?',
    opts: [
      'DSSS — это вид амплитудной модуляции, FHSS — частотной',
      'DSSS постоянно расширяет сигнал кодом; FHSS сохраняет узкий сигнал, но переносит его по частотам',
      'Отличий нет, это два названия одного метода'
    ],
    correct: 1,
    why: 'DSSS: каждый бит → N чипов, сигнал всегда широкий. FHSS: мгновенно узкий сигнал прыгает по каналам.'
  }
];

export function createLab2() {
  let workbench = null;
  let hashHandler = null;
  const answers = new Array(TASKS.length).fill(null);

  function destroy() {
    if (workbench) { workbench.destroy(); workbench = null; }
    if (hashHandler) { window.removeEventListener('hashchange', hashHandler); hashHandler = null; }
    document.body.classList.remove('lab2-active');
  }

  function render(container) {
    document.body.classList.add('lab2-active');
    const done = state.isLabCompleted('lab-2');

    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-shell-header">
          <div>
            <div class="lab-shell-breadcrumbs">
              <button class="breadcrumb-back" id="btn-back-catalog">
                ${icons.arrowLeft} Каталог лабораторных
              </button>
              <span class="breadcrumb-sep">/</span>
              <span class="breadcrumb-current">Работа №2: Метод расширения спектра (DSSS/FHSS/CDMA)</span>
            </div>
            <h1 class="lab-shell-title">
              Лабораторная работа №2: Метод расширения спектра (DSSS, FHSS) и кодовое разделение пользователей (CDMA)
            </h1>
          </div>
          <div class="lab-shell-actions">
            <button class="btn-secondary" id="btn-toggle-complete">
              ${icons.check} <span id="complete-btn-text">${done ? 'Выполнена ✓' : 'Отметить выполнение'}</span>
            </button>
          </div>
        </div>

        <div class="lab-nav-tabs">
          <button class="lab-tab-btn active" data-tab="theory">${icons.book} 1. Теоретические основы</button>
          <button class="lab-tab-btn" data-tab="sim">${icons.waveform} 2. Стенд расширения спектра</button>
          <button class="lab-tab-btn" data-tab="tasks">${icons.target} 3. Задания и самоконтроль</button>
          <button class="lab-tab-btn" data-tab="report">${icons.fileText} 4. Отчет студента</button>
        </div>

        <div class="lab-tab-pane active" id="pane-theory">${renderTheory()}</div>
        <div class="lab-tab-pane" id="pane-sim"><div id="l2-mount"></div></div>
        <div class="lab-tab-pane" id="pane-tasks">
          <div class="tasks-container">
            <div class="l2-score-bar">
              <span>Самоконтроль: <b id="l2-score">0</b> / ${TASKS.length}</span>
              <span class="l2-dim">Ответ проверяется кнопкой «Проверить». Можно пробовать снова.</span>
            </div>
            ${TASKS.map((t, i) => `
              <div class="task-card" data-task-card="${i}">
                <div class="task-header">
                  <span class="task-number-pill">Задание ${i + 1}</span>
                  <span class="l2-task-tag">${t.tag}</span>
                </div>
                <div class="task-question">${t.q}</div>
                <div class="quiz-options" data-task="${i}">
                  ${t.opts.map((o, j) => `
                    <label class="quiz-option-label">
                      <input type="radio" name="ss-task${i}" value="${j}" />
                      <span>${o}</span>
                    </label>`).join('')}
                </div>
                <div class="l2-task-actions">
                  <button class="l2-btn" data-check="${i}">Проверить</button>
                </div>
                <div class="quiz-feedback" id="feedback-ss-task-${i}"></div>
              </div>`).join('')}
          </div>
        </div>

        <div class="lab-tab-pane" id="pane-report">
          <div class="report-generator-box">
            <div class="l2-report-head">
              <div>
                <h2>Отчет по лабораторной работе</h2>
                <p class="l2-dim">Параметры и результаты экспериментов на стенде расширения спектра</p>
              </div>
              <button class="btn-primary" id="btn-print-report">${icons.download} Распечатать / Экспорт в PDF</button>
            </div>
            <div class="report-preview-sheet" id="printable-report">
              <div class="report-sheet-header">
                <h2>ОТЧЕТ ПО ЛАБОРАТОРНОЙ РАБОТЕ №2</h2>
                <p>Курс: Сети и телекоммуникации</p>
                <p>Тема: Метод расширения спектра (DSSS, FHSS) и кодовое разделение (CDMA)</p>
              </div>
              <div class="report-sheet-section">
                <strong>Студент:</strong> <span id="rep-name"></span><br/>
                <strong>Дата эксперимента:</strong> <span id="rep-date"></span>
              </div>
              <div class="report-sheet-section">
                <h3>1. DSSS · параметры тракта</h3>
                <p>Битовая последовательность: <strong id="rep-bits"></strong></p>
                <p>Код расширения: <strong id="rep-code"></strong>, N = <strong id="rep-n"></strong></p>
                <p>Rb = <strong id="rep-rb"></strong> Мбит/с → Rc = <strong id="rep-rc"></strong> Мчип/с</p>
                <p>Выигрыш обработки Gp = <strong id="rep-gp"></strong> дБ, полоса B ≈ <strong id="rep-bw"></strong> МГц</p>
                <p>Канал: шум <strong id="rep-noise"></strong>%, помеха <strong id="rep-jam"></strong>, битых чипов/бит: <strong id="rep-err"></strong>, сдвиг кода RX: <strong id="rep-shift"></strong></p>
              </div>
              <div class="report-sheet-section">
                <h3>2. DSSS · результаты приема</h3>
                <p>Корреляции по битам: <strong id="rep-corr"></strong></p>
                <p>Принятая последовательность: <strong id="rep-decoded"></strong></p>
                <p>Ошибок: <strong id="rep-errors"></strong>, BER = <strong id="rep-ber"></strong></p>
              </div>
              <div class="report-sheet-section">
                <h3>3. FHSS · скачки и помеха</h3>
                <p>Каналов: <strong id="rep-ch"></strong>, AFH: <strong id="rep-afh"></strong>, занятые каналы: <strong id="rep-bad"></strong></p>
                <p>Расписание: <span id="rep-seq" class="l2-mono-small"></span></p>
                <p>Попаданий без AFH: <strong id="rep-hits-raw"></strong>; с текущими настройками: <strong id="rep-hits"></strong></p>
              </div>
              <div class="report-sheet-section">
                <h3>4. CDMA · кодовое разделение</h3>
                <p>Коды: A = W<strong id="rep-wa"></strong>, B = W<strong id="rep-wb"></strong>; биты: A = <strong id="rep-ba"></strong>, B = <strong id="rep-bb"></strong></p>
                <p>Сдвиг B: <strong id="rep-desync"></strong> чипов, взаимная корреляция = <strong id="rep-cross"></strong></p>
                <p>Приём: A → <strong id="rep-za"></strong>, B → <strong id="rep-zb"></strong></p>
              </div>
              <div class="report-sheet-section">
                <h3>5. Выводы</h3>
                <p id="rep-conclusion"></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    workbench = new SpreadWorkbench(container.querySelector('#l2-mount'));

    container.querySelector('#btn-back-catalog').addEventListener('click', () => {
      destroy();
      window.location.hash = '#/';
    });
    hashHandler = () => {
      const h = window.location.hash;
      if (!h.includes('/lab/lab-2') && !h.includes('/lab/2')) destroy();
    };
    window.addEventListener('hashchange', hashHandler);

    const completeBtn = container.querySelector('#btn-toggle-complete');
    completeBtn.addEventListener('click', () => {
      const isDone = state.toggleLabCompleted('lab-2');
      container.querySelector('#complete-btn-text').textContent = isDone ? 'Выполнена ✓' : 'Отметить выполнение';
    });

    // Tabs
    const tabButtons = container.querySelectorAll('.lab-tab-btn');
    const panes = {
      theory: container.querySelector('#pane-theory'),
      sim: container.querySelector('#pane-sim'),
      tasks: container.querySelector('#pane-tasks'),
      report: container.querySelector('#pane-report')
    };
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        Object.values(panes).forEach(p => p.classList.remove('active'));
        panes[btn.dataset.tab].classList.add('active');
        if (btn.dataset.tab === 'sim' && workbench) setTimeout(() => workbench.refresh(), 40);
        if (btn.dataset.tab === 'report') fillReport(container);
      });
    });

    // Tasks
    container.querySelectorAll('[data-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.check);
        const sel = container.querySelector(`input[name="ss-task${i}"]:checked`);
        const fb = container.querySelector(`#feedback-ss-task-${i}`);
        const card = container.querySelector(`[data-task-card="${i}"]`);
        card.querySelectorAll('.quiz-option-label').forEach(l => l.classList.remove('l2-opt-ok', 'l2-opt-bad'));
        if (!sel) {
          fb.className = 'quiz-feedback l2-feedback bad';
          fb.textContent = 'Выберите вариант ответа.';
          return;
        }
        const val = Number(sel.value);
        const ok = val === TASKS[i].correct;
        answers[i] = ok;
        sel.closest('.quiz-option-label').classList.add(ok ? 'l2-opt-ok' : 'l2-opt-bad');
        fb.className = 'quiz-feedback l2-feedback ' + (ok ? 'ok' : 'bad');
        fb.textContent = (ok ? '✓ Верно. ' : '✗ Неверно. ') + TASKS[i].why;
        container.querySelector('#l2-score').textContent = answers.filter(Boolean).length;
      });
    });

    // Print
    container.querySelector('#btn-print-report').addEventListener('click', () => {
      fillReport(container);
      document.body.classList.add('l2-printing');
      const cleanup = () => {
        document.body.classList.remove('l2-printing');
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);
      window.print();
      setTimeout(cleanup, 1500);
    });

    fillReport(container);
  }

  function fillReport(container) {
    if (!workbench) return;
    const r = workbench.getReportData();
    const set = (id, v) => { const el = container.querySelector('#' + id); if (el) el.textContent = v; };
    set('rep-name', state.get('studentName'));
    set('rep-date', new Date().toLocaleDateString('ru-RU'));
    set('rep-bits', r.dsss.bits);
    set('rep-code', r.dsss.code);
    set('rep-n', r.dsss.N);
    set('rep-rb', r.dsss.rb.toFixed(2));
    set('rep-rc', r.dsss.rc.toFixed(2));
    set('rep-gp', r.dsss.gp.toFixed(1));
    set('rep-bw', r.dsss.bw.toFixed(1));
    set('rep-noise', r.dsss.noise);
    set('rep-jam', r.dsss.jamOn ? `вкл, ×${r.dsss.jamAmp.toFixed(1)} @ ${r.dsss.jamFreq >= 0 ? '+' : ''}${r.dsss.jamFreq.toFixed(1)} МГц` : 'выкл');
    set('rep-err', r.dsss.chipErrors);
    set('rep-shift', r.dsss.rxShift);
    set('rep-corr', r.dsss.corr);
    set('rep-decoded', r.dsss.decoded);
    set('rep-errors', r.dsss.errors);
    set('rep-ber', (r.dsss.ber * 100).toFixed(1) + '%');
    set('rep-ch', r.fhss.channels);
    set('rep-afh', r.fhss.afh ? 'включен' : 'выключен');
    set('rep-bad', r.fhss.bad);
    set('rep-seq', r.fhss.sequence);
    set('rep-hits-raw', `${r.fhss.hitsRaw} из ${r.fhss.total} (${(r.fhss.lossRaw * 100).toFixed(1)}%)`);
    set('rep-hits', `${r.fhss.hits} из ${r.fhss.total} (${(r.fhss.loss * 100).toFixed(1)}%)`);
    set('rep-wa', r.cdma.rowA);
    set('rep-wb', r.cdma.rowB);
    set('rep-ba', r.cdma.bitA > 0 ? '+1' : '−1');
    set('rep-bb', r.cdma.bitB > 0 ? '+1' : '−1');
    set('rep-desync', r.cdma.desync);
    set('rep-cross', r.cdma.cross);
    set('rep-za', `${r.cdma.zA >= 0 ? '+' : ''}${r.cdma.zA.toFixed(2)} (${r.cdma.okA ? 'верно' : 'ошибка'})`);
    set('rep-zb', `${r.cdma.zB >= 0 ? '+' : ''}${r.cdma.zB.toFixed(2)} (${r.cdma.okB ? 'верно' : 'ошибка'})`);
    set('rep-conclusion',
      `В ходе работы исследован метод расширения спектра. В режиме DSSS каждый бит заменялся ${r.dsss.N} чипами кода «${r.dsss.code}», ` +
      `чиповая скорость составила ${r.dsss.rc.toFixed(2)} Мчип/с, выигрыш обработки — ${r.dsss.gp.toFixed(1)} дБ. ` +
      (r.dsss.rxShift > 0
        ? 'Сдвиг кода приёмника нарушил корреляционный приём: трафарет должен совпадать с сигналом с точностью до долей чипа. '
        : r.dsss.errors === 0
          ? 'Корреляционный приём восстановил все биты; узкополосная помеха после despreading распределяется по широкой полосе и подавляется в N раз. '
          : 'При выбранных уровнях помехи и искажений часть битов принята ошибочно — выигрыш обработки конечен. ') +
      `В режиме FHSS из ${r.fhss.total} скачков в занятые каналы попало ${r.fhss.hitsRaw}; ` +
      (r.fhss.afh ? 'адаптивные скачки (AFH) перенаправили их на свободные каналы. ' : 'AFH был выключен. ') +
      'В режиме CDMA ортогональные коды Уолша позволили двум абонентам работать в одной полосе; рассинхронизация ломает ортогональность и вызывает взаимную помеху.'
    );
  }

  return { render, destroy };
}
