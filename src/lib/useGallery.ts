import { useLayoutEffect, useRef, useState } from 'react';

const unpinned = '(prefers-reduced-motion: reduce), (max-height: 619px), (max-width: 359px) and (max-height: 689px)';

// A normal document scroll drives the reel. The controls use the same positions,
// so wheel, touch, keyboard and browser history never have competing timelines.
export function useGallery(count: number) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [list, setList] = useState(() => matchMedia(unpinned).matches);

  useLayoutEffect(() => {
    const media = matchMedia(unpinned);
    const sync = () => setList(media.matches);
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useLayoutEffect(() => {
    const section = root.current, panel = stage.current;
    if (list || !section || !panel) return;
    let raf = 0;
    let pinTop = 0, travel = 1;
    const update = () => {
      raf = 0;
      const bounds = section.getBoundingClientRect();
      const y = pinTop - bounds.top;
      panel.toggleAttribute("data-away",bounds.bottom <= 0 || bounds.top > innerHeight);
      const t = Math.min(1,Math.max(0,y / travel));
      const current = Math.min(count - 1, Math.floor(t * count));
      setIndex(current);
      panel.style.setProperty('--read', String(t));
      panel.style.setProperty('--drift', (t * count - current - .5).toFixed(4));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    const measure = () => {
      pinTop = parseFloat(getComputedStyle(panel).top) || 0;
      travel = Math.max(1,section.offsetHeight - panel.offsetHeight);
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(panel);
    measure();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',measure);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',measure);
    };
  }, [count,list]);

  function select(i: number) {
    const section = root.current, panel = stage.current;
    if (list || !section || !panel) return;
    const item = Math.max(0,Math.min(count-1,i));
    const top = window.scrollY + section.getBoundingClientRect().top - parseFloat(getComputedStyle(panel).top);
    const travel = section.offsetHeight - panel.offsetHeight;
    // Direct selection animates the card without racing through other items.
    window.scrollTo({top: top + travel * ((item + .5) / count), behavior:'instant'});
    setIndex(item);
  }
  return {root, stage, index, list, select};
}

