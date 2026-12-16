// Loads kit modules (and unit files) into a plain context with a minimal stand-in for the page, so their arithmetic can be
// tested in Node without a browser. Usage: const U2 = require('./load')(['chem', 'rxn', 'soln'], ['src/unit8/common.js']).
const fs = require('fs'), path = require('path'), vm = require('vm');
const KIT = path.resolve(__dirname, '..');
const node = () => new Proxy(function () {}, {
  get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'style' || k === 'dataset' || k === 'classList' ? node() : node(),
  set: () => true, apply: () => node(), construct: () => node()});
module.exports = function load(mods, files = []) {
  const doc = {getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: node,
    createElementNS: node, addEventListener() {}, head: node(), body: node(), documentElement: node()};
  const ctx = {console, Math, document: doc, navigator: {}, matchMedia: () => ({matches: false, addEventListener() {}}),
    requestAnimationFrame() {}, NodeFilter: {SHOW_TEXT: 4}, MutationObserver: class { observe() {} }, ResizeObserver: class { observe() {} },
    setTimeout, clearTimeout, localStorage: {getItem: () => null, setItem() {}}};
  ctx.window = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  const reg = {simkit: 'simkit', keepcase: 'keepcase', elements: 'elements', chem: 'chem', markup: 'markup', rxn: 'rxn',
    gas: 'gas', soln: 'soln', meas: 'meas', three: 'three-r184', view3d: 'view3d', anim3d: 'anim3d'};
  for (const m of mods) {
    const f = path.join(KIT, 'modules', 'js', (reg[m] || m) + '.js');
    vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, {filename: f});
  }
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(KIT, f), 'utf8'), ctx, {filename: f});
  return ctx;
};
