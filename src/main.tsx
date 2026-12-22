import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/unbounded/latin-700.css';
import '@fontsource/unbounded/cyrillic-700.css';
import '@fontsource/oswald/cyrillic-700.css';
import '@fontsource/oswald/latin-700.css';
import '@fontsource-variable/onest';
import '@fontsource/anton/latin-400.css';
import '@fontsource/caveat/latin-700.css';
import '@fontsource/caveat/cyrillic-700.css';
import App from './App';
import './styles.css';
import './components/reveal.css';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
