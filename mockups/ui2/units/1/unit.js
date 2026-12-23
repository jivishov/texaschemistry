/* Unit 1 in the new lesson UI. Loaded after the lesson's simulations, before the page's own code (app.js).

   U2.mcoStory  Mars Climate Orbiter's loss as a story in four steps on one animated drawing: the cruise, the unit
                mismatch, the error that built up, and the arrival at Mars. A Step choice picks the step; each step shows
                its own parts of the drawing and its caption. No Play: the drawing moves on its own within a step.
                Ported from Chemistry Case Files, Case file 001 (jivishov/chemistry-case-files,
                units/01-practices-matter/js/mars-original.js, the drawing-only stage, and its step text in js/case.js).
                The case file's photo-style pictures (Earth, Mars, the spacecraft, the star field) are not used: their
                origin is not recorded. Its question is not used either: the lesson's own check u13-r9 asks it.
                Facts: NASA Mishap Investigation Board, Phase I Report (November 10, 1999), as in the lesson's text.
                Animations are CSS (units/1/unit.css, .u13mco); with reduced motion the drawing stands still and every
                part a step shows is drawn in full.                                                     data-step="0..3" */
(function () {
const U2 = window.U2;
if (!U2 || !U2.el || !U2.seg) return;
const { el, seg, grp, sayBox } = U2;

/* the story: what each step is called on its button, its title and its caption under the drawing */
const STEPS = [
  { n: '1 · Cruise', t: 'One spacecraft, several teams',
    cap: 'During the cruise to Mars, small thruster firings gradually affected the spacecraft\'s trajectory.' },
  { n: '2 · Units', t: 'The unit mismatch',
    cap: 'The file supplied lbf·s where the navigation system expected N·s.' },
  { n: '3 · Drift', t: 'A systematic navigation error',
    cap: 'Small modeling errors accumulated during the nine-month trip to Mars.' },
  { n: '4 · Arrival', t: 'Arrival at Mars',
    cap: 'Planned periapsis: 226 km. Post-mishap estimate: about 57 km.' }
];
const ARIA = 'Mars Climate Orbiter on its way from Earth to Mars, with the planned path and the path estimated afterwards. '
  + 'A drawing, not to scale.';

/* the drawing, 640 x 360. A part with data-st shows only in the steps it lists (0 to 3). Colors are fixed: a night sky in
   either theme. Words use the page's mono font (unit.css). */
const ART = `<svg viewBox="0 0 640 360" role="img" aria-label="${ARIA}">
  <defs>
    <linearGradient id="u13mco-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1720"/><stop offset="1" stop-color="#13232c"/></linearGradient>
    <radialGradient id="u13mco-mars" cx="35%" cy="35%" r="80%"><stop offset="0%" stop-color="#e08a5a"/><stop offset="60%" stop-color="#b85433"/><stop offset="100%" stop-color="#6e2f1c"/></radialGradient>
    <radialGradient id="u13mco-earth" cx="35%" cy="35%" r="80%"><stop offset="0%" stop-color="#7fb9dd"/><stop offset="70%" stop-color="#2f6b96"/><stop offset="100%" stop-color="#1c4763"/></radialGradient>
  </defs>
  <rect width="640" height="360" fill="url(#u13mco-sky)"/>
  <g fill="#cfe4ea">
    <circle class="a-twinkle" style="--dur:2.8s" cx="60" cy="50" r="1.4"/>
    <circle class="a-twinkle" style="--dur:3.6s;--delay:.4s" cx="150" cy="110" r="1.1"/>
    <circle class="a-twinkle" style="--dur:3.1s;--delay:1.1s" cx="240" cy="40" r="1.3"/>
    <circle class="a-twinkle" style="--dur:2.5s;--delay:.7s" cx="330" cy="90" r="1"/>
    <circle class="a-twinkle" style="--dur:3.9s;--delay:.2s" cx="392" cy="24" r="1.5"/>
    <circle class="a-twinkle" style="--dur:2.9s;--delay:1.5s" cx="580" cy="250" r="1.2"/>
    <circle class="a-twinkle" style="--dur:3.4s;--delay:.9s" cx="90" cy="200" r="1.1"/>
    <circle class="a-twinkle" style="--dur:2.6s;--delay:1.8s" cx="200" cy="300" r="1.3"/>
    <circle class="a-twinkle" style="--dur:3.2s;--delay:.5s" cx="360" cy="330" r="1"/>
    <circle class="a-twinkle" style="--dur:3.7s;--delay:1.3s" cx="620" cy="60" r="1.2"/>
  </g>
  <g>
    <circle cx="62" cy="298" r="17" fill="url(#u13mco-earth)"/>
    <text class="lb" x="62" y="334" text-anchor="middle" fill="#a9c3cc">EARTH</text>
  </g>
  <g>
    <circle class="a-glow" style="--dur:5s" cx="512" cy="118" r="76" fill="none" stroke="#e08a5a" stroke-opacity=".3" stroke-width="2"/>
    <circle cx="512" cy="118" r="56" fill="url(#u13mco-mars)"/>
    <text class="lb" x="512" y="118" text-anchor="middle" dominant-baseline="middle" fill="#f6dfd2" opacity=".9">MARS</text>
  </g>
  <path d="M 80,294 C 220,236 360,208 448,170" fill="none" stroke="#7fc4d0" stroke-width="1.6" stroke-dasharray="6 7" opacity=".75"/>
  <path d="M 448,170 A 92,92 0 0 1 566,204" fill="none" stroke="#7fc4d0" stroke-width="1.6" stroke-dasharray="6 7" opacity=".55"/>
  <g data-st="0,1,2">
    <g class="a-flow" style="--fx:360px;--fy:-116px;--dur:7s">
      <g transform="translate(84,290) rotate(-16)">
        <g class="a-swim" style="--dur:3.2s">
          <polygon class="a-flicker" style="--dur:.45s;--org:100% 50%" points="-33,0 -20,-3 -20,3" fill="#ffd27e" opacity=".9"/>
          <polygon class="a-flicker" style="--dur:.3s;--delay:.1s;--org:100% 50%" points="-27,0 -20,-1.6 -20,1.6" fill="#fff4dc"/>
          <rect x="-7" y="-5" width="14" height="10" rx="2" fill="#dcebee"/>
          <rect x="-19" y="-3" width="10" height="6" fill="#4f93a0"/>
          <rect x="9" y="-3" width="10" height="6" fill="#4f93a0"/>
          <circle class="a-blink" style="--dur:1.4s" cx="0" cy="-9" r="2" fill="#ffd27e"/>
        </g>
      </g>
    </g>
  </g>
  <g data-st="1">
    <g class="a-float" style="--dur:3.5s">
      <rect x="170" y="116" width="104" height="36" rx="6" fill="#132630" stroke="#ff9a82"/>
      <text class="tag" x="222" y="140" text-anchor="middle" fill="#ff9a82">lbf·s</text>
    </g>
    <text class="a-blink tag" style="--dur:1.6s" x="296" y="141" text-anchor="middle" fill="#ffd27e">≠</text>
    <g class="a-float" style="--dur:3.5s;--delay:.8s">
      <rect x="318" y="116" width="104" height="36" rx="6" fill="#132630" stroke="#7fc4d0"/>
      <text class="tag" x="370" y="140" text-anchor="middle" fill="#7fc4d0">N·s</text>
    </g>
    <text class="lb" x="296" y="176" text-anchor="middle" fill="#a9c3cc">no conversion applied</text>
  </g>
  <g data-st="2,3">
    <path class="a-draw" style="--dash:520;--dur:2.6s" d="M 80,294 C 236,252 392,238 484,164" fill="none" stroke="#ff9a82" stroke-width="2.2"/>
    <text class="lb" x="190" y="306" fill="#ff9a82">estimated path (too low)</text>
    <text class="lb" x="214" y="206" fill="#7fc4d0">planned path</text>
  </g>
  <g data-st="3">
    <line class="a-pulse" style="--dur:.7s" x1="450" y1="184" x2="481" y2="167" stroke="#ffd27e" stroke-width="3" stroke-linecap="round" opacity=".85"/>
    <g class="a-burst" style="--dur:2.2s">
      <circle cx="484" cy="164" r="13" fill="#ffd27e"/>
      <circle cx="484" cy="164" r="22" fill="none" stroke="#ff9a82" stroke-width="2"/>
    </g>
    <g fill="#ffd27e">
      <circle class="a-spark" style="--dur:1.6s" cx="468" cy="148" r="2.4"/>
      <circle class="a-spark" style="--dur:1.9s;--delay:.5s" cx="502" cy="174" r="2"/>
      <circle class="a-spark" style="--dur:1.7s;--delay:1.1s" cx="488" cy="188" r="2.2"/>
      <circle class="a-spark" style="--dur:2.1s;--delay:.8s" cx="462" cy="176" r="1.8"/>
    </g>
    <line x1="482" y1="160" x2="436" y2="72" stroke="#8fa9b2" stroke-width="1" stroke-dasharray="3 3"/>
    <text class="lb" x="440" y="62" text-anchor="end" fill="#ff9a82">57 km: post-mishap estimate</text>
    <line x1="566" y1="204" x2="600" y2="240" stroke="#8fa9b2" stroke-width="1" stroke-dasharray="3 3"/>
    <text class="lb" x="628" y="258" text-anchor="end" fill="#7fc4d0">226 km: planned periapsis</text>
    <text class="a-blink lb strong" style="--dur:1.1s" x="320" y="334" text-anchor="middle" fill="#ff9a82">. . . LOSS OF SIGNAL . . .</text>
  </g>
</svg>`;

U2.mcoStory = function (root, opts = {}) {
  const o = Object.assign({}, root.dataset, opts);
  root.classList.add('sim', 'u13mco');
  let st = Math.min(STEPS.length - 1, Math.max(0, +(o.step || 0)));
  const ctl = el('div', 'ctl');
  const s = seg(STEPS.map(x => x.n), i => { st = i; show(); }, st);
  s.setAttribute('aria-label', 'Choose the step');
  ctl.append(grp('Step', s));
  root.append(ctl);
  const fig = el('div', 'fig');
  fig.innerHTML = ART;
  root.append(fig);
  const svg = fig.querySelector('svg');
  const parts = [...svg.querySelectorAll('[data-st]')].map(g => ({ g, on: g.dataset.st.split(',').map(Number) }));
  const say = sayBox();
  root.append(say);
  root.append(el('p', 'simnote', 'A drawing, not to scale. Source: NASA Mishap Investigation Board, Phase I Report, November 10, 1999.'));
  /* a part that comes back into view starts its motion again (display none ends a CSS animation), so the low path
     draws itself in each time step 3 or 4 is chosen from step 1 or 2 */
  function show() {
    parts.forEach(p => { p.g.style.display = p.on.includes(st) ? '' : 'none'; });
    const x = STEPS[st];
    say.show(`<b>${x.t}.</b> ${x.cap}`);
  }
  show();
  return { root };
};
})();
