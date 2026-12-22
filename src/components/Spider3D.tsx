import { useEffect, useId, useRef } from 'react';
import { legs } from '../lib/spiderShape';

const layer = {position:'absolute',inset:0,width:'100%',height:'100%'} as const;

function Engraving() {
  const prefix=useId().replace(/[^a-z0-9]/gi,'');
  const metal=`url(#${prefix}steel)`, scarlet=`url(#${prefix}red)`;
  return <div style={layer}>
    <svg viewBox="-297 -231 594 462" width="100%" height="100%">
      <defs>
        <linearGradient id={prefix+'steel'} x1="5%" x2="95%" y1="10%" y2="85%">
          <stop stopColor="#e61a40"/><stop offset=".16" stopColor="#1c2028"/>
          <stop offset=".28" stopColor="#b3c3d7"/><stop offset=".37" stopColor="#323440"/>
          <stop offset=".61" stopColor="#070a13"/><stop offset=".84" stopColor="#32374b"/>
          <stop offset=".98" stopColor="#62dfea"/>
        </linearGradient>
        <linearGradient id={prefix+'red'} x1="0%" y1="12%" x2="91%" y2="44%">
          <stop stopColor="#ff8594"/><stop offset=".22" stopColor="#fa1a34"/>
          <stop offset=".53" stopColor="#a00220"/><stop offset=".83" stopColor="#5c0011"/>
          <stop offset="1" stopColor="#ff2441"/>
        </linearGradient>
      </defs>
      <path d="M0 -231V-128" stroke="#faf8ee" strokeOpacity=".7" />
      {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`} strokeLinejoin="round">
        {legs.map((leg,i)=>{
          const [[a,b],[c,d],[e,f],[g,h]]=leg.map(([x,y])=>[Math.round(x*100),Math.round(-y*100)]);
          const line=`M${a} ${b} L${c} ${d} ${e} ${f}`;
          return <g key={i}>
            <path d={line} fill="none" stroke={metal} strokeWidth="20"/>
            <path d={line} fill="none" stroke="#0e111e" strokeWidth="15"/>
            <path d={line} fill="none" stroke={scarlet} strokeWidth="6"/>
            <path d={`M${e-8} ${f}Q${(e+g)/2} ${(f+h)/2+6} ${g} ${h} Q${(e+g)/2+22} ${(f+h)/2} ${e+8} ${f}Z`} fill={metal} stroke={side>0?'#76dee4':'#ff2645'} strokeWidth="1"/>
            {[[c,d],[e,f]].map(([x,y],k)=><g key={k}>
              <circle cx={x} cy={y} r={k?10:13} fill="#0d1019" stroke={metal} strokeWidth="4"/>
              <circle cx={x} cy={y} r="3" fill="#ff3347"/>
            </g>)}
          </g>;
        })}
        <path d="M17 83Q58 104 19 130L30 108 8 87Z" fill={metal}/>
      </g>)}
      <ellipse cy="-62" rx="56" ry="74" fill={scarlet} stroke={metal} strokeWidth="4"/>
      <path d="M0 -130C55 -84 39 -13 0 8C-39 -13 -55 -84 0 -130Z" fill={metal}/>
      <path d="M0 -113V-67M-26 -59l26 12 26-12M-24 -42 0 -30 24 -42" stroke="#ff2543" strokeWidth="4" fill="none"/>
      <ellipse cy="43" rx="51" ry="59" fill="#12131e" stroke={metal} strokeWidth="7"/>
      <path d="M-46 50Q0 -64 46 50L0 25Z" fill={scarlet}/>
      {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
        <circle cx="15" cy="69" r="11" fill="#ff1536" stroke={metal} strokeWidth="3"/>
        <circle cx="14" cy="68" r="5" fill="#ffb0a7"/>
        <circle cx="34" cy="57" r="6" fill="#fe172e"/>
        <circle cx="22" cy="48" r="3.5" fill="#ff5d74"/>
        <circle cx="11" cy="88" r="3.5" fill="#ff5d74"/>
      </g>)}
    </svg>
  </div>;
}

export function Spider3D() {
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const surface = canvas.current;
    if(!surface) return;
    let inactive = false;
    let dispose: (()=>void) | undefined;
    async function mount() {
      try {
        const { mountSpider } = await import('../lib/spiderRig');
        if (!inactive && surface) dispose = mountSpider(surface);
      } catch {
        // The steel engraving remains visible if the renderer is unavailable.
        if (surface) surface.style.opacity='0';
      }
    }
    const observer = new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting || inactive) return;
      observer.disconnect();
      void mount();
    },{rootMargin:'1250px 0px'});
    observer.observe(surface);
    return () => {
      inactive = true;
      observer.disconnect();
      dispose?.();
    };
  },[]);
  return <div className="spider-3d" aria-hidden="true" style={{position:'relative',width:'100%',height:'100%',pointerEvents:'none'}}>
    <Engraving/>
    <canvas ref={canvas} style={{...layer,opacity:0}}/>
  </div>;
}

