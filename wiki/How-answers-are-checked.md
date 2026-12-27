The rules aim to accept what a careful teacher would accept, and to refuse a different word or form. They live in [`js/check.js`](https://github.com/joshspsuedonym/OpenFluent/blob/main/js/check.js).

## Answers in English

These make no difference:

- Capital letters and punctuation
- Contractions: _I'm_ and _I am_
- Digits or words: _10_ and _ten_
- British or American spelling: _colour_ and _color_

A missing or extra _a_, _an_ or _the_ is accepted too.

**Typos:** one wrong letter is forgiven in a word of five or more letters, unless it makes another English word the courses use. So _could_ never passes for _would_.

**Other translations** are accepted only if the course lists them. If yours is right but missing, press **My answer should be accepted** and [[report it|Correct a mistake]].

## Answers in the language you're learning

- **Typos:** one wrong letter is forgiven in a word of four or more letters, in up to two words, unless it makes another form the course uses. A wrong ending is a mistake, not a typo.
- **Accents:** a missing accent is accepted with a note.
- **Verb drills** want the exact form. In Spanish, Polish and Ukrainian that includes accents and similar letters.
- **Word order:** other correct orders pass if the course lists them.

Some rules depend on the language:

| Language | Rule |
| --- | --- |
| Serbian | Cyrillic and Latin script both count |
| Russian | `е` and `ё` count as the same letter |
| Russian, Ukrainian | Latin letters are accepted with a hint |
| Chinese | Characters or pinyin. In dictation, 他, 她 and 它 are accepted for each other because they sound the same |
| Spanish | _yo_, _tú_, _nosotros_ and _usted_ can be left out |
| Polish | _ja_, _ty_, _my_ and _wy_ can be left out |
| Ukrainian | _я_, _ти_, _ми_ and _ви_ can be left out, and у/в, і/й and з/із/зі can be swapped |

## Changing the rules

Add a case to [`tests/unit.mjs`](https://github.com/joshspsuedonym/OpenFluent/blob/main/tests/unit.mjs) for each answer that should pass or fail, then run `npm test`.
