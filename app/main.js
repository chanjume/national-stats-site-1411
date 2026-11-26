// Vietnam in Numbers — router and province-table controls.
//
//   #/                      overview
//   #/economy               the economy
//   #/people                people
//   #/provinces             all 34 provinces and cities (search, filter, sort)
//   #/province/<slug>       one province or city
//   #/regions               the seven regions
//   #/sources               sources and methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { overview, economy, people, provinces, provinceDetail, regions, sources, missing } from './views.js';

const app = document.getElementById('app');
const nav = document.querySelectorAll('header nav a');

const state = { q: '', region: 'All regions', sort: 'population' };

function setActive(route) {
  nav.forEach((a) => {
    const href = a.getAttribute('href');
    const on = href === `#/${route}` || (route === '' && href === '#/');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function wireProvinceControls() {
  const form = document.getElementById('province-controls');
  if (!form) return;
  const q = document.getElementById('q');
  const region = document.getElementById('region');
  const sort = document.getElementById('sort');
  q.addEventListener('input', () => {
    state.q = q.value;
    rerenderTable();
    q.focus();
  });
  region.addEventListener('change', () => {
    state.region = region.value;
    rerenderTable();
  });
  sort.addEventListener('change', () => {
    state.sort = sort.value;
    rerenderTable();
  });
}

function rerenderTable() {
  const html = provinces(state);
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  const newTable = tmp.querySelector('#province-table');
  const newCount = tmp.querySelector('#result-count');
  document.getElementById('province-table').replaceWith(newTable);
  document.getElementById('result-count').replaceWith(newCount);
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const prov = hash.match(/^#\/province\/([^/?]+)/);
  let route = '';
  if (hash === '#/' || hash === '') {
    app.innerHTML = overview();
    document.title = 'Vietnam in Numbers — population, economy, provinces';
  } else if (hash === '#/economy') {
    route = 'economy';
    app.innerHTML = economy();
    document.title = 'The economy | Vietnam in Numbers';
  } else if (hash === '#/people') {
    route = 'people';
    app.innerHTML = people();
    document.title = 'People | Vietnam in Numbers';
  } else if (hash === '#/provinces') {
    route = 'provinces';
    app.innerHTML = provinces(state);
    document.title = 'Provinces & cities | Vietnam in Numbers';
    wireProvinceControls();
  } else if (prov) {
    route = 'provinces';
    app.innerHTML = provinceDetail(decodeURIComponent(prov[1]));
    const h1 = app.querySelector('h1');
    document.title = `${h1 ? h1.textContent : 'Province'} | Vietnam in Numbers`;
  } else if (hash === '#/regions') {
    route = 'regions';
    app.innerHTML = regions();
    document.title = 'Regions | Vietnam in Numbers';
  } else if (hash === '#/sources') {
    route = 'sources';
    app.innerHTML = sources();
    document.title = 'Sources & methods | Vietnam in Numbers';
  } else {
    app.innerHTML = missing();
    document.title = 'Not found | Vietnam in Numbers';
  }
  setActive(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
