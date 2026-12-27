// Fast checks of the app's logic that need no browser: English and target-language answer checking, and progress sanitizing.
// Run: node tests/unit.mjs (part of npm test). It loads every script from index.html in Node, with a stand-in
// for the page, so the checks use the real app code and course data.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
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
for (const f of scripts) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), win, { filename: f });
const { checkEn, checkTarget, sanitize, COURSES } = win.__OL;
let failed = 0;
const fail = m => { failed++; console.log('FAIL', m); };

// English answer checking: [typed answer, accepted answers, should it pass]
const EN = [
  ["I'm fine.", ['I am fine.'], true],
  ['i am fien', ['I am fine.'], false],       // typos are forgiven only in words of 5+ letters
  ['She is my friend', ['He is my friend.'], false],
  ['He does not eat meat', ['He doesn\'t eat meat.'], true],
  ["He doesn't eat meat", ['He does not eat meat.'], true],
  ['I have 5 apples', ['I have five apples.'], true],
  ['This is my mum', ['This is my mom.'], true],
  ['Where is hotel', ['Where is the hotel?'], true],
  ['Tomorow is Saturday', ['Tomorrow is Saturday.'], true],
  ['Tomorrow is Sunday', ['Tomorrow is Saturday.'], false],
  ['I could go', ['I would go.'], false],          // another real word is a mistake, not a typo
  ['These are my books', ['Those are my books.'], false],
  ['I have two apple', ['I have two apples.'], false],
  ["He's eaten", ['He has eaten.'], true],
  ["He's tired", ['He is tired.'], true],
  ["He's tired", ['He was tired.'], false],
  ["She'd like tea", ['She would like tea.'], true],
  ["They'll come", ['They will come.'], true],
  ["Ana's here", ['Ana is here.'], true],
  ["Ana's book", ["Ana's book."], true],
  ['I am 21', ['I am twenty-one.'], true],
  ['It costs 1,000 dinars', ['It costs 1000 dinars.'], true],
  ['It costs a hundred dinars', ['It costs one hundred dinars.'], true],
  ['The town has 2000 inhabitants', ['The town has two thousand inhabitants.'], true],
  ['He has over 100,000 followers', ['He has over a hundred thousand followers.'], true],
  ['It costs 2500 dinars', ['It costs two thousand five hundred dinars.'], true],
  ['It costs 3000 dinars', ['It costs two thousand dinars.'], false],
  ['She has 1,000,000 followers', ['She has a million followers.'], true],
  ['I was born in 1990', ['I was born in 1990.'], true],
  ['The cat is gray', ['The cat is grey.'], true],
  ['My favorite color', ['My favourite colour.'], true],
  ['We met at the cafe', ['We met at the café.'], true],
  ['Tomorow I go to school', ['Tomorrow I go to the school.'], true],
  ['the', ['a'], false],
];
for (const [a, acc, exp] of EN) if (checkEn(a, acc).ok !== exp) fail(`checkEn(${JSON.stringify(a)}, ${JSON.stringify(acc)}) should be ${exp ? 'accepted' : 'refused'}`);
console.log(`answer checks: ${EN.length}`);

// Target-language answer checking: [course, typed answer, accepted answers, strict, result]
// Results: 'ok' exact, 'note' accepted with a hint (accents, Latin letters, tones), 'typo' accepted as a typo, 'no' refused.
const TG = [
  ['ru', 'привет', ['Привет!'], false, 'ok'],
  ['ru', 'privet', ['Привет!'], false, 'note'],          // Latin letters are accepted with a hint
  ['ru', 'Я читаю книги', ['Я читаю книгу.'], false, 'no'],   // a wrong case ending is a mistake
  ['uk', 'pryvit', ['Привіт!'], false, 'note'],
  ['sr', 'zdravo', ['Здраво!'], false, 'ok'],             // Serbian Latin counts as much as Cyrillic
  ['es', 'esta en casa', ['Está en casa.'], false, 'note'],
  ['es', 'esta en casa', ['Está en casa.'], true, 'no'],  // verb drills need the accent
  ['es', 'yo hablo español', ['Hablo español.'], false, 'ok'],
  ['es', 'tú hablo español', ['Hablo español.'], false, 'no'],
  ['fr', 'je suis fatigue', ['Je suis fatigué.'], false, 'note'],
  ['fr', 'je mange une pome', ['Je mange une pomme.'], false, 'typo'],
  ['pl', 'ja mówię po polsku', ['Mówię po polsku.'], false, 'ok'],
  ['pl', 'mowie po polsku', ['Mówię po polsku.'], false, 'note'],
];
const kind = r => !r.ok ? 'no' : r.typo ? 'typo' : r.note ? 'note' : 'ok';
for (const [id, typed, acc, strict, exp] of TG) {
  const got = kind(checkTarget(COURSES[id], typed, acc, null, strict));
  if (got !== exp) fail(`checkTarget(${id}, ${JSON.stringify(typed)}${strict ? ', strict' : ''}) gave ${got}, expected ${exp}`);
}
// Chinese: characters, or pinyin with or without tones
const zh = COURSES.zh, ni = { pins: ['nǐ', 'hǎo'] };
const ZH = [['你好', 'ok'], ['他好', 'no'], ['nǐ hǎo', 'ok'], ['ni hao', 'note'], ['ni3 hao2', 'note'], ['ni hao ma', 'no']];
for (const [typed, exp] of ZH) { const got = kind(checkTarget(zh, typed, ['你好！'], ni)); if (got !== exp) fail(`checkTarget(zh, ${JSON.stringify(typed)}) gave ${got}, expected ${exp}`); }
console.log(`target answer checks: ${TG.length + ZH.length}`);

// progress restore must ignore anything that isn't valid progress
const x = sanitize({ course: 'xx', settings: { goal: '<img src=x onerror=alert(1)>', rate: 'fast', sound: 'yes' }, hearts: 99, xp: -5, last: '<b>', days: { '2026-01-01': 10, evil: 5 }, ach: { first: '2026-01-01', __proto__: { polluted: 1 } }, c: { sr: { les: { '0.0': 7, bad: 1 }, acc: { 's:0.0.0': ['ok', 5] } }, evil: {} } });
const SAN = {
  'unknown course': x.course === null, 'bad goal': x.settings.goal === 20, 'bad rate': x.settings.rate === 0.9, 'non-boolean setting': x.settings.sound === true,
  'too many hearts': x.hearts === 5, 'negative XP': x.xp === 0, 'bad date': x.last === null, 'bad day key': Object.keys(x.days).length === 1,
  'level above 3': x.c.sr.les['0.0'] === 3, 'bad lesson key': !('bad' in x.c.sr.les), 'non-string answer': x.c.sr.acc['s:0.0.0'].length === 1,
  'unknown course data': !('evil' in x.c), 'prototype pollution': ({}).polluted === undefined,
};
for (const [what, ok] of Object.entries(SAN)) if (!ok) fail('progress sanitizing: ' + what);
console.log(`progress sanitizing checks: ${Object.keys(SAN).length}`);

console.log(failed ? `\n${failed} failed` : '\nall passed');
process.exit(failed ? 1 : 0);
