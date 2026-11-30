// Application global state and persistence
const STORAGE_KEY = 'netlab_suite_state_v1';

class AppState {
  constructor() {
    this.listeners = new Set();
    this.data = this.loadState();
  }

  getDefaultState() {
    return {
      studentName: 'Студент',
      completedLabs: [],
      labScores: {},
      theme: 'dark',
      lang: 'ru'
    };
  }

  loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...this.getDefaultState(), ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Failed to parse saved state:', e);
    }
    return this.getDefaultState();
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn('Failed to save state to localStorage:', e);
    }
  }

  get(key) {
    return this.data[key];
  }

  set(key, value) {
    this.data[key] = value;
    this.saveState();
    this.notify();
  }

  getLang() {
    return this.data.lang === 'en' ? 'en' : 'ru';
  }

  setLang(lang) {
    const normalized = lang === 'en' ? 'en' : 'ru';
    if (this.data.lang === normalized) return;
    this.data.lang = normalized;
    if (normalized === 'en' && this.data.studentName === 'Студент') {
      this.data.studentName = 'Student';
    } else if (normalized === 'ru' && this.data.studentName === 'Student') {
      this.data.studentName = 'Студент';
    }
    this.saveState();
    this.notify({ langChanged: true });
  }

  toggleLang() {
    this.setLang(this.getLang() === 'ru' ? 'en' : 'ru');
  }

  setStudentName(name) {
    const fallback = this.getLang() === 'en' ? 'Student' : 'Студент';
    this.data.studentName = name.trim() || fallback;
    this.saveState();
    this.notify();
  }

  isLabCompleted(labId) {
    return this.data.completedLabs.includes(labId);
  }

  toggleLabCompleted(labId) {
    if (this.data.completedLabs.includes(labId)) {
      this.data.completedLabs = this.data.completedLabs.filter(id => id !== labId);
    } else {
      this.data.completedLabs.push(labId);
    }
    this.saveState();
    this.notify();
    return this.isLabCompleted(labId);
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify(meta = {}) {
    for (const listener of this.listeners) {
      try {
        listener(this.data, meta);
      } catch (err) {
        console.error('State subscriber error:', err);
      }
    }
  }
}

export const state = new AppState();
