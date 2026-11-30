import './style.css';
import { createHeader } from './components/Header.js';
import { createCatalogView } from './components/CatalogView.js';
import { createLab1 } from './labs/lab1/index.js';
import { createSpreadSpectrumLab } from './labs/spreadSpectrum/index.js';
import { renderGenericLab } from './components/LabShell.js';
import { router } from './core/router.js';
import { state } from './core/state.js';
import { getLabById } from './labs/registry.js';
import { t, getLang } from './core/i18n.js';

function syncDocumentLocale() {
  document.documentElement.lang = getLang();
  document.title = t('pageTitle');
}

function initApp() {
  const root = document.querySelector('#app');
  if (!root) return;

  root.innerHTML = '';
  syncDocumentLocale();

  const headerContainer = document.createElement('div');
  root.appendChild(headerContainer);
  const header = createHeader();
  header.render(headerContainer);

  const viewport = document.createElement('main');
  viewport.className = 'main-viewport';
  root.appendChild(viewport);

  let currentView = null;

  function mountView(viewObj) {
    if (currentView && typeof currentView.destroy === 'function') {
      currentView.destroy();
    }
    currentView = viewObj;
  }

  // Update header on state changes; on language switch, localize currentView in place without resetting it
  state.subscribe((_data, meta) => {
    syncDocumentLocale();
    header.render(headerContainer);
    if (meta && meta.langChanged && currentView && typeof currentView.onLangChange === 'function') {
      currentView.onLangChange();
    }
  });

  router.add('/', () => {
    const catalog = createCatalogView();
    mountView(catalog);
    catalog.render(viewport);
  });

  router.add('/lab/:id', (params) => {
    const labId = params.id;
    if (labId === 'lab-1' || labId === '1') {
      const lab1 = createLab1();
      mountView(lab1);
      lab1.render(viewport);
    } else if (labId === 'lab-7' || labId === '7' || labId === 'spread-spectrum') {
      const ssLab = createSpreadSpectrumLab();
      mountView(ssLab);
      ssLab.render(viewport);
    } else {
      const lab = getLabById(labId);
      if (lab) {
        const genericView = renderGenericLab(viewport, lab);
        mountView(genericView);
      } else {
        router.navigate('#/');
      }
    }
  });

  router.start();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
