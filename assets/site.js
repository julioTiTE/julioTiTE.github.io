(()=>{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
document.documentElement.classList.add('js');
const ano=$('#ano');if(ano)ano.textContent=new Date().getFullYear();

// Aberto direto do disco (file://): a pasta não abre o index.html sozinha, então os links apontam para ele
if(location.protocol==='file:')$$('a[href]').forEach(a=>{
 const h=a.getAttribute('href');
 if(/^[a-z]+:|^#/i.test(h))return;
 const [p,hash]=h.split('#');
 if(p.endsWith('/'))a.setAttribute('href',p+'index.html'+(hash?'#'+hash:''));
});

// menu móvel
const mb=$('#mb'),links=$('#links');
if(mb)mb.onclick=()=>{const o=links.classList.toggle('open');mb.setAttribute('aria-expanded',o)};

// barra de progresso de leitura
const prog=$('#prog');
const onScroll=()=>{const d=document.documentElement,m=d.scrollHeight-d.clientHeight;if(prog)prog.style.width=(m>0?d.scrollTop/m*100:0)+'%'};
addEventListener('scroll',onScroll,{passive:true});   // sem medir ao abrir: a barra já começa vazia e medir travaria a página

// tema claro/escuro
const tb=$('#theme');
if(tb)tb.onclick=()=>{
 const root=document.documentElement;
 const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
 root.dataset.theme=dark?'light':'dark';
 try{localStorage.setItem('theme',root.dataset.theme)}catch(_){}
};

// resumo expansível (estilo "ABS")
$$('[data-abs]').forEach(b=>{const el=document.getElementById(b.dataset.abs);if(!el)return;el.hidden=true;b.setAttribute('aria-expanded','false');
 b.onclick=()=>{el.hidden=!el.hidden;b.setAttribute('aria-expanded',String(!el.hidden))}});

// menu transparente enquanto está sobre a abertura escura da home
const intro=$('#intro'),nav=$('nav');
if(intro){const sobre=()=>nav.classList.toggle('over',intro.getBoundingClientRect().bottom>nav.offsetHeight);
 addEventListener('scroll',sobre,{passive:true});addEventListener('resize',sobre)}   // o menu já nasce transparente no HTML

// copiar e-mail
const cp=$('#cp');
if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(cp.dataset.v);cp.textContent='Copiado'}catch(_){cp.textContent='Copie o endereço ao lado'}};

// repositórios públicos do GitHub (carregados no navegador do visitante)
const rp=$('#repos');
if(rp){
 const user=rp.dataset.user;
 fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`).then(r=>r.ok?r.json():Promise.reject()).then(list=>{
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const items=list.filter(r=>!r.fork&&r.name.toLowerCase()!==user.toLowerCase()&&!/aikit/i.test(r.name));
  if(!items.length)return;
  rp.innerHTML=items.map(r=>`<a class="repo" href="${esc(r.html_url)}"><b>${esc(r.name)}</b><p>${esc(r.description||'Sem descrição.')}</p><small>${[r.language,r.stargazers_count?`★ ${r.stargazers_count}`:'',`atualizado em ${new Date(r.pushed_at).toLocaleDateString('pt-BR')}`].filter(Boolean).map(esc).join(' · ')}</small></a>`).join('');
 }).catch(()=>{});
}
})();
