import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/resume';
import { Icon } from './Icon';
import { Spider3D } from './Spider3D';

export function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);
  async function copyPhone() {
    try { await navigator.clipboard.writeText(profile.phone); setCopyStatus('Номер скопирован'); }
    catch { setCopyStatus('Скопируйте вручную ' + profile.phone); }
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setCopyStatus(''), 4500);
  }
  return <section id="contact" className="contact-section" aria-labelledby="contact-title">
    <div className="contact-panel container">
      <div className="contact-copy" data-reveal>
        <h2 id="contact-title">Обсудим<br/>проект<em>?</em></h2>
        <p>Расскажите, что хотите сделать. Я уточню детали и предложу план, сроки и стоимость.</p>
        <a className="button button-primary" href={profile.whatsapp} target="_blank" rel="noreferrer">
          Написать в WhatsApp <span className="action-dot"><Icon name="arrow"/></span>
        </a>
      </div>
      <div className="spider-lair">
        <svg className="silk" viewBox="0 0 680 520" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth=".9">
            {Array.from({length:14},(_,i)=><g key={i} transform={'rotate('+(i*360/14)+' 340 260)'}>
              <path d="M340 260V-210" />
              {[110,172,247,331,425].map(r=><path key={r} d={'M340 '+(260-r)+'q '+(r*.21)+' '+(r*.23)+' '+(r*.434)+' '+(r*.099)}/>)}
            </g>)}
          </g>
        </svg>
        <Spider3D/>
      </div>
      <div className="contact-details">
        <div className="contact-row">
          <a href={'tel:'+profile.phoneLink}>{profile.phone}</a>
          <button className="icon-button" type="button" onClick={copyPhone} aria-label="Скопировать номер телефона">
            <Icon name={copyStatus === 'Номер скопирован' ? 'check' : 'copy'} />
          </button>
          <span className="copy-feedback" role="status">{copyStatus}</span>
        </div>
        <div className="contact-row">
          <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github"/>{profile.githubUsername}<Icon name="arrow" /></a>
        </div>
      </div>
    </div>
  </section>;
}
