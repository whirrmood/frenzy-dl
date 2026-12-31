// the ?v= from index.html, so the data always matches the page
const VER = new URL(document.currentScript.src).search;
// Small stand-in for the host runtime: datasets, cached calculations, redraws, local storage.
(function () {
  const KEY = 'deadlock-dash:';
  const load = k => { try { return JSON.parse(localStorage.getItem(KEY + k)) || {}; } catch (e) { return {}; } };
  const store = { params: load('params'), docs: load('docs') };
  const save = k => { try { localStorage.setItem(KEY + k, JSON.stringify(store[k])); } catch (e) { console.warn('Could not save', e); } };
  const params = Object.assign({ mode: 'ranked' }, store.params);
  const sets = {}, calcs = {}, draws = [], watchers = [];
  let cache = {};

  const saved = c => Object.entries(store.docs[c] || {}).map(([id, v]) => Object.assign({ id }, v));
  const own = () => saved('months').length > 0;
  const get = id => {
    if (id === 'added') return saved('months');
    if (id === 'mates' || id === 'names') return saved(id);
    if (id === 'mybuilds') return saved('builds');
    if (id === 'matches') return own() ? [] : sets.demo_matches;
    if (id === 'unlocked') return own() ? [] : sets.demo_unlocked;
    if (calcs[id]) {
      if (!(id in cache)) cache[id] = calcs[id].fn(...calcs[id].inputs.map(get));
      return cache[id];
    }
    return sets[id] || [];
  };
  const guard = f => { try { f(); } catch (e) { console.error(e); setTimeout(() => { throw e; }); } };
  const drawOne = ([n, f]) => document.querySelectorAll('[data-draw="' + n + '"]').forEach(e => { if (!e.closest('[hidden]')) guard(() => f(e)); });
  const all = () => {
    watchers.forEach(guard);
    draws.forEach(drawOne);
  };
  window.dash = {
    colors: ['var(--s)'],
    calc: (id, o) => { calcs[id] = o; cache = {}; },
    data: id => { try { return { status: 'ok', data: get(id) }; } catch (e) { console.error(id, e); return { status: 'error', data: [] }; } },
    params: () => params,
    setParams: p => { Object.assign(params, p); store.params = params; save('params'); cache = {}; all(); },
    setLink: () => {},
    onData: f => { watchers.push(f); guard(f); },
    draw: (n, f) => { if (f) draws.push([n, f]); setTimeout(() => draws.filter(x => x[0] === n).forEach(drawOne)); }
  };

  // Uploaded matches, teammates and names live in this browser only.
  const change = (path, value) => {
    const [, , , , coll, id] = path.split('/');
    const c = store.docs[coll] || (store.docs[coll] = {});
    if (value === undefined) delete c[id]; else c[id] = value;
    save('docs'); cache = {}; setTimeout(all);
  };
  window.claude = { use: async kind => kind === 'downloads' ? null : kind === 'user'
    ? { id: async () => 'local' }
    : { doc: path => ({ set: async v => change(path, v), delete: async () => change(path) }) } };

  // Plain tiles with initials when the art is missing.
  function noArt() {
    document.documentElement.classList.add('noart');
    const mark = () => document.querySelectorAll('.face[aria-label],.it[aria-label],.pc[aria-label]').forEach(e => {
      const ini = e.getAttribute('aria-label').split(/\s+/).map(w => w[0]).join('').slice(0, 2);
      if (e.dataset.ini !== ini) e.dataset.ini = ini;
    });
    mark();
    new MutationObserver(mark).observe(document.body, { childList: true, subtree: true });
  }

  window.dashStart = async function (names) {
    const probe = new Image();
    probe.onerror = noArt;
    probe.src = 'assets/face256.webp';
    try {
      await Promise.all(names.concat('demo_matches', 'demo_unlocked', 'ingame').map(async n => {
        const r = await fetch('data/' + n + '.json' + VER);
        if (!r.ok) throw new Error(n + ' ' + r.status);
        sets[n] = (await r.json()).rows;
      }));
    } catch (e) {
      document.body.textContent = 'Could not load the data files. Open this page through a web server (see docs/run-on-your-pc.md), not as a file.';
      throw e;
    }
    // Draw whatever a tab or button has just revealed.
    new MutationObserver(list => {
      const was = new Map();
      list.forEach(m => { if (!was.has(m.target)) was.set(m.target, m.oldValue); });
      was.forEach((old, el) => {
        if (old === null || el.closest('[hidden]')) return;
        draws.forEach(([n, f]) => {
          const q = '[data-draw="' + n + '"]';
          [...(el.matches(q) ? [el] : []), ...el.querySelectorAll(q)].forEach(e => { if (!e.closest('[hidden]')) guard(() => f(e)); });
        });
      });
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'], attributeOldValue: true });
    document.querySelectorAll('script[type="text/dash"]').forEach(old => {
      const s = document.createElement('script');
      s.textContent = old.textContent;
      old.replaceWith(s);
    });
    all();
  };
})();
