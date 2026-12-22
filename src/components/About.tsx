import { useEffect, useRef, useState } from 'react';
import { useScrollProgress } from '../lib/useScrollProgress';
import { Studio } from './Studio';
import './about.css';
import './night.css';

const facts = [
  ['Из Бишкека', 'Изучаю программную инженерию в Кыргызско-Германском институте прикладной информатики.'],
  ['Мой инструмент', 'Пишу интерфейсы на React и TypeScript. Для серверной части использую Java, Spring Boot и PostgreSQL.'],
  ['На одном языке', 'Говорю на кыргызском, узбекском, русском и английском. Сейчас учу немецкий.'],
  ['Личный проект', 'Разрабатываю AI Huda. В нём можно читать Коран и слушать суры в исполнении разных чтецов.'],
  ['После работы', 'Снимаю видео для своего канала на YouTube. Когда хочется отойти от экрана, иду играть в футбол.'],
];

export function About() {
  const root = useRef<HTMLElement>(null);
  useScrollProgress(root,'pass');
  const [index,setIndex] = useState(0);
  const [rain,setRain] = useState(false);
  const [visible,setVisible] = useState(false);
  const [reduced,setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const start = useRef<[number,number] | null>(null);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    media.addEventListener('change',sync);
    let inView = false;
    const toggle = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= .39;
      toggle();
    },{threshold:[0,.4]});
    observer.observe(root.current!);
    document.addEventListener('visibilitychange',toggle);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange',toggle);
      media.removeEventListener('change',sync);
    };
  },[]);
  const playing = visible && !reduced;
  useEffect(() => {
    if(!playing) {setRain(false);return}
    let timer = 0;
    function weather(next: boolean) {
      setRain(next);
      timer = window.setTimeout(()=>weather(!next),next?7600:11000);
    }
    timer = window.setTimeout(()=>weather(true),3600);
    return () => window.clearTimeout(timer);
  },[playing]);
  useEffect(() => {
    if(!playing) return;
    const timer = window.setTimeout(()=>setIndex(n=>(n+1)%facts.length),index===0?5200:7400);
    return () => window.clearTimeout(timer);
  },[playing,index]);

  return <section id="about" ref={root} className={'studio'+(rain?' rainy':'')+(playing?' awake':'')} aria-labelledby="about-title">
    <Studio/>
    <div className="container bio-page">
      <div className="bio" data-reveal>
        <h2 id="about-title">Обо мне<em>.</em></h2>
        <p className="bio-lead">Я Аброрбек Алимжанов. В сети меня знают как <b>alimbro.</b></p>
        <p>Живу в Бишкеке, пишу код и проектирую интерфейсы. Люблю находить короткий путь там, где люди каждый день повторяют одни и те же действия.</p>
        <div className="facts" onTouchStart={e => {const t=e.touches[0];start.current=[t.clientX,t.clientY]}}
          onTouchCancel={()=>{start.current=null}}
          onTouchEnd={e => {
            if(!start.current || reduced)return;
            const [x,y] = start.current, end=e.changedTouches[0];
            start.current=null;
            const dx=x-end.clientX;
            if(Math.abs(dx)>54 && Math.abs(dx)>Math.abs(y-end.clientY)*1.6)
              setIndex(i=>(i+facts.length+Math.sign(dx))%facts.length);
          }}>
          <div className="fact-track" aria-hidden="true">
            {playing && <i key={index} style={{animationDuration:index===0?'5.2s':'7.4s'}}/>}
          </div>
          {facts.map(([title,body],i)=>
            <div key={title} className="bio-fact" hidden={!reduced&&i!==index}>
              <div className="fact-line"><h3>{title}</h3></div>
              <p>{body}</p>
            </div>)}
        </div>
      </div>
    </div>
  </section>;
}
