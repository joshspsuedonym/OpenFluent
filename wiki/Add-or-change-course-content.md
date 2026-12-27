This page is an introduction. [CONTRIBUTING.md](https://github.com/joshspsuedonym/OpenFluent/blob/main/CONTRIBUTING.md) has every data format in full, and it is the one to trust if the two ever differ.

## Reading a course line

A word is the target word, its English meaning, then other accepted meanings:

```js
['кафа', 'coffee']
```

A sentence works the same way, and two symbols mark other correct answers in the target language:

```js
['Ја пијем воду.', 'I drink water.', 'I am drinking water.', '=Воду пијем.']
```

| Mark | Means |
| --- | --- |
| `=` | The same words in another correct order |
| `~` | A correct sentence with different words, such as the form a woman would use: `'~Jestem głodna.'` |

Chinese lines also have pinyin, and split words with `|`:

```js
['我|喝|水。', 'wǒ|hē|shuǐ', 'I drink water.', 'I am drinking water.']
```

## Rules that protect learners

- **Never reorder or delete lessons.** Saved progress refers to them by position. Add new lessons at the end of a unit.
- **List every natural English translation** of a sentence. Missing ones are the most common bug.
- **Every word in a sentence needs a hover hint.** The tests list any that are missing.
- **Write original sentences.** Don't copy from textbooks or other apps.
- **Say what you couldn't check.** If a native speaker hasn't seen it, say so in the pull request.

## Check your change

```sh
npm run words    # only if you changed English text
npm test         # must say 0 errors, 0 warnings
```

`npm test` needs Node 18 or newer and nothing else. Then open `index.html` and try the lesson.

## Adding a language

1. Copy `js/courses/fr.js` as a template and write the course files.
2. Add the course and its files to `js/courses.js` and `sw.js`.
3. Add its id to `ORDER` and a flag to `FLAG` in `js/app.js`.
4. Add its id to the lists in `tests/validate.mjs`, `tests/e2e.mjs`, `tests/modes.mjs` and `.github/workflows/test.yml`.
5. Run `npm run words`, then the tests.

It's a lot of work, so open an issue first to say what you're planning.
