/* Unit 3 in the new lesson UI. Loaded after the lesson's simulations, before the page's own code (app.js).
   3.1's table navigator (Missions, "Ten elements to find"): the activity keeps a box for its feedback (#nside) in its
   brief and, on a screen 901 px wide or more, writes the feedback there; on a narrower screen it writes it under the table.
   With the brief above the table (up to 1500 px), the feedback was off screen while the table's last row was on screen
   (1366 x 657, 768 x 1024). Here the box is moved, once the activity is drawn, to just after the clue (.ptask) inside the
   navigator (#nth), and units/3/unit.css lays clue and feedback out as one strip right above the table at every screen
   size. The activity's own code and text are unchanged: it still writes its feedback into the same box, or under the
   table where it puts it on a narrow screen, and the strip takes it there too. A page without the navigator is not touched. */
(function () {
  const move = () => { const side = document.getElementById('nside'), nth = document.getElementById('nth');
    if (!side || !nth || side.parentElement === nth || !side.closest('.acthost')) return;
    const clue = nth.querySelector(':scope > .ptask'); if (clue) clue.after(side); else nth.prepend(side); };
  const start = () => { const host = document.getElementById('mCases'); if (!host || typeof MutationObserver === 'undefined') return;
    move(); new MutationObserver(move).observe(host, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
