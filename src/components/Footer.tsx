import { useEffect, useState } from 'react';
import { profile } from '../data/resume';
import './footer.css';

const bishkekTime = () => new Intl.DateTimeFormat('ru-RU', {
  hour:'2-digit', minute:'2-digit', timeZone:'Asia/Bishkek'
}).format(new Date());

export function Footer() {
  const [time, setTime] = useState(bishkekTime);
  useEffect(() => {
    const timer = setInterval(() => setTime(bishkekTime()), 15000);
    return () => clearInterval(timer);
  }, []);
  return <footer className="site-footer container">
    <a className="brand" href="#home" aria-label="alimbro — в начало">
      <img src={import.meta.env.BASE_URL+'favicon.svg'} alt="" width="40" height="40"/>
      <span>{profile.brand}<span className="brand-dot">.</span></span>
    </a>
    <p>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</p>
    <p className="footer-clock">Бишкек <time>{time}</time></p>
  </footer>;
}
