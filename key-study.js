(() => {
  const stage = document.querySelector('.key-study');
  if (!stage) return;
  const frames = [...stage.querySelectorAll('img')];
  const buttons = [...stage.querySelectorAll('[data-still]')];
  const dot = stage.querySelector('.shot-timeline i');
  const shade = stage.querySelector('.blackout');
  const light = stage.querySelector('.spotlight');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let observer, timer;
  const setFrame = index => {
    stage.dataset.frame = index;
    frames.forEach((frame, n) => {
      frame.setAttribute('aria-hidden', String(n !== index));
      buttons[n].setAttribute('aria-pressed', String(n === index));
    });
  };
  const stop = () => {
    observer?.disconnect();
    clearTimeout(timer);
    for (const layer of [dot, shade, light]) {
      layer.getAnimations().forEach(a => a.cancel());
    }
  };
  function replay() {
    stop();
    setFrame(0);
    if (reduced.matches) {
      timer = setTimeout(() => setFrame(1), 1600);
      return;
    }
    const move = dot.animate(
      [{transform:'translateX(0)'},{transform:'translateX(calc(100% - 10px))'}],
      {duration:4000, fill:'forwards'});
    light.animate([{opacity:0},{opacity:.5},{opacity:0}], 1250);
    const darken = shade.animate([{opacity:0},{opacity:1}],
      {duration:430,delay:1490,fill:'forwards',easing:'ease-in'});
    darken.onfinish = () => {
      if (darken.playState !== 'finished') return;
      setFrame(1);
      shade.animate([{opacity:1},{opacity:0}],
        {duration:650,delay:170,easing:'ease-out',fill:'forwards'}).onfinish = event => {
          if (event.target.playState !== 'finished') return;
          darken.cancel();
          event.target.cancel();
        };
      light.animate([{opacity:0},{opacity:.72},{opacity:0}],
        {delay:240,duration:1450,easing:'ease-out'});
    };
    move.onfinish = () => move.cancel();
  }
  function ready() {
    if (!stage.animate || !stage.getAnimations) return;
    setFrame(0);
    stage.classList.add('ready');
    stage.querySelector('.shot-controls').hidden = false;
    buttons.forEach((b,n) => b.onclick = () => {stop(); setFrame(n);});
    stage.querySelector('.relight').onclick = replay;
    reduced.addEventListener('change',stop);
    if (!reduced.matches && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(e => e.intersectionRatio >= .58)) replay();
      }, {threshold:.58});
      observer.observe(stage.querySelector('.still-pair'));
    }
  }
  Promise.all(frames.map(img => img.decode())).then(ready, () => {
    // With no decoded pair, keep the side-by-side stills and the original film link.
  });
})();
