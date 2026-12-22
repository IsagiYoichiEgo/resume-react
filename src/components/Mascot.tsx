import { useId, useLayoutEffect, useRef } from 'react';
import { companionOpacity, scrollProgress } from '../lib/motion';
import './mascot.css';

const legs = [
  'M39 30 25 22 30 10 35 6',
  'M32 41 15 30 9 39 6 44',
  'M28 52 12 49 7 58 6 66',
  'M34 60 19 68 21 78 25 84',
];

export function MiniSpider({className = ''}: {className?: string}) {
  const id = useId().replace(/[^\w-]/g, '');
  const enamel = 'url(#shell-' + id + ')';
  const alloy = 'url(#alloy-' + id + ')';
  return <svg className={'mini-spider ' + className} viewBox="0 0 100 90" fill="none"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={'shell-' + id} x1=".25" y1="0" x2=".79" y2="1">
        <stop stopColor="#ffba99"/><stop offset=".17" stopColor="#ff3f54"/>
        <stop offset=".55" stopColor="#d50b32"/><stop offset=".9" stopColor="#6d072c"/>
        <stop offset="1" stopColor="#ff456c"/>
      </linearGradient>
      <linearGradient id={'alloy-' + id} x2=".72" y2="1">
        <stop stopColor="#72f6fb"/><stop offset=".21" stopColor="#222a3d"/>
        <stop offset=".5" stopColor="#06070f"/><stop offset=".82" stopColor="#10121e"/>
        <stop offset="1" stopColor="#a22b43"/>
      </linearGradient>
    </defs>
    <path d="M50 0v11" stroke="#fce7dd" strokeWidth="2"/>
    <circle cx="50" cy="10" r="4" fill="#161521" stroke="#e2cdd4" strokeWidth="2.4"/>
    {[false,true].map(mirror => <g key={String(mirror)} transform={mirror ? 'translate(100) scale(-1 1)' : undefined}>
      {legs.map((leg, i) => <g key={i} className="mini-leg">
        <path d={leg} stroke="#0c0c18" strokeWidth="9"/>
        <path d={leg} stroke={enamel} strokeWidth="6"/>
        <path d={leg} stroke="#ffd2bd" strokeWidth="2.2" strokeDasharray="4 12 4 50"/>
      </g>)}
    </g>)}
    <rect x="31" y="10" width="38" height="44" rx="19" fill={enamel} stroke="#1d1024" strokeWidth="2"/>
    <path d="M39 15 50 28 61 15 55 38H45Z" fill={alloy}/>
    <path d="M49 15h2l-1 6z" stroke="#f7fcff" strokeWidth="2"/>
    <rect x="23" y="32" width="54" height="45" rx="21" fill={enamel} stroke="#ff5e76" strokeWidth="2.4"/>
    <rect x="26" y="37" width="48" height="35" rx="17" fill={alloy} stroke="#0f0a1c" strokeWidth="2"/>
    <g className="mini-eyes">
      <rect x="33" y="45" width="13" height="19" rx="6.5" fill="#efffff"/>
      <rect x="54" y="45" width="13" height="19" rx="6.5" fill="#efffff"/>
      <path d="M36 57q3 7 7 1M57 57q3 7 7 1" stroke="#52e8f6" strokeWidth="3"/>
    </g>
    <path d="m41 74 4 5h10l4-5" stroke="#ff5063" strokeWidth="3"/>
  </svg>;
}

export function Mascot() {
  const rail = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = rail.current;
    if (!root) return;
    const contact = document.getElementById('contact');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let previousY = window.scrollY;
    let frame = 0, rest = 0;

    function update() {
      frame = 0;
      if (!root || reduced.matches) return;
      const y = Math.max(0, window.scrollY);
      const height = window.innerHeight;
      const progress = scrollProgress(y, document.documentElement.scrollHeight, height);
      const fade = companionOpacity(contact?.getBoundingClientRect().top ?? Infinity, height);
      root.style.setProperty('--thread-progress', progress.toFixed(5));
      root.style.opacity = fade.toFixed(3);
      if (y !== previousY) {
        const direction = y > previousY ? 'down' : 'up';
        if (root.dataset.travel !== direction) root.dataset.travel = direction;
        previousY = y;
        window.clearTimeout(rest);
        rest = window.setTimeout(() => { delete root.dataset.travel; }, 200);
      }
    }
    function schedule() {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(update);
    }

    const observe = new ResizeObserver(schedule);
    observe.observe(document.body);
    reduced.addEventListener('change', schedule);
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule);
    update();
    return () => {
      observe.disconnect();
      reduced.removeEventListener('change', schedule);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      window.clearTimeout(rest);
    };
  }, []);

  return <div aria-hidden="true" className="mascot" ref={rail}>
    <div className="mascot-strand">
      <div className="mascot-rider"><MiniSpider /></div>
    </div>
  </div>;
}
