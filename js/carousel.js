(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.social-carousel'), function(c){
    var track = c.querySelector('.social-track');
    var items = [].slice.call(track.querySelectorAll('.social-item'));
    if (!items.length) return;
    c.classList.add('coverflow');

    var dots = document.createElement('div');
    dots.className = 'cf-dots';
    items.forEach(function(_, i){
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Go to post ' + (i + 1));
      b.addEventListener('click', function(){ go(i); });
      dots.appendChild(b);
    });
    c.appendChild(dots);

    var current = 0;
    function centreOf(el){ return el.offsetLeft + el.offsetWidth / 2; }
    function go(i){
      i = Math.max(0, Math.min(items.length - 1, i));
      track.scrollTo({ left: centreOf(items[i]) - track.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
    function update(){
      var mid = track.scrollLeft + track.clientWidth / 2;
      var best = 0, bestD = Infinity;
      items.forEach(function(el, i){
        var d = Math.abs(centreOf(el) - mid);
        if (d < bestD) { bestD = d; best = i; }
        var t = Math.min(d / el.offsetWidth, 1.5);
        el.style.transform = 'scale(' + (1 - 0.16 * Math.min(t, 1)) + ')';
        el.style.opacity = String(1 - 0.45 * Math.min(t, 1));
        el.style.zIndex = String(10 - Math.round(t * 4));
      });
      current = best;
      [].forEach.call(dots.children, function(b, i){ b.classList.toggle('on', i === best); });
    }
    c.querySelector('.sc-prev').addEventListener('click', function(){ go(current - 1); });
    c.querySelector('.sc-next').addEventListener('click', function(){ go(current + 1); });
    track.addEventListener('scroll', function(){ window.requestAnimationFrame(update); }, { passive: true });
    track.addEventListener('keydown', function(e){
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
    });
    window.addEventListener('resize', update);
    setTimeout(function(){ go(items.length > 2 ? 1 : 0); update(); }, 50);
    update();
  });
})();
