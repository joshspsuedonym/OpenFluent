// OpenFluent course list: what the app needs to know about each course before its files are loaded.
// Plain script, no build step. js/app.js loads a course's files (js/courses/<file>) only when it is opened,
// so the page starts with one course instead of seven. sw.js still caches every file for offline use.
//
// name, native, color and tts must match the course file; sample is the course's first word (for the
// voice test in Settings); units and lessons (per unit) are used for progress bars of courses not loaded.
// files: in loading order. Add a new course file here and to FILES in sw.js. tests/validate.mjs checks both.
window.OL_COURSES = window.OL_COURSES || {};
window.OL_MANIFEST = {
  sr: {
    name: 'Serbian', native: 'Српски', color: '#1f5fa8', tts: ['sr-RS', 'sr', 'hr-HR', 'hr', 'bs-BA', 'bs'], sample: 'здраво', units: 60, lessons: 3,
    files: ['sr.js', 'sr-ext.js', 'sr-a2.js', 'sr-b1.js', 'sr-b2.js', 'sr-c1.js', 'sr-c2.js', 'sr-read.js', 'sr-words.js', 'sr-read2.js', 'sr-read3.js'],
  },
  ru: {
    name: 'Russian', native: 'Русский', color: '#1f5fa8', tts: ['ru-RU', 'ru'], sample: 'привет', units: 60, lessons: 3,
    files: ['ru.js', 'ru-ext.js', 'ru-a2.js', 'ru-b1.js', 'ru-b2.js', 'ru-c1.js', 'ru-c2.js', 'ru-read.js', 'ru-words.js', 'ru-read2.js', 'ru-read3.js'],
  },
  zh: {
    name: 'Chinese', native: '中文', color: '#1f5fa8', tts: ['zh-CN', 'cmn-CN', 'cmn-Hans-CN', 'zh-TW', 'cmn-TW'], sample: '你好', units: 60, lessons: 3,
    files: ['zh.js', 'zh-ext.js', 'zh-a2.js', 'zh-b1.js', 'zh-b2.js', 'zh-c1.js', 'zh-c2.js', 'zh-read.js', 'zh-words.js', 'zh-read2.js', 'zh-read3.js'],
  },
  fr: {
    name: 'French', native: 'Français', color: '#1f5fa8', tts: ['fr-FR', 'fr-CA', 'fr-BE', 'fr-CH', 'fr'], sample: 'bonjour', units: 60, lessons: 3,
    files: ['fr.js', 'fr-a2.js', 'fr-b1.js', 'fr-b2.js', 'fr-c1.js', 'fr-c2.js', 'fr-read.js', 'fr-words.js', 'fr-read2.js', 'fr-read3.js'],
  },
  es: {
    name: 'Spanish', native: 'Español', color: '#b45309', tts: ['es-MX', 'es-US', 'es-419', 'es-CO', 'es-AR', 'es-ES', 'es'], sample: 'hola', units: 60, lessons: 3,
    files: ['es.js', 'es-a2.js', 'es-b1.js', 'es-b2.js', 'es-c1.js', 'es-c2.js', 'es-read.js', 'es-words.js', 'es-read2.js', 'es-read3.js'],
  },
  pl: {
    name: 'Polish', native: 'Polski', color: '#be123c', tts: ['pl-PL', 'pl'], sample: 'cześć', units: 60, lessons: 3,
    files: ['pl.js', 'pl-a2.js', 'pl-b1.js', 'pl-b2.js', 'pl-c1.js', 'pl-c2.js', 'pl-read.js', 'pl-words.js', 'pl-read2.js', 'pl-read3.js'],
  },
  uk: {
    name: 'Ukrainian', native: 'Українська', color: '#0b6bcb', tts: ['uk-UA', 'uk'], sample: 'привіт', units: 60, lessons: 3,
    files: ['uk.js', 'uk-a2.js', 'uk-b1.js', 'uk-b2.js', 'uk-c1.js', 'uk-c2.js', 'uk-read.js', 'uk-words.js', 'uk-read2.js', 'uk-read3.js'],
  },
  bg: {
    name: 'Bulgarian', native: 'Български', color: '#166534', tts: ['bg-BG', 'bg'], sample: 'здравей', units: 60, lessons: 3,
    files: ['bg.js', 'bg-a2.js', 'bg-b1.js', 'bg-b2.js', 'bg-c1.js', 'bg-c2.js', 'bg-read.js', 'bg-words.js', 'bg-read2.js', 'bg-read3.js', 'bg-grammar.js'],
  },
  mk: {
    name: 'Macedonian', native: 'Македонски', color: '#a8320f', tts: ['mk-MK', 'mk', 'bg-BG', 'bg'], sample: 'здраво', units: 60, lessons: 3,
    files: ['mk.js', 'mk-a2.js', 'mk-b1.js', 'mk-b2.js', 'mk-c1.js', 'mk-c2.js', 'mk-read.js', 'mk-words.js', 'mk-read2.js', 'mk-read3.js', 'mk-grammar.js'],
  },
  hr: {
    name: 'Croatian', native: 'Hrvatski', color: '#1e3a8a', tts: ['hr-HR', 'hr', 'bs-BA', 'bs', 'sr-RS', 'sr'], sample: 'bok', units: 60, lessons: 3,
    files: ['hr.js', 'hr-a2.js', 'hr-b1.js', 'hr-b2.js', 'hr-c1.js', 'hr-c2.js', 'hr-read.js', 'hr-words.js', 'hr-read2.js', 'hr-read3.js', 'hr-grammar.js'],
  },
  bs: {
    name: 'Bosnian', native: 'Bosanski', color: '#3730a3', tts: ['bs-BA', 'bs', 'hr-HR', 'hr', 'sr-RS', 'sr'], sample: 'zdravo', units: 60, lessons: 3,
    files: ['bs.js', 'bs-a2.js', 'bs-b1.js', 'bs-b2.js', 'bs-c1.js', 'bs-c2.js', 'bs-read.js', 'bs-words.js', 'bs-read2.js', 'bs-read3.js', 'bs-grammar.js'],
  },
  el: {
    name: 'Greek', native: 'Ελληνικά', color: '#0e7490', tts: ['el-GR', 'el'], sample: 'γεια', units: 60, lessons: 3,
    files: ['el.js', 'el-a2.js', 'el-b1.js', 'el-b2.js', 'el-c1.js', 'el-c2.js', 'el-read.js', 'el-words.js', 'el-read2.js', 'el-read3.js', 'el-grammar.js'],
  },
  sl: {
    name: 'Slovenian', native: 'Slovenščina', color: '#087663', tts: ['sl-SI', 'sl'], sample: 'živjo', units: 60, lessons: 3,
    files: ['sl.js', 'sl-a2.js', 'sl-b1.js', 'sl-b2.js', 'sl-c1.js', 'sl-c2.js', 'sl-read.js', 'sl-words.js', 'sl-read2.js', 'sl-read3.js', 'sl-grammar.js'],
  },
  ro: {
    name: 'Romanian', native: 'Română', color: '#174ea6', tts: ['ro-RO', 'ro'], sample: 'salut', units: 60, lessons: 3,
    files: ['ro.js', 'ro-a2.js', 'ro-b1.js', 'ro-b2.js', 'ro-c1.js', 'ro-c2.js', 'ro-read.js', 'ro-words.js', 'ro-read2.js', 'ro-read3.js', 'ro-grammar.js'],
  },
  lt: {
    name: 'Lithuanian', native: 'Lietuvių', color: '#006a44', tts: ['lt-LT', 'lt'], sample: 'labas', units: 60, lessons: 3,
    files: ['lt.js', 'lt-a2.js', 'lt-b1.js', 'lt-b2.js', 'lt-c1.js', 'lt-c2.js', 'lt-read.js', 'lt-words.js', 'lt-read2.js', 'lt-read3.js', 'lt-grammar.js'],
  },
  sq: {
    name: 'Albanian', native: 'Shqip', color: '#bd2534', tts: ['sq-AL', 'sq'], sample: 'përshëndetje', units: 60, lessons: 3,
    files: ['sq.js', 'sq-a2.js', 'sq-b1.js', 'sq-b2.js', 'sq-c1.js', 'sq-c2.js', 'sq-read.js', 'sq-words.js', 'sq-read2.js', 'sq-read3.js', 'sq-grammar.js'],
  },
  lv: {
    name: 'Latvian', native: 'Latviešu', color: '#9e3039', tts: ['lv-LV', 'lv'], sample: 'sveiki', units: 60, lessons: 3,
    files: ['lv.js', 'lv-a2.js', 'lv-b1.js', 'lv-b2.js', 'lv-c1.js', 'lv-c2.js', 'lv-read.js', 'lv-words.js', 'lv-read2.js', 'lv-read3.js', 'lv-grammar.js'],
  },
  ja: {
    name: 'Japanese', native: '日本語', color: '#bc002d', tts: ['ja-JP', 'ja'], sample: 'こんにちは', units: 60, lessons: 3,
    files: ['ja.js', 'ja-a2.js', 'ja-b1.js', 'ja-b2.js', 'ja-c1.js', 'ja-c2.js', 'ja-read.js', 'ja-words.js', 'ja-read2.js', 'ja-read3.js', 'ja-grammar.js'],
  },
};
for (const [id, m] of Object.entries(window.OL_MANIFEST)) m.id = id;
