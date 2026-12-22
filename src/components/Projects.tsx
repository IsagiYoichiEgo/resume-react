import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { projects } from '../data/resume';
import { useGallery } from '../lib/useGallery';
import { Icon } from './Icon';
import { ProjectSignals } from './ProjectSignals';
import { ProjectVisual } from './ProjectVisual';
import './signals.css';
import { ProjectDialog } from './ProjectDialog';

const colors = ['#9670ff','#519fff','#ff5139','#ffb437','#d1a25a','#55d5af'];
const count = projects.length;

export function Projects() {
  const {root,stage,index,list,select} = useGallery(count);
  const [inspected,setInspected] = useState<number | null>(null);
  const target = useRef<HTMLButtonElement | null>(null);
  const start = useRef<[number,number] | null>(null);
  const go = (delta: number) => select((index + delta + count) % count);
  function inspect(e: MouseEvent<HTMLButtonElement>, i: number) {
    target.current = e.currentTarget;
    setInspected(i);
  }

  useLayoutEffect(() => {
    if (list || !stage.current?.querySelector('.gallery')?.contains(document.activeElement)) return;
    stage.current.querySelector<HTMLButtonElement>('[data-open-project]')?.focus({preventScroll:true});
  }, [index,list,stage]);

  function artwork(i: number) {
    const project = projects[i];
    const place = list ? 0 : (i-index+count+count/2)%count-count/2;
    const front = place === 0;
    return <button type="button" key={project.id}
      style={{'--place':place,'--paint':colors[i]} as CSSProperties}
      className={'print'+(front?' is-front':'')}
      aria-hidden={!front}
      tabIndex={front?0:-1}
      data-open-project={front?'':undefined}
      aria-label={(front?'Открыть проект ':'Показать проект ')+project.title}
      onClick={e => front?inspect(e,i):select(i)}>
      <ProjectVisual id={project.id}/>
    </button>;
  }

  function caption(i: number) {
    const project = projects[i];
    return <div className="container works-caption">
      <div className="work-desc" data-name={project.id} aria-live={list?'off':'polite'}>
        <span className="kind" key={'kind-'+i}><span aria-hidden="true"/>{project.kind}</span>
        <h3 key={project.id}>{project.title}</h3><p key={i}>{project.description}</p>
      </div>
      <div className="work-links">
        <button className="button button-primary" onClick={e => inspect(e,i)}>О проекте <span className="action-dot"><Icon name="arrow" /></span></button>
        {project.liveUrl && <a className="work-direct" href={project.liveUrl} target="_blank" rel="noreferrer">{project.id==='print'?'Открыть демо':'На сайт'} <Icon name="arrow"/></a>}
      </div>
    </div>;
  }

  return <section id="projects" className={'works '+(list?'as-list':'as-reel')} ref={root}
    aria-labelledby="projects-title" style={{'--count':count,'--work-color':colors[index]} as CSSProperties}
    onKeyDown={e => {
      if (list || inspected!==null || e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      go(e.key === 'ArrowLeft' ? -1 : 1);
    }}>
    <div className="gallery-stage" ref={stage}>
      <div className="container works-top">
        <h2 id="projects-title">Мои работы<em>.</em></h2>
        <a className="skip-link" href="#about">Пропустить галерею</a>
        {!list && <span className="scroll-ink" aria-hidden="true"><i/>Листайте вниз</span>}
      </div>
      {list ? projects.map((project,i) => <article key={project.id} className="work-page" style={{'--work-color':colors[i]} as CSSProperties}>
        {artwork(i)}{caption(i)}
      </article>) : <>
        <div className="gallery" role="group" aria-label="Галерея проектов"
          onTouchStart={e => {start.current = e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null}}
          onTouchCancel={()=>{start.current=null}}
          onTouchEnd={e => {
            if (!start.current) return;
            const dx = start.current[0] - e.changedTouches[0].clientX;
            const dy = start.current[1] - e.changedTouches[0].clientY;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)*1.4) go(Math.sign(dx));
            start.current = null;
          }}>
          <ProjectSignals key={projects[index].id} id={projects[index].id}/>
          {projects.map((_,i)=>artwork(i))}
        </div>
        {caption(index)}
        <div className="container reel-bottom">
          <div className="works-index" aria-hidden="true">
            {projects.map((project,i)=><span key={project.id} data-active={index===i}>{project.title}</span>)}
          </div>
        </div>
      </>}
    </div>
    {inspected!==null && <ProjectDialog project={projects[inspected]} returnFocusTo={target.current} onClose={() => setInspected(null)} />}
    <div aria-hidden="true" className="edge"/>
  </section>;
}
