// Abertura 3D da home: do requisito à produção. Carrega o three.js só depois da página pintar.
(function(){
var intro=document.getElementById('intro');if(!intro)return;
function hasGL(){try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){return false}}
if(!hasGL()){intro.classList.add('nogl');return}
var base=document.currentScript.src.replace(/motor\.js.*$/,'');
function load(){var s=document.createElement('script');s.src=base+'three.min.js';s.onload=start;s.onerror=function(){intro.classList.add('nogl')};document.head.appendChild(s)}
(window.requestIdleCallback||function(f){setTimeout(f,200)})(load);
function start(){

const S=[
['Requisito','Toda entrega começa como uma ideia solta. O primeiro trabalho é dar forma a ela.','$ git checkout -b feature/requisito'],
['Arquitetura','Domain, Application, Infrastructure e Web: camadas com limites claros e decisões documentadas.','$ dotnet new sln\n  Domain · Application · Infrastructure · Web'],
['Testes','Nada é dado como resolvido sem prova. Cada ponto vermelho vira verde antes de seguir.','$ dotnet test\n<ok>✓ 1.299 testes passando</ok>'],
['Segurança e LGPD','Dado pessoal é mascarado antes de sair do sistema. Formação em Segurança da Informação, aplicada.','> mask(cpf)\n  123.456.789-00 → <ok>***.***.***-**</ok>'],
['Assinatura digital','Escala oficial assinada no padrão ICP-Brasil, válida no ITI e no Adobe. Fim do papel.','> pades.sign(escala.pdf)\n<ok>✓ ITI  ✓ Adobe</ok>'],
['IA com humano no circuito','A IA consulta e propõe; uma pessoa aprova. Qualidade medida: de 24% para 88% de acerto.','> agent.propose(acao)\n  aguardando aprovação humana…'],
['Em produção','Do requisito ao batimento: sistemas que a rede pública de saúde usa todos os dias.','$ deploy --prod\n<ok>● online</ok>']];
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=innerWidth<720;
$('idots').innerHTML=S.map(()=>'<i></i>').join('');
const cv=$('ic');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,1.75));
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(40,1,.1,100);
const N=mobile?900:1800;
const rnd=()=>Math.random()*2-1;
const col=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const BLUE=col(0x5b8cff),LIGHT=col(0xcfd8ff),OK=col(0x5ef2b4),RED=col(0xee5a6b),GOLD=col(0xf3c46b),PINK=col(0xe467b3),CYAN=col(0x6ec6ee);
function mk(fn){const p=new Float32Array(N*3),c=new Float32Array(N*3);for(let i=0;i<N;i++){const r=fn(i);p.set(r[0],i*3);c.set(r[1],i*3)}return{p,c}}
// trilhas (polilinhas) para amostrar contornos
function along(pts,u){let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}let t=u*L;for(let i=0;i<seg.length;i++){if(t<=seg[i]){const k=t/seg[i];return[pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k]}t-=seg[i]}return pts[pts.length-1]}
const F=[];
// 0 requisito: nuvem solta
F.push(mk(i=>{const r=2.2+Math.random()*1.6,a=Math.random()*6.283,b=Math.acos(rnd());return[[r*Math.sin(b)*Math.cos(a)*1.3,r*Math.cos(b)*.8,r*Math.sin(b)*Math.sin(a)],i%5?LIGHT:BLUE]}));
// 1 arquitetura: quatro camadas
const LC=[CYAN,BLUE,PINK,OK];
F.push(mk(i=>{const l=i%4;return[[rnd()*2.6,(l-1.5)*1.05+rnd()*.03,rnd()*1.5],LC[l]]}));
// 2 testes: esfera de pontos (cores dinâmicas)
F.push(mk(i=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return[[Math.cos(a)*r*2.1,y*2.1,Math.sin(a)*r*2.1],RED]}));
// 3 escudo
const shield=[[-1.9,1.9],[0,2.25],[1.9,1.9],[1.9,.4],[1.6,-.6],[1,-1.5],[0,-2.3],[-1,-1.5],[-1.6,-.6],[-1.9,.4],[-1.9,1.9]];
const chk=[[-.8,.05],[-.15,-.65],[1,.75]];
F.push(mk(i=>{if(i%4==0){const q=along(chk,Math.random());return[[q[0]+rnd()*.05,q[1]+rnd()*.05,rnd()*.08],OK]}const q=along(shield,Math.random()),s=1-Math.random()*.12;return[[q[0]*s,q[1]*s,rnd()*.18],i%3?CYAN:BLUE]}));
// 4 documento assinado
const doc=[[-1.5,2.1],[1.5,2.1],[1.5,-2.1],[-1.5,-2.1],[-1.5,2.1]];
F.push(mk(i=>{const m=i%6;if(m<2){const q=along(doc,Math.random());return[[q[0],q[1],rnd()*.04],LIGHT]}if(m<4){const row=Math.floor(Math.random()*7),w=row==6?1.2:2.5;return[[-1.2+Math.random()*w,1.6-row*.42,0],BLUE]}if(m==4){const a=Math.random()*6.283,r=.42+rnd()*.05;return[[.75+Math.cos(a)*r,-1.45+Math.sin(a)*r,.05],GOLD]}const x=Math.random();return[[-1.2+x*1.3,-1.5+Math.sin(x*14)*.12,0],GOLD]}));
// 5 rede neural com nó de aprovação
const LY=[[-2.6,4],[-.9,6],[.9,6],[2.6,1]];const nodes=LY.map(l=>Array.from({length:l[1]},(_,k)=>[l[0],(k-(l[1]-1)/2)*.62]));
F.push(mk(i=>{const m=i%5;if(m==0){const L=Math.floor(Math.random()*4),n=nodes[L][Math.floor(Math.random()*nodes[L].length)],a=Math.random()*6.283,r=Math.random()*.13;return[[n[0]+Math.cos(a)*r,n[1]+Math.sin(a)*r,rnd()*.1],L==3?GOLD:CYAN]}const L=Math.floor(Math.random()*3),A=nodes[L][Math.floor(Math.random()*nodes[L].length)],B=nodes[L+1][Math.floor(Math.random()*nodes[L+1].length)],t=Math.random();return[[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,rnd()*.05],L==2?PINK:BLUE]}));
// 6 batimento (posições dinâmicas)
const ex=new Float32Array(N);for(let i=0;i<N;i++)ex[i]=-3.6+7.2*Math.random();
F.push(mk(i=>[[ex[i],0,0],OK]));
function ecg(u){u=((u%1)+1)%1;const g=(c,w,h)=>h*Math.exp(-(((u-c)/w)**2));return g(.12,.03,.18)+g(.28,.008,-.25)+g(.3,.01,1.7)+g(.32,.009,-.5)+g(.52,.05,.35)}

const geo=new THREE.BufferGeometry();
const P=new Float32Array(N*3),Cc=new Float32Array(N*3),J=new Float32Array(N*3);
for(let i=0;i<N*3;i++)J[i]=rnd();
geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('color',new THREE.BufferAttribute(Cc,3));
// textura circular suave
const tc=document.createElement('canvas');tc.width=tc.height=64;const x2=tc.getContext('2d');const gr=x2.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff');gr.addColorStop(.35,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');x2.fillStyle=gr;x2.fillRect(0,0,64,64);
const mat=new THREE.PointsMaterial({size:mobile?.085:.075,map:new THREE.CanvasTexture(tc),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
const pts=new THREE.Points(geo,mat);const grp=new THREE.Group();grp.add(pts);scene.add(grp);
// placas translúcidas da arquitetura
const plates=[];for(let l=0;l<4;l++){const m=new THREE.Mesh(new THREE.PlaneGeometry(5.4,3.1),new THREE.MeshBasicMaterial({color:new THREE.Color(...LC[l]),transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=(l-1.5)*1.05;grp.add(m);plates.push(m)}
// plano de varredura dos testes
const scan=new THREE.Mesh(new THREE.PlaneGeometry(5,5),new THREE.MeshBasicMaterial({color:0x5ef2b4,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));scan.rotation.x=-Math.PI/2;grp.add(scan);

function size(){const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
new ResizeObserver(size).observe(cv);size();
const stage=$('intro');let prog=0,vis=true,last=performance.now(),sm=0,shown=-1,typ=0,full='';
function readScroll(){const r=stage.getBoundingClientRect();prog=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))}
addEventListener('scroll',readScroll,{passive:true});readScroll();
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){last=performance.now();requestAnimationFrame(tick)}}).observe(stage);
const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
function show(k){shown=k;$('isn').textContent=String(k+1).padStart(2,'0')+' / 07';$('ist').textContent=S[k][0];$('isd').textContent=S[k][1];
 document.querySelectorAll('#idots i').forEach((d,i)=>d.classList.toggle('on',i<=k));full=S[k][2];typ=reduce?full.length:0;term()}
function term(){const parts=full.split(/(<ok>|<\/ok>)/);let n=Math.floor(typ),ok=false,h='';for(const x of parts){if(x==='<ok>'){ok=true;continue}if(x==='</ok>'){ok=false;continue}if(n<=0)break;const t=x.slice(0,n);n-=t.length;const e=t.replace(/&/g,'&amp;').replace(/</g,'&lt;');h+=ok?'<span class="ok">'+e+'</span>':e}$('iln').innerHTML=h+'<span class="cur"></span>'}
function tick(now){
 if(!vis)return;
 const dt=Math.min(.05,(now-last)/1000);last=now;const T=now/1000;
 sm+=(prog-sm)*Math.min(1,dt*5);
 const s=sm*6,k=Math.min(5,Math.floor(s)),f=s-k,t=ss(.45,.95,f),burst=Math.sin(t*Math.PI);
 const cur=t<.5?k:k+1;if(cur!==shown)show(Math.min(6,cur));
 if(typ<full.replace(/<\/?ok>/g,'').length){typ+=dt*38;term()}
 const A=F[k],B=F[k+1];
 // cores dinâmicas dos testes
 const pass=ss(1.55,2.35,s);
 for(let i=0;i<N;i++){
  const o=i*3;
  let bx=B.p[o],by=B.p[o+1],bz=B.p[o+2],ax=A.p[o],ay=A.p[o+1],az=A.p[o+2];
  if(k+1==6){by=ecg(bx*.16-T*.45)*.9}
  const amp=burst*.9+(k==0&&!reduce?.05:0);
  P[o]=ax+(bx-ax)*t+J[o]*amp;P[o+1]=ay+(by-ay)*t+J[o+1]*amp;P[o+2]=az+(bz-az)*t+J[o+2]*amp;
  let ac=A.c,bc=B.c;
  const tcol=i/N<pass?OK:RED;
  const c0=k==2?tcol:[ac[o],ac[o+1],ac[o+2]],c1=k+1==2?tcol:[bc[o],bc[o+1],bc[o+2]];
  Cc[o]=c0[0]+(c1[0]-c0[0])*t;Cc[o+1]=c0[1]+(c1[1]-c0[1])*t;Cc[o+2]=c0[2]+(c1[2]-c0[2])*t;
 }
 geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;
 const wArch=k==1?1-t:k==0?t:0;plates.forEach(p=>p.material.opacity=wArch*.07);
 const wTest=k==2?1-t:k==1?t:0;scan.material.opacity=wTest*.12;scan.position.y=-2.1+4.2*pass;
 // câmera: aproxima e recua em cada transição
 const flat=(k>=3)?1:ss(2.4,3,s);
 grp.rotation.y=(reduce?0:Math.sin(T*.25)*.12)+(1-flat)*(-.6+s*.35)+flat*(Math.sin(T*.3)*.08);
 grp.rotation.x=(1-flat)*.32;
 grp.position.x=mobile?0:1.7;grp.position.y=mobile?-.5:0;
 cam.position.set(0,0,(mobile?13:10.5)+burst*1.6);cam.lookAt(0,0,0);
 R.render(scene,cam);
 requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

}
})();
