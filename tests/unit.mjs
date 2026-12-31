// Fast checks of the app's logic that need no browser: English and target-language answer checking, review scheduling, and progress sanitizing and combining.
// Run: node tests/unit.mjs (part of npm test). tests/load-app.mjs loads the real app code and all seven courses in Node.
import { loadApp } from './load-app.mjs';

const win = loadApp();
const { checkEn, checkTarget, sanitize, merge, COURSES } = win.__OL;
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
// Japanese: kanji or kana as written, kana for kanji, or romaji spelled any common way
const ja = { id: 'ja', seg: true }, wa = { kanas: ['わたし', 'は', 'がくせい', 'です。'] }, ko = { kana: 'コーヒー' };
const JA = [
  ['私は学生です。', ['私|は|学生|です。'], wa, 'ok'], ['私は学生です', ['私|は|学生|です。'], wa, 'ok'],
  ['わたしはがくせいです', ['私|は|学生|です。'], wa, 'note'], ['watashi wa gakusei desu', ['私|は|学生|です。'], wa, 'note'],
  ['watasi ha gakusei desu', ['私|は|学生|です。'], wa, 'note'], ['watashi wa sensei desu', ['私|は|学生|です。'], wa, 'no'],
  ['私は先生です。', ['私|は|学生|です。'], wa, 'no'], ['koohii', ['コーヒー'], ko, 'note'], ['kōhī', ['コーヒー'], ko, 'note'],
  ['こーひー', ['コーヒー'], ko, 'ok'], ['kohii', ['コーヒー'], ko, 'note'], ['ocha', ['コーヒー'], ko, 'no'],
];
for (const [typed, acc, item, exp] of JA) { const got = kind(checkTarget(ja, typed, acc, item)); if (got !== exp) fail(`checkTarget(ja, ${JSON.stringify(typed)}) gave ${got}, expected ${exp}`); }
// kana to romaji: particles, small tsu, long vowels, loanword sounds
const RJ = { わたし: 'watashi', は: 'wa', 'へ。': 'e.', を: 'o', がっこう: 'gakkou', コーヒー: 'koohii', まっちゃ: 'matcha', きょう: 'kyou', こんにちは: 'konnichiwa', ほんや: "hon'ya", パーティー: 'paatii', ファイル: 'fairu', ちょっと: 'chotto' };
for (const [k, want] of Object.entries(RJ)) { const got = win.OL_CHECK.kanaRomaji(k); if (got !== want) fail(`kanaRomaji(${k}) gave ${got}, expected ${want}`); }
console.log(`target answer checks: ${TG.length + ZH.length + JA.length}, romaji: ${Object.keys(RJ).length}`);

// Review scheduling (js/review.js). rand 0.5 means no spread.
const R = win.OL_REVIEW, DAYMS = 864e5, T0 = Date.UTC(2026, 0, 1), mid = () => 0.5;
const days = r => Math.round((r.due - T0) / DAYMS * 100) / 100;
let rv = 0;
const want = (what, ok) => { rv++; if (!ok) fail('review scheduling: ' + what); };
{ // right every time: 1, 2, 4, 8, 16, 32 days as before, then longer gaps up to 180
  let r, gaps = [];
  for (let k = 0; k < 10; k++) { r = R.next(r, 1, T0, mid); gaps.push(days(r)); }
  want('gaps when always right ' + gaps, gaps.join() === '1,2,4,8,16,32,64,128,180,180');
  want('box stops at 6', r.b === 6);
}
want('progress saved before e and i keeps its schedule', (r => r.b === 5 && days(r) === 16)(R.next({ b: 4, due: 0, n: 4, w: 0 }, 1, T0, mid)));
{ // a miss: back two boxes, due now, slower growth afterwards; a second miss before a right answer costs nothing more
  const m = R.next({ b: 4, due: 0, n: 4, w: 0, e: 2, i: 8 }, 0, T0, mid);
  want('miss moves back two boxes', m.b === 2 && m.w === 1 && m.due === T0 && m.i === 0);
  want('miss lowers e', Math.abs(m.e - 1.8) < 1e-9);
  const m2 = R.next(m, 0, T0, mid);
  want('second miss in a row keeps e', Math.abs(m2.e - 1.8) < 1e-9 && m2.b === 1);
  const a = R.next(R.next(m, 1, T0, mid), 1, T0, mid);
  want('after a miss the gap grows more slowly', a.b === 4 && days(a) === 7);
  want('a new item missed goes to box 1', (x => x.b === 1 && x.due === T0 && x.e === undefined)(R.next(undefined, 0, T0, mid)));
  let low = { b: 3, due: 0, n: 0, w: 0, e: 1.35, i: 4 };
  want('e never drops below 1.3', Math.abs(R.next(low, 0, T0, mid).e - 1.3) < 1e-9);
}
{ // Easy: two boxes up, as before, and faster growth afterwards
  const e1 = R.next(undefined, 2, T0, mid);
  want('Easy on a new item', e1.b === 2 && days(e1) === 2 && Math.abs(e1.e - 2.15) < 1e-9);
  want('Easy from box 4', (x => x.b === 6 && days(x) === 32)(R.next({ b: 4, due: 0, n: 4, w: 0, i: 8 }, 2, T0, mid)));
  want('e never goes above 3', R.next({ b: 2, due: 0, n: 0, w: 0, e: 2.95 }, 2, T0, mid).e === 3);
}
{ // spread: gaps of 4+ days move by up to 10% either way, shorter gaps not at all
  const r8 = { b: 3, due: 0, n: 3, w: 0, i: 4 };
  want('spread down', days(R.next(r8, 1, T0, () => 0)) === 7.2);
  want('spread up', days(R.next(r8, 1, T0, () => 1)) === 8.8);
  want('short gaps are not spread', days(R.next({ b: 1, due: 0, n: 1, w: 0 }, 1, T0, () => 0)) === 2);
  want('stored gap is not spread', R.next(r8, 1, T0, () => 0).i === 8);
}
want('overdue after one more gap', !R.overdue({ b: 4, due: T0, i: 8 }, T0 + 7 * DAYMS) && R.overdue({ b: 4, due: T0, i: 8 }, T0 + 9 * DAYMS) && R.overdue({ b: 4, due: T0 }, T0 + 9 * DAYMS));
{ // progress restore keeps e and i only in range
  const z = sanitize({ c: { sr: { srs: { 'w:a': { b: 3, due: 1, n: 1, w: 0, e: 9, i: -4 }, 'w:b': { b: 2, due: 1, n: 1, w: 0 }, 'w:c': { b: 2, due: 1, e: 'x', i: 9999 } } } } }).c.sr.srs;
  want('restore clamps e and i', z['w:a'].e === 3 && z['w:a'].i === 0 && z['w:c'].i === 180 && z['w:c'].e === undefined);
  want('restore leaves old records without e and i', z['w:b'].e === undefined && z['w:b'].i === undefined);
}
console.log(`review scheduling checks: ${rv}`);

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

// Combining progress from two devices: the further of the two everywhere, settings from this device
{
  const A = sanitize({ course: 'sr', settings: { theme: 'dark' }, xp: 120, streak: 3, best: 5, last: '2026-12-20', days: { '2026-12-19': 30, '2026-12-20': 40 }, ach: { first: '2026-12-01' },
    c: { sr: { les: { '0.0': 3, '0.1': 1 }, cp: { 0: true }, srs: { 'w:a': { b: 3, due: 5, n: 4, w: 0 }, 'w:b': { b: 1, due: 9, n: 1, w: 1 } }, acc: { 's:0.0.0': ['Hi.'] }, xp: 120 } } });
  const B = sanitize({ course: 'ru', settings: { theme: 'light' }, xp: 90, streak: 1, best: 2, last: '2026-12-26', days: { '2026-12-20': 10, '2026-12-26': 50 }, ach: { first: '2026-11-30', unit: '2026-12-26' },
    c: { sr: { les: { '0.0': 1, '0.2': 2 }, cp: { 1: true }, srs: { 'w:a': { b: 1, due: 7, n: 2, w: 1 }, 'w:b': { b: 4, due: 3, n: 6, w: 1 }, 'w:c': { b: 1, due: 1, n: 1, w: 0 } }, acc: { 's:0.0.0': ['Hello.'] }, xp: 60 }, ru: { les: { '0.0': 2 }, xp: 30 } } });
  const M = merge(A, B), mc = M.c.sr;
  const MG = {
    'lesson levels': mc.les['0.0'] === 3 && mc.les['0.1'] === 1 && mc.les['0.2'] === 2, 'checkpoints': mc.cp[0] && mc.cp[1],
    'word records': mc.srs['w:a'].n === 4 && mc.srs['w:b'].n === 6 && mc.srs['w:c'], 'accepted answers': mc.acc['s:0.0.0'].length === 2,
    'course only on the other device': M.c.ru?.les['0.0'] === 2, 'XP is the higher, not the sum': M.xp === 120 && mc.xp === 120,
    'days': M.days['2026-12-20'] === 40 && M.days['2026-12-26'] === 50, 'achievements keep the earliest date': M.ach.first === '2026-11-30' && M.ach.unit === '2026-12-26',
    'streak from the later day': M.last === '2026-12-26' && M.streak === 1 && M.best === 5, "this device's course and settings": M.course === 'sr' && M.settings.theme === 'dark',
    'combining twice changes nothing': JSON.stringify(merge(M, B).c) === JSON.stringify(M.c) && JSON.stringify(merge(M, M)) === JSON.stringify(M),
    'either order gives the same courses': JSON.stringify(Object.keys(merge(B, A).c.sr.les).sort().map(k => [k, merge(B, A).c.sr.les[k]])) === JSON.stringify(Object.keys(mc.les).sort().map(k => [k, mc.les[k]])),
    'inputs are left alone': A.c.sr.les['0.2'] === undefined && !A.c.ru,
  };
  for (const [what, ok] of Object.entries(MG)) if (!ok) fail('combining progress: ' + what);
  console.log(`progress combining checks: ${Object.keys(MG).length}`);
}

console.log(failed ? `\n${failed} failed` : '\nall passed');
process.exit(failed ? 1 : 0);
