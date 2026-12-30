// Abertura 3D da home: do requisito à produção. Carrega o three.js só depois da página pintar.
// Com "reduzir movimento" ou sem WebGL, desenha uma única cena parada em canvas 2D e nem baixa o three.js.
(function(){
var intro=document.getElementById('intro');if(!intro)return;
function hasGL(){try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){return false}}
// contornos usados na cena 3D e na versão parada
var SHIELD=[[-1.9,1.9],[0,2.25],[1.9,1.9],[1.9,.4],[1.6,-.6],[1,-1.5],[0,-2.3],[-1,-1.5],[-1.6,-.6],[-1.9,.4],[-1.9,1.9]],CHK=[[-.8,.05],[-.15,-.65],[1,.75]];
// ponto na posição u (0 a 1) de uma polilinha
function along(pts,u){var L=0,seg=[],i;for(i=1;i<pts.length;i++){var d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}var t=u*L;for(i=0;i<seg.length;i++){if(t<=seg[i]){var k=t/seg[i];return[pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k]}t-=seg[i]}return pts[pts.length-1]}
function parada(){
 intro.classList.add('nogl');
 var c=document.getElementById('ic'),g=c.getContext('2d');if(!g)return;
 var pts=[];for(var i=0;i<900;i++){var ok=i%4===0,q=along(ok?CHK:SHIELD,Math.random()),k=ok?1:1-Math.random()*.12;pts.push([q[0]*k+(Math.random()-.5)*.06,q[1]*k+(Math.random()-.5)*.06,ok?'#5ef2b4':i%3?'#6ec6ee':'#8a6bf0'])}
 function draw(){var w=c.clientWidth,h=c.clientHeight,r=Math.min(devicePixelRatio||1,2),larg=w>h*1.15,u=Math.min(h/6.4,w/(larg?9:5.4));c.width=w*r;c.height=h*r;g.scale(r,r);g.globalAlpha=larg?.9:.35;
  pts.forEach(function(p){g.fillStyle=p[2];g.beginPath();g.arc(w*(larg?.72:.5)+p[0]*u,h*.5-p[1]*u,1.4,0,6.283);g.fill()})}
 new ResizeObserver(draw).observe(c);
}
// quem pede menos movimento vê a cena parada, mas pode ligar a animação (e desligar de novo) no botão
var calma=matchMedia('(prefers-reduced-motion: reduce)').matches,quer=document.documentElement.dataset.anima,gl=hasGL(),bt=document.getElementById('ianima');
if(calma&&gl){bt.hidden=false;bt.textContent=quer?'Deixar parada':'▶ Ver animação';bt.onclick=function(){try{quer?localStorage.removeItem('anima'):localStorage.setItem('anima','1')}catch(e){}history.scrollRestoration='manual';scrollTo(0,0);location.reload()}}
if(!gl||calma&&!quer){parada();return}
var base=document.currentScript.src.replace(/motor\.js.*$/,'');
function load(){var s=document.createElement('script');s.src=base+'three.min.js';s.onload=function(){setTimeout(start,0)};s.onerror=parada;document.head.appendChild(s)}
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
const mobile=innerWidth<720;
$('idots').innerHTML=S.map((x,i)=>'<button type="button" aria-label="Cena '+(i+1)+' de 7: '+x[0]+'"><i></i></button>').join('');
const cv=$('ic');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,1.75));
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(40,1,.1,100);
const N=mobile?900:1800;
const rnd=()=>Math.random()*2-1;
const col=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const BLUE=col(0x5b8cff),LIGHT=col(0xcfd8ff),OK=col(0x5ef2b4),RED=col(0xee5a6b),GOLD=col(0xf3c46b),PINK=col(0xe467b3),VIOLET=col(0x8a6bf0),CYAN=col(0x6ec6ee);
function mk(fn){const p=new Float32Array(N*3),c=new Float32Array(N*3);for(let i=0;i<N;i++){const r=fn(i);p.set(r[0],i*3);c.set(r[1],i*3)}return{p,c}}
const F=[];
// 0 requisito: nuvem solta
F.push(mk(i=>{const r=2.2+Math.random()*1.6,a=Math.random()*6.283,b=Math.acos(rnd());return[[r*Math.sin(b)*Math.cos(a)*1.3,r*Math.cos(b)*.8,r*Math.sin(b)*Math.sin(a)],i%5?LIGHT:VIOLET]}));
// 1 arquitetura: quatro camadas
const LC=[CYAN,BLUE,VIOLET,OK];
F.push(mk(i=>{const l=i%4;return[[rnd()*2.6,(l-1.5)*1.05+rnd()*.03,rnd()*1.5],LC[l]]}));
// 2 testes: esfera de pontos (cores dinâmicas)
F.push(mk(i=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return[[Math.cos(a)*r*2.1,y*2.1,Math.sin(a)*r*2.1],RED]}));
// 3 escudo
F.push(mk(i=>{if(i%4==0){const q=along(CHK,Math.random());return[[q[0]+rnd()*.05,q[1]+rnd()*.05,rnd()*.08],OK]}const q=along(SHIELD,Math.random()),s=1-Math.random()*.12;return[[q[0]*s,q[1]*s,rnd()*.18],i%3?CYAN:BLUE]}));
// 4 documento assinado
const doc=[[-1.5,2.1],[1.5,2.1],[1.5,-2.1],[-1.5,-2.1],[-1.5,2.1]];
F.push(mk(i=>{const m=i%6;if(m<2){const q=along(doc,Math.random());return[[q[0],q[1],rnd()*.04],LIGHT]}if(m<4){const row=Math.floor(Math.random()*7),w=row==6?1.2:2.5;return[[-1.2+Math.random()*w,1.6-row*.42,0],BLUE]}if(m==4){const a=Math.random()*6.283,r=.42+rnd()*.05;return[[.75+Math.cos(a)*r,-1.45+Math.sin(a)*r,.05],GOLD]}const x=Math.random();return[[-1.2+x*1.3,-1.5+Math.sin(x*14)*.12,0],GOLD]}));
// 5 rede neural com nó de aprovação
const LY=[[-2.6,4],[-.9,6],[.9,6],[2.6,1]];const nodes=LY.map(l=>Array.from({length:l[1]},(_,k)=>[l[0],(k-(l[1]-1)/2)*.62]));
const way=new Float32Array(N),gold=new Uint8Array(N);   // way: 0 na entrada, 1 no nó de aprovação
F.push(mk(i=>{const m=i%5;if(m==0){const L=Math.floor(Math.random()*4),n=nodes[L][Math.floor(Math.random()*nodes[L].length)],a=Math.random()*6.283,r=Math.random()*(L==3?.2:.13);way[i]=L/3;gold[i]=L==3?1:0;return[[n[0]+Math.cos(a)*r,n[1]+Math.sin(a)*r,rnd()*.1],L==3?GOLD:CYAN]}const L=Math.floor(Math.random()*3),A=nodes[L][Math.floor(Math.random()*nodes[L].length)],B=nodes[L+1][Math.floor(Math.random()*nodes[L+1].length)],t=Math.random();way[i]=(L+t)/3;return[[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,rnd()*.05],L==2?PINK:i%2?VIOLET:BLUE]}));
// 6 batimento: cada partícula anda junto com a onda, espalhada pelo comprimento da curva (o pico fica tão cheio quanto a linha)
function ecg(u){u=((u%1)+1)%1;const g=(c,w,h)=>h*Math.exp(-(((u-c)/w)**2));return g(.12,.03,.18)+g(.28,.008,-.25)+g(.3,.01,1.7)+g(.32,.009,-.5)+g(.52,.05,.35)}
const PER=6.25,NP=mobile?1:3,fase=new Float32Array(N),alt=new Float32Array(N);
{const M=2000,ac=[0];for(let j=1;j<=M;j++)ac.push(ac[j-1]+Math.hypot(PER/M,(ecg(j/M)-ecg((j-1)/M))*.9));
 for(let i=0,j=1;i<N;i++){const p=(i*NP)%N/N,a=p*ac[M];if(p<(((i-1)*NP)%N)/N)j=1;while(ac[j]<a)j++;const u=(j-1+(a-ac[j-1])/(ac[j]-ac[j-1]))/M;fase[i]=(u+Math.floor(i*NP/N))*PER;alt[i]=ecg(u)*.9}}
F.push(mk(i=>[[0,0,0],OK]));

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
// anel fino que desce pintando os testes
const scan=new THREE.Mesh(new THREE.RingGeometry(.98,1,96),new THREE.MeshBasicMaterial({color:0x5ef2b4,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));scan.rotation.x=-Math.PI/2;grp.add(scan);

// meia largura de cada cena: em tela estreita a cena encolhe para caber
const HW=[3.4,3.1,2.3,2.1,1.7,3.05,0];let fit=HW.map(()=>1),off=0,dist=10.5;
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 const larg=cam.aspect>1.15;off=larg?1.7:0;dist=larg?10.5:13;const meia=dist*Math.tan(Math.PI/9)*cam.aspect-off;fit=HW.map((x,i)=>i&&x?Math.min(1,meia*.92/x):1)}
new ResizeObserver(size).observe(cv);size();
const stage=$('intro'),stick=stage.querySelector('.istick'),tit=$('itit');let raf=0,prog=0,vis=true,last=performance.now(),sm=0,shown=-1,typ=0,full='';
function readScroll(){const r=stage.getBoundingClientRect();prog=Math.min(1,Math.max(0,-r.top/(r.height-stick.offsetHeight)))}
addEventListener('scroll',readScroll,{passive:true});readScroll();
new IntersectionObserver(es=>{vis=es[0].isIntersecting;cancelAnimationFrame(raf);if(vis){last=performance.now();raf=requestAnimationFrame(tick)}}).observe(stage);
const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
function show(k){shown=k;$('isn').textContent=String(k+1).padStart(2,'0')+' / 07';$('ist').textContent=S[k][0];$('isd').textContent=S[k][1];
 dots.forEach((d,i)=>{d.classList.toggle('on',i<=k);if(i==k)d.setAttribute('aria-current','step');else d.removeAttribute('aria-current')});tit.classList.toggle('sai',k>0);full=S[k][2];typ=0;desde=performance.now();ok=false;term()}
const dots=[...$('idots').children];
dots.forEach((d,i)=>d.onclick=()=>scrollTo({top:stage.offsetTop+(stage.offsetHeight-stick.offsetHeight)*i/6,behavior:calma?'auto':'smooth'}));
let desde=0,ok=false;   // cena da IA: quando ela apareceu e se a pessoa já aprovou
const AP=2400;
function term(){const parts=full.split(/(<ok>|<\/ok>)/);let n=Math.floor(typ),v=false,h='';for(const x of parts){if(x==='<ok>'){v=true;continue}if(x==='</ok>'){v=false;continue}if(n<=0)break;const t=x.slice(0,n);n-=t.length;const e=t.replace(/&/g,'&amp;').replace(/</g,'&lt;');h+=v?'<span class="ok">'+e+'</span>':e}$('iln').innerHTML=h+'<span class="cur"></span>'}
function tick(now){
 if(!vis)return;
 const dt=Math.min(.05,(now-last)/1000);last=now;const T=now/1000;
 sm+=(prog-sm)*Math.min(1,dt*5);
 const s=sm*6,k=Math.min(5,Math.floor(s)),f=s-k,t=ss(.45,.95,f),burst=Math.sin(t*Math.PI);
 const cur=t<.5?k:k+1;if(cur!==shown)show(Math.min(6,cur));
 if(typ<full.replace(/<\/?ok>/g,'').length){typ+=dt*38;term()}
 const A=F[k],B=F[k+1];
 // cores dinâmicas dos testes
 const pass=ss(1.55,2.35,s),span=PER*NP;
 // IA: pulsos correm até o nó dourado; depois de aprovado ele acende verde
 const ia=k==5||k==4,e=ia&&shown==5?now-desde:0,ap=ss(AP,AP+350,e),pulso=(e%1200)/1200*1.15;
 if(ia&&shown==5&&!ok&&e>AP){ok=true;$('isn').textContent='06 / 07 · aprovado';full='> agent.propose(acao)\n<ok>✓ aprovado por uma pessoa</ok>';term()}
 const amp=burst*.9+(k==0?.05:0);
 const cor=(q,Q,i,o,c)=>{
  if(q==2)return(i/N<pass?OK:RED)[c];
  if(q==5){if(gold[i])return GOLD[c]*(.6+.4*Math.sin(T*4))*(1-ap)+OK[c]*1.5*ap;const d=(way[i]-pulso)/.06;return Q.c[o+c]*(.6+(1-ap)*2.2*Math.exp(-d*d)+ap*.35)}
  return Q.c[o+c]};
 for(let i=0;i<N;i++){
  const o=i*3,ax=A.p[o],ay=A.p[o+1],az=A.p[o+2];let bx=B.p[o],by=B.p[o+1],bz=B.p[o+2];
  if(k==5){bx=(fase[i]+T*1.5)%span-span/2;by=alt[i]}
  P[o]=ax+(bx-ax)*t+J[o]*amp;P[o+1]=ay+(by-ay)*t+J[o+1]*amp;P[o+2]=az+(bz-az)*t+J[o+2]*amp;
  for(let c=0;c<3;c++){const a=cor(k,A,i,o,c);Cc[o+c]=t?a+(cor(k+1,B,i,o,c)-a)*t:a}
 }
 geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;
 const wArch=k==1?1-t:k==0?t:0;plates.forEach(p=>p.material.opacity=wArch*.07);
 const wTest=k==2?1-t:k==1?t:0;{const y=2.1-4.2*pass,r=Math.sqrt(Math.max(.02,4.6-y*y));scan.material.opacity=wTest*.9*Math.min(1,(1-pass)*8);scan.position.y=y;scan.scale.set(r,r,1)}
 // câmera: aproxima e recua em cada transição
 const flat=(k>=3)?1:ss(2.4,3,s);
 grp.rotation.y=Math.sin(T*.25)*.12+(1-flat)*(-.6+s*.35)+flat*(Math.sin(T*.3)*.08)*(1-(k==5?t:0));
 grp.rotation.x=(1-flat)*.32;
 grp.position.x=off*(k==5?1-t:1);grp.position.y=off?0:.35;grp.scale.setScalar(fit[k]+(fit[k+1]-fit[k])*t);
 cam.position.set(0,0,dist+burst*1.6);cam.lookAt(0,0,0);
 R.render(scene,cam);
 raf=requestAnimationFrame(tick);
}

}
})();
