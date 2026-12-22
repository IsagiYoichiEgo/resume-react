import type { Project } from '../data/resume';

const series = (n: number) => Array.from({length:n},(_,i)=>i);
const sizes = series(77).map(i=>Math.round(9 + Math.pow(Math.sin(i*.31),4) * (65 + Math.sin(i*.93)*42)));
function star(r:number, a:number){
  return series(17).map(i=>{
    const t = Math.PI*(i*2/16 + a), len = r * (i%2 ? .765 : 1);
    return (i===0?'M':'L') + (500+Math.cos(t)*len).toFixed(1)+' '+(350+Math.sin(t)*len).toFixed(1);
  }).join('')+'Z';
}

export function ProjectSignals({id}:{id:Project['id']}) {
  return <svg aria-hidden="true" viewBox="0 0 1000 700" fill="none" className={'signals signal-'+id} key={id}>
    <g stroke="currentColor" strokeWidth="1.35">
      {id==='xyzen' && <>
        <g className="record" transform="rotate(-17 500 350)">
          {series(18).map(i=><ellipse key={i} cx="500" cy="350" rx={400+i*7} ry={222+i*5} opacity={.21+i*.03}/>)}
        </g>
        <g className="levels" strokeWidth="5" strokeLinecap="round">
          {sizes.map((h,i)=><path key={i} d={'M'+(i*15-70)+' '+(350-h)+'v'+2*h} style={{animationDelay:(i%17)*-.174+'s'}}/>)}
        </g>
      </>}
      {id==='print' && <>
        {['#ff3678','#ffd02c','#37bffa'].map((color,i)=>
          <g key={color} stroke={color} className="print-wave" style={{animationDelay:-i*2.3+'s'}}>
            {series(8).map(j=><path d="M-80 440Q260 -150 512 344T1080 314" key={j} transform={'translate(0 '+(i*24+j*6-64)+')'}/>)}
          </g>)}
      </>}
      {id==='music' && <g className="amps" strokeLinejoin="bevel">
        {series(29).map(i=><path key={i} d="M-20 601 296 274 213 486 660 140 540 463 1056 131"
          strokeWidth={i%7===0?4:1.35} transform={'translate(0 '+(i*6-83)+')'}/>)}
      </g>}
      {id==='ads' && <g className="signal-net">
        {series(15).map(i=><ellipse cx="500" cy="350" rx="508" ry="230" key={i} transform={'rotate('+(i*6-44)+' 500 350)'}/>)}
        {[50,950].map(x=><circle key={x} cx={x} cy="350" r="9" fill="currentColor"/>)}
      </g>}
      {id==='bookstore' && <g className="pages-spread">
        {series(23).map(i=><path key={i} transform={'rotate('+(i*2-22)+' 500 560)'}
          d="M500 616Q401 482 78 460L90 72Q356 78 500 225Q644 78 910 72L922 460Q599 482 500 616ZM500 225V616"/>)}
      </g>}
      {id==='aihuda' && <g className="rosette">{series(20).map(i=>
        <path d={star(320+i*5,i*.0125)} key={i}/>)}</g>}
    </g>
  </svg>;
}
