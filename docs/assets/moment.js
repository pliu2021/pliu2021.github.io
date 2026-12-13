// Loop the license list only while visible. The original list also works without JavaScript.
export default function mount(root, { speed = 36 } = {}) {
  const track = root.querySelector('.mo-mq__track');
  if (!track || track.children.length < 2) return;
  const clone = track.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.classList.add('mo-mq__clone');
  const rail = document.createElement('div');       // the masked part: the track and its copy
  rail.className = 'mo-mq__rail';
  track.replaceWith(rail);
  rail.append(track, clone);
  root.classList.add('is-live');
  const fit = () => {
    const distance = track.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
    root.style.setProperty('--mo-dur', `${distance / speed}s`);
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(track);
  const io = new IntersectionObserver(es => root.classList.toggle('is-on', es[es.length - 1].isIntersecting));
  io.observe(root);
  return {
    destroy() {
      ro.disconnect();
      io.disconnect();
      rail.replaceWith(track);
      root.classList.remove('is-live', 'is-on');
    }
  };
}
