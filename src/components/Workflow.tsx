import { useRef } from 'react';
import { useScrollProgress } from '../lib/useScrollProgress';
import './workflow.css';

const steps = [
  {title:'Обсуждаем задачу',text:'Вы рассказываете о клиентах и о том, что хотите изменить. Согласовываем объём работы, сроки и стоимость.'},
  {title:'Проверяем идею',text:'Присылаю первую версию. Вы пробуете её в браузере и отмечаете, что стоит изменить. Я вношу правки.'},
  {title:'Запускаем проект',text:'Проверяю ссылки и заявки, тестирую сайт на телефоне. После вашего одобрения публикую его и передаю доступы.'},
];

const symbols = [
  <path d="M29 9C17 9 7 17 7 27c0 6 3 11 9 15l-4 11 15-8c13 1 24-7 24-18 0-10-10-18-22-18ZM17 25h17m-17 7h9m25-16 1-9m3 11 6-5"/>,
  <path d="M14 12h35q5 0 5 5v28q0 5-5 5H14q-5 0-5-5V17q0-5 5-5ZM9 22h45M16 17h.2m6 0h.2M17 31h20m-20 7h11m10 0 4 4 6-8"/>,
  <path d="M23 40Q33 9 55 8c2 25-16 35-33 36l-6-6 3-8q-5-1-11 3 3-16 24-12M32 42q1 9-12 14l1-8m-7-6-7 9m8-2-3 5m25-31a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z"/>,
];

export function Workflow() {
  const root=useRef<HTMLElement>(null);
  useScrollProgress(root,'pass');
  return <section id="process" ref={root} className="workflow-section" aria-labelledby="workflow-title">
    <div className="container">
      <h2 id="workflow-title" data-reveal>Как я работаю<em>.</em></h2>
      <ol className="workflow-steps">{steps.map((step,index)=>
        <li key={step.title} data-reveal data-reveal-delay={String(index)}>
          <svg className="workflow-sketch" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{symbols[index]}</svg>
          <h3>{step.title}</h3><p>{step.text}</p>
        </li>)}</ol>
    </div>
  </section>;
}
