import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { profile } from '../data/resume';

const navigation = [{ id: 'projects', label: 'Проекты' }, { id: 'about', label: 'Обо мне' }, { id: 'moods', label: 'Услуги' }, { id: 'contact', label: 'Контакты' }];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    let frame = 0;
    function update() {
      frame = 0;
      const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1;
      const current = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .34).at(-1);
      setActive(atEnd ? 'contact' : current?.id || '');
      setScrolled(scrollY > 40);
    }
    const schedule = () => { if (!frame) frame=requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    return () => {
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    const onOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener('keydown', onEscape);
    window.addEventListener('pointerdown', onOutside);
    return () => { window.removeEventListener('keydown', onEscape); window.removeEventListener('pointerdown', onOutside); };
  }, [open]);

  return <header className={'site-header' + (scrolled || open ? ' is-solid' : '')} ref={header}>
    <div className="header-inner container">
      <a className="brand" href="#home" aria-label="alimbro — Аброрбек Алимжанов, начало" onClick={() => setOpen(false)}><img src={import.meta.env.BASE_URL + "favicon.svg"} alt="" width="44" height="44" /><span className="brand-word">alimbro</span><span className="brand-dot">.</span></a>
      <nav id="main-navigation" className={'navigation ' + (open ? 'is-open' : '')} aria-label="Основная навигация">
        {navigation.map(item => <a key={item.id} href={'#' + item.id} aria-current={active === item.id ? 'location' : undefined} onClick={() => setOpen(false)}>{item.label}</a>)}
      </nav>
      <div className="header-actions"><a className="header-contact" href={profile.whatsapp} target="_blank" rel="noreferrer" data-magnetic><i aria-hidden="true" className="contact-spark"/><span>Обсудить проект</span><Icon name="arrow" /></a><button ref={toggle} type="button" className="icon-button menu-button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button></div>
    </div>
  </header>;
}
