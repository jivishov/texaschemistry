/* Unit 1 in the new lesson UI. Loaded after the lesson's simulations, before the page's own code (app.js).

   U2.mcoStory  Mars Climate Orbiter's loss as a story in four steps on one animated drawing: the cruise, the unit
                mismatch, the error that built up, and the arrival at Mars. A Step choice picks the step; each step shows
                its own parts of the drawing and its caption. No Play: the drawing moves on its own within a step.
                Ported from Chemistry Case Files, Case file 001 (jivishov/chemistry-case-files,
                units/01-practices-matter/js/mars-original.js, the drawing-only stage, and its four steps in js/case.js).
                The case file's photo-style pictures (Earth, Mars, the spacecraft, the star field) are not used: their
                origin is not recorded. Its question is not used either: the lesson's own check u13-r9 asks it.
                Changed from the case file: the captions are written in the lesson's words; both passes go over the top
                of Mars, in the order of their heights (the case file's planned path dipped into the planet, below its
                real path), with the 80 km line between them; in step 3 the craft flies the real path, not the planned
                one; and at arrival the craft and its signal fade out where the case file drew an explosion, since the
                board found that it either broke up in the atmosphere or flew on past Mars.
                Facts: NASA Mishap Investigation Board, Phase I Report (November 10, 1999), as in the lesson's text.
                Heights above Mars are stretched (surface at 56 from the center of Mars, 57 km at 62, 80 km at 67,
                226 km at 84). The craft moves along its path with SVG animateMotion; the rest of the motion is CSS
                (units/1/unit.css, .u13mco). With reduced motion nothing moves: each craft stands at a point on its
                path (data-rest: x, y, heading) and every part a step shows is drawn in full.          data-step="0..3"

   Where it goes: Lesson 1.3, "What the board found" (#r7), as a model card of its own (#sim-mcoStory) right after the
   section's text and before its first check (u13-r9), so the order is the text, the story, the check, the four estimates
   of the pass (#sim-orbiter) and the second check. The card is added here, before the page's code mounts its models, and
   is mounted with them. Any other page of the unit (the other lessons, the case file) has no such section and is not
   touched. */
(function () {
const U2 = window.U2;
if (!U2 || !U2.el || !U2.seg) return;
const { el, seg, grp, sayBox } = U2;

/* the story: each step's button, its title and its caption under the drawing */
const STEPS = [
  { n: '1 · Cruise', t: 'Many small pushes',
    cap: 'On the nine-month trip, small thruster firings pushed the orbiter many times. A file reported each push to the navigation team.' },
  { n: '2 · Units', t: 'The unit mismatch',
    cap: 'The file gave each push in pound-force seconds (lbf·s). The software expected newton-seconds (N·s). No one converted the numbers.' },
  { n: '3 · Drift', t: 'The error adds up',
    cap: 'Every push was counted too small. Over nine months, the real path drifted lower than planned.' },
  { n: '4 · Arrival', t: 'Arrival at Mars',
    cap: 'The plan was a pass 226 km above Mars. The orbiter could not survive below 80 km. Later estimates put it at about 57 km. Contact was lost on September 23, 1999.' }
];
const ARIA = 'Mars Climate Orbiter flying from Earth to Mars. The planned path passes over Mars at 226 km. The real path, '
  + 'too low, came within about 57 km, below the 80 km the craft could survive. A drawing, not to scale.';

/* the two paths, from Earth to the closest point over the top of Mars */
const PLAN = 'M 80,292 C 140,150 380,66 500,66';
const REAL = 'M 80,292 C 185,175 405,88 500,88';
/* the spacecraft, pointing along +x: body, two solar panels, a blinking light and the thruster's flame behind it */
const CRAFT = `<g class="a-swim" style="--dur:3.2s">
        <polygon class="a-flicker" style="--dur:.45s;--org:100% 50%" points="-33,0 -20,-3 -20,3" fill="#ffd27e" opacity=".9"/>
        <polygon class="a-flicker" style="--dur:.3s;--delay:.1s;--org:100% 50%" points="-27,0 -20,-1.6 -20,1.6" fill="#fff4dc"/>
        <rect x="-7" y="-5" width="14" height="10" rx="2" fill="#dcebee"/>
        <rect x="-19" y="-3" width="10" height="6" fill="#4f93a0"/>
        <rect x="9" y="-3" width="10" height="6" fill="#4f93a0"/>
        <circle class="a-blink" style="--dur:1.4s" cx="0" cy="-9" r="2" fill="#ffd27e"/>
      </g>`;
/* a craft flying a path: in view from 12% to 88% of each 7 s run */
const flying = (steps, path, rest) => `<g data-st="${steps}" data-rest="${rest}">
      <animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path="${path}"/>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.88;1" dur="7s" repeatCount="indefinite"/>
      ${CRAFT}
    </g>`;

/* the drawing, 640 x 360. A part with data-st shows only in the steps it lists (0 to 3). Colors are fixed: a night sky in
   either theme. Words use the page's mono font (unit.css). */
const ART = `<svg viewBox="0 0 640 360" role="img" aria-label="${ARIA}">
  <defs>
    <linearGradient id="u13mco-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1720"/><stop offset="1" stop-color="#13232c"/></linearGradient>
    <radialGradient id="u13mco-mars" cx="35%" cy="35%" r="80%"><stop offset="0%" stop-color="#e08a5a"/><stop offset="60%" stop-color="#b85433"/><stop offset="100%" stop-color="#6e2f1c"/></radialGradient>
    <radialGradient id="u13mco-air"><stop offset=".75" stop-color="#e08a5a" stop-opacity=".5"/><stop offset="1" stop-color="#e08a5a" stop-opacity="0"/></radialGradient>
    <radialGradient id="u13mco-earth" cx="35%" cy="35%" r="80%"><stop offset="0%" stop-color="#7fb9dd"/><stop offset="70%" stop-color="#2f6b96"/><stop offset="100%" stop-color="#1c4763"/></radialGradient>
  </defs>
  <rect width="640" height="360" fill="url(#u13mco-sky)"/>
  <g fill="#cfe4ea">
    <circle class="a-twinkle" style="--dur:2.8s" cx="40" cy="70" r="1.4"/>
    <circle class="a-twinkle" style="--dur:3.6s;--delay:.4s" cx="150" cy="110" r="1.1"/>
    <circle class="a-twinkle" style="--dur:3.1s;--delay:1.1s" cx="236" cy="78" r="1.3"/>
    <circle class="a-twinkle" style="--dur:2.5s;--delay:.7s" cx="336" cy="20" r="1"/>
    <circle class="a-twinkle" style="--dur:3.9s;--delay:.2s" cx="440" cy="24" r="1.5"/>
    <circle class="a-twinkle" style="--dur:2.9s;--delay:1.5s" cx="604" cy="228" r="1.2"/>
    <circle class="a-twinkle" style="--dur:3.4s;--delay:.9s" cx="90" cy="200" r="1.1"/>
    <circle class="a-twinkle" style="--dur:2.6s;--delay:1.8s" cx="200" cy="300" r="1.3"/>
    <circle class="a-twinkle" style="--dur:3.2s;--delay:.5s" cx="250" cy="340" r="1"/>
    <circle class="a-twinkle" style="--dur:3.7s;--delay:1.3s" cx="620" cy="40" r="1.2"/>
  </g>
  <g>
    <circle cx="62" cy="298" r="17" fill="url(#u13mco-earth)"/>
    <text class="lb" x="62" y="334" text-anchor="middle" fill="#a9c3cc">EARTH</text>
  </g>
  <g>
    <circle class="a-glow" style="--dur:5s" cx="500" cy="150" r="66" fill="url(#u13mco-air)"/>
    <circle cx="500" cy="150" r="56" fill="url(#u13mco-mars)"/>
    <text class="lb" x="500" y="150" text-anchor="middle" dominant-baseline="middle" fill="#f6dfd2" opacity=".9">MARS</text>
  </g>
  <path d="${PLAN}" fill="none" stroke="#7fc4d0" stroke-width="1.6" stroke-dasharray="6 7" opacity=".75"/>
  <path d="M 500,66 A 84,84 0 0 1 583.7,142.7" fill="none" stroke="#7fc4d0" stroke-width="1.6" stroke-dasharray="6 7" opacity=".55"/>
  ${flying('0,1', PLAN, '292.4,114.7,-22.8')}
  <g data-st="1">
    <g class="a-float" style="--dur:3.5s">
      <rect x="292" y="240" width="104" height="36" rx="6" fill="#132630" stroke="#ff9a82"/>
      <text class="tag" x="344" y="264" text-anchor="middle" fill="#ff9a82">lbf·s</text>
    </g>
    <text class="a-blink tag" style="--dur:1.6s" x="420" y="265" text-anchor="middle" fill="#ffd27e">≠</text>
    <g class="a-float" style="--dur:3.5s;--delay:.8s">
      <rect x="444" y="240" width="104" height="36" rx="6" fill="#132630" stroke="#7fc4d0"/>
      <text class="tag" x="496" y="264" text-anchor="middle" fill="#7fc4d0">N·s</text>
    </g>
    <text class="lb" x="420" y="302" text-anchor="middle" fill="#a9c3cc">no conversion applied</text>
  </g>
  <g data-st="2,3">
    <path class="a-draw" style="--dash:560;--dur:2.6s" d="${REAL}" fill="none" stroke="#ff9a82" stroke-width="2.2"/>
    <text class="lb" x="150" y="168" text-anchor="end" fill="#7fc4d0">planned path</text>
    <text class="lb" x="262" y="196" fill="#ff9a82">real path (too low)</text>
  </g>
  ${flying('2', REAL, '429.9,98,-13.5')}
  <g data-st="3">
    <path d="M 437,127.1 A 67,67 0 0 1 563,127.1" fill="none" stroke="#ffd27e" stroke-width="1.4" stroke-dasharray="2 4"/>
    <g class="a-lost" style="--dur:4s">
      <g transform="translate(500,88)">${CRAFT}</g>
    </g>
    <g fill="none" stroke="#e8f2f4" stroke-width="1.6" stroke-linecap="round">
      <path class="a-sig" style="--dur:4s" d="M 494.1,96.1 A 10,10 0 0 1 490,87.6"/>
      <path class="a-sig" style="--dur:4s;--delay:.25s" d="M 490.5,100.9 A 16,16 0 0 1 484,87.3"/>
      <path class="a-sig" style="--dur:4s;--delay:.5s" d="M 486.9,105.7 A 22,22 0 0 1 478,87.1"/>
    </g>
    <rect x="300" y="252" width="328" height="92" rx="8" fill="#0e1c25" fill-opacity=".92" stroke="#2c4350"/>
    <line x1="316" y1="272" x2="344" y2="272" stroke="#7fc4d0" stroke-width="1.6" stroke-dasharray="6 4"/>
    <text class="lb" x="354" y="277" fill="#7fc4d0">226 km: planned pass</text>
    <line x1="316" y1="298" x2="344" y2="298" stroke="#ffd27e" stroke-width="1.4" stroke-dasharray="2 4"/>
    <text class="lb" x="354" y="303" fill="#ffd27e">80 km: lowest survivable height</text>
    <line x1="316" y1="324" x2="344" y2="324" stroke="#ff9a82" stroke-width="2.2"/>
    <text class="lb" x="354" y="329" fill="#ff9a82">57 km: later estimate</text>
    <text class="a-blink lb strong" style="--dur:1.1s" x="300" y="40" text-anchor="middle" fill="#ff9a82">. . . LOSS OF SIGNAL . . .</text>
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
  /* with reduced motion a craft stands still at its point on the path, turned along it */
  let still = false;
  try { still = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (still) svg.querySelectorAll('[data-rest]').forEach(g => {
    g.querySelectorAll('animateMotion,animate').forEach(a => a.remove());
    const [x, y, a] = g.dataset.rest.split(',');
    g.setAttribute('transform', `translate(${x},${y}) rotate(${a})`);
  });
  const parts = [...svg.querySelectorAll('[data-st]')].map(g => ({ g, on: g.dataset.st.split(',').map(Number) }));
  const say = sayBox();
  root.append(say);
  root.append(el('p', 'simnote', 'A drawing, not to scale: heights above Mars are stretched. Source: NASA Mishap Investigation Board, Phase I Report, November 10, 1999.'));
  /* a part that comes back into view starts its CSS motion again (display none ends a CSS animation), so the real path
     draws itself in each time step 3 or 4 is chosen from step 1 or 2 */
  function show() {
    parts.forEach(p => { p.g.style.display = p.on.includes(st) ? '' : 'none'; });
    const x = STEPS[st];
    say.show(`<b>${x.t}.</b> ${x.cap}`);
  }
  show();
  return { root };
};

/* the card, on Lesson 1.3 only (see the top) */
const at = document.querySelector('#r7 > [data-check="u13-r9"]');
if (at && !document.getElementById('sim-mcoStory')) {
  const card = el('div', 'card model');
  card.id = 'sim-mcoStory';
  card.innerHTML = '<div class="sim-top"><div><div class="kick">Try it · How the orbiter was lost</div>'
    + '<p class="do">Step through the story, from the thruster firings on the way to Mars to the arrival.</p></div></div>'
    + '<div data-sim="mcoStory"></div>';
  at.before(card);
}
})();
