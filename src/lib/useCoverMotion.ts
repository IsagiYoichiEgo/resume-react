import { useEffect, useRef } from 'react';

// Move the urban backdrop and the lettering independently. No wheel or touch locks.
export function useCoverMotion() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{
    const el = ref.current;
    if(!el) return;
    let frame = 0, cx = 0, cy = 0;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      frame=0;
      const {top,height,bottom}=el.getBoundingClientRect();
      const visible=bottom>0 && top<innerHeight && !document.hidden;
      el.toggleAttribute('data-away',!visible);
      if(!visible)return;
      const fall=motion.matches?0:Math.min(1,Math.max(0,-top/height));
      el.style.setProperty('--fall',fall.toFixed(4));
      el.style.setProperty('--aim-x',String(motion.matches?0:cx));
      el.style.setProperty('--aim-y',String(motion.matches?0:cy));
    };
    function schedule(){if(!frame)frame=requestAnimationFrame(update)}
    function track(e:PointerEvent) {
      if(e.pointerType!=='mouse'||motion.matches)return;
      cx=2*e.clientX/innerWidth-1;
      cy=2*e.clientY/innerHeight-1;
      schedule();
    }
    function reset(){cx=cy=0;schedule()}
    update();
    motion.addEventListener('change',reset);
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    document.addEventListener('visibilitychange',schedule);
    el.addEventListener('pointermove',track);
    el.addEventListener('pointerleave',reset);
    return ()=>{
      motion.removeEventListener('change',reset);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      document.removeEventListener('visibilitychange',schedule);
      el.removeEventListener('pointermove',track);
      el.removeEventListener('pointerleave',reset);
      cancelAnimationFrame(frame);
    };
  },[]);
  return ref;
}
