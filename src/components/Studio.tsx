import { MiniSpider } from './Mascot';

export function Studio() {
  return <div className="studio-view" id="story">
    <div className="studio-set">
      <img loading="lazy" width="1774" height="887" src={import.meta.env.BASE_URL+'assets/workshop.webp'} alt="Мой рабочий стол у окна с видом на Бишкек и горы" />
      <svg className="studio-lights" viewBox="0 0 1774 887" aria-hidden="true">
        <defs>
          <radialGradient id="lamp-glow">
            <stop stopColor="#ffdea0" stopOpacity=".52"/>
            <stop offset="1" stopColor="#ffc077" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="light-trail">
            <stop stopColor="#fff" stopOpacity=".95"/>
            <stop offset="1" stopColor="#fff" stopOpacity="0"/>
          </linearGradient>
          <clipPath id="window-pane"><path d="M623 63 904 0 853 252 551 252Z"/></clipPath>
          <clipPath id="city-window"><path d="M503 0H612L464 506 409 500 443 416 471 401 429 337 435 306 381 331 338 400 267 446 226 499 216 493ZM443 110 561 68 459 503 232 492ZM625 57 912 0 816 421 568 433 517 519 479 519ZM937 0H1074V536L836 529Z"/></clipPath>
        </defs>
        <g clipPath="url(#window-pane)">
          <g className="night-trail">
            <path fill="url(#light-trail)" d="M661 123 823 33 665 126Z"/>
            <path d="m663 110 2 11 11 2-11 2-2 11-2-11-11-2 11-2Z" fill="#fff"/>
          </g>
        </g>
        <g className="studio-rain" clipPath="url(#city-window)">
          {Array.from({length:145},(_,i)=>
            <path key={i} d={'M'+(235+(i*137.71)%956)+' 0l-5 29'} opacity={.24+i%6*.09}
              style={{animationDuration:(.88+i%8*.12)+'s',animationDelay:-(i*1.47)+'s'}}/>)}
        </g>
        <ellipse cx="208" cy="363" rx="163" ry="124" fill="url(#lamp-glow)" className="lamp-pool"/>
        <g className="city-light">
          <path d="M572 372h3v5h-3zM648 399h4v5h-4zM813 379h3v5h-3zM928 402h5v6h-5zM1017 319h6v7h-6zM978 354h6v8h-6zM313 400h6v4h-6z" />
          <path d="M663 383h6v4h-6zM775 385h4v6h-4zM889 442h6v7h-6zM990 314h5v7h-5zM478 374h4v4h-4zM538 401h4v6h-4zM922 365h5v6h-5z" />
        </g>
        <circle className="tower-light" cx="740" cy="263" r="2.8" fill="#fff"/>
        <g fill="none" stroke="#fed6ba" strokeWidth="3.2" strokeLinecap="round" className="cup-steam">
          <path d="M116 569q16 -17 0 -36t2 -34"/>
          <path d="M135 567q-12 -16 0 -29t-2 -35"/>
          <path d="M101 566q-8 -10 -1 -20t-2 -24"/>
        </g>
        <g transform="matrix(1 .024 -.26 1 679 614)">
          <path className="code-line" d="M0 0h27m3 0h13m2 0h9" fill="none" strokeWidth="3" stroke="#61fff0"/>
          <path className="code-caret" d="M2 -4v9" stroke="white" strokeWidth="2.5"/>
        </g>
      </svg>
      <div className="studio-thread" aria-hidden="true"><MiniSpider className="studio-pet"/></div>
    </div>
  </div>;
}

