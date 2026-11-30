import { icons } from '../core/icons.js';
import { state } from '../core/state.js';
import { t, getLang } from '../core/i18n.js';

export function createHeader() {
  function render(container) {
    const studentName = state.get('studentName');
    const lang = getLang();

    container.innerHTML = `
      <header class="app-header">
        <div class="header-container">
          <div class="brand-wrapper" id="header-brand-link">
            <div class="brand-logo-icon">
              ${icons.logo}
            </div>
            <div class="brand-info">
              <div class="brand-title">
                NetLab Suite
                <span class="brand-badge">v1.1</span>
              </div>
              <div class="brand-subtitle">
                ${t('brandSubtitle')}
              </div>
            </div>
          </div>

          <div class="header-actions">
            <button
              type="button"
              id="header-lang-toggle"
              class="lang-toggle-btn"
              title="${t('langSwitchTitle')}"
              aria-label="${t('langSwitchTitle')}"
            >
              <span class="lang-opt ${lang === 'ru' ? 'active' : ''}">RU</span>
              <span class="lang-sep">/</span>
              <span class="lang-opt ${lang === 'en' ? 'active' : ''}">EN</span>
            </button>

            <div class="student-card-badge" title="${t('studentTooltip')}">
              <div class="student-avatar">
                ${(studentName.charAt(0) || 'S').toUpperCase()}
              </div>
              <input 
                type="text" 
                id="header-student-name-input" 
                class="student-name-input" 
                value="${studentName}" 
                placeholder="${t('studentPlaceholder')}"
                title="${t('studentTitle')}"
              />
            </div>
          </div>
        </div>
      </header>
    `;

    // Brand click navigates home
    container.querySelector('#header-brand-link').addEventListener('click', () => {
      window.location.hash = '#/';
    });

    // Language switch
    container.querySelector('#header-lang-toggle').addEventListener('click', () => {
      state.toggleLang();
    });

    // Student name input persistence
    const nameInput = container.querySelector('#header-student-name-input');
    nameInput.addEventListener('input', (e) => {
      state.setStudentName(e.target.value);
      const avatar = container.querySelector('.student-avatar');
      if (avatar) {
        avatar.textContent = (e.target.value.trim().charAt(0) || (lang === 'en' ? 'S' : 'С')).toUpperCase();
      }
    });
  }

  return { render };
}
