import { SkyThreads } from './SkyThreads';
import { useCoverMotion } from '../lib/useCoverMotion';
import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import './hero.css';
import './cover-motion.css';

const worlds = ['Алый закат', 'Неоновая ночь', 'Синий час'];

export function Hero() {
  const [world, setWorld] = useState(0);
  const cover=useCoverMotion();
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const cycle=window.setInterval(()=>{
      const el=cover.current;
      if(el && !el.hasAttribute('data-away') && !motion.matches && !document.hidden && window.scrollY < el.clientHeight*.12)
        setWorld(w=>(w+1)%worlds.length);
    },14000);
    return ()=>window.clearInterval(cycle);
  },[world,cover]);
  return <section ref={cover} className="cover" id="home" aria-labelledby="hero-title" data-world={world}>
    <div className="sky" aria-hidden="true" />
    <div className="backlight" aria-hidden="true" />
    <SkyThreads/>
    <h1 id="hero-title">
      <span className="sr-only">alimbro — Аброрбек Алимжанов, веб-разработчик из Бишкека</span>
      <svg viewBox="0 0 1300 310" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="logotype" x2="0" y2="1">
            <stop offset=".12" stopColor="#fffdf8"/>
            <stop offset="1" stopColor="#dfdfe5"/>
          </linearGradient>
          <clipPath id="word-cut"><text x="-7" y="278" fontSize="306" textLength="1315" lengthAdjust="spacingAndGlyphs">ALIMBRO</text></clipPath>
          <linearGradient id="word-glow">
            <stop stopColor="#cff8ff" stopOpacity="0"/><stop offset=".46" stopColor="#fff"/>
            <stop offset=".56" stopColor="#fff"/><stop offset="1" stopColor="#ffe8ea" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <text x="-7" y="278" fontSize="306" textLength="1315" lengthAdjust="spacingAndGlyphs" fill="url(#logotype)">ALIMBRO</text>
        <g clipPath="url(#word-cut)"><path className="word-shine" d="M0 0h280L110 310h-280Z" fill="url(#word-glow)"/></g>
      </svg>
    </h1>
    <div className="portrait">
      <img src={import.meta.env.BASE_URL + 'assets/mask.webp'} width="1086" height="1448" fetchPriority="high" alt="Чёрная маска с алой паутиной, белые линзы и красный капюшон" />
    </div>
    <div className="cover-shadow" aria-hidden="true" />
    <div className="embers" aria-hidden="true">
      {Array.from({length:24},(_,i)=><i key={i} style={{left:(i%2===0?12:58)+(i*13.43%31)+'%', bottom:(i*11.3%55)+'%',animationDuration:(5+i%7)+'s',animationDelay:-(i*1.38)+'s'}}/>)}
    </div>
    <div className="cover-tag" aria-hidden="true">Web developer
      <svg viewBox="0 0 274 38" fill="none"><path d="M3 22Q106 -2 262 7Q177 6 58 33Q190 10 270 17"/></svg>
    </div>
    <div className="container hero-floor">
      <div className="cover-copy">
        <p className="location"><span/>Бишкек, Кыргызстан</p>
        <p className="intro">Я Аброрбек<span>.</span></p>
        <p className="intro-body">Создаю сайты и приложения.<br/>Автоматизирую работу с заказами.</p>
        <a className="button button-primary" href="#projects">Смотреть работы <span className="action-dot"><Icon name="arrow" /></span></a>
      </div>
      <button type="button" className="world" onClick={()=>setWorld(w=>(w+1)%worlds.length)} title="Сменить вселенную" aria-label="Сменить вселенную">
        <svg viewBox="0 0 128 128" aria-hidden="true" fill="none">
          <defs><path id="orbitText" d="M64 64m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0"/></defs>
          <g className="orbit-copy"><text textLength="311"><textPath href="#orbitText" textLength="311">СМЕНИТЬ ВСЕЛЕННУЮ　✦　СМЕНИТЬ ВСЕЛЕННУЮ　✦　</textPath></text></g>
          <g transform="rotate(-25 64 64)" stroke="currentColor" strokeWidth="1.4">
            <circle cx="64" cy="64" r="30"/>
            <ellipse cx="64" cy="64" rx="14" ry="30"/>
            <path d="M64 34v60M34 64h60M39 47q25 14 50 0M39 81q25-14 50 0"/>
            <path d="M40 55C1 67 22 82 72 71S126 47 91 52" stroke="var(--accent)" strokeWidth="3.2"/>
            <path d="m97 30 2 7 8 3-8 2-2 9-3-9-8-2 8-3Z" stroke="none" fill="currentColor"/>
          </g>
        </svg>
        <span className="sr-only" aria-live="polite">{worlds[world]}</span>
      </button>
    </div>
  </section>;
}
