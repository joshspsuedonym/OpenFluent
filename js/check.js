// OpenFluent answer checking: transliteration, English answers and target-language answers.
// Plain script, no build step. Loaded before js/app.js, which reads it from window.OL_CHECK.
// It depends on no page state, so tests/unit.mjs can check it without a browser.
{
'use strict';

const PUNCT = /[.,!?;:«»"“”„…()¿¡，。？！、：；—–「」『』・〜～]/g;

// ---------- Japanese: kana to romaji (Hepburn, long vowels spelled out: gakkou, koohii)
// A course whose words carry a kana reading (c.seg) is checked in romaji, so kanji, kana and romaji answers all work.
const KANA = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o', か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo', ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', ゐ: 'i', ゑ: 'e', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po', ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゎ: 'wa',
};
// two-kana sounds: きゃ kya, しゃ sha, ちゃ cha, and the katakana ones for loanwords: ファ fa, ティ ti
const KANA2 = { ゃ: 'a', ゅ: 'u', ょ: 'o' };
const KANA_LOAN = { ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du', うぃ: 'wi', うぇ: 'we', うぉ: 'wo', ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo',
  しぇ: 'she', じぇ: 'je', ちぇ: 'che', つぁ: 'tsa', つぃ: 'tsi', つぇ: 'tse', つぉ: 'tso', いぇ: 'ye', くぁ: 'kwa', ぐぁ: 'gwa', でゅ: 'dyu', ふゅ: 'fyu' };
const JA_PUNCT = { '、': ',', '。': '.', '？': '?', '！': '!', '「': '“', '」': '”', '・': ' ', '　': ' ' };
const hira = t => String(t).replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const isKana = t => /^[ぁ-ゖァ-ヺー゛゜]+$/.test(t);
const hasKanji = t => /[㐀-鿿々〆]/.test(t);
// Particles are read differently from their spelling: は wa, へ e, を o. A course keeps each particle its own token.
const WA = new Set(['は', 'では', 'には', 'とは', 'からは', 'までは', 'へは', 'でわ', 'それでは', 'じゃあ', 'こんにちは', 'こんばんは', 'では、', 'のでは', 'てには', 'じつは', 'または', 'あるいは', 'もしくは', 'さては', 'ついては', 'ひいては', 'あるいわ', 'ては', 'では', 'とは', 'にとっては', 'においては', 'としては', 'については', 'によっては']);
function kanaRomaji(kana, particles = true) {
  let t = hira(String(kana).normalize('NFC'));
  const core = t.replace(PUNCT, '');
  if (particles) { if (core === 'へ') return t.replace('へ', 'e').replace(/[、。？！]/g, ch => JA_PUNCT[ch]); if (WA.has(core)) t = t.replace(/は(?=[^ぁ-ゖ]*$)/, 'わ'); }
  let out = '';
  for (let i = 0; i < t.length; i++) {
    const ch = t[i], nx = t[i + 1];
    if (ch === 'っ') {   // small tsu doubles the next consonant: きって kitte, まっちゃ matcha
      const r = kanaRomaji(t.slice(i + 1), false);
      out += r.startsWith('ch') ? 't' : /^[a-z]/.test(r) && !/^[aeiou]/.test(r) ? r[0] : '';
      continue;
    }
    if (ch === 'ー') { out += out.match(/[aeiou](?=[^aeiou]*$)/)?.[0] || ''; continue; }
    if (KANA_LOAN[ch + nx]) { out += KANA_LOAN[ch + nx]; i++; continue; }
    if (KANA2[nx] && KANA[ch] && /i$/.test(KANA[ch]) && ch !== 'い') {
      const b = KANA[ch].slice(0, -1);
      out += (/(sh|ch|j)$/.test(b) ? b : b + 'y') + KANA2[nx]; i++; continue;
    }
    if (ch === 'ん') { out += /^[aeiouy]/.test(KANA[nx] || '') ? "n'" : 'n'; continue; }
    out += KANA[ch] ?? KANA2[ch] ?? JA_PUNCT[ch] ?? ch;
  }
  return out;
}
// romaji spelled any common way (Hepburn or Kunrei, macrons or not, ou or oo, ha or wa for は) comes down to one key
function romaKey(t) {
  return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '')
    .replace(/tch/g, 'cch').replace(/sh(?=[aiueo])/g, 'sy').replace(/ch(?=[aiueo])/g, 'ty').replace(/j(?=[aueo])/g, 'zy').replace(/ji/g, 'zi')
    .replace(/syi/g, 'si').replace(/tyi/g, 'ti').replace(/tsu/g, 'tu').replace(/fu/g, 'hu').replace(/f/g, 'hu').replace(/wo/g, 'o').replace(/m(?=[bpm])/g, 'n')
    .replace(/nn/g, 'n').replace(/([aiueo])\1+/g, '$1').replace(/ou/g, 'o').replace(/ei/g, 'e').replace(/uu/g, 'u');
}
// the readings of a Japanese answer, spoken and as spelled: わたし は → watashi wa, watashi ha
const jaReads = kanas => { const k = [].concat(kanas).filter(Boolean); return k.length ? [k.map(x => kanaRomaji(x)).join(''), k.map(x => kanaRomaji(x, false)).join('')].map(romaKey) : []; };
function checkJa(c, text, answers, item, show) {
  const strip = t => String(t).replace(/\|/g, '').replace(PUNCT, '').replace(/[\s\u3000]/g, '');
  const A = answers.map(strip), t = strip(text);
  if (!t) return { ok: false };
  if (A.includes(t)) return { ok: true };
  const reads = jaReads(item?.kanas || item?.kana), fix = show(answers[0], c);
  if (/[ぁ-ゖァ-ヺ㐀-鿿]/.test(t)) {
    if (isKana(t) && reads.includes(romaKey(kanaRomaji(t, false))) || reads.includes(romaKey(kanaRomaji(t)))) return hasKanji(answers[0]) ? { ok: true, note: 'Correct. With kanji it is', fix } : { ok: true };
    return { ok: false };   // no typo allowance: one kanji is a whole word, 学生 is not 先生
  }
  if (reads.includes(romaKey(t))) return { ok: true, note: 'Correct. In Japanese writing:', fix };
  return { ok: false };
}

// ---------- transliteration
const SR_LAT = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', џ: 'dž', ш: 'š' };
const RU_LAT = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: 'ʺ', ы: 'y', ь: 'ʹ', э: 'e', ю: 'yu', я: 'ya' };
const UK_LAT = { ...RU_LAT, г: 'h', ґ: 'g', є: 'ye', и: 'y', і: 'i', ї: 'yi' };
const LAT = { ru: RU_LAT, uk: UK_LAT };   // courses that show a transliteration
// A course in another script can bring its own map as c.lat (Bulgarian, Macedonian, Greek). Serbian has its own Latin.
const latOf = c => LAT[c.id] || (c.id !== 'sr' && c.lat) || null;
// Keys of more than one letter (Greek ου, μπ) are replaced first; a letter with an accent falls back to its plain letter.
const multi = new WeakMap();
const caseLike = (ch, m) => ch === ch.toLowerCase() ? m : m.charAt(0).toUpperCase() + m.slice(1);
const translit = (s, map) => {
  s = String(s);
  if (!multi.has(map)) { const k = Object.keys(map).filter(x => x.length > 1).sort((a, b) => b.length - a.length); multi.set(map, k.length ? new RegExp(k.join('|'), 'gi') : null); }
  const re = multi.get(map);
  if (re) s = s.replace(re, x => caseLike(x, map[x.toLowerCase()]));
  return s.replace(/[Ѐ-ӿͰ-Ͽἀ-῿]/g, ch => {
    const lo = ch.toLowerCase(), m = map[lo] ?? map[lo.normalize('NFD')[0]];
    return m === undefined ? ch : caseLike(ch, m);
  });
};

// ---------- English answer checking
const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
function numWords(n) {                         // 0–999,999,999, so "2000" and "two thousand" match
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[n / 10 | 0] + (n % 10 ? ' ' + ONES[n % 10] : '');
  if (n < 1000) return ONES[n / 100 | 0] + ' hundred' + (n % 100 ? ' ' + numWords(n % 100) : '');
  const [big, name] = n < 1e6 ? [1e3, 'thousand'] : [1e6, 'million'];
  return numWords(Math.floor(n / big)) + ' ' + name + (n % big ? ' ' + numWords(n % big) : '');
}
// British and American spellings, and pairs that always mean the same, count as one word.
const SAME = { mum: 'mom', mums: 'moms', okay: 'ok', tv: 'television', grey: 'gray', cheque: 'check', cheques: 'checks', programme: 'program', programmes: 'programs', licence: 'license', defence: 'defense', offence: 'offense', practise: 'practice', practised: 'practiced', practising: 'practicing', catalogue: 'catalog', jewellery: 'jewelry', tyre: 'tire', tyres: 'tires', pyjamas: 'pajamas', sceptical: 'skeptical', sceptic: 'skeptic', ageing: 'aging', enrol: 'enroll', fulfil: 'fulfill', judgement: 'judgment', learnt: 'learned', burnt: 'burned', dreamt: 'dreamed', spelt: 'spelled', spoilt: 'spoiled', whilst: 'while', towards: 'toward', alright: 'all right', everybody: 'everyone', somebody: 'someone', anybody: 'anyone', nobody: 'no one' };
function sameWord(w) {
  return SAME[w] || w
    .replace(/^(dis|mis|un)?(col|fav|neighb|behavi|hon|lab|hum|rum|harb|flav|endeav)our/, '$1$2or')
    .replace(/^(centi|kilo|milli)?(cent|theat|met|lit|fib)re(s?)$/, '$1$2er$3')
    .replace(/^(\w*(?:organ|recogn|real|apolog|critic|memor|emphas|modern|minim|maxim|summar|special|priorit|general|civil|final|util|author|symbol))is(e|ed|es|er|ers|ing|ation|ations)$/, '$1iz$2')
    .replace(/^(anal|paral)ys(e|ed|es|ing)$/, '$1yz$2')
    .replace(/^(travel|cancel|model|label|quarrel|signal)l(ed|ing|er|ers)$/, '$1$2');
}
// Every plain reading of an English answer: "he's" can be "he is" or "he has", "I'd" can be "I would" or "I had".
function readings(s) {
  s = String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘`´]/g, "'").replace(/(\d),(?=\d{3}\b)/g, '$1').replace(/%/g, ' percent ')
    .replace(/[^a-z0-9' ]+/g, ' ').replace(/(^| )'+|'+(?= |$)/g, '$1').replace(/\s+/g, ' ').trim();
  let out = [''];
  for (const w of s.split(' ')) {
    let m, v;
    if (w === "can't") v = ['cannot'];
    else if (w === "won't") v = ['will not'];
    else if (w === "let's") v = ['let us'];
    else if ((m = /^(\w+)n't$/.exec(w))) v = [m[1] + ' not'];
    else if ((m = /^(\w+)'(m|re|ve|ll)$/.exec(w))) v = [m[1] + { m: ' am', re: ' are', ve: ' have', ll: ' will' }[m[2]]];
    else if ((m = /^(\w+)'d$/.exec(w))) v = [m[1] + ' would', m[1] + ' had'];
    else if ((m = /^(he|she|it|that|there|here|what|where|who|when|how|why|everything|everyone|someone|nothing)'s$/.exec(w))) v = [m[1] + ' is', m[1] + ' has'];
    else if ((m = /^(\w+)'s$/.exec(w))) v = [m[1] + 's', m[1] + ' is', m[1] + ' has'];
    else v = [/^\d{1,9}$/.test(w) ? numWords(+w) : sameWord(w.replace(/'/g, ''))];
    if (out.length * v.length > 64) v = v.slice(0, 1);
    out = out.flatMap(x => v.map(y => x ? x + ' ' + y : y));
  }
  return out.map(x => x.replace(/\bcan not\b/g, 'cannot').replace(/\bper cent\b/g, 'percent').replace(/\ba (hundred|thousand|million)\b/g, 'one $1').replace(/\bhundred and\b/g, 'hundred').replace(/\s+/g, ' ').trim());
}
const normEn = s => readings(s)[0];
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// Every English word the courses use, so that a slip into another real word ("could" for "would") isn't forgiven as a typo.
// The list is js/en-words.js, made from all seven courses by `npm run words`, so it is the same whichever course is loaded.
let enWords;
const isEnWord = w => (enWords ||= new Set(String(window.OL_EN_WORDS || '').split(/\s+/).filter(Boolean))).has(w);
// Words may differ by one letter only when both are 5+ letters long, so "he"/"she" are never confused.
function typoMatch(a, b) {
  const A = a.split(' '), B = b.split(' ');
  if (A.length !== B.length) return false;
  let t = 0;
  for (let i = 0; i < A.length; i++) {
    if (A[i] === B[i]) continue;
    if (A[i].length < 5 || B[i].length < 5 || lev(A[i], B[i]) > 1 || isEnWord(A[i])) return false;
    t++;
  }
  return t > 0;
}
const noArt = s => s.replace(/\b(a|an|the)\b/g, ' ').replace(/\s+/g, ' ').trim();
function checkEn(ans, accepts) {
  const N = readings(ans);
  if (!N[0]) return { ok: false };
  const all = accepts.map(x => [x, readings(x)]);
  const find = f => all.find(([, R]) => R.some(r => N.some(n => f(n, r))))?.[0];
  let x;
  if (find((n, r) => n === r) !== undefined) return { ok: true };
  if ((x = find(typoMatch)) !== undefined) return { ok: true, typo: x };
  if ((x = find((n, r) => noArt(n) !== '' && noArt(n) === noArt(r))) !== undefined) return { ok: true, art: x };
  if ((x = find((n, r) => typoMatch(noArt(n), noArt(r)))) !== undefined) return { ok: true, typo: x };
  return { ok: false };
}

// ---------- target-language answer checking
const hasSounds = c => ['fr', 'es', 'pl'].includes(c.id) || c.script === 'lat';      // Latin-script courses get a sound guide instead of an alphabet
const TYPES_PAST = ['es', 'pl', 'uk'];   // courses whose verb practice also types past forms
const bare = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/dj/g, 'd').replace(/ł/g, 'l');
// Every form of the target language that appears in the course. A wrong ending or a different word is a mistake, not a typo.
const formSets = {};
function knownForms(c) {
  if (formSets[c.id]) return formSets[c.id];
  const set = formSets[c.id] = new Set();
  const add = t => { const l = looseT(c, t); [l, String(t).toLowerCase()].forEach(v => looseWords(c, v).forEach(w => set.add(w))); };
  c.words.forEach(w => add(w.t)); c.sents.forEach(x => add(x.t)); Object.keys(c.gloss).forEach(add);
  c.units.forEach(U => U.story?.lines.forEach(x => add(x[1]))); (c.readings || []).forEach(rd => rd.lines.forEach(x => add(x[0])));
  c.gram.verbs.forEach(v => [v[0], v[2], v[3], v[4]].flat().forEach(f => f && add(f)));
  c.gram.topics.forEach(t => t.d.forEach(d => d[1].forEach(add)));
  return set;
}
const looseWords = (c, t) => bare(looseT(c, c.id === 'ru' ? translit(t, RU_LAT) : t)).split(' ').filter(Boolean);
// The same forms in Latin letters, for Ukrainian typed without a Cyrillic keyboard.
const latinSets = {};
const latinForms = (c, plain) => latinSets[c.id] ||= new Set([...knownForms(c)].map(w => plain(translit(w, UK_LAT))));
// Compares word by word. A slip is one letter in a word of 4+ letters that doesn't make another known form; a missing space is fine too.
function nearWords(A, B, known) {
  if (A.length !== B.length) return A.join('') === B.join('');
  let slips = 0;
  for (let i = 0; i < A.length; i++) {
    if (A[i] === B[i]) continue;
    if (B[i].length < 4 || lev(A[i], B[i]) > 1 || known(A[i])) return false;
    slips++;
  }
  return slips <= 2;
}
const nearT = (c, typed, want) => nearWords(looseWords(c, typed), looseWords(c, want), w => knownForms(c).has(w));
// Which subject a Spanish verb form goes with, as places in c.gram.pron: soy → 0, leo → 0, come → 2. Empty when the course can't tell.
let esPersons;
function esPerson(c, form) {
  if (!esPersons) {
    esPersons = {};
    const add = (f, i) => (esPersons[f] ||= new Set()).add(i);
    c.gram.verbs.forEach(v => [v[2], v[3]].forEach(forms => forms.forEach(add)));
    const ends = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] };
    [...Object.keys(c.gloss), ...c.words.map(w => w.t.toLowerCase())].forEach(w => {
      const m = w.match(/^([^ ]{2,})(ar|er|ir)$/);
      if (m) ends[m[2]].forEach((e, i) => add(m[1] + e, i));
    });
  }
  return esPersons[form] || new Set();
}
function looseT(c, t, keepSubject) {
  t = String(t).normalize('NFC').replace(/\|/g, '').toLowerCase().replace(/[’`]/g, "'").replace(PUNCT, ' ').replace(/-/g, ' ').replace(/\s*'\s*/g, "'").replace(/\s+/g, ' ').trim();
  if (c.id === 'ru') t = t.replace(/ё/g, 'е');
  if (c.id === 'sr') t = translit(t, SR_LAT);
  // yo, tú, nosotros and usted are optional in Spanish, unless the verb clearly belongs to someone else: tú soy
  if (c.id === 'es' && !keepSubject) {
    const person = { yo: 0, tú: 1, usted: 2, nosotros: 3, nosotras: 3, ustedes: 5 };
    t = t.replace(/(^| )(yo|tú|nosotros|nosotras|usted|ustedes) (?=(?:no )?(?:(?:me|te|se|nos|lo|la|los|las|le|les) )*([^ ]+))/g,
      (match, space, subject, verb) => { const p = esPerson(c, verb); return !p.size || p.has(person[subject]) ? space : match; });
  }
  // Polish subjects ja, ty, my and wy are optional
  if (c.id === 'pl') { const u = t.replace(/(^| )(ja|ty|my|wy)(?= )/g, '$1').replace(/\s+/g, ' ').trim(); if (u) t = u; }
  // я, ти, ми and ви can go too, and small Ukrainian words change shape with their neighbours: у/в, і/й, з/із/зі, вчора/учора, йти/іти
  if (c.id === 'uk') {
    t = t.replace(/(^| )(?:із|зі)(?= )/g, '$1з').replace(/(^| )в(?= |[бвгґджзйклмнпрстфхцчшщ])/g, '$1у').replace(/(^| )й(?= |[дтш])/g, '$1і');
    const u = t.replace(/(^| )(я|ти|ми|ви)(?= )/g, '$1').replace(/\s+/g, ' ').trim(); if (u) t = u;
  }
  return t;
}
// ї typed as і is a slip (Украіна), unless it makes another word of the course: іду (I walk) is not їду (I ride)
const yiForms = {};
function yiWords(c) {
  if (yiForms.cyr) return yiForms;
  const set = yiForms.cyr = new Set(), add = t => looseT(c, t).split(' ').forEach(w => set.add(w));
  c.words.forEach(w => add(w.t)); c.sents.forEach(x => add(x.t)); Object.keys(c.gloss).forEach(add);
  c.gram.verbs.forEach(v => [v[0], v[2], v[3]].flat().forEach(f => f && add(f)));
  return yiForms;
}
function yiSwap(typed, want, known) {
  const T = typed.split(' '), W = want.split(' '), flat = w => w.replace(/[їi]/g, 'і');
  if (T.length !== W.length) return typed.split('ї').length !== want.split('ї').length;
  return T.some((w, i) => w !== W[i] && flat(w) === flat(W[i]) && known.has(w));
}
function checkTarget(c, text, answers, item, strict, show = t => String(t).replace(/\|/g, '')) {
  if (c.seg) return checkJa(c, text, answers, item, show);
  if (c.id === 'zh') {
    const strip = t => String(t).replace(/\|/g, '').replace(PUNCT, '').replace(/\s+/g, '');
    if (/[㐀-鿿]/.test(text)) {
      const A = answers.map(strip), t = strip(text);
      if (A.includes(t)) return { ok: true };
      // he, she and it sound the same, so dictation can't tell them apart; otherwise only a small particle may be missing or extra
      const he = x => x.replace(/[她它]/g, '他'), small = x => x.replace(/[的了儿]/g, '');
      const k = A.findIndex(a => (item?.heard && he(a) === he(t)) || (a.length >= 6 && lev(a, t) <= 1 && small(a) === small(t)));
      return k >= 0 ? { ok: true, typo: show(answers[k], c) } : { ok: false };
    }
    if (!item?.pins) return { ok: false };
    const pz = t => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/v/g, 'u').replace(/[^a-z]/g, '');
    const want = item.pins.join(' ');
    if (pz(text) !== pz(want)) return { ok: false };
    // The letters match, so compare the tones vowel group by vowel group: xué and xue2, shèng and sheng4.
    // The groups come from the answer, because typed pinyin may leave out spaces and apostrophes: nǚér.
    const groups = [];
    want.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[aeiou]+|[^aeiou]/g, x => {
      if (/[aeiou]/.test(x)) { const g = (groups.at(-1) ?? 0) + 1; for (const _ of x) groups.push(g); }
      else if (/[a-z]/.test(x)) groups.push(groups.at(-1) ?? 0);
      return x;
    });
    const tones = t => {
      const out = {}; let n = 0, g = 0;
      for (const ch of t.toLowerCase().normalize('NFD')) {
        const k = '\u0304\u0301\u030c\u0300'.indexOf(ch);
        if (/[a-z]/.test(ch)) g = groups[n++];
        else if (k >= 0 || /[1-46-9]/.test(ch)) out[g] = (out[g] || '') + (k >= 0 ? k + 1 : ch);
      }
      return JSON.stringify(out);
    };
    // eslint-disable-next-line no-misleading-character-class -- each tone mark is matched on its own, after NFD
    const toned = /[0-9\u0304\u0301\u030c\u0300]/.test(text.normalize('NFD'));
    if (toned && tones(text) !== tones(want)) return { ok: true, note: 'Check the tones:', fix: want };
    // a neutral tone has no mark to add: ba, ma
    return toned || tones(want) === '{}' ? { ok: true } : { ok: true, note: 'Correct. With tones it is', fix: want };
  }
  const t = looseT(c, text), A = answers.map(a => looseT(c, a));
  if (A.includes(t)) return { ok: true };
  if (c.id === 'ru' && !/[а-я]/.test(t)) {
    const lat = A.map(a => bare(translit(a, RU_LAT)));
    if (lat.some(a => a === bare(t)) || (!strict && A.some(a => nearT(c, t, a)))) return { ok: true, note: 'Accepted. Next time try the Cyrillic keys below the box:', fix: answers[0] };
  }
  if (c.id === 'uk' && !/[а-яіїєґ]/.test(t)) {
    // Keep word-initial yi (ї) distinct from i (і), even in relaxed spelling.
    const plain = s => bare(s).replace(/(^| )yi/g, '$1ї').replace(/[ʹ']/g, '').replace(/y/g, 'i').replace(/ii/g, 'i');
    const raw = plain(t).replace(/(^| )(?:iz|zi)(?= )/g, '$1z').replace(/(^| )v(?= |[bcdfghjklmnpqrstvwxz])/g, '$1u'), me = raw.replace(/(^| )(ia|ti|mi|vi)(?= )/g, '$1').replace(/\s+/g, ' ').trim() || raw;   // spellings vary: Kyiv, yisty, ia or ya
    const known = yiWords(c).lat ||= new Set([...yiWords(c).cyr].map(w => plain(translit(w, UK_LAT)))), noYi = x => x.replace(/ї/g, 'i').split(' ');
    if (me && A.some(a => { const w = plain(translit(a, UK_LAT)); return w === me || (!strict && !yiSwap(me, w, known) && nearWords(noYi(me), noYi(w), x => latinForms(c, plain).has(x))); })) return { ok: true, note: 'Accepted. Next time try the Cyrillic keys below the box:', fix: answers[0] };
  }
  // other courses in another script (Bulgarian, Macedonian, Greek) accept the same letters typed in Latin, with a hint
  const L = !['ru', 'uk', 'sr'].includes(c.id) && latOf(c);
  if (L && !/[Ѐ-ӿͰ-Ͽἀ-῿]/.test(t)) {
    const lat = A.map(a => bare(translit(a, L)).replace(/[ʹʺ']/g, '')), tt = bare(t).replace(/[ʹʺ']/g, '');
    const known = latinSets[c.id] ||= new Set([...knownForms(c)].map(w => bare(translit(w, L)).replace(/[ʹʺ']/g, '')));
    if (lat.includes(tt) || (!strict && lat.some(a => nearWords(tt.split(' '), a.split(' '), x => known.has(x))))) return { ok: true, note: `Accepted. Next time try the ${c.script === 'grk' ? 'Greek' : 'Cyrillic'} keys below the box:`, fix: answers[0] };
  }
  if (strict && TYPES_PAST.includes(c.id)) return { ok: false };   // verb forms need their exact letters here: esta is not está, pije is not piję, їм is not ім
  const comparable = a => c.id !== 'uk' || !yiSwap(t, a, yiWords(c).cyr);
  const whole = x => bare(looseT(c, x, true));   // tú hermano for tu hermano is an accent slip, not a subject
  const m = A.findIndex((a, i) => comparable(a) && (bare(a) === bare(t) || (c.id === 'es' && whole(answers[i]) === whole(text))));
  if (m >= 0) return { ok: true, note: hasSounds(c) ? 'Watch the accents:' : 'Watch the letters:', fix: show(answers[m], c) };
  const k = strict ? -1 : A.findIndex(a => comparable(a) && nearT(c, t, a));   // verb forms must be exact: one letter is the point
  return k >= 0 ? { ok: true, typo: show(answers[k], c) } : { ok: false };
}

window.OL_CHECK = { PUNCT, KANA, hira, isKana, hasKanji, kanaRomaji, romaKey, jaReads, SR_LAT, RU_LAT, UK_LAT, LAT, latOf, translit, numWords, readings, normEn, lev, checkEn, hasSounds, TYPES_PAST, bare, looseT, nearWords, checkTarget };
}
