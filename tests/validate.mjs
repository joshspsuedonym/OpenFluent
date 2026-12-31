// Checks the course data for structural mistakes. Run: node tests/validate.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { enWordsFile } from './en-words.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ctx = { window: {} };
vm.createContext(ctx);
// js/courses.js lists each course's files in loading order
vm.runInContext(fs.readFileSync(path.join(root, 'js/courses.js'), 'utf8'), ctx);
const MANIFEST = ctx.window.OL_MANIFEST;
for (const m of Object.values(MANIFEST)) for (const f of m.files) vm.runInContext(fs.readFileSync(path.join(root, `js/courses/${f}`), 'utf8'), ctx);
for (const f of ['grammar', 'grammar-ext', 'grammar-b2', 'grammar-c1', 'grammar-es', 'grammar-pl', 'grammar-uk']) vm.runInContext(fs.readFileSync(path.join(root, `js/${f}.js`), 'utf8'), ctx);
const GRAMMAR = ctx.window.OL_GRAMMAR;
const COURSES = ctx.window.OL_COURSES;
const PUNCT = /[.,!?;:«»"“”„…()¿¡，。？！、：；—–「」『』・〜～]/g;
// Japanese: a reading is kana, and it must agree with the kana written in the word: 食べる can only be たべる
const HIRA = t => String(t).replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const KANA_ONLY = /^[ぁ-ゖァ-ヺー]+$/;
const escRe = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function kanaFits(tok, kana) {
  const t = tok.replace(PUNCT, '').replace(/[\s|]/g, ''), k = HIRA(String(kana).replace(PUNCT, '').replace(/[\s|]/g, ''));
  if (!t) return !k;
  if (!k || !KANA_ONLY.test(k)) return false;
  const re = t.split(/([㐀-鿿々〆ヶ0-9０-９A-Za-zＡ-Ｚａ-ｚ]+)/).map((x, i) => i % 2 ? '.+' : escRe(HIRA(x))).join('');
  return new RegExp(`^${re}$`).test(k);
}
let errors = 0, warns = 0;
const err = m => { errors++; console.log('ERROR', m); };
const warn = m => { warns++; console.log('warn ', m); };
// a course's script: newer courses say it (script: 'lat' | 'cyr' | 'grk'); the first seven are known
const scriptOf = (id, c) => c?.script || (id === 'zh' ? 'zh' : ['fr', 'es', 'pl'].includes(id) ? 'lat' : 'cyr');
const OWN = { cyr: /[Ѐ-ӿ]/, grk: /[Ͱ-Ͽἀ-῿]/, jpn: /[ぁ-ゖァ-ヺ㐀-鿿]/ };
const TONE = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g;

for (const id of Object.keys(MANIFEST)) {
  const c = COURSES[id], ja = !!c.seg, zh = id === 'zh' || ja, fr = scriptOf(id, c) === 'lat', own = OWN[scriptOf(id, c)];     // fr: Latin script; zh: words split with |, a reading each
  const reads = (t, r, where) => {      // Japanese: one kana reading per word, agreeing with the word
    if (!ja) return;
    const T = t.split('|'), K = String(r).split('|');
    if (T.length !== K.length) return err(`${id} ${where}: ${T.length} words but ${K.length} readings: ${t} / ${r}`);
    T.forEach((tok, i) => { if (!kanaFits(tok, K[i])) err(`${id} ${where}: reading ${K[i]} does not fit ${tok}`); });
  };
  const words = new Map(), gl = c.gloss;
  const enOf = new Map();
  let nW = 0, nS = 0;
  const allWords = c.units.flatMap(U => U.lessons.flatMap(L => L.words));
  const wordKeys = new Set(allWords.map(w => w[0].toLowerCase()));
  const packKeys = new Set((c.packs || []).flatMap(P => P.words.map(w => w[0].toLowerCase())));
  if (id === 'uk') {   // no Russian or Serbian letters, Latin look-alikes or curly apostrophes in Ukrainian text
    const text = [...allWords.map(w => w[0]), ...c.packs.flatMap(P => P.words.map(w => w[0])), ...c.units.flatMap(U => [...U.lessons.flatMap(L => L.sents.map(s => s[0])), ...U.story.lines.map(x => x[1])]), ...c.readings.flatMap(r => r.lines.map(x => x[0]))];
    text.forEach(t => { if (/[ыэъёјљњћђџ’a-z]/i.test(t)) err(`${id} has a letter Ukrainian does not use: ${t}`); });
  }
  c.units.forEach((U, u) => {
    if (!U.tips || !U.title || !U.desc) err(`${id} unit ${u} missing title/desc/tips`);
    if (U.lessons.length !== 3) err(`${id} unit ${u} has ${U.lessons.length} lessons`);
    if ((U.tips.match(/<h3>/g) || []).length < 2) warn(`${id} unit ${u} tips look thin`);
    if (/<(?!\/?(h3|p|b|i|table|tr|td)>)/.test(U.tips)) err(`${id} unit ${u} tips use an unexpected tag or an attribute`);
    const st = U.story;
    if (!st) err(`${id} unit ${u} has no story`);
    else {
      if (st.lines.length < 4) err(`${id} story ${u} is too short`);
      st.lines.forEach(x => {
        if (x.length !== (zh ? 4 : 3)) err(`${id} story ${u} line has ${x.length} fields: ${x[1]}`);
        if (zh && /[一-鿿]/.test(x[2])) err(`${id} story ${u} pinyin field holds characters: ${x[2]}`);
        reads(x[1], x[2], `story ${u}`);
        if (own && !own.test(x[1])) err(`${id} story ${u} line not in the course's script: ${x[1]}`);
        if (!/[.!?…]$/.test(x[x.length - 1])) err(`${id} story ${u} English should end with punctuation: ${x[x.length - 1]}`);
      });
      if (!st.q || st.q.length < 2) err(`${id} story ${u} needs at least 2 questions`);
      (st.q || []).forEach(([q, o]) => { if (o.length !== 3 || new Set(o).size !== 3) err(`${id} story ${u} question options: ${q}`); });
    }
    U.lessons.forEach((L, l) => {
      if (L.words.length < 5) err(`${id} ${u}.${l} has only ${L.words.length} words (match needs 5)`);
      if (L.sents.length < 4) err(`${id} ${u}.${l} has only ${L.sents.length} sentences`);
      L.words.forEach(w => {
        nW++;
        if (words.has(w[0])) err(`${id} duplicate word ${w[0]}`);
        words.set(w[0], w);
        const e = zh ? w[2] : w[1];
        if (enOf.has(e)) warn(`${id} two words share the meaning "${e}": ${enOf.get(e)} / ${w[0]}`);
        enOf.set(e, w[0]);
        if (ja) { if (!w[2] || !own.test(w[0]) || /\|/.test(w[0])) err(`${id} word ${w[0]} bad shape`); if (!kanaFits(w[0], w[1])) err(`${id} word ${w[0]}: reading ${w[1]} does not fit`); }
        else if (zh) {
          if (/[一-鿿]/.test(w[1]) || !w[2]) err(`${id} word ${w[0]} bad shape`);
          const syl = [...w[0]].filter(ch => /[一-鿿]/.test(ch)).length;
          const marks = (w[1].match(TONE) || []).length;
          if (marks > syl) err(`${id} ${w[0]} has more tone marks than syllables`);
        } else if (fr) { if (/[Ѐ-ӿ]/.test(w[0]) || /’/.test(w[0])) err(`${id} word ${w[0]} has a bad character`); }
        else if (!own.test(w[0]) || /[A-Za-z]/.test(w[0])) err(`${id} word ${w[0]} not in the course's script`);
      });
      L.sents.forEach(s => {
        nS++;
        if (zh) {
          const t = s[0].split('|'), r = s[1].split('|');
          if (ja) reads(s[0], s[1], 'sentence');
          else if (t.length !== r.length) err(`${id} pinyin count mismatch: ${s[0]} / ${s[1]}`);
          t.forEach((tok, i) => {
            const k = tok.replace(PUNCT, '');
            const hanzi = [...k].filter(ch => /[一-鿿]/.test(ch)).length;
            const marks = ja ? 0 : (r[i] || '').match(TONE)?.length || 0;
            if (marks > hanzi) err(`${id} ${k} (${r[i]}) more tone marks than characters`);
            if (k && !gl[k] && !wordKeys.has(k)) warn(`${id} no hint for ${k}`);
          });
        } else {
          if (fr && /’/.test(s[0])) err(`${id} curly apostrophe in ${s[0]}`);
          s[0].replace(PUNCT, ' ').split(/\s+/).filter(Boolean).forEach(tok => {
            const k = tok.toLowerCase();
            if (!gl[k] && !wordKeys.has(k)) warn(`${id} no hint for "${tok}" in "${s[0]}"`);
          });
        }
        const en = zh ? s[2] : s[1];
        if (!/^[A-Z]/.test(en)) err(`${id} English should start with a capital: ${en}`);
        if (!/[.!?]$/.test(en)) err(`${id} English should end with punctuation: ${en}`);
        const alts = s.slice(zh ? 3 : 2);
        const seen = new Set();
        [en, ...alts.filter(a => !/^[=~]/.test(a))].forEach(a => { const k = a.toLowerCase(); if (seen.has(k)) warn(`${id} duplicate alt ${a}`); seen.add(k); });
        alts.filter(a => a[0] === '=').forEach(a => {
          const base = (zh ? s[0].split('|') : s[0].replace(PUNCT, ' ').split(/\s+/)).map(x => x.replace(PUNCT, '').toLowerCase()).filter(Boolean).sort().join(' ');
          const alt = (zh ? a.slice(1).split('|') : a.slice(1).replace(PUNCT, ' ').split(/\s+/)).map(x => x.replace(PUNCT, '').toLowerCase()).filter(Boolean).sort().join(' ');
          if (base !== alt) err(`${id} alternative word order uses different words: ${a}`);
        });
        const tgt = new Set([s[0]]);
        alts.filter(a => /^[=~]/.test(a)).forEach(a => {
          const t = a.slice(1);
          if (tgt.has(t)) warn(`${id} duplicate alternative ${a}`);
          tgt.add(t);
          if (a[0] === '~' && !(fr || own !== OWN.grk ? /[.!?。！？]$/ : /[.!?;]$/).test(t))   // a Greek question ends in ;
          err(`${id} alternative sentence should end with punctuation: ${a}`);
        });
      });
    });
  });
  // reading texts (Practice → Reading)
  const R = c.readings || [];
  if (R.length < 4) err(`${id} has only ${R.length} reading texts`);
  let rTok = 0, rHint = 0;
  R.forEach((rd, i) => {
    if (!rd.title || !rd.en || !['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(rd.lv)) err(`${id} reading ${i} needs title, en and a level`);
    if (!Number.isInteger(rd.u) || rd.u < 0 || rd.u >= c.units.length) err(`${id} reading ${i} opens after a unit that does not exist: ${rd.u}`);
    if (rd.lines.length < 10) err(`${id} reading ${i} has only ${rd.lines.length} sentences`);
    rd.lines.forEach(x => {
      if (x.length !== (zh ? 3 : 2)) err(`${id} reading ${i} line has ${x.length} fields: ${x[0]}`);
      if (zh && /[一-鿿]/.test(x[1])) err(`${id} reading ${i} pinyin field holds characters: ${x[1]}`);
      reads(x[0], x[1], `reading ${i}`);
      if (own && (!own.test(x[0]) || (!ja && /[A-Za-z]/.test(x[0])))) err(`${id} reading ${i} line not all in the course's script: ${x[0]}`);
      if (fr && /’/.test(x[0])) err(`${id} curly apostrophe in reading: ${x[0]}`);
      if (!/[.!?…,”]$/.test(x[x.length - 1])) err(`${id} reading ${i} English should end with punctuation: ${x[x.length - 1]}`);
      if (!zh || ja) (ja ? x[0].split('|').map(t => t.replace(PUNCT, '').trim()) : x[0].replace(PUNCT, ' ').split(/\s+/)).filter(Boolean).forEach(tok => { rTok++; const k = tok.toLowerCase(); if (gl[k] || wordKeys.has(k) || packKeys.has(k)) rHint++; });
    });
    if (!rd.q || rd.q.length < 3) err(`${id} reading ${i} needs at least 3 questions`);
    (rd.q || []).forEach(([q, o]) => { if (o.length !== 3 || new Set(o).size !== 3) err(`${id} reading ${i} question options: ${q}`); });
  });
  if (rTok && rHint / rTok < 0.97) warn(`${id} reading hints cover only ${Math.round(rHint / rTok * 100)}% of words`);
  // word packs (Practice → Word packs)
  const P = c.packs || [];
  let nP = 0;
  P.forEach((pk, p) => {
    if (!pk.title || !['A1', 'A2', 'B1', 'B2'].includes(pk.lv) || !Number.isInteger(pk.u) || pk.u < 0 || pk.u >= c.units.length) err(`${id} pack ${p} needs title, level and a unit`);
    if (pk.words.length < 20) err(`${id} pack ${pk.title} has only ${pk.words.length} words`);
    const en = new Map();
    pk.words.forEach(w => {
      nP++;
      if (words.has(w[0])) err(`${id} pack ${pk.title}: ${w[0]} is already a word in ${words.get(w[0]).pk ? 'pack ' + words.get(w[0]).pk : 'the lessons'}`);
      words.set(w[0], Object.assign([...w], { pk: pk.title }));
      const e = zh ? w[2] : w[1];
      if (!e) err(`${id} pack word ${w[0]} has no meaning`);
      if (en.has(e)) warn(`${id} pack ${pk.title}: two words mean "${e}": ${en.get(e)} / ${w[0]}`);
      en.set(e, w[0]);
      if (ja) { if (!own.test(w[0]) || !kanaFits(w[0], w[1])) err(`${id} pack word ${w[0]}: reading ${w[1]} does not fit`); }
      else if (zh) { if (/[一-鿿]/.test(w[1]) || !/[一-鿿]/.test(w[0])) err(`${id} pack word ${w[0]} bad shape`); if ((w[1].match(TONE) || []).length > [...w[0]].filter(ch => /[一-鿿]/.test(ch)).length) err(`${id} pack ${w[0]} has more tone marks than syllables`); }
      else if (fr) { if (/[Ѐ-ӿ]/.test(w[0]) || /’/.test(w[0])) err(`${id} pack word ${w[0]} has a bad character`); }
      else if (!own.test(w[0]) || /[A-Za-z]/.test(w[0])) err(`${id} pack word ${w[0]} not in the course's script`);
    });
  });
  if (P.length) console.log(`${id}: ${P.length} word packs, ${nP} words`);
  console.log(`${id}: ${R.length} reading texts${rTok ? `, hints on ${Math.round(rHint / rTok * 100)}% of their words` : ''}`);
  if (c.letters) c.letters.forEach(x => { if (x.length !== 5) err(`${id} letter row ${x[0]} has ${x.length} fields`); });
  if (!c.sources || !c.sources.length) err(`${id} lists no sources`);
  console.log(`${id}: ${c.units.length} units, ${nW} words, ${nS} sentences`);
}

// grammar topics, drills and verb tables
const LATIN = /[a-zA-Zčćžšđ]/;
const noHint = t => t.replace(/\([^)]*\)/g, '');      // English hints in brackets are allowed
for (const id of Object.keys(MANIFEST)) {
  const sc = scriptOf(id, COURSES[id]), ja = !!COURSES[id].seg, newer = !!COURSES[id].script && !ja;    // newer courses list six past forms, like Spanish
  const G = GRAMMAR?.[id], zh = id === 'zh' || ja, fr = id === 'fr', es = id === 'es' || newer, pl = id === 'pl' || (newer && sc === 'lat'), cyr = sc === 'cyr' || sc === 'grk', OWNS = OWN[sc];
  if (!G) { err(`${id} has no grammar`); continue; }
  const ids = new Set();
  let nd = 0;
  G.topics.forEach(t => {
    if (!/^[a-z]{1,12}$/.test(t.id) || ids.has(t.id)) err(`${id} grammar topic id ${t.id} is not unique and lowercase`);
    ids.add(t.id);
    if (!['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(t.lv)) err(`${id} ${t.id} level ${t.lv}`);
    if (/<(?!\/?(h3|p|b|i|table|tr|td)>)/.test(t.body)) err(`${id} ${t.id} body uses an unexpected tag or an attribute`);
    if ((t.body.match(/<(\w+)>/g) || []).length !== (t.body.match(/<\/(\w+)>/g) || []).length) err(`${id} ${t.id} body has unbalanced tags`);
    if (t.d.length < 4) err(`${id} ${t.id} has only ${t.d.length} drills`);
    t.d.forEach(d => {
      nd++;
      const [s, o, en] = d, where = `${id} ${t.id}: ${s}`;
      if (o.length !== 3) err(`${where} needs 3 options`);
      if (new Set(o.map(x => x.trim())).size !== o.length) err(`${where} repeats an option`);
      if (s !== '___' && s.split('___').length !== 2) err(`${where} needs exactly one gap`);
      if (!en || !/^[A-Za-z]/.test(en)) err(`${where} needs an English meaning`);
      if (zh) {
        if (d.length !== 5 || d[4].length !== o.length) err(`${where} needs pinyin for the sentence and each option`);
        else if ((s === '___') !== (d[3] === '___')) err(`${where} sentence and pinyin gaps don't match`);
        else if (ja) {
          d[4].forEach((p, i) => { if (!kanaFits(o[i], p)) err(`${where} option reading ${p} does not fit ${o[i]}`); });
          if (s !== '___') { const [a, b] = s.split('___'), [ra, rb] = String(d[3]).split('___'); if (!kanaFits(a || '', ra || '') || !kanaFits(b || '', rb || '')) err(`${where} reading ${d[3]} does not fit the sentence`); }
        } else d[4].forEach((p, i) => { if (/[一-鿿]/.test(p)) err(`${where} option pinyin holds characters: ${p}`); if (!/[一-鿿]/.test(o[i])) err(`${where} option is not Chinese: ${o[i]}`); });
      }
      if (cyr) [noHint(s), ...o].forEach(x => { if (LATIN.test(x)) err(`${where} has Latin letters in "${x}"`); });
      if (cyr && !OWNS.test(noHint(s) + o[0])) err(`${where} is not in the course's script`);
      if ((fr || es || pl) && [s, ...o].some(x => /’/.test(x))) err(`${where} uses a curly apostrophe`);
      if (id === 'sr' && [s, ...o].some(x => /[ыэъёщ]/.test(x))) err(`${where} has Russian-only letters`);
      if (id === 'uk' && [s, ...o].some(x => /[ыэъёјљњћђџ’]/i.test(x))) err(`${where} has a letter Ukrainian does not use`);
      if (id === 'ru' && [s, ...o].some(x => /[јљњћђџ]/.test(x))) err(`${where} has Serbian-only letters`);
    });
  });
  (G.verbs || []).forEach(v => {
    if (v[2].length !== 6 || v[2].some(f => !f)) err(`${id} verb ${v[0]} needs 6 present forms`);
    if (fr) { if (!['avoir', 'être'].includes(v[3]) || !v[4]) err(`${id} verb ${v[0]} needs an auxiliary and a participle`); }
    else if (es) { if (!Array.isArray(v[3]) || v[3].length !== 6 || v[3].some(f => !f)) err(`${id} verb ${v[0]} needs 6 past forms`); }
    else if (!Array.isArray(v[3]) || v[3].length !== 3) err(`${id} verb ${v[0]} needs 3 past forms`);
    if (cyr && [v[0], ...v[2], ...v[3]].some(f => LATIN.test(f))) err(`${id} verb ${v[0]} has Latin letters`);
  });
  if (newer && !G.pastNote) err(`${id} grammar needs a pastNote for the verb tables`);
  if (!zh && (G.pron || []).length !== 6) err(`${id} grammar needs 6 pronouns`);
  console.log(`${id} grammar: ${G.topics.length} topics, ${nd} drills, ${(G.verbs || []).length} verbs`);
}
// js/courses.js must describe each course as its files do, and list every course file once
{
  const onDisk = fs.readdirSync(path.join(root, 'js/courses')).filter(f => f.endsWith('.js'));
  const listed = Object.values(MANIFEST).flatMap(m => m.files);
  onDisk.filter(f => !listed.includes(f)).forEach(f => err(`js/courses.js does not list js/courses/${f}`));
  listed.filter((f, i) => listed.indexOf(f) !== i).forEach(f => err(`js/courses.js lists ${f} twice`));
  Object.keys(MANIFEST).filter(id => !COURSES[id]).forEach(id => err(`js/courses.js lists ${id}, but its files define no course ${id}`));
  for (const [id, m] of Object.entries(MANIFEST)) {
    const c = COURSES[id];
    if (m.files[0] !== `${id}.js`) err(`js/courses.js: ${id} must load ${id}.js first`);
    m.files.filter(f => !f.startsWith(id + '-') && f !== `${id}.js`).forEach(f => err(`js/courses.js: ${f} is listed under ${id}`));
    for (const k of ['name', 'native', 'color']) if (m[k] !== c[k]) err(`js/courses.js: ${id} ${k} is ${JSON.stringify(m[k])}, the course says ${JSON.stringify(c[k])}`);
    if (JSON.stringify(m.tts) !== JSON.stringify(c.tts)) err(`js/courses.js: ${id} tts differs from the course`);
    if (m.sample !== c.units[0].lessons[0].words[0][0]) err(`js/courses.js: ${id} sample should be ${c.units[0].lessons[0].words[0][0]}`);
    if (m.units !== c.units.length) err(`js/courses.js: ${id} has ${c.units.length} units, not ${m.units}`);
    c.units.forEach((U, u) => { if (U.lessons.length !== m.lessons) err(`js/courses.js: ${id} unit ${u + 1} has ${U.lessons.length} lessons, not ${m.lessons}`); });
  }
}
// js/en-words.js is made from the courses' English; it must be remade when that changes
{
  const have = fs.readFileSync(path.join(root, 'js/en-words.js'), 'utf8');
  if (have !== enWordsFile()) err('js/en-words.js is out of date: run npm run words');
}
// the service worker must cache every file index.html loads and every course file, or the app breaks offline
{
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  if (/src="js\/courses\//.test(html)) err('index.html loads a course file: courses load from js/courses.js when opened');
  const need = [...html.matchAll(/(?:href|src)="((?:css|js|icons)\/[^"]+|manifest\.webmanifest)"/g)].map(m => m[1]);
  Object.values(MANIFEST).flatMap(m => m.files).forEach(f => need.push('js/courses/' + f));
  need.forEach(f => { if (!sw.includes(`'${f}'`)) err(`sw.js does not cache ${f}`); });
  [...sw.matchAll(/^ {2}'([^']+)',$/gm)].map(m => m[1]).filter(f => f !== './').forEach(f => { if (!fs.existsSync(path.join(root, f))) err(`sw.js caches a missing file: ${f}`); });
}
console.log(`\n${errors} errors, ${warns} warnings`);
process.exit(errors ? 1 : 0);
