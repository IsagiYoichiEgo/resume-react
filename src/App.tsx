import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Moods } from './components/Moods';
import { Workflow } from './components/Workflow';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Mascot } from './components/Mascot';
import { useViewportReveal } from './lib/useViewportReveal';

export default function App() {
  useViewportReveal();
  return <div className="portfolio" onPointerMove={event=>{
    if(event.pointerType!=='mouse' || !(event.target instanceof Element)) return;
    const btn = event.target.closest<HTMLElement>('.button,.header-contact');
    if(!btn) return;
    const box = btn.getBoundingClientRect();
    btn.style.setProperty('--trackX',event.clientX - box.left+'px');
    btn.style.setProperty('--trackY',event.clientY - box.top+'px');
  }}>
    <a className="skip-link" href="#main">Перейти к содержимому</a>
    <Header />
    <main id="main" tabIndex={-1}>
      <Hero />
      <Projects />
      <About />
      <Moods />
      <Workflow />
      <Contact />
    </main>
    <Footer />
    <Mascot />
  </div>;
}
