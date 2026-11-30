import { state } from './state.js';

export const translations = {
  ru: {
    pageTitle: 'NetLab Suite | Сети и телекоммуникации',
    brandSubtitle: 'Сети и телекоммуникации • Виртуальный практикум',
    studentTooltip: 'Нажмите, чтобы изменить имя студента для отчетов',
    studentPlaceholder: 'Имя студента...',
    studentTitle: 'Имя студента',
    langSwitchTitle: 'Переключить язык (RU / EN)',

    // Catalog
    heroPill: 'Сетевой лабораторный практикум',
    heroTitleBefore: 'Лабораторная среда по ',
    heroTitleHighlight: 'Сетям и телекоммуникациям',
    heroDesc: 'Интерактивная виртуальная лаборатория для исследования физических сигналов, расширения спектра (DSSS/FHSS), построения сетевых топологий, анализа фреймов Ethernet, IP-маршрутизации и протоколов стека TCP/IP.',
    metricTotal: 'Всего лабораторных',
    metricCompleted: 'Выполнено вами',
    metricProgress: 'Общий прогресс',
    metricLayersUnit: 'уровней',
    metricOsi: 'Модель OSI',

    filterAll: 'Все работы',
    filterPhysical: 'Физический',
    filterDatalink: 'Канальный',
    filterNetwork: 'Сетевой',
    filterTransport: 'Транспортный',
    filterApplication: 'Прикладной',
    searchPlaceholder: 'Поиск по названию или теме...',
    emptyTitle: 'Ничего не найдено по вашему запросу',
    emptyDesc: 'Попробуйте изменить поисковый запрос или сбросить фильтры уровней OSI.',

    statusCompleted: 'Выполнено',
    statusAvailable: 'Доступна',
    statusSoon: 'В каталоге',
    btnReopen: 'Открыть повторно',
    btnStart: 'Начать работу',
    btnPreview: 'Смотреть описание',
    labNumberLabel: 'ЛАБОРАТОРНАЯ РАБОТА №',

    // Lab Shell
    backToCatalog: 'Каталог лабораторных',
    workNum: 'Работа №',
    labWorkTitlePrefix: 'Лабораторная работа №',
    completedCheck: 'Выполнена ✓',
    markComplete: 'Отметить выполнение',
    tabOverview: '1. Описание и цели',
    tabSimPreview: '2. Симулятор и стенд',
    goalHeading: 'Цель работы и теоретические основы',
    objectivesHeading: 'Ключевые учебные задачи',
    guidelinesHeading: 'Методические указания к выполнению',
    guidelinesTextPrefix: 'Данная лабораторная работа направлена на глубокое практическое освоение концепций ',
    difficultyLabel: 'Уровень сложности:',
    timeLabel: 'Рекомендуемое время:',
    simModuleTitle: 'Модуль симуляции для работы №',
    simModuleDesc: 'Архитектура приложения готова к подключению интерактивного движка для данной работы. В следующем этапе здесь будет размещен специализированный тренажёр.',
    simModuleStack: '⚡ Стек модуля: Vanilla JS Canvas / SVG Engine',

    // Lab 1 Shell
    lab1Breadcrumb: 'Работа №1: Модуляция (AM/SSB) и манипуляции (ASK/FSK/PSK)',
    lab1Title: 'Лабораторная работа №1: Исследование аналоговой модуляции (AM, DSB, SSB) и цифровых манипуляций (ASK, FSK, PSK)',
    lab1Tab1: '1. Теоретические основы',
    lab1Tab2: '2. Схемотехнический конструктор и приборы',
    lab1Tab3: '3. Задания и самоконтроль',
    lab1Tab4: '4. Отчет студента',
  },
  en: {
    pageTitle: 'NetLab Suite | Networks & Telecommunications',
    brandSubtitle: 'Networks & Telecommunications • Virtual Lab Suite',
    studentTooltip: 'Click to edit student name for lab reports',
    studentPlaceholder: 'Student name...',
    studentTitle: 'Student name',
    langSwitchTitle: 'Switch language (RU / EN)',

    // Catalog
    heroPill: 'Networking Virtual Lab Suite',
    heroTitleBefore: 'Interactive Lab Environment for ',
    heroTitleHighlight: 'Networks & Telecommunications',
    heroDesc: 'Interactive virtual laboratory for exploring physical layer signals, spread spectrum (DSSS/FHSS), network topologies, Ethernet frame analysis, IP routing, and TCP/IP stack protocols.',
    metricTotal: 'Total Labs',
    metricCompleted: 'Completed',
    metricProgress: 'Overall Progress',
    metricLayersUnit: 'layers',
    metricOsi: 'OSI Model',

    filterAll: 'All Labs',
    filterPhysical: 'Physical',
    filterDatalink: 'Data Link',
    filterNetwork: 'Network',
    filterTransport: 'Transport',
    filterApplication: 'Application',
    searchPlaceholder: 'Search by title or topic...',
    emptyTitle: 'No labs matched your query',
    emptyDesc: 'Try adjusting your search keywords or resetting the OSI layer filters.',

    statusCompleted: 'Completed',
    statusAvailable: 'Available',
    statusSoon: 'In Catalog',
    btnReopen: 'Open Again',
    btnStart: 'Start Lab',
    btnPreview: 'View Details',
    labNumberLabel: 'LABORATORY WORK #',

    // Lab Shell
    backToCatalog: 'Lab Catalog',
    workNum: 'Lab #',
    labWorkTitlePrefix: 'Laboratory Work #',
    completedCheck: 'Completed ✓',
    markComplete: 'Mark as Completed',
    tabOverview: '1. Overview & Objectives',
    tabSimPreview: '2. Simulator & Workbench',
    goalHeading: 'Objective & Theoretical Background',
    objectivesHeading: 'Key Learning Objectives',
    guidelinesHeading: 'Methodological Guidelines',
    guidelinesTextPrefix: 'This laboratory work focuses on hands-on mastery of concepts in ',
    difficultyLabel: 'Difficulty:',
    timeLabel: 'Estimated time:',
    simModuleTitle: 'Simulation Module for Lab #',
    simModuleDesc: 'The application architecture is ready for this lab’s interactive engine. A dedicated simulator will be integrated in the next release.',
    simModuleStack: '⚡ Module Stack: Vanilla JS Canvas / SVG Engine',

    // Lab 1 Shell
    lab1Breadcrumb: 'Lab #1: Modulation (AM/SSB) & Digital Keying (ASK/FSK/PSK)',
    lab1Title: 'Laboratory Work #1: Analog Modulation (AM, DSB, SSB) and Digital Keying (ASK, FSK, PSK)',
    lab1Tab1: '1. Theoretical Foundations',
    lab1Tab2: '2. Circuit Workbench & Instruments',
    lab1Tab3: '3. Tasks & Self-Check',
    lab1Tab4: '4. Student Report',
  }
};

export function getLang() {
  return state.getLang();
}

export function t(key) {
  const lang = getLang();
  return translations[lang]?.[key] ?? translations.ru[key] ?? key;
}

// Comprehensive phrase table for Lab 1 (Workbench, Modals, Dock, Quiz, Report)
// Sorted longest-first at runtime so longer phrases always match before shorter substrings.
const RAW_LAB1_EN_MAP = [
  // Toolbar & Empty prompt
  ['Перетаскивайте блоки из нижней панели, соединяйте порты кабелями', 'Drag blocks from the bottom dock and connect ports with cables'],
  ['Перетащите блок на схему (Drag & Drop) или нажмите для быстрого добавления', 'Drag a block onto the canvas or click to add quickly'],
  ['Перетащите блоки из панели снизу на холст (Drag & Drop) или выберите типовую схему для исследования:', 'Drag blocks from the bottom dock onto the canvas or load a preset circuit:'],
  ['Отпустите блок для размещения на схеме', 'Drop block to place on canvas'],
  ['Доступные блоки тракта', 'Available Signal Blocks'],
  ['Рабочий холст пуст', 'Workbench Canvas is Empty'],
  ['ХОЛСТ СХЕМЫ:', 'CIRCUIT CANVAS:'],
  ['Развернуть инвентарь', 'Expand Dock'],
  ['Свернуть', 'Collapse'],
  ['На весь экран', 'Fullscreen'],
  ['Очистить всё', 'Clear All'],
  ['Снять кабели', 'Clear Wires'],
  ['Звук: Выкл', 'Audio: Off'],
  ['Звук: Вкл ✓', 'Audio: On ✓'],
  ['Загрузить', 'Load'],
  ['Схема:', 'Preset:'],
  ['АМ (DSB-FC)', 'AM (DSB-FC)'],
  ['SSB (Однополосная)', 'SSB (Single Sideband)'],
  ['АМн (ASK манипуляция)', 'ASK (Amplitude Keying)'],
  ['ЧМн (FSK манипуляция)', 'FSK (Frequency Keying)'],
  ['ФМн (PSK манипуляция)', 'PSK (Phase Keying)'],
  ['АМ (DSB)', 'AM (DSB)'],
  ['АМн (ASK)', 'ASK'],
  ['ЧМн (FSK)', 'FSK'],
  ['ФМн (PSK)', 'PSK'],

  // Dock legend & descriptions
  ['Генераторы', 'Generators'],
  ['Модуляторы', 'Modulators'],
  ['Измерители', 'Instruments'],
  ['Источник сообщения', 'Message Source'],
  ['Приемник / Детектор', 'Receiver / Detector'],
  ['Полосовой фильтр', 'Bandpass Filter'],
  ['Речь · 🎵 Тон · 💻 Биты', 'Speech · 🎵 Tone · 💻 Bits'],
  ['Радиогенератор (Fc)', 'RF Oscillator (Fc)'],
  ['Наложение речи на несущую', 'Mixes message onto carrier'],
  ['Фильтрация шумов полосы ΔF', 'Passband ΔF & noise filter'],
  ['Форма сигнала во времени s(t)', 'Time-domain waveform s(t)'],
  ['Частотный спектр (FFT)', 'Frequency spectrum (FFT)'],
  ['Восстановление звука / речи', 'Audio / signal demodulation'],

  // Block controls & SVG labels
  ['Амплитудный / частотный / фазовый детектор.', 'Amplitude / frequency / phase detector.'],
  ['Скачок фазы:', 'Phase shift:'],
  ['при смене бит 0 ⇄ 1', 'on 0 ⇄ 1 transitions'],
  ['ДЕМОДУЛЯЦИЯ: Восстановление звука', 'DEMODULATION: Audio Recovery'],
  ['ГОЛОС / РЕЧЬ: 300..3400 Гц', 'VOICE / SPEECH: 300..3400 Hz'],
  ['ВИДЕОСИГНАЛ: Строчная развертка', 'VIDEO SIGNAL: Line Sweep'],
  ['(НЧ гармоника)', '(LF harmonic)'],
  ['(Радионесущая)', '(RF Carrier)'],
  ['Статус тракта:', 'Chain status:'],
  ['● Активен', '● Active'],
  ['Диапазон: 0 .. 40 кГц', 'Span: 0 .. 40 kHz'],
  ['ВХОД CH1: s(t)', 'INPUT CH1: s(t)'],
  ['ВЫХОД ДАННЫХ', 'DATA OUT'],
  ['ВХОД ДАННЫЕ', 'DATA IN'],
  ['ВХОД НЕСУЩЕЙ', 'CARRIER IN'],
  ['ВХОД НЧ/БИТЫ', 'LF/BITS IN'],
  ['ВЫХОД ВЧ', 'RF OUT'],
  ['ВХОД ВЧ', 'RF IN'],
  ['ВХОД RF', 'RF IN'],
  ['ВХОД CH1', 'CH1 IN'],
  ['ВХОД CH2', 'CH2 IN'],
  ['RF ВЫХОД', 'RF OUT'],
  ['ВЫХОД', 'OUT'],
  ['ВХОД', 'IN'],
  ['Развертка (время):', 'Timebase:'],
  ['Развертка:', 'Timebase:'],
  ['Шкала напряжений:', 'Voltage Scale:'],
  ['Шкала амплитуды:', 'Amplitude Scale:'],
  ['Полоса обзора FFT (Span):', 'FFT Span:'],
  ['Графики / Следы:', 'Traces:'],
  ['График между пиками: ВКЛ', 'Envelope Curve: ON'],
  ['График между пиками: ВЫКЛ', 'Envelope Curve: OFF'],
  ['Опорный след', 'Reference Trace'],
  ['Опорный: Вкл', 'Ref: On'],
  ['Опорный: Скрыт', 'Ref: Hidden'],
  ['Очистить след', 'Clear Ref'],
  ['Пики спектров:', 'Spectral Peaks:'],
  ['Гармоники не обнаружены', 'No harmonics detected'],
  ['Несущая (15..25k)', 'Carrier (15..25k)'],
  ['НЧ (0..5k)', 'LF (0..5k)'],
  ['dB (Лог)', 'dB (Log)'],
  ['Стоп-кадр', 'Freeze'],
  ['Возобновить', 'Resume'],
  ['Лабораторный 2D Осциллограф s(t)', 'Laboratory 2D Oscilloscope s(t)'],
  ['Анализатор Спектра (Двухканальный FFT Analyzer)', 'Spectrum Analyzer (Dual-Channel FFT)'],
  ['Входной кабель:', 'Input cable:'],
  ['Не подключен (нет сигнала)', 'Not connected (no signal)'],
  ['CH1: не подключен', 'CH1: disconnected'],
  ['CH2: не подключен', 'CH2: disconnected'],
  ['(Нет провода)', '(No wire)'],
  ['(ВКЛ)', '(ON)'],
  ['(вне окна)', '(out of view)'],
  ['ФИЛЬТР ΔF:', 'FILTER ΔF:'],
  ['Кабель сигнала', 'Signal Cable'],
  ['Удалить провод', 'Delete Wire'],
  ['Снять выделение', 'Deselect'],
  ['Выходной порт', 'Output Port'],
  ['Входной порт', 'Input Port'],
  ['Удалить все провода', 'Delete All Wires'],

  // Dropdown options & groups
  ['Аналоговая модуляция', 'Analog Modulation'],
  ['Дискретная манипуляция', 'Digital Keying'],
  ['Тон (1.0 кГц)', 'Tone (1.0 kHz)'],
  ['Чистый гармонический тон', 'Pure harmonic sine tone'],
  ['Речь (2 тона)', 'Speech (2 tones)'],
  ['Двухтоновый сигнал 0.8+1.6 кГц', 'Dual-tone signal 0.8+1.6 kHz'],
  ['Видеосигнал (Пила)', 'Video Signal (Sawtooth)'],
  ['Пилообразный видеоимпульс', 'Sawtooth video pulse'],
  ['Цифровой поток (Биты)', 'Digital Bitstream (Bits)'],
  ['Последовательность импульсов NRZ', 'NRZ pulse sequence'],
  ['DSB-FC (AM с несущей)', 'DSB-FC (Full-Carrier AM)'],
  ['Классическая АМ m=0.8', 'Classic AM m=0.8'],
  ['DSB-SC (Балансная AM)', 'DSB-SC (Suppressed Carrier)'],
  ['DSB-SC (Балансная)', 'DSB-SC (Balanced)'],
  ['Подавленная несущая (2 полосы)', 'Suppressed carrier (2 sidebands)'],
  ['SSB-USB (Верхняя боковая)', 'SSB-USB (Upper Sideband)'],
  ['SSB-USB (Верхняя)', 'SSB-USB (Upper)'],
  ['Однополосная модуляция ВБП', 'Single-sideband USB'],
  ['SSB-LSB (Нижняя боковая)', 'SSB-LSB (Lower Sideband)'],
  ['SSB-LSB (Нижняя)', 'SSB-LSB (Lower)'],
  ['Однополосная модуляция НБП', 'Single-sideband LSB'],
  ['АМн / ASK (Амплитудная манипуляция)', 'ASK (Amplitude Shift Keying)'],
  ['АМн / ASK (Амплитудная)', 'ASK (Amplitude Keying)'],
  ['Манипуляция амплитуды (OOK)', 'Amplitude keying (OOK)'],
  ['ЧМн / FSK (Частотная манипуляция)', 'FSK (Frequency Shift Keying)'],
  ['ЧМн / FSK (Частотная)', 'FSK (Frequency Keying)'],
  ['Манипуляция частоты несущей ΔF', 'Carrier frequency shift ΔF'],
  ['ФМн / PSK (Фазовая манипуляция BPSK)', 'PSK (Phase Shift Keying / BPSK)'],
  ['ФМн / PSK (Фазовая)', 'PSK (Phase Keying)'],
  ['BPSK манипуляция фазы (0/180°)', 'BPSK phase keying (0/180°)'],

  // Parameter labels
  ['Сигнал:', 'Signal:'],
  ['Частота Fm:', 'Freq Fm:'],
  ['Биты (0/1):', 'Bits (0/1):'],
  ['Скорость Rb:', 'Bitrate Rb:'],
  ['Частота Fc:', 'Freq Fc:'],
  ['Амплитуда Ac:', 'Amplitude Ac:'],
  ['Режим:', 'Mode:'],
  ['Глубина m:', 'Mod Index m:'],
  ['Уровень 0 (OOK):', 'Zero Level (OOK):'],
  ['Девиация ΔF:', 'Deviation ΔF:'],
  ['Полоса ΔF:', 'Bandwidth ΔF:'],
  ['Шум канала:', 'Channel Noise:'],
  ['Полоса:', 'Band:'],
  ['ПОЛОСА:', 'BAND:'],
  ['Шум:', 'Noise:'],
  ['ТОН:', 'TONE:'],
  ['БИТЫ:', 'BITS:'],
  ['НЕСУЩАЯ:', 'CARRIER:'],
  ['Речь/Тон', 'Speech/Tone'],
  ['РЕЧЬ', 'SPEECH'],
  ['ВИДЕО', 'VIDEO'],
  ['ПИЛА', 'SAW'],
  ['БИТЫ', 'BITS'],
  ['ТОН', 'TONE'],
  ['НЧ', 'LF'],
  ['ВЧ', 'RF'],

  // Block names
  ['Источник', 'Source'],
  ['Несущая', 'Carrier'],
  ['Модулятор', 'Modulator'],
  ['Фильтр', 'Filter'],
  ['Осциллограф', 'Oscilloscope'],
  ['Спектрограф', 'Spectrograph'],
  ['Приемник', 'Receiver'],

  // Lab 1 Quiz (Tasks 1-6)
  ['Теория и спектр DSB', 'DSB Theory & Spectrum'],
  ['Полоса пропускания', 'Channel Bandwidth'],
  ['Амплитудная манипуляция (ASK)', 'Amplitude Shift Keying (ASK)'],
  ['Частотная манипуляция (2-FSK)', 'Frequency Shift Keying (2-FSK)'],
  ['Фазовая манипуляция (BPSK)', 'Phase Shift Keying (BPSK)'],
  ['Задание 1', 'Task 1'],
  ['Задание 2', 'Task 2'],
  ['Задание 3', 'Task 3'],
  ['Задание 4', 'Task 4'],
  ['Задание 5', 'Task 5'],
  ['Задание 6', 'Task 6'],
  ['Какое количество боковых полос частот формируется при двухполосной модуляции DSB-SC по сравнению с SSB?', 'How many sidebands are generated in double-sideband DSB-SC modulation compared to SSB?'],
  ['В DSB формируется две полосы (USB и LSB), требуя полосу пропускания 2·Fm, а в SSB — только одна полоса шириной Fm.', 'DSB generates two sidebands (USB and LSB) requiring 2·Fm bandwidth, whereas SSB uses only one sideband of width Fm.'],
  ['В DSB полоса пропускания в 2 раза меньше, чем в SSB.', 'DSB requires half the bandwidth of SSB.'],
  ['DSB и SSB имеют одинаковую ширину спектра 4·Fm.', 'DSB and SSB have the same spectral width of 4·Fm.'],
  ['При несущей частоте Fc = 20 кГц и тоне сообщения Fm = 1.5 кГц, на каких частотах расположатся боковые полосы LSB и USB?', 'With carrier Fc = 20 kHz and message tone Fm = 1.5 kHz, at which frequencies are LSB and USB located?'],
  ['LSB = 21.5 кГц и USB = 18.5 кГц', 'LSB = 21.5 kHz and USB = 18.5 kHz'],
  ['LSB = 18.5 кГц (Fc - Fm) и USB = 21.5 кГц (Fc + Fm)', 'LSB = 18.5 kHz (Fc - Fm) and USB = 21.5 kHz (Fc + Fm)'],
  ['Только одна частота 20 кГц', 'Only a single frequency at 20 kHz'],
  ['Что произойдет с демодулированным аудиосигналом, если ширина полосы полосового фильтра ΔF станет меньше частоты информационного сигнала Fm?', 'What happens to the demodulated audio signal if the bandpass filter width ΔF becomes narrower than the message frequency Fm?'],
  ['Увеличится мощность сигнала', 'Signal power increases'],
  ['Боковые информационные полосы будут отфильтрованы (подавлены), что приведет к исчезновению сообщения на выходе приемника', 'The information sidebands will be filtered out, causing the message to disappear at the receiver output'],
  ['Частота сообщения автоматически удвоится', 'The message frequency automatically doubles'],
  ['В чем заключается физический принцип амплитудной манипуляции в режиме OOK (On-Off Keying) при передаче двоичных данных?', 'What is the physical principle of Amplitude Shift Keying in OOK (On-Off Keying) mode for binary transmission?'],
  ['Логическая «1» передается высокочастотной посылкой несущей, а логический «0» — паузой (отсутствием несущей либо ее подавленным уровнем).', 'Logic "1" is transmitted as an RF carrier burst, while logic "0" is a pause (no carrier or suppressed level).'],
  ['Частота сигнала несущей увеличивается вдвое при каждом нулевом бите.', 'The carrier frequency doubles on every zero bit.'],
  ['Фаза сигнала скачкообразно меняется на 90 градусов.', 'The signal phase jumps by 90 degrees.'],
  ['При несущей частоте Fc = 20 кГц и девиации частоты ΔF = 3.5 кГц, на каких частотах на спектрографе зафиксируются пики символов «0» и «1»?', 'With carrier Fc = 20 kHz and frequency deviation ΔF = 3.5 kHz, where do the spectral peaks for symbols "0" and "1" appear?'],
  ['f₀ = 16.5 кГц (Fc - ΔF) для символа «0» и f₁ = 23.5 кГц (Fc + ΔF) для символа «1».', 'f₀ = 16.5 kHz (Fc - ΔF) for symbol "0" and f₁ = 23.5 kHz (Fc + ΔF) for symbol "1".'],
  ['Только один пик на частоте 20.0 кГц с удвоенной амплитудой.', 'Only one peak at 20.0 kHz with doubled amplitude.'],
  ['На частотах 3.5 кГц и 7.0 кГц в звуковом диапазоне.', 'At 3.5 kHz and 7.0 kHz in the audio band.'],
  ['Какое фундаментальное преимущество обеспечивает фазовая манипуляция BPSK по сравнению с амплитудной манипуляцией ASK при одинаковой пиковой мощности передатчика?', 'What fundamental advantage does BPSK provide over ASK at the same peak transmitter power?'],
  ['BPSK излучает постоянную мощность в каждом бите и обеспечивает максимальную помехоустойчивость (минимальный BER) при заданном отношении сигнал/шум.', 'BPSK transmits constant power per bit and delivers maximum noise immunity (minimum BER) for a given SNR.'],
  ['BPSK не требует синхронизации несущей частоты и опорной фазы в приемнике.', 'BPSK does not require carrier frequency or phase synchronization at the receiver.'],
  ['BPSK полностью устраняет необходимость в полосовом фильтре канала связи.', 'BPSK completely eliminates the need for a channel bandpass filter.'],
  ['Неверно. Проверьте соединения конструктора, спектрограф или ознакомьтесь с теорией.', 'Incorrect. Check your circuit connections, spectrum analyzer, or review the theory.'],
  ['Верно! В режиме DSB-SC передаются обе боковые полосы (LSB и USB), занимая полосу 2·Fm. В SSB передается только одна боковая, сокращая требуемую полосу частот ровно в 2 раза.', 'Correct! DSB-SC transmits both sidebands (2·Fm), whereas SSB transmits only one sideband, halving the required bandwidth.'],
  ['Правильно! Нижняя боковая полоса LSB расположена на частоте Fc - Fm = 20 - 1.5 = 18.5 кГц, а верхняя боковая USB — на частоте Fc + Fm = 20 + 1.5 = 21.5 кГц.', 'Correct! LSB is at Fc - Fm = 18.5 kHz and USB is at Fc + Fm = 21.5 kHz.'],
  ['Именно так! Если полоса фильтра канала ΔF станет уже информационного сигнала сообщения, боковые частоты срежутся фильтром, и демодулятор не сможет восстановить аудиосообщение.', 'Exactly! If the filter passband ΔF is narrower than the message bandwidth, the sidebands are cut off and the demodulator cannot recover the audio.'],
  ['Абсолютно точно! При OOK логическая единица «1» модулирует несущую максимальной амплитудой Ac, а логический ноль «0» выключает несущую (или снижает ее амплитуду почти до нуля).', 'Spot on! In OOK, logic "1" transmits the carrier at amplitude Ac, while logic "0" turns it off (or nearly zero).'],
  ['Правильно! Частоты посылок разнесены симметрично относительно несущей: f₀ = 20 - 3.5 = 16.5 кГц («0»), f₁ = 20 + 3.5 = 23.5 кГц («1»).', 'Correct! The frequencies are spaced symmetrically around Fc: f₀ = 16.5 kHz ("0") and f₁ = 23.5 kHz ("1").'],
  ['Верно! BPSK обладает наивысшей энергетической эффективностью и помехоустойчивостью, так как фазовые созвездия (0° и 180°) максимально разнесены в евклидовом пространстве сигналов.', 'Correct! BPSK achieves the highest energy efficiency and noise immunity because its 0° and 180° constellation points are maximally separated.'],

  // Lab 1 Report
  ['Отчет по лабораторной работе', 'Laboratory Work Report'],
  ['Результаты схемотехнического синтеза тракта и спектрального анализа', 'Circuit synthesis and spectral analysis results'],
  ['Распечатать / Экспорт в PDF', 'Print / Export PDF'],
  ['ОТЧЕТ ПО ЛАБОРАТОРНОЙ РАБОТЕ №1', 'LABORATORY WORK #1 REPORT'],
  ['Курс: Сети и телекоммуникации', 'Course: Networks & Telecommunications'],
  ['Тема: Модуляция (AM, DSB, SSB) и цифровые манипуляции (ASK, FSK, PSK)', 'Topic: Analog Modulation (AM, DSB, SSB) & Digital Keying (ASK, FSK, PSK)'],
  ['Студент:', 'Student:'],
  ['Дата эксперимента:', 'Experiment Date:'],
  ['Статус сборки схемы:', 'Circuit Status:'],
  ['Собрана', 'Assembled'],
  ['1. Установленные параметры схемы', '1. Configured Circuit Parameters'],
  ['Источник сообщения:', 'Message Source:'],
  ['Несущая частота Fc:', 'Carrier Frequency Fc:'],
  ['Исследованный вид модуляции/манипуляции:', 'Modulation / Keying Mode:'],
  ['Параметр модуляции (m / ΔF / OOK):', 'Modulation Parameter (m / ΔF / OOK):'],
  ['Полоса пропускания фильтра ΔF:', 'Filter Bandwidth ΔF:'],
  ['2. Результаты спектрального анализа', '2. Spectral Analysis Results'],
  ['3. Выводы по работе', '3. Conclusions'],
  ['В ходе работы на схемотехническом конструкторе смоделирован универсальный тракт передачи непрерывных и дискретных сообщений.', 'A universal analog and digital transmission chain was simulated on the circuit workbench.'],
  ['Исследованы аналоговые режимы (DSB-FC, DSB-SC, SSB) и ключевые методы цифровой манипуляции (ASK, FSK, PSK).', 'Analog modes (DSB-FC, DSB-SC, SSB) and digital keying methods (ASK, FSK, PSK) were investigated.'],
  ['Установлено, что фазовая манипуляция (BPSK) обеспечивает максимальную помехоустойчивость и постоянство мощности передатчика;', 'BPSK was shown to deliver maximum noise immunity and constant transmit power;'],
  ['частотная манипуляция (FSK) устойчива к амплитудным помехам канала и использует разнесение частот посылок f₀ и f₁;', 'FSK resists amplitude interference using separated mark/space frequencies f₀ and f₁;'],
  ['амплитудная манипуляция (ASK/OOK) наиболее проста в схемотехнической реализации, но чувствительна к шумам и затуханиям в линии связи.', 'ASK/OOK is simplest to implement but sensitive to channel noise and attenuation.'],
  ['Смонтировано блоков:', 'Placed blocks:'],
  ['Активных соединений:', 'Active connections:'],
  ['Частота несущего колебания Fc:', 'Carrier frequency Fc:'],
  ['Нижняя боковая частота LSB (Fc - Fm):', 'Lower sideband LSB (Fc - Fm):'],
  ['Верхняя боковая частота USB (Fc + Fm):', 'Upper sideband USB (Fc + Fm):'],
  ['Фактическая ширина спектра сигнала:', 'Effective signal bandwidth:'],
  ['Присутствует в спектре', 'Present in spectrum'],
  ['Подавлена', 'Suppressed'],
  ['Активна', 'Active'],
  ['Битовый поток', 'Bitstream'],
  ['Аналоговый тон', 'Analog tone'],
  ['Аудио (1000 Гц)', 'Audio (1000 Hz)'],

  // Units (placed after longer phrases)
  ['В/дел', 'V/div'],
  ['T/дел:', 'T/div:'],
  ['бит/с', 'bps'],
  ['кГц', 'kHz'],
  ['Гц', 'Hz'],
  [' В', ' V'],
  ['В,', 'V,'],
  ['В)', 'V)'],
  // Additional workbench & ASK/FSK/PSK report strings
  ['Вход:', 'Input:'],
  ['RC-ФНЧ', 'RC-LPF'],
  ['(сохраняется в спектре)', '(retained in spectrum)'],
  ['Боковые спектральные лепестки:', 'Sideband spectral lobes:'],
  ['Ширина основного лепестка спектра 2·Rb:', 'Main spectral lobe width 2·Rb:'],
  ['Формирование символов: логическая «1» — посылка несущей, логический «0» — пауза (OOK)', 'Symbol keying: logic "1" — carrier burst, logic "0" — pause (OOK)'],
  ['Частота символа «0» (f₀ = Fc - ΔF):', 'Symbol "0" frequency (f₀ = Fc - ΔF):'],
  ['Частота символа «1» (f₁ = Fc + ΔF):', 'Symbol "1" frequency (f₁ = Fc + ΔF):'],
  ['Частотный разнос посылок 2·ΔF:', 'Frequency separation 2·ΔF:'],
  ['Ширина полосы Карсона:', 'Carson bandwidth:'],
  ['Огибающая сигнала:', 'Signal envelope:'],
  ['строго постоянная (const)', 'strictly constant (const)'],
  [', обеспечена устойчивость к амплитудным затуханиям', ', providing immunity to amplitude fading'],
  ['(подавлена при симметричном потоке бит)', '(suppressed for balanced bitstreams)'],
  ['Фазовый скачок на границах битов:', 'Phase shift at bit boundaries:'],
  ['180° (π радиан)', '180° (π radians)'],
  ['Ширина спектра основного лепестка 2·Rb:', 'Main lobe spectral width 2·Rb:'],
  ['Помехоустойчивость:', 'Noise immunity:'],
  ['максимальная среди двоичных систем передачи данных (эталон BER)', 'highest among binary modulation schemes (BER benchmark)'],
  ['(шаг равен битовой скорости Rb =', '(step equals bit rate Rb ='],
  ['Бод)', 'Baud)'],
  [' и ', ' and '],
];

// Sort longest Russian key first so specific phrases replace before short words/units
const SORTED_LAB1_EN_MAP = [...RAW_LAB1_EN_MAP].sort((a, b) => b[0].length - a[0].length);

const originalTextMap = new WeakMap();
const originalAttrMap = new WeakMap();

export function translateRuStringToEn(str) {
  if (!str || !/[А-Яа-яЁё]/.test(str)) return str;
  let val = str;
  for (const [ru, en] of SORTED_LAB1_EN_MAP) {
    if (val.includes(ru)) {
      val = val.split(ru).join(en);
    }
  }
  val = val.replace(/(\d)В\b/g, '$1V');
  return val;
}

function processElementAttributes(el, lang) {
  const attrs = ['title', 'placeholder', 'aria-label'];
  for (const attr of attrs) {
    if (!el.hasAttribute(attr)) continue;
    const cur = el.getAttribute(attr);
    let stored = originalAttrMap.get(el);
    if (!stored) {
      stored = {};
      originalAttrMap.set(el, stored);
    }
    if (stored[attr] === undefined && /[А-Яа-яЁё]/.test(cur || '')) {
      stored[attr] = cur;
    }
    if (stored[attr] !== undefined) {
      const targetVal = lang === 'en' ? translateRuStringToEn(stored[attr]) : stored[attr];
      if (cur !== targetVal) {
        el.setAttribute(attr, targetVal);
      }
    }
  }
}

export function applyLab1Localization(rootEl, lang = getLang()) {
  if (!rootEl) return;

  // 1. Translate/restore text nodes (including inside SVG <text> and <option>)
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue || !node.nodeValue.trim()) continue;
    // Skip KaTeX internals and style/script tags
    const parent = node.parentElement;
    if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' || parent.closest('.katex'))) {
      continue;
    }
    nodes.push(node);
  }

  for (const textNode of nodes) {
    const cur = textNode.nodeValue;
    if (!originalTextMap.has(textNode)) {
      if (/[А-Яа-яЁё]/.test(cur)) {
        originalTextMap.set(textNode, cur);
      } else {
        continue;
      }
    }
    const origRu = originalTextMap.get(textNode);
    const target = lang === 'en' ? translateRuStringToEn(origRu) : origRu;
    if (cur !== target) {
      textNode.nodeValue = target;
    }
  }

  // 2. Translate/restore tooltip/placeholder attributes
  const allEls = rootEl.querySelectorAll('[title], [placeholder], [aria-label]');
  allEls.forEach(el => processElementAttributes(el, lang));
}

export function attachLab1Observer(rootEl) {
  if (!rootEl) return null;
  let isApplying = false;

  const observer = new MutationObserver(() => {
    if (isApplying) return;
    if (getLang() !== 'en') return;
    isApplying = true;
    try {
      applyLab1Localization(rootEl, 'en');
    } finally {
      isApplying = false;
    }
  });

  observer.observe(rootEl, {
    childList: true,
    subtree: true,
    characterData: true
  });

  return observer;
}
