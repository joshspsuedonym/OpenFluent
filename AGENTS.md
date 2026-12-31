# AGENTS.md: OpenFluent

Guide for AI coding agents (and people) changing or forking this repo. Read it before editing.

OpenFluent is a free language-learning web app: Serbian (Cyrillic), Russian, Mandarin Chinese, French, Spanish, Polish, Ukrainian, Bulgarian, Macedonian, Croatian, Bosnian, Greek, Slovenian, Romanian, Lithuanian, Albanian, Latvian and Japanese, from CEFR A1 to C2. Live at https://joshspsuedonym.github.io/OpenFluent/.

## Layout

| Path | What it is |
|---|---|
| `index.html` | Loads the app's scripts in order. Course files are **not** listed here: they load when a course is opened. |
| `js/courses.js` | The course list: name, colour, voices and size of each course, and its files in loading order. New course files go here **and** in `sw.js`. |
| `js/en-words.js` | Every English word the courses use, for answer checking. Made by `npm run words`; don't edit by hand. |
| `js/check.js` | Answer checking: transliteration, English answers and target-language answers. No page state; loaded before `app.js`. |
| `js/review.js` | Review scheduling: when a word or sentence comes back. No page state; loaded before `app.js`. |
| `js/app.js` | The rest of the app: path, lessons, exercises, practice modes, reading, listening, settings. |
| `js/grammar*.js` | Grammar tab topics and drills, by level. |
| `js/courses/<lang>.js` | Course header, A1 units 1–5 and the gloss table. |
| `js/courses/<lang>-ext.js`, `-a2`, `-b1`, `-b2`, `-c1`, `-c2` | Units 6–10, 11–20, 21–30, 31–40, 41–50, 51–60. |
| `js/courses/<lang>-words.js` | Word packs (vocabulary outside the units). |
| `js/courses/<lang>-read*.js` | Reading texts. |
| `sw.js` | Offline cache. Bump `V` when you change cached files' meaning; list every new file in `FILES`. |
| `tests/validate.mjs` | Data checker. Must report **0 errors, 0 warnings**. |
| `tests/unit.mjs` | Answer checking, review scheduling and progress sanitizing, run on the real app code in Node. Fast; no browser. |
| `tests/load-app.mjs` | Loads the app and all seven courses in Node, for `unit.mjs`, `validate.mjs` and `npm run words`. |
| `tests/en-words.mjs` | Writes `js/en-words.js` (`npm run words`). |
| `tests/e2e.mjs` | Plays every lesson, checkpoint and story of every course in a browser. Slow (several minutes). |
| `tests/modes.mjs` | Practice, reading, listening, packs and grammar in a browser. |

`CONTRIBUTING.md` documents the data formats in full. Summary:

- Unit: `U(title, desc, tipsHtml, [lesson, lesson, lesson], story)`; lesson: `L(title, words, sentences)`.
- Word: `[word, english, ...altEnglish]`. Chinese: `[hanzi, pinyin, english, ...]`.
- Sentence: `[target, english, ...altEnglish]`. Chinese sentences are pipe-tokenised: `['我|喜欢|茶。', 'wǒ|xǐhuan|chá', 'I like tea.']`.
- Story: `{ title, lines: [[speaker, line, english], ...], q: [...] }` (Chinese lines add pinyin).
- Glosses (hover hints): `Object.assign(C.gloss, { word: 'meaning' })`. French tokens with apostrophes stay whole (`l'oubli`). Spanish and Polish glosses are lowercase, without `¿ ¡` or `„ ”`. Ukrainian glosses are lowercase and keep the straight apostrophe (`п'ять`).

## Tests

```sh
npm test                  # always; fast, no browser: tests/validate.mjs, then tests/unit.mjs
npm run lint              # always; catches undefined names and unused code (needs npm install, Node 20+)
node tests/modes.mjs      # after app.js, check.js, review.js, practice, reading, grammar or pack changes
node tests/e2e.mjs        # after unit changes; slow
COURSE=es UNITS=1-20 node tests/e2e.mjs   # one part; run several at once to save time
```

## Rules specific to this repo

- **A word is taught in one place only.** Unit words may not repeat across units (validator error). Pack words must not duplicate unit words.
- **Every token in every sentence needs a gloss** or must be a word of that unit. Missing glosses are warnings; fix them all.
- **English answers** start with a capital letter and end with punctuation. Give alternatives for natural paraphrases.
- **Chinese:** tone-marked pinyin, one syllable group per token, no Latin letters inside hanzi tokens.
- **Serbian is Cyrillic and Serbian-standard (ekavian):** `карта` not `билет`, `хлеб` not `хљеб`, `воз` not `влак`.
- **Language quality:** write what a native speaker would actually say, not a word-for-word translation. Content has had only AI proofreading; corrections from native speakers are the most valuable change.
- New course file → add it to its course's `files` in `js/courses.js` and to `sw.js` `FILES`. Never add a course file to `index.html`.
- Changed English text in a course (answers, alternatives, words) → run `npm run words` and commit `js/en-words.js`. `npm test` says when it is out of date.

## Rules for every change

- **No build step, no dependencies at runtime.** Plain HTML, CSS and JavaScript loaded with `<script>` tags. Don't add a framework, bundler, CDN, analytics or any request to another site. The page must work opened as a file or from any static host.
- **Privacy:** nothing leaves the browser. State lives in `localStorage` only.
- **Run the tests before you finish** (commands above). Browser tests need Playwright (`npm i -D playwright && npx playwright install chromium`), or set `CHROME_PATH` to a Chromium you have. If you can't run a browser, run `npm test`, add answer-checking cases to `tests/unit.mjs`, and say in the pull request that the browser suite was left to CI (it runs on every pull request).
- **Be honest about what was checked.** This project is AI-written and says so in the README. If you add content you could not verify, say so in the commit message; don't remove the README warning.
- **Writing style for user-facing text:** plain, short sentences; sentence case; no marketing words.
- **Licence:** MIT. Forks are welcome; keep the `LICENSE` file.
