// Loads the whole app in Node, for checks that need no browser (tests/unit.mjs, tests/validate.mjs, npm run words).
// It runs every script from index.html with a stand-in for the page, and loads every course's files right after
// js/courses.js, as if all seven courses had been opened, so the checks use the real app code and course data.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

export function loadApp() {
  const scripts = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  // Stands in for the DOM and other browser objects: every property is another stand-in, calls return one,
  // it iterates as empty and turns into ''. Enough for the app to load and render nothing.
  const any = new Proxy(function () {}, {
    get: (t, k) => k === Symbol.iterator ? function* () {} : k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : any,
    set: () => true, apply: () => any, construct: () => any, has: () => false,
  });
  const store = new Map();
  const win = {
    document: any, navigator: {}, location: { hash: '', protocol: 'file:' },
    localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
    addEventListener() {}, scrollTo() {}, setInterval() {}, setTimeout() {}, clearTimeout() {},
  };
  win.window = win;
  vm.createContext(win);
  const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), win, { filename: f });
  for (const f of scripts) {
    run(f);
    if (f === 'js/courses.js') for (const m of Object.values(win.OL_MANIFEST)) m.files.forEach(x => run('js/courses/' + x));
  }
  return win;
}
