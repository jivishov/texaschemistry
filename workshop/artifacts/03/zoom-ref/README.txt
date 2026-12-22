Orchestrator evidence for brief 03 (post-merge fidelity review of deck 6.6, 2026-12-22). Light theme, 1920 x 1080, deck md5 7c1a9eeca3c888e57d3ca073a5368748.

sheet1.jpg ... sheet11.jpg
  Every unique part and animation zoom of deck 6.6 (each slide's frames in order), 48 per sheet, captioned "sNfM part: <label>".
  Look for text sliced at the crop edge: the unit's own label cut (a defect), and fragments of a neighbour's text inside the crop.

sheet-6-5-slides11-12.jpg
  The same view for accepted deck 6.5, slides 11 and 12. It shows that neighbour fragments inside the crop also occur there: the
  shared runtime's default clip pad (12 canvas px, about 36 screen px at full zoom) lets them in. 6.5 is out of scope for brief 03.

s3f0-h2tube.jpg, s6f3-h2tube.jpg   the Hofmann "hydrogen tube" zoom: its label cut to "Hydrogen, H", a stray "L" of "40 mL".
s18f7-reflow.jpg                   slide 18's card s18-bx in re-flow zoom: one chip covers another.
s6f2-reflow-badge.jpg              slide 6's card in re-flow zoom: the dashed badge runs past the card's right border.

parts.js   makes the sheets: for each frame, Deck.zoomUnits(), presses '.' to each part or animation unit, screenshots it.
z.js       reproduces one zoom state.
rf.js      screenshots re-flow (text) zooms.
all.js     scans every zoom state. It patches CanvasRenderingContext2D fillText to log each label's box in canvas pixels and
           compares the boxes with the crop. Known fault: the log is reset only by a full-canvas clearRect, so labels from earlier
           paints stay in the list and the cut list over-reports. Reset the log per paint (or per frame) before relying on it.
cuts-uniq.txt  all.js's raw cut list (over-reported, see above). Use it as a lead, not as the truth.

The scripts use absolute paths of the orchestrator's scratch folder; copy them to your own scratch and change the paths.
