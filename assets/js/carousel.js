// Photo carousels (_includes/components/photos.html): previous/next buttons
// and a "2 / 5" count. Without this script the photos still swipe/scroll.
(function () {
  function setup(carousel) {
    var track = carousel.querySelector('.photo-carousel--track');
    var controls = carousel.querySelector('.photo-carousel--controls');
    var prev = carousel.querySelector('.photo-carousel--prev');
    var next = carousel.querySelector('.photo-carousel--next');
    var count = carousel.querySelector('.photo-carousel--count');
    var slides = track.children;
    if (!track || slides.length < 2) return;

    function current() {
      var step = slides[1].offsetLeft - slides[0].offsetLeft; // slide width + gap
      return Math.round(track.scrollLeft / step);
    }
    function update() {
      var i = Math.min(slides.length - 1, Math.max(0, current()));
      count.textContent = (i + 1) + ' / ' + slides.length;
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
    }
    function go(i) {
      i = Math.min(slides.length - 1, Math.max(0, i));
      track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
    }

    prev.addEventListener('click', function () { go(current() - 1); });
    next.addEventListener('click', function () { go(current() + 1); });
    track.addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
    });

    controls.hidden = false;
    update();
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('.photo-carousel'), setup);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
