import { icons } from '../core/icons.js';
import { getLang } from '../core/i18n.js';

export const labsRegistry = [
  {
    id: 'lab-1',
    number: 1,
    title: 'Модуляция (AM, DSB, SSB) и цифровые манипуляции (ASK, FSK, PSK)',
    titleEn: 'Analog Modulation (AM, DSB, SSB) & Digital Keying (ASK, FSK, PSK)',
    subtitle: 'Физический уровень: несущая, модулятор/манипулятор, спектры AM/ASK/FSK/PSK',
    subtitleEn: 'Physical Layer: carrier, modulator/keying, AM/ASK/FSK/PSK spectra',
    category: 'Физический уровень',
    categoryEn: 'Physical Layer',
    layerKey: 'physical',
    accentColor: '#00f0ff',
    icon: icons.waveform,
    difficulty: 'Базовый',
    difficultyEn: 'Beginner',
    estimatedTime: '45 мин',
    estimatedTimeEn: '45 min',
    status: 'available',
    description: 'Интерактивная схемотехническая лаборатория с drag-and-drop холстом блоков (источник: тон/речь/биты, несущая, модулятор/манипулятор, полосовой фильтр, детектор), осциллографом и спектрографом для исследования аналоговой АМ (DSB/SSB) и дискретных манипуляций (ASK, FSK, PSK).',
    descriptionEn: 'Interactive circuit workbench with drag-and-drop signal blocks (tone/speech/bits source, carrier, modulator, bandpass filter, detector), oscilloscope, and spectrum analyzer for studying analog AM (DSB/SSB) and digital keying (ASK, FSK, PSK).',
    objectives: [
      'Построение тракта передачи на интерактивном схемотехническом холсте',
      'Формирование и сравнение аналоговых сигналов DSB-FC (AM), DSB-SC, SSB-USB и SSB-LSB',
      'Исследование цифровых манипуляций: амплитудной (ASK/OOK), частотной (FSK) и фазовой (BPSK)',
      'Спектральный анализ сигналов манипуляции при передаче двоичной последовательности бит',
      'Оценка влияния ширины полосы пропускания канала и шума на качество демодуляции'
    ],
    objectivesEn: [
      'Building a transmission chain on an interactive circuit canvas',
      'Generating and comparing analog DSB-FC (AM), DSB-SC, SSB-USB, and SSB-LSB signals',
      'Exploring digital keying: Amplitude (ASK/OOK), Frequency (FSK), and Phase (BPSK)',
      'Spectral analysis of keyed signals carrying a binary bit sequence',
      'Evaluating channel bandwidth and noise impact on demodulation quality'
    ]
  },
  {
    id: 'lab-7',
    number: 7,
    title: 'Метод расширения спектра (DSSS и FHSS)',
    titleEn: 'Spread Spectrum Techniques (DSSS & FHSS)',
    subtitle: 'Физический уровень: ПСП-коды Баркера, прямое расширение (DSSS), ППРЧ (FHSS), помехозащищенность',
    subtitleEn: 'Physical Layer: Barker PN codes, Direct Sequence (DSSS), Frequency Hopping (FHSS), jamming immunity',
    category: 'Физический уровень',
    categoryEn: 'Physical Layer',
    layerKey: 'physical',
    accentColor: '#10b981',
    icon: icons.waveform,
    difficulty: 'Средний',
    difficultyEn: 'Intermediate',
    estimatedTime: '50 мин',
    estimatedTimeEn: '50 min',
    status: 'available',
    description: 'Интерактивный симулятор методов расширения спектра: прямое расширение псевдослучайной последовательностью (DSSS с кодами Баркера и m-последовательностями) и псевдослучайная перестройка рабочей частоты (FHSS/ППРЧ) с оценкой выигрыша обработки (Processing Gain) и подавления узкополосных помех.',
    descriptionEn: 'Interactive Spread Spectrum simulator covering Direct Sequence Spread Spectrum (DSSS with Barker & m-sequences) and Frequency Hopping Spread Spectrum (FHSS), featuring real-time Processing Gain, Power Spectral Density (PSD), and narrowband jammer rejection.',
    objectives: [
      'Изучение теоремы Шеннона–Хартли и принципа выигрыша обработки (Processing Gain)',
      'Моделирование DSSS: XOR-расширение бит данных кодами Баркера (7/11) и m-последовательностью',
      'Исследование подавления узкополосной помехи и шума при сжатии спектра (Despreading)',
      'Визуализация частотно-временной матрицы ППРЧ (FHSS) и оценка коллизий с помехой'
    ],
    objectivesEn: [
      'Studying the Shannon–Hartley theorem and Processing Gain (Gp) fundamentals',
      'Simulating DSSS: XOR spreading of data bits with Barker (7/11) and m-sequence PN codes',
      'Analyzing narrowband jammer and AWGN suppression during receiver despreading',
      'Visualizing the FHSS time-frequency hop spectrogram and jammer collision rate'
    ]
  },
  {
    id: 'lab-2',
    number: 2,
    title: 'Канальный уровень: Ethernet-кадры и контроль ошибок (CRC-32 / Хэмминг)',
    titleEn: 'Data Link Layer: Ethernet Frames & Error Control (CRC-32 / Hamming)',
    subtitle: 'Канальный уровень (Data Link): кадры IEEE 802.3, MAC-адресация, FCS',
    subtitleEn: 'Data Link Layer: IEEE 802.3 frames, MAC addressing, FCS',
    category: 'Канальный уровень',
    categoryEn: 'Data Link Layer',
    layerKey: 'datalink',
    accentColor: '#a855f7',
    icon: icons.packet,
    difficulty: 'Средний',
    difficultyEn: 'Intermediate',
    estimatedTime: '60 мин',
    estimatedTimeEn: '60 min',
    status: 'soon',
    description: 'Изучение структуры кадра Ethernet II, расчет циклического избыточного кода CRC-32 полиномиальным делением и коррекция битовых ошибок кодом Хэмминга.',
    descriptionEn: 'Exploring Ethernet II frame structure, computing CRC-32 cyclic redundancy checks via polynomial division, and correcting bit errors using Hamming codes.',
    objectives: [
      'Анатомия Ethernet-кадра: Pre, SFD, MAC Source/Dest, Type/Length, FCS',
      'Побитовое вычисление полиномиальной контрольной суммы CRC-32',
      'Обнаружение одиночных и двойных инверсий битов',
      'Построение матрицы синдромов кода Хэмминга (7,4)'
    ],
    objectivesEn: [
      'Ethernet frame anatomy: Pre, SFD, MAC Source/Dest, Type/Length, FCS',
      'Bitwise polynomial CRC-32 checksum calculation',
      'Detecting single-bit and double-bit inversions',
      'Constructing the Hamming (7,4) syndrome matrix'
    ]
  },
  {
    id: 'lab-3',
    number: 3,
    title: 'IP-адресация, разбиение на подсети (VLSM) и маршрутизация',
    titleEn: 'IP Addressing, Subnetting (VLSM) & Routing',
    subtitle: 'Сетевой уровень: IPv4, CIDR, VLSM, таблицы маршрутизации',
    subtitleEn: 'Network Layer: IPv4, CIDR, VLSM, routing tables',
    category: 'Сетевой уровень',
    categoryEn: 'Network Layer',
    layerKey: 'network',
    accentColor: '#3b82f6',
    icon: icons.networkTopology,
    difficulty: 'Продвинутый',
    difficultyEn: 'Advanced',
    estimatedTime: '60 мин',
    estimatedTimeEn: '60 min',
    status: 'soon',
    description: 'Расчет адресного пространства корпоративной сети, проектирование бесклассовых подсетей переменной длины (VLSM) и моделирование hop-by-hop маршрутизации.',
    descriptionEn: 'Calculating enterprise IP address space, designing Variable Length Subnet Masks (VLSM), and simulating hop-by-hop packet routing.',
    objectives: [
      'Двоичный расчет network address, broadcast address и host range',
      'Оптимальное деление сети на подсети заданных размеров (VLSM)',
      'Анализ таблицы маршрутизации по принципу Longest Prefix Match',
      'Построение схемы адресации филиальной сети'
    ],
    objectivesEn: [
      'Binary calculation of network address, broadcast address, and host range',
      'Optimal subnet allocation using Variable Length Subnet Masking (VLSM)',
      'Routing table lookup via Longest Prefix Match',
      'Designing a multi-branch corporate addressing plan'
    ]
  },
  {
    id: 'lab-4',
    number: 4,
    title: 'Диагностика сети и протоколы разрешения: ARP, ICMP Ping и Traceroute',
    titleEn: 'Network Diagnostics & Resolution: ARP, ICMP Ping & Traceroute',
    subtitle: 'Сетевой уровень: ARP-таблицы, ICMP echo/TTL expired',
    subtitleEn: 'Network Layer: ARP tables, ICMP echo / TTL expired',
    category: 'Сетевой уровень',
    categoryEn: 'Network Layer',
    layerKey: 'network',
    accentColor: '#3b82f6',
    icon: icons.router,
    difficulty: 'Базовый',
    difficultyEn: 'Beginner',
    estimatedTime: '40 мин',
    estimatedTimeEn: '40 min',
    status: 'soon',
    description: 'Интерактивное моделирование разрешения IP-MAC с помощью протокола ARP, механизма работы ping и отслеживания маршрута пакетов (Traceroute) по полю TTL.',
    descriptionEn: 'Interactive simulation of IP-to-MAC resolution via ARP, ICMP Ping mechanics, and packet path tracing (Traceroute) using the TTL field.',
    objectives: [
      'Широковещательные запросы ARP Request и кэширование ARP Reply',
      'Эхо-запросы и ответы ICMP (Type 8 / Type 0)',
      'Изучение механизма декремента TTL и сообщений Time Exceeded',
      'Анализ RTT (Round Trip Time) и джиттера'
    ],
    objectivesEn: [
      'Broadcast ARP Requests and ARP Reply caching',
      'ICMP Echo Request / Reply (Type 8 / Type 0)',
      'TTL decrement mechanism and Time Exceeded messages',
      'Analyzing Round Trip Time (RTT) and jitter'
    ]
  },
  {
    id: 'lab-5',
    number: 5,
    title: 'Транспортный уровень: TCP 3-Way Handshake, скользящее окно и контроль потока',
    titleEn: 'Transport Layer: TCP 3-Way Handshake, Sliding Window & Flow Control',
    subtitle: 'Транспортный уровень: TCP vs UDP, флаги SYN/ACK/FIN, Congestion Control',
    subtitleEn: 'Transport Layer: TCP vs UDP, SYN/ACK/FIN flags, Congestion Control',
    category: 'Транспортный уровень',
    categoryEn: 'Transport Layer',
    layerKey: 'transport',
    accentColor: '#10b981',
    icon: icons.shieldCheck,
    difficulty: 'Продвинутый',
    difficultyEn: 'Advanced',
    estimatedTime: '75 мин',
    estimatedTimeEn: '75 min',
    status: 'soon',
    description: 'Визуализация трехэтапного рукопожатия TCP (SYN, SYN-ACK, ACK), динамика размера скользящего окна (Sliding Window) и алгоритмы Slow Start / Congestion Avoidance.',
    descriptionEn: 'Visualizing the TCP 3-way handshake (SYN, SYN-ACK, ACK), Sliding Window dynamics, and Slow Start / Congestion Avoidance algorithms.',
    objectives: [
      'Пошаговая анимация установки и закрытия TCP-соединения',
      'Отслеживание номеров Sequence Number (SEQ) и Acknowledgment (ACK)',
      'Моделирование потерь сегментов и повторной передачи (Retransmission)',
      'График изменения окна перегрузки (CWND) в зависимости от RTT'
    ],
    objectivesEn: [
      'Step-by-step animation of TCP connection setup and teardown',
      'Tracking Sequence Numbers (SEQ) and Acknowledgments (ACK)',
      'Simulating segment loss and retransmission',
      'Plotting Congestion Window (CWND) vs. RTT'
    ]
  },
  {
    id: 'lab-6',
    number: 6,
    title: 'Прикладные протоколы и сетевые сервисы: DNS, HTTP/HTTPS и DHCP',
    titleEn: 'Application Protocols & Network Services: DNS, HTTP/HTTPS & DHCP',
    subtitle: 'Прикладной уровень: иерархия DNS, семантика HTTP/1.1 и HTTP/2, DORA',
    subtitleEn: 'Application Layer: DNS hierarchy, HTTP/1.1 & HTTP/2 semantics, DORA',
    category: 'Прикладной уровень',
    categoryEn: 'Application Layer',
    layerKey: 'application',
    accentColor: '#f59e0b',
    icon: icons.globe,
    difficulty: 'Средний',
    difficultyEn: 'Intermediate',
    estimatedTime: '50 мин',
    estimatedTimeEn: '50 min',
    status: 'soon',
    description: 'Исследование полного жизненного цикла веб-запроса: от получения IP через DHCP и рекурсивного резолвинга DNS до передачи HTTP-заголовков и TLS Handshake.',
    descriptionEn: 'Tracing the full lifecycle of a web request: from DHCP IP leasing and recursive DNS resolution to HTTP headers and the TLS Handshake.',
    objectives: [
      'Четырехэтапная процедура DHCP (Discover, Offer, Request, Acknowledge)',
      'Итеративный и рекурсивный опрос DNS root, TLD и authoritative серверов',
      'Формирование HTTP GET/POST запросов и разбор кодов ответа (200, 301, 404)',
      'Сопоставление всех 7 уровней модели OSI в едином пакете данных'
    ],
    objectivesEn: [
      'Four-step DHCP DORA procedure (Discover, Offer, Request, Acknowledge)',
      'Iterative and recursive DNS queries across root, TLD, and authoritative servers',
      'Crafting HTTP GET/POST requests and parsing status codes (200, 301, 404)',
      'Mapping all 7 OSI layers inside a single data packet'
    ]
  }
];

export function getLabById(id) {
  return labsRegistry.find(l => l.id === id || String(l.number) === String(id));
}

export function getLocalizedLab(lab, lang = getLang()) {
  if (!lab || lang !== 'en') return lab;
  return {
    ...lab,
    title: lab.titleEn || lab.title,
    subtitle: lab.subtitleEn || lab.subtitle,
    category: lab.categoryEn || lab.category,
    difficulty: lab.difficultyEn || lab.difficulty,
    estimatedTime: lab.estimatedTimeEn || lab.estimatedTime,
    description: lab.descriptionEn || lab.description,
    objectives: lab.objectivesEn || lab.objectives
  };
}
