import { useLayoutEffect, useRef, useState } from 'react';
import type { Project } from '../data/resume';
import { Icon } from './Icon';
import { shot } from './ProjectVisual';

export function ProjectDialog({project, returnFocusTo, onClose}: {
  project: Project; returnFocusTo: HTMLButtonElement | null; onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [variant, setVariant] = useState(0);
  const phone = project.id === 'aihuda';
  useLayoutEffect(() => {
    const element = dialog.current;
    const y = window.scrollY;
    const viewport = document.documentElement.style;
    const previousOverflow = viewport.overflow;
    viewport.overflow = 'hidden';
    element?.showModal();
    return () => {
      element?.close();
      viewport.overflow = previousOverflow;
      returnFocusTo?.focus({preventScroll:true});
      window.scrollTo({top:y,behavior:'instant'});
    };
  }, [returnFocusTo]);
  return <dialog ref={dialog} className="project-dialog" aria-labelledby="dialog-title" aria-describedby="dialog-description"
    onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
    }}>
    <div className="dialog-top"><span>{project.status}</span><button className="icon-button" type="button" onClick={onClose} aria-label="Закрыть проект" autoFocus><Icon name="close" /></button></div>
    <div className="dialog-body">
      <div className="dialog-media">
        <img key={variant} src={shot(project.id,phone?variant?'alt':'mobile':variant?'mobile':'preview')} alt={'Интерфейс проекта «' +project.title+'»'} />
        {project.id!=='bookstore' && <div>
          {(phone?['Плеер','Каталог']:['Компьютер','Телефон']).map((title,i)=>
            <button type="button" aria-pressed={variant===i} onClick={()=>setVariant(i)} key={title}>{title}</button>)}
        </div>}
      </div>
      <div className="dialog-info">
        <p>{project.kind}</p><h2 id="dialog-title">{project.title}</h2>
        <p id="dialog-description">{project.description}</p>
        <div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
        <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        <p className="dialog-note">{project.note}</p>
        <div className="dialog-actions">
          {project.liveUrl && <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">{project.id==='print'?'Открыть демо':'Открыть сайт'} <Icon name="arrow" /></a>}
          {project.sourceUrl && <a className="button button-secondary" href={project.sourceUrl} target="_blank" rel="noreferrer">Исходный код <Icon name="github" /></a>}
        </div>
      </div>
    </div>
  </dialog>;
}
