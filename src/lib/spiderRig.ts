import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

import { legs, type Point } from './spiderShape';

// Procedural studio reflections. Keeping the light strips in view space means
// their highlights travel over the enamel and metal as the sculpture turns.
function coating() {
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    vertexShader: `
      attribute vec3 color;
      varying vec3 finish;
      varying vec3 nView;
      void main() {
        finish = color;
        nView = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 finish;
      varying vec3 nView;
      float strip(float a, float size) {return 1. - smoothstep(.0, size, abs(a));}
      void main() {
        vec3 n = normalize(nView);
        if(n.z<.0)n=-n;
        vec3 r = reflect(vec3(0.,0.,-1.),n);
        float f = pow(1.-max(n.z,0.),2.);
        float diffuse = max(0.,dot(n, normalize(vec3(-.55,.85,.34))));
        float red = step(.18,finish.r);
        vec3 c = finish * (.22 + diffuse * 1.23 + .25 * n.z);
        vec3 white = mix(vec3(.66,.76,.99),vec3(1.,.52,.59),red*.66);
        c += white * strip(r.y - .66 - .46 * r.x,.21) * (.26+.44*n.z);
        c += white * strip(r.y - .67 - .46 * r.x,.05) * .68;
        c += white * strip(r.y + .55 + .22 * r.x,.28) * .09;
        c += white * strip(r.x + .54 + .23 * r.z,.11)*max(.0,r.y+.3)*.62;
        c += vec3(.0,.76,1.) * (.7 * strip(r.x-.82-.18*r.z,.175) * (.3+.7*abs(r.y)) + f * max(n.x,0.) * 1.55);
        c += vec3(.94,.01,.043) * (.53 * strip(r.x+.89+.09*r.y,.17) + f * max(-n.x,.0) * 1.3);
        c += f * vec3(.07,.09,.13);
        if (finish.r>1.) c=finish * (.68 + .5*n.z);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  });
}

const alloy = new T.Color('#1c212e'), enamel = new T.Color('#af001a');
const steel = new T.Color('#566270'), rubber = new T.Color('#090a0d');
const light = new T.Color(2.4, .005, .026), hot = new T.Color(4.,.39,.30);
const axis = new T.Vector3(0,0,1);
const V = (point: Point) => new T.Vector3(...point);

// Bake fixed mechanical pieces into one draw per independently rotating part.
class Assembly {
  private parts: T.BufferGeometry[] = [];
  private add(geo:T.BufferGeometry, color:T.Color) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    if(g!==geo) geo.dispose();
    g.deleteAttribute('uv');
    const data = new Float32Array(g.getAttribute('position').count * 3);
    for(let i=0;i<data.length;i+=3)color.toArray(data,i);
    g.setAttribute('color', new T.BufferAttribute(data,3));
    this.parts.push(g);
  }
  oval(at:Point, size:Point, tint:T.Color, angle=0, detail=16) {
    const g = new T.SphereGeometry(1,detail,Math.max(8,detail/2));
    g.scale(...size).rotateZ(angle).translate(...at);
    this.add(g,tint);
  }
  ring(at:Point, radius:number, width:number, tint:T.Color) {
    this.add(new T.TorusGeometry(radius,width,8,24).translate(...at),tint);
  }
  // Chamfered, bowed, tapering leg segments with inset red dorsal plates.
  blade(a:Point,b:Point,width:number,bow:number,tip=false,tint=alloy,armoured=true) {
    const start=V(a), delta=V(b).sub(start);
    const across=axis.clone().cross(delta).normalize();
    const front=delta.clone().cross(across).normalize();
    function section(t:number, u:number, v:number) {
      const radius = tip ? Math.pow(1-t,.84) * (1+.19*Math.sin(t*Math.PI)) :
        (.69 + .31 * Math.sin(Math.PI*Math.pow(t,.8))) * (1-.22*t);
      return start.clone().addScaledVector(delta,t)
        .addScaledVector(across,4*t*(1-t)*bow+u*width*radius)
        .addScaledVector(front,v*width*radius);
    }
    const outline=[[-1,0],[-.68,.67],[-.25,.89],[.33,.86],[.87,.44],[1,-.21],[.53,-.68],[-.58,-.73],[-1,0]];
    const shell=(profile:number[][],from:number,to:number,color:T.Color)=>{
      const verts:number[]=[], indices:number[]=[];
      const steps=10, span=profile.length;
      for(let i=0;i<=steps;i++) {
        const t=from+(to-from)*i/steps;
        for(let j=0;j<span;j++){
          const [u,v]=profile[j];
          section(t,u,v).toArray(verts,verts.length);
          if(i>0&&j>0){
            const p=i*span+j;
            indices.push(p-span-1,p-1,p,p-span-1,p,p-span);
          }
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      this.add(geo,color);
    };
    shell(outline,0,tip ? .999:1,tint);
    if(!armoured) return;
    shell([[-.86,.46],[-.65,.80],[-.10,1.03],[.20,.90]],.13,tip ? .47:.77,enamel);
    shell([[-.91,.32],[-.70,.69],[-.20,.97],[.33,.88],[.87,.45]],.08,.109,steel);
    shell([[.19,.93],[.30,.90]],.14,tip ? .83:.84,light);
  }
  socket(at:Point, r:number) {
    const [x,y,z]=at;
    this.oval(at,[r,r,r],rubber);
    this.ring([x,y,z+r*.63],r*.62,r*.14,steel);
    this.oval([x,y,z+r*.73],[r*.53,r*.53,r*.25],alloy);
    this.oval([x,y,z+r],[r*.21,r*.21,r*.1],light);
  }
  mount(group:T.Group, material:T.ShaderMaterial, offset:Point=[0,0,0]) {
    const merged=mergeGeometries(this.parts);
    this.parts.forEach(g=>g.dispose());
    merged.translate(...V(offset).negate().toArray());
    group.add(new T.Mesh(merged,material));
  }
}

function shell() {
  const body=new Assembly();
  body.oval([0,.61,-.1],[.57,.76,.44],alloy,0,48);
  body.oval([0,.1,-.03],[.39,.25,.31],rubber);
  body.oval([0,-.39,.03],[.54,.61,.42],alloy,0,40);
  body.oval([0,-.75,.14],[.42,.29,.33],rubber,0,32);
  body.oval([0,1.33,-.12],[.086,.11,.099],steel);
  for(const s of [-1,1]){
    body.oval([.24*s,.68,.031],[.31,.61,.32],enamel,-.21*s,40);
    body.oval([.13*s,.54,.19],[.19,.51,.23],alloy,-.12*s,32);
    body.oval([.38*s,-.31,.19],[.15,.38,.19],enamel,.32*s,28);
    body.oval([.24*s,-.37,.27],[.20,.31,.20],alloy,.18*s,32);
    body.blade([.03*s,-.18,.46],[.4*s,-.48,.4],.071,-.03*s,true,enamel,false);
    body.blade([.275*s,-.82,.15],[.39*s,-1.1,.34],.09,-.04*s,false);
    body.blade([.39*s,-1.1,.34],[.19*s,-1.31,.48],.064,.046*s,true,steel,false);
    for(let i=0;i<3;i++) {
      const y=.31+i*.16;
      body.blade([.065*s,y,.424],[.304*s,y+.131,.343],.029,-.016*s,true,i===2?light:steel,false);
    }
    for(const [x,y,z,r] of eyeLayout){
      body.oval([s*x,y,z],[r*1.2,r*1.2,r*.77],rubber,0,24);
      body.ring([s*x,y,z+r*.43],r,r*.13,steel);
      body.oval([s*x,y,z+r*.56],[r*.84,r*.84,r*.44],light,0,24);
      body.oval([s*x,y,z+r],[r*.41,r*.41,r*.16],hot);
    }
  }
  body.oval([0,.68,.378],[.041,.47,.046],rubber);
  body.oval([0,.9,.425],[.019,.22,.021],light);
  return body;
}

const eyeLayout = [[.139,-.704,.439,.112],[.336,-.634,.326,.063],[.26,-.545,.449,.045],[.1,-.887,.416,.041]];

function buildSpider() {
  const creature=new T.Group(), finish=coating();
  shell().mount(creature,finish);
  // A local halo avoids a full-frame bloom pass and keeps the page transparent.
  const glow = new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      varying vec2 p;
      void main() {
        p = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 p;
      void main() {
        float falloff = max(0.,1.-length(p));
        gl_FragColor = vec4(1.,.014,.07,.86*falloff*falloff*falloff);
      }`,
  });
  for(const side of [-1,1]) {
    const halo=new T.Mesh(new T.PlaneGeometry(.85,.85),glow);
    halo.position.set(side*.139,-.704,.57);
    creature.add(halo);
  }
  const limbs: {base:T.Group, foot:T.Group, side:number, index:number}[]=[];
  for(const side of [-1,1])legs.forEach((leg,index)=>{
    const [hip,bend,knee,end] = leg.map(([x,y,z]):Point=>[side*x,y,z]);
    const base=new T.Group(),foot=new T.Group();
    base.position.set(...hip);
    foot.position.copy(V(knee).sub(V(hip)));
    base.add(foot);creature.add(base);
    const upper = new Assembly();
    upper.blade(hip,bend,.131,-side*.08);
    upper.blade(bend,knee,.10,side*.036);
    upper.socket(hip,.15);
    upper.socket(bend,.141);
    upper.socket(knee,.104);
    upper.mount(base,finish,hip);
    const lower=new Assembly();
    lower.blade(knee,end,.104,-side*(index<2?.078:.118),true);
    lower.mount(foot,finish,knee);
    limbs.push({base,foot,side,index});
  });
  const silkMaterial=new T.LineBasicMaterial({color:0xeaf7ff,transparent:true,opacity:.74});
  const fiber=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0,5,0),new T.Vector3(0,1.35,-.12)]),silkMaterial);
  fiber.frustumCulled=false;
  const anchor=new T.Vector3();
  const pos=fiber.geometry.getAttribute('position');
  const swing=(time:number,x:number,y:number)=>{
    const phase=Math.sin(time*.77);
    creature.position.set(.13*phase+x*.055,Math.cos(time*1.54)*.031,0);
    creature.rotation.set(.17+.086*Math.cos(time*.96)+y*.32,-.17+.19*Math.sin(time*.81)+x*.46,.065*phase+.05*x,'ZXY');
    for(const {base,foot,side,index} of limbs) {
      const wave=time*1.62+index*1.23+side*.47;
      base.rotation.x=.075*Math.sin(wave);
      base.rotation.z=side*.035*Math.cos(wave);
      foot.rotation.z=side*(.09*Math.sin(wave+.61)+.08*y);
      foot.rotation.y=.14*Math.sin(wave*.79);
    }
    anchor.set(0,1.375,-.12).applyQuaternion(creature.quaternion).add(creature.position);
    pos.setXYZ(1,anchor.x,anchor.y,anchor.z);pos.needsUpdate=true;
  };
  return {creature,fiber,swing,dispose(){
    creature.traverse(child=>{if(child instanceof T.Mesh) child.geometry.dispose()});
    fiber.geometry.dispose();silkMaterial.dispose();finish.dispose();glow.dispose();
  }};
}

export function mountSpider(canvas:HTMLCanvasElement) {
  let renderer:T.WebGLRenderer|undefined;
  let rig:ReturnType<typeof buildSpider>|undefined;
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-3,3,2.4,-2.4,.1,30);
  camera.position.z=9;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let raf=0, last=0, elapsed=0, visible=false, failed=false;
  let x=0,y=0,tx=0,ty=0,dirty=true;
  function stop(){
    cancelAnimationFrame(raf);raf=0;last=0;
  }
  function release(){
    stop();
    canvas.style.opacity='0';
    canvas.previousElementSibling?.removeAttribute('hidden');
    rig?.dispose();
    renderer?.dispose();
    scene.clear();
    rig=undefined; renderer=undefined;
  }
  function fail(){
    failed=true;
    release();
  }
  function init(){
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
    if(!gl||gl.isContextLost()){fail();return}
    renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
    renderer.setClearColor(0,0);
    renderer.debug.onShaderError=()=>{throw new Error('Spider shader unavailable')};
    rig=buildSpider();
    scene.add(rig.creature,rig.fiber);
    dirty=true;
  }
  function frame(now:number){
    raf=0;
    if(!visible||document.hidden||failed)return;
    try{
      if(!renderer)init();
      if(!renderer||!rig)return;
      if(dirty){
        const w=canvas.clientWidth,h=canvas.clientHeight;
        if(w<1 || h<1)return;
        // Reserve enough room for the claw tips even at full pointer tilt.
        const unit=Math.max(5.04,5.97*h/w)/2;
        camera.left=-unit*w/h;camera.right=-camera.left;
        camera.top=unit;camera.bottom=-unit;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
        renderer.setSize(w,h,false);
        dirty=false;
      }
      const dt=last?Math.max(0,Math.min((now-last)*.001,.07)):0;
      last=now;
      if(!reduced.matches){
        elapsed+=dt;
        x+=(tx-x)*(1-Math.exp(-dt*5));y+=(ty-y)*(1-Math.exp(-dt*5));
      }else{x=0;y=0;}
      rig.swing(elapsed,x,y);
      renderer.render(scene,camera);
      if(canvas.style.opacity!=='1'){
        canvas.style.opacity='1';
        canvas.previousElementSibling?.setAttribute('hidden','');
      }
      if(!reduced.matches)raf=requestAnimationFrame(frame);
    }catch{fail()}
  }
  function schedule(){
    if(!visible||document.hidden){stop();return}
    if(!failed&&!raf)raf=requestAnimationFrame(frame);
  }
  const resize=()=>{dirty=true;schedule()};
  const move=(e:PointerEvent)=>{
    if(!visible||document.hidden||reduced.matches||failed||e.pointerType==='touch')return;
    const rect=canvas.getBoundingClientRect();
    tx=Math.tanh((e.clientX-rect.left-rect.width/2)*2/Math.max(rect.width,1));
    ty=Math.tanh((e.clientY-rect.top-rect.height/2)*2/Math.max(rect.height,1));
  };
  const reset=()=>{tx=0;ty=0};
  const lost=(e:Event)=>{e.preventDefault();fail()};
  const restore=()=>{failed=false;schedule()};
  canvas.addEventListener('webglcontextlost',lost);
  canvas.addEventListener('webglcontextrestored',restore);
  const intersection=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    schedule();
  });
  intersection?.observe(canvas);
  if(!intersection)visible=true;
  const bounds=typeof ResizeObserver==='undefined'?null:new ResizeObserver(resize);
  bounds?.observe(canvas);
  window.addEventListener('resize',resize);
  window.addEventListener('pointermove',move,{passive:true});
  window.addEventListener('pointerleave',reset);
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',schedule);
  schedule();
  return ()=>{
    intersection?.disconnect();bounds?.disconnect();
    window.removeEventListener('resize',resize);
    window.removeEventListener('pointermove',move);
    window.removeEventListener('pointerleave',reset);
    document.removeEventListener('visibilitychange',schedule);
    reduced.removeEventListener('change',schedule);
    canvas.removeEventListener('webglcontextlost',lost);
    canvas.removeEventListener('webglcontextrestored',restore);
    failed=true;
    release();
  };
}

