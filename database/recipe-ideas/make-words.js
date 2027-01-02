/* Writes app/data/recipe-words.json, the list the recipe-ideas AI reads. Run it after adding recipes: node database/recipe-ideas/make-words.js */
const fs = require('fs'),
  path = require('path'),
  vm = require('vm');
const app = path.join(__dirname, '../../app');
const none = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : none), apply: () => none, set: () => true });
const box = { console, document: none, localStorage: { getItem: () => null, setItem() {} }, location: { hash: '', href: '' }, setTimeout() {}, setInterval() {} };
box.window = box;
vm.createContext(box);
const code = ['01-helpers', '02-photos-and-drawings', '03-recipes', '03a-sources', '03b-cards', '03c-stars', '04-categories', '05-state-and-cards']
  .map(f => fs.readFileSync(path.join(app, 'js', f + '.js'), 'utf8'))
  .join('\n');
const usual = fs.readFileSync(path.join(app, 'js/30-fridge.js'), 'utf8').match(/const USUAL = [\s\S]*?\n\);/)[0];
vm.runInContext(
  `${code}\n${usual}\nglobalThis.OUT = Object.fromEntries(R.map(r => { const t = r.t.replace(/&amp;/g, '&'); return [r.id, [t, FOOD[r.f]?.[0], r.cs.join(' and '), r.m.map(m => MEAL[m]?.[0]).join(', '), (USUAL[t] || []).map(a => a[0].replace('!', '')).join(', ')].filter(Boolean).join('. ')]; }));`,
  box
);
fs.mkdirSync(path.join(app, 'data'), { recursive: true });
fs.writeFileSync(path.join(app, 'data/recipe-words.json'), JSON.stringify(box.OUT));
console.log(Object.keys(box.OUT).length + ' recipes written.');
