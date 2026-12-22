import { useEffect, useRef, type RefObject } from 'react';

const tau = 2 * Math.PI;
const {cos,sin} = Math;
const slices = 208, sides = 28;

// Rings follow the tangent of four different closed curves. Keeping their
// vertex order identical lets one knot flow into the next during a scroll.
function knot(p:number, q:number) {
  function spine(t:number) {
    const r = .57 + .20*cos(q*t);
    return [r*cos(p*t),r*sin(p*t),.32*sin(q*t)];
  }
  const vertices = new Float32Array(slices*sides*3);
  let n = 0;
  for (let j=0; j<slices; j++) {
    const t = tau*j/slices;
    const [x,y,z] = spine(t);
    const [a,b,c] = spine(t+.001);
    const h = Math.atan2(b-y,a-x), f = Math.atan2(c-z,Math.hypot(a-x,b-y));
    for (let i=0; i<sides; i++) {
      const v = tau*i/sides, r = .177+.043*sin(t*4);
      vertices[n++] = x+r*(-sin(h)*cos(v)-cos(h)*sin(f)*sin(v));
      vertices[n++] = y+r*(cos(h)*cos(v)-sin(h)*sin(f)*sin(v));
      vertices[n++] = z+r*cos(f)*sin(v);
    }
  }
  return vertices;
}
const mesh = [knot(2,3),knot(3,2),knot(2,5),knot(3,4)];

export function Orbit({mode,progress}:{mode:number;progress:RefObject<number>}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const active = useRef(mode);
  useEffect(() => { active.current = mode; }, [mode]);

  useEffect(() => {
    const el = canvas.current!, ctx = el.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion:reduce), (max-height:619px)');
    let frame=0, start=0, ry=0, rx=0, inside=false, mouseX=0, mouseY=0, scroll=0;
    const points = new Float32Array(mesh[active.current]);

    function draw(now:number) {
      if (!inside || !ctx) return;
      const still = reduced.matches;
      frame = still ? 0 : requestAnimationFrame(draw);
      if (!still && now-start<31) return;
      const elapsed = Math.min(60, now-start);
      start = now;
      const t = still ? .5 : now*.00026;
      const blend = still ? 1 : 1-Math.exp(-elapsed/189);
      rx += ((still ? 0 : mouseY)-rx)*blend;
      ry += ((still ? 0 : mouseX)-ry)*blend;
      scroll += ((still ? 0 : progress.current)-scroll)*blend;
      const pitch=.69*sin(t*.62)+rx, yaw=.82*cos(t*.75)+ry+scroll*.6, rot=t*.53+scroll*1.65;
      const u=sin(pitch), v=cos(pitch), s=sin(yaw), c=cos(yaw), l=sin(rot), m=cos(rot);
      const radius=el.width*.471;
      ctx.clearRect(0,0,el.width,el.height);
      ctx.setTransform(1,0,0,1,el.width/2,el.height/2);
      const target = mesh[active.current];
      const layers:{z:number;path:Path2D;edge:number;glow:number}[] = [];
      const stride = el.width<420 ? 2 : 1;
      for (let j=0; j<slices; j+=stride) {
        const path=new Path2D();
        let depth=0, edge=0, offset=j*sides*3;
        for (let i=0; i<sides; i++) {
          for (let k=offset; k<offset+3; k++) points[k] += (target[k]-points[k])*blend;
          const x=points[offset++], y=points[offset++], z=points[offset++];
          const X=x*c-z*s, Z=x*s+z*c, Y=y*v-Z*u, d=y*u+Z*v;
          const scale=radius/(1.03-d*.18);
          const px=(X*m-Y*l)*scale, py=(X*l+Y*m)*scale;
          if (i===0) path.moveTo(px,py);
          else path.lineTo(px,py);
          depth+=d;edge+=px;
        }
        path.closePath();
        // Two specular streaks run along the thread in opposite directions.
        const phase = tau*j/slices;
        const glow = (.5+.5*cos(phase-t*2.8-scroll*5))**58 + .7*(.5+.5*cos(phase+t*1.8))**84;
        layers.push({z:depth/sides,path,edge:edge/(sides*radius),glow:Math.min(1,glow)});
      }
      layers.sort((a,b)=>a.z-b.z);
      const width = Math.max(.93,el.width*.0017);
      for (const {z,path,edge,glow} of layers) {
        const glint = (.5+.5*sin(z*9+edge*2.3+t*2))**7;
        const light = Math.min(1,Math.max(0,.55+z*.72));
        ctx.fillStyle = 'rgba(21,4,14,.24)';
        ctx.fill(path);
        ctx.lineWidth = width*(1+glow*.6);
        ctx.strokeStyle = 'rgba(255,'+(21+glint*130+glow*138)+','+(54+glint*118+glow*125)+','+(.24+light*.67+glow*.18)+')';
        ctx.stroke(path);
      }
      ctx.setTransform(1,0,0,1,0,0);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (inside) frame=requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {inside=entry.isIntersecting;refresh()});
    observer.observe(el);
    const resize = new ResizeObserver(() => {
      el.width=el.height=Math.max(1,Math.min(1100,Math.round(el.clientWidth*Math.min(2,devicePixelRatio))));
      refresh();
    });
    resize.observe(el);
    function move(ev:PointerEvent) {
      if (!inside || ev.pointerType!=='mouse' || reduced.matches) return;
      mouseX=(ev.clientX/innerWidth-.5)*1.2;
      mouseY=(ev.clientY/innerHeight-.5)*1.1;
    }
    window.addEventListener('pointermove',move,{passive:true});
    reduced.addEventListener('change',refresh);
    return () => {
      inside=false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener('change',refresh);
      window.removeEventListener('pointermove',move);
    };
  }, [progress]);
  return <canvas ref={canvas} data-mode={mode} className="service-object" aria-hidden="true"/>;
}
