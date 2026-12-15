// Loads kit modules (from the pages kit that tools/preview.sh unpacks, or $KIT) and Unit 10's staged files into a plain
// context with a stand-in for the page, so the arithmetic and data can be tested in Node without a browser.
const fs = require('fs'), path = require('path'), vm = require('vm');
const KIT = process.env.KIT || '/tmp/u10site/tools/pages-kit';
const SRC = path.resolve(__dirname, '..', 'src', 'unit10');
const node = () => new Proxy(function () {}, {
  get: (t, k) => k === Symbol.toPrimitive ? () => '' : node(), set: () => true, apply: () => node(), construct: () => node()});
module.exports = function load(mods, files = []) {
  const doc = {getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: node,
    createElementNS: node, addEventListener() {}, head: node(), body: node(), documentElement: node()};
  const ctx = {console, Math, document: doc, navigator: {}, matchMedia: () => ({matches: false, addEventListener() {}}),
    requestAnimationFrame() {}, MutationObserver: class { observe() {} }, ResizeObserver: class { observe() {} },
    setTimeout, clearTimeout, localStorage: {getItem: () => null, setItem() {}}};
  ctx.window = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  for (const m of mods) {
    const f = path.join(KIT, 'modules', 'js', m + '.js');
    vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, {filename: f});
  }
  for (const f of files) {
    const p = path.join(SRC, f);
    vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, {filename: p});
  }
  return ctx;
};
