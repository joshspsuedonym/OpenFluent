// Makes js/en-words.js: every English word the seven courses use, after the same clean-up as answer checking.
// js/check.js uses the list so that a typed slip into another real English word is not forgiven as a typo.
// Run `npm run words` after changing English text in a course; tests/validate.mjs reports when the list is out of date.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadApp, root } from './load-app.mjs';

export function enWordsFile(win = loadApp()) {
  const { readings } = win.OL_CHECK, set = new Set();
  const add = t => readings(t).forEach(r => r.split(' ').forEach(x => x && set.add(x)));
  for (const id of Object.keys(win.OL_MANIFEST)) {
    const c = win.OL_COURSES[id];
    c.sents.forEach(x => [x.e, ...x.a].forEach(add));
    c.words.forEach(x => [x.e, ...x.a].forEach(add));
  }
  const words = [...set].sort(), lines = [];
  for (let i = 0; i < words.length; i += 16) lines.push(words.slice(i, i + 16).join(' '));
  return `// Every English word the courses use (${words.length}), made by \`npm run words\` (tests/en-words.mjs). Don't edit by hand.\n`
    + `// js/check.js uses it so that a slip into another real English word ("could" for "would") is not forgiven as a typo.\n`
    + `window.OL_EN_WORDS = \`\n${lines.join('\n')}\n\`;\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  fs.writeFileSync(path.join(root, 'js/en-words.js'), enWordsFile());
  console.log('wrote js/en-words.js');
}
