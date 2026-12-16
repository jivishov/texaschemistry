/* Loaded after the kit's modules and before the unit's simulations.
   The kit's readout keeps its height with r.hold(texts), which measures by writing plain text into the value and writing the
   value's text back. A value that has been set as markup (H<sub>2</sub>O) comes back as "H2O" whenever the row changes width.
   The new pages show a section at a time, so every row changes width after its simulation is made. U2.holdHtml, from the
   kit's markup module, measures with markup and puts the markup back, so readouts hold their height through it. */
(function(){const U2=window.U2;if(!U2||!U2.ro||!U2.holdHtml)return;
  const ro=U2.ro;U2.ro=function(){const r=ro.apply(this,arguments);r.hold=texts=>U2.holdHtml(r,texts);return r}})();
