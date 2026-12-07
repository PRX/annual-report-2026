// Stats: a tile whose text runs past three lines in the row gets .is-long,
// which _stats.scss uses to drop it below the other stats at full width.
(function () {
  var MAX_LINES = 3;
  var wide = window.matchMedia('(min-width: 768px)');

  function layout() {
    var tiles = Array.prototype.slice.call(document.querySelectorAll('.stats .info-tile'));
    // Measure every tile back in the row first, then mark the long ones.
    tiles.forEach(function (tile) { tile.classList.remove('is-long'); });
    if (!wide.matches) return;

    var long = tiles.filter(function (tile) {
      var text = tile.querySelector('p');
      if (!text) return false;
      var style = getComputedStyle(text);
      var lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.25;
      return text.getBoundingClientRect().height > lineHeight * MAX_LINES + 1;
    });
    long.forEach(function (tile) { tile.classList.add('is-long'); });
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; layout(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', layout);
  } else {
    layout();
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  window.addEventListener('resize', queue);
})();
