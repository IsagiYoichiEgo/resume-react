import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/resume';
import { Orbit } from './Orbit';
import './moods.css';

const services = [
  {
    title: 'Сайты', topic: 'разработку сайта', action: 'Обсудить сайт',
    text: 'Соберу ваши работы, цены и отзывы на одной странице. Клиент выберет услугу и отправит заявку прямо в WhatsApp.',
  },
  {
    title: 'Редизайн', topic: 'редизайн сайта', action: 'Обсудить редизайн',
    text: 'Проверю, что мешает оформить заказ с телефона. Упрощу меню, обновлю оформление и уберу лишние шаги в форме заявки.',
  },
  {
    title: 'Веб-приложения', topic: 'разработку приложения', action: 'Обсудить приложение',
    text: 'Создам каталог с поиском и личным кабинетом. Подключу его к вашей базе, чтобы клиенты могли следить за статусом заказа.',
  },
  {
    title: 'Автоматизация', topic: 'автоматизацию расчётов', action: 'Обсудить автоматизацию',
    text: 'Превращу вашу таблицу с ценами в калькулятор. Менеджер укажет параметры заказа и сразу получит готовую смету в PDF.',
  },
];

export function Moods() {
  const section = useRef<HTMLElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const progress = useRef(0);

  useEffect(() => {
    const root = section.current!, stage = figure.current!;
    const offers = Array.from(root.querySelectorAll<HTMLElement>('.offer'));
    const compact = matchMedia('(max-width: 760px)');
    const still = matchMedia('(prefers-reduced-motion: reduce), (max-height: 619px)');
    let frame = 0;

    // The text stays in document flow. Only the light and the sculpture follow the reader.
    function update() {
      frame = 0;
      const rect = root.getBoundingClientRect();
      if (rect.top >= innerHeight || rect.bottom <= 0) return;
      const rows = offers.map(offer => offer.getBoundingClientRect());
      // A tall tablet can fit the entire list. Start from the first service
      // there too, even when the second heading is already above mid-screen.
      const readingLine = Math.min(rows[1].top - rect.top,
        compact.matches ? 65 + stage.offsetHeight + innerHeight * .18 : innerHeight * .38);
      let current = 0;
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        // As the sculpture reaches the end of its track on desktop,
        // cue the final shape while the full canvas is still visible.
        const lead = compact.matches ? 0 : Math.max(0, i - 1) * innerHeight * .06;
        if (row.top < readingLine + lead) current = i;
        if (row.top < innerHeight * .95) offers[i].classList.add('in-view');
      }
      const first = rows[0].top, last = rows[rows.length-1].top;
      progress.current = Math.max(0, Math.min(1, (readingLine-first) / Math.max(1, last-first)));
      setSelected(current);
    }
    function schedule() {
      if (!frame && !still.matches) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule);
    still.addEventListener('change', schedule);
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      still.removeEventListener('change', schedule);
    };
  }, []);

  return <section id="moods" className="services" aria-labelledby="services-title" ref={section}>
    <div className="container service-layout">
      <div className="services-figure" ref={figure}>
        <h2 id="services-title" data-reveal>Услуги<em>.</em></h2>
        <Orbit mode={selected} progress={progress} />
      </div>
      <div className="service-deck">
        {services.map(({title,text,topic,action},i) =>
          <article className="offer" key={title} data-selected={selected===i}>
            <h3>
              <svg className="service-flash" viewBox="0 0 64 64" aria-hidden="true">
                <path d="M38 0Q32 25 40 25L57 17 43 30Q43 33 64 35Q44 35 39 40L44 54 34 44 23 64Q27 44 22 40L0 43 20 33 8 26 26 27Z"/>
                <path fill="white" d="M35 17L33 30 45 33 32 35 27 47 29 34 19 32 29 30Z"/>
              </svg>
              {title}
            </h3>
            <p>{text}</p>
            <a className="service-link" aria-label={action+' в WhatsApp'} target="_blank" rel="noreferrer"
              href={profile.whatsapp+'?text='+encodeURIComponent('Привет, Аброрбек! Хочу обсудить '+topic+'.')}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"
                  d="M7 20.1 2.5 21.5l1.3-4.8a9.5 9.5 0 1 1 3.2 3.4Z"/>
                <path fill="currentColor" d="M8.1 6.8q1.2-.5 1.5.3l1.1 2.4q.2.4-.2.9l-.9 1.1q1.2 2.2 3.7 3.1l1.1-1.4q.2-.4.8-.2l2.4 1.1q.4.2.2 1.1c-.4 1.9-2.8 2.4-4.3 1.9-2.5-.8-5.1-2.7-6.4-5.6q-1.2-2.9 1-4.7Z"/>
              </svg>
              {action}
            </a>
          </article>
        )}
      </div>
    </div>
  </section>;
}
