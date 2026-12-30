// Gera o site estático: node _build/build.mjs   (use --no-media para pular imagens de prévia e PDF)
import {readFileSync,writeFileSync,mkdirSync,existsSync,rmSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {SITE,EMAIL,LINKEDIN,GITHUB,GH_USER,ART,CATS,CAT_ABBR,CAT_COLOR,P,FEAT,STEPS,NOTES,SHOTS,SKILLS,SHORT,TRILHA,ESTUDO,REFS} from './data.mjs';

const ROOT=join(dirname(fileURLToPath(import.meta.url)),'..');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const fmt=d=>{const[y,m,dd]=d.split('-');return `${dd} ${MES[+m-1]} ${y}`};
// versão no endereço: o navegador não mistura página nova com estilo antigo em cache
const V=f=>f+'?v='+createHash('sha1').update(readFileSync(join(ROOT,'assets',f))).digest('hex').slice(0,8);
const read=html=>Math.max(1,Math.round(strip(html).split(/\s+/).length/200));
const art=k=>`<div class="art" style="view-transition-name:art-${k}"><svg viewBox="0 0 600 270" aria-hidden="true">${ART[k]||''}</svg></div>`;
const byId=id=>P.find(p=>p.id===id);
const notes=[...NOTES].sort((a,b)=>b.date.localeCompare(a.date));

// ---------- ícones ----------
const I={
li:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.8 1.8 0 1 1 0-3.5 1.8 1.8 0 0 1 0 3.5ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3V9.5h2.9v1.3a3.2 3.2 0 0 1 2.8-1.5c3 0 3.6 2 3.6 4.6V19Z"/></svg>',
gh:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-1-.7 0-.7 0-.7 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 1.9v2.9c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5Z"/></svg>',
mail:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm9 8.2L4.2 6v1.9L12 14l7.8-6.1V6L12 12.2Z"/></svg>',
cv:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V8h4.5L13 3.5ZM7 12v1.6h10V12H7Zm0 3.4V17h10v-1.6H7Zm0 3.4v1.6h6v-1.6H7Z"/></svg>',
menu:'<svg width="26" height="26" viewBox="0 0 28 28"><path d="M3 7h22M3 14h22M3 21h22" stroke="currentColor" stroke-width="2.4"/></svg>',
moon:'<svg class="moon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.7 14.6A8.5 8.5 0 0 1 9.4 3.3a8.5 8.5 0 1 0 11.3 11.3Z"/></svg>',
sun:'<svg class="sun" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>'
};

// ---------- layout ----------
const NAV=[['sobre','Sobre',''],['projetos','Projetos','projetos/'],['habilidades','Habilidades','habilidades/'],['processo','Processo','processo/'],['notas','Notas','notas/'],['cv','CV','cv/'],['contato','Contato','contato/']];
const pages=[];
function page({path,title,desc,og='og/home.png',active,body,type='website',date='',head=''}){
 const depth=path.split('/').filter(Boolean).length;
 const r=depth?'../'.repeat(depth):'./';
 const html=`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="Júlio Caetité">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="${type}">
${date?`<meta property="article:published_time" content="${date}">\n`:''}<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Júlio Caetité">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="627">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%231a64d6'/%3E%3Ctext x='16' y='23' font-family='Arial' font-weight='700' font-size='18' fill='white' text-anchor='middle'%3EJC%3C/text%3E%3C/svg%3E">
<link rel="apple-touch-icon" href="${r}assets/apple-touch-icon.png">
<link rel="preload" href="${r}assets/fontes/roboto.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/${V('site.css')}">
<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;if(localStorage.getItem('anima'))document.documentElement.dataset.anima=1}catch(e){}</script>${head}
</head>
<body>
<a class="skip" href="#${path?'conteudo':'sobre'}">Pular para o conteúdo</a>
<nav aria-label="Principal"><div class="wrap">
<a class="brand" href="${r}"><b>Júlio</b> Caetité</a>
<div class="nr">
<div class="links" id="links">${NAV.map(([k,l,h])=>`<a href="${r}${h}"${k===active?' class="on" aria-current="page"':''}>${l}</a>`).join('')}</div>
<button class="ib" id="theme" aria-label="Alternar tema claro ou escuro">${I.moon}${I.sun}</button>
<button class="ib" id="mb" aria-label="Abrir menu" aria-expanded="false">${I.menu}</button>
</div>
</div><div id="prog"></div></nav>${path?'':"<script>document.querySelector('nav').classList.add('over')</script>"}
<main id="conteudo" tabindex="-1">
${body(r)}
</main>
<div class="soc">
<a href="${LINKEDIN}" aria-label="LinkedIn">${I.li}</a>
<a href="${GITHUB}" aria-label="GitHub">${I.gh}</a>
<a href="mailto:${EMAIL}" aria-label="E-mail">${I.mail}</a>
<a href="${r}cv/" aria-label="Currículo">${I.cv}</a>
</div>
<p class="cta">Quer conversar sobre IA aplicada, arquitetura .NET ou algum projeto daqui? <a href="${r}contato/">Vamos conversar</a>.</p>
<footer>© <span id="ano">${new Date().getFullYear()}</span> Júlio Caetité · juliotitedev.com.br</footer>
<script src="${r}assets/${V('site.js')}" defer></script>
</body>
</html>
`;
 const out=join(ROOT,path,'index.html');
 mkdirSync(dirname(out),{recursive:true});
 writeFileSync(out,html);
 pages.push(path);
}

// ---------- componentes ----------
const tags=p=>`<div class="tags">${p.status?`<span class="tag s">${p.status}</span>`:''}${p.tags.map((t,i)=>`<span class="tag${i?'':' k'}">${t}</span>`).join('')}</div>`;
const card=(p,r)=>`<a class="card" href="${r}projetos/${p.id}/">${art(p.art)}<div class="cb"><h3>${p.title}</h3>${tags(p)}<p>${p.desc}</p></div></a>`;
const flow=s=>`<div class="flow">${s.map((x,i)=>`${i?'<i aria-hidden="true">↓</i>':''}<div>${x[0]}${x[1]?`<small>${x[1]}</small>`:''}</div>`).join('')}</div>`;
const dl=a=>`<ul class="dl">${a.map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('')}</ul>`;
const det=(p,k)=>(p.det.find(d=>d[0]===k)||[])[1]||'';
const pubItem=(p,r)=>{
 const stack=det(p,'Stack').split(', ').slice(0,6).join(', ');
 return `<li class="pub"><span class="abbr" style="background:${CAT_COLOR[p.cat]}">${CAT_ABBR[p.cat]}</span><div>
<a class="t" href="${r}projetos/${p.id}/">${p.title}</a>
<div class="who"><em>${det(p,'Papel')}</em></div>
<div class="where">${det(p,'Contexto')} · ${det(p,'Período')} · ${stack}</div>
<div class="pbtns"><button type="button" data-abs="abs-${p.id}">Resumo</button><a href="${r}projetos/${p.id}/">Estudo de caso</a>${p.repo?`<a href="${p.repo}">Código</a>`:''}${p.status?`<span class="badge">${p.status}</span>`:''}${p.nums?`<span class="badge">${p.nums[0][0]} · ${p.nums[0][1]}</span>`:''}</div>
<div class="abs" id="abs-${p.id}">${p.over}</div></div></li>`;
};
const postsTable=(list,r)=>`<table class="posts"><tbody>${list.map(n=>`<tr><td>${fmt(n.date)}</td><td><a href="${r}notas/${n.id}/">${n.title}</a></td></tr>`).join('')}</tbody></table>`;

const shots=(list,r)=>`<div class="telas">${list.map(([f,alt,t,d])=>`<figure><a href="${r}assets/telas/${f}"><img src="${r}assets/telas/${f}" alt="${alt}" width="1280" height="800" loading="lazy" decoding="async"></a><figcaption><b>${t}</b>${d}</figcaption></figure>`).join('')}</div>`;
const NIVEL={P:'Produção',J:'Projeto próprio',L:'Laboratório'};
const skillRow=([n,d,l,ps,v],r)=>`<li><div><b>${n}</b><span>${d}</span></div><span class="nv ${l}">${NIVEL[l]}</span><div class="onde">${ps.map(p=>`<a href="${r}projetos/${p}/">${SHORT[p]}</a>`).join(' · ')}</div>${v?`<div class="ref"><i style="width:${v/REFS*100}%"></i><small>${v} de ${REFS} referências</small></div>`:''}</li>`;

// ---------- conteúdo compartilhado ----------
const STACK=[
['Back-end','C#, .NET 8/9/10, ASP.NET Core, Web API, Blazor Server, MVC, Razor Pages, WebForms (legado), EF Core, ADO.NET, SignalR, Hangfire, Quartz.NET, Serilog, QuestPDF, gRPC, RabbitMQ, Redis, Node.js, PHP'],
['Front-end','TypeScript, JavaScript, Vue 3, PrimeVue, React, Next.js, Tailwind CSS, Bootstrap, jQuery, HTML5, CSS3, Chart.js, Recharts'],
['IA e LLMs','Microsoft.Extensions.AI, Ollama, APIs compatíveis com OpenAI, RAG, embeddings (bge-m3), pgvector (HNSW), BM25 + RRF, agentes, function calling, MCP, GraphRAG, Neo4j, Python, LangGraph, Whisper, cache semântico, evals, LangFuse, OWASP LLM Top 10'],
['Dados','PostgreSQL, SQL Server, Oracle, MySQL, Prisma, modelagem relacional, stored procedures, triggers, otimização de consultas, migrações de dados'],
['Arquitetura, DevOps e observabilidade','Clean Architecture, arquitetura em camadas, Strangler Fig, REST, SOAP/WCF, GitLab CI, GitHub Actions, Docker, Kubernetes, Helm, Terraform, IIS, Azure, OpenTelemetry, Jaeger, Prometheus, Grafana'],
['Segurança','OAuth2, JWT, cookies HttpOnly, RBAC, LDAP/AD, 2FA, BCrypt, PBKDF2, ICP-Brasil (PAdES), OWASP Top 10, LGPD, CodeQL, Dependabot'],
['Processo e ferramentas','Jira, Scrum, Kanban, draw.io, UML, MER/DER, ADRs, Git, Postman, Swagger/OpenAPI, xUnit, Moq, Shouldly, Playwright, Claude, ChatGPT']
];
const stackHtml=`<div class="stack">${STACK.map(([h,v])=>`<div><h3>${h}</h3><div class="chips">${v.split(', ').map(s=>`<span>${s}</span>`).join('')}</div></div>`).join('')}</div>`;

const PERSON={'@context':'https://schema.org','@type':'Person',name:'Júlio Caetité',url:SITE,image:SITE+'foto.jpg',jobTitle:'Desenvolvedor Full Stack C#/.NET',sameAs:[LINKEDIN,GITHUB],knowsAbout:['C#','.NET','ASP.NET Core','PostgreSQL','IA generativa','RAG','Agentes de IA','Segurança de aplicações']};

// ===================== HOME =====================
page({path:'',active:'sobre',title:'Júlio Caetité | Desenvolvedor Full Stack .NET e IA Generativa',
desc:'Desenvolvedor Full Stack C#/.NET: do requisito ao deploy, arquitetura de software, IA generativa (RAG, agentes, avaliação de LLMs) e segurança em sistemas críticos de saúde pública.',
head:`\n<script>(function(){var h=location.hash.slice(1),ids=${JSON.stringify(P.map(p=>p.id))},v=['projetos','cv','contato'];var f=location.protocol==='file:'?'index.html':'';if(ids.indexOf(h)>=0)location.replace('projetos/'+h+'/'+f);else if(v.indexOf(h)>=0)location.replace(h+'/'+f)})()</script>\n<script type="application/ld+json">${JSON.stringify(PERSON)}</script>\n<script src="./assets/${V('motor.js')}" defer></script>`,
body:r=>`<section class="intro" id="intro" aria-label="Abertura: do requisito à produção">
<div class="istick"><canvas id="ic" aria-hidden="true"></canvas>
<div class="iov"><div id="itit"><h1 class="inome"><b>Júlio</b> Caetité</h1><p class="icargo">Desenvolvedor Full Stack C#/.NET · Arquitetura e IA generativa</p><p class="ih">Como uma ideia vira um sistema que roda na saúde pública</p></div><div></div>
<ol class="ilista">${['Requisito','Arquitetura','Testes','Segurança e LGPD','Assinatura digital','IA com humano no circuito','Em produção'].map(x=>`<li>${x}</li>`).join('')}</ol>
<div class="ilow"><div class="istep"><div aria-hidden="true"><p class="n" id="isn">01 / 07</p><p class="ist" id="ist">Requisito</p><p id="isd">Toda entrega começa como uma ideia solta. O primeiro trabalho é dar forma a ela.</p></div><div class="idots" id="idots" role="group" aria-label="Cenas da abertura"></div></div>
<div class="iterm" aria-hidden="true"><div class="h"><i></i><i></i><i></i></div><div class="ln" id="iln"></div></div></div></div>
<a class="iskip" href="#sobre">Pular animação ↓</a>
<button class="ianima" id="ianima" type="button" hidden></button>
</div></section>
<svg class="pulso" viewBox="0 0 1200 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path pathLength="1" d="M0 40H470q12 0 20-7t20 7h34l7 6 12-44 12 54 8-16h30q14 0 26-13t26 13H1200"/></svg>
<div class="wrap hero" id="sobre">
<h2 class="nome"><b>Júlio</b> Caetité</h2>
<p class="sub">Desenvolvedor Full Stack C#/.NET · Arquitetura de Software · IA Generativa · LLMs e Agentes · Segurança</p>
<figure class="pfig"><img src="${r}assets/foto.webp" alt="Foto de Júlio Caetité" width="270" height="270" decoding="async"><figcaption>.NET · IA Generativa · RAG e Agentes · Avaliação de LLMs · AppSec · Sistemas críticos<br>Requisito ↔ Produção</figcaption></figure>
<p class="lead">Eu transformo requisitos em sistemas que funcionam em produção, e levo IA generativa para eles com segurança, medição e governança.</p>
<p>Atuo em todo o ciclo de vida de um sistema: do <b>levantamento de requisitos</b>, da <b>documentação</b> e do <b>planejamento</b> à <b>arquitetura</b>, à implementação, ao <b>code review</b>, aos testes, ao <b>deploy</b> e à sustentação em produção.</p>
<p>Minha base técnica é <b>C#/.NET</b> (ASP.NET Core, Blazor Server, MVC, Razor Pages), com front-end em <b>Vue 3, React/Next.js e TypeScript</b> e bancos <b>PostgreSQL, SQL Server e Oracle</b>. Em IA, construo soluções com <b>LLMs, RAG, agentes, MCP e avaliação automatizada</b>, com foco em privacidade (LGPD), custo e confiabilidade.</p>
<p>Hoje trabalho com <b>sistemas críticos de saúde pública</b>, como escalas oficiais com assinatura digital ICP-Brasil, notificação compulsória e emissão de laudos, em que um erro de autenticação ou uma integração que falha em silêncio afeta o atendimento ao cidadão.</p>
<p>A formação dupla em <b>Segurança da Informação</b> e <b>Análise e Desenvolvimento de Sistemas</b> aparece no meu jeito de trabalhar: cada decisão tem um trade-off registrado, e nada é dado como resolvido sem prova.</p>
<div class="actions"><a class="btn" href="${r}projetos/">VER MEUS PROJETOS</a><a class="btn o" href="${r}contato/">INICIAR UMA CONVERSA</a></div>
<div class="clear"></div>

<div class="sec"><h2>Projetos selecionados</h2><ul class="pubs">${FEAT.map(id=>pubItem(byId(id),r)).join('')}</ul>
<a class="more" href="${r}projetos/">Ver todos os ${P.length} projetos →</a></div>

<div class="sec"><h2>Habilidades com prova</h2><p>Cada habilidade aponta para o projeto onde foi usada e diz se já rodou em produção.</p>
<ul class="skl">${['C# e .NET','Bancos relacionais','Testes automatizados','Assinatura digital ICP-Brasil','Agentes e tool calling','RAG e busca semântica'].map(n=>skillRow([...SKILLS.flatMap(g=>g[1]).find(s=>s[0]===n).slice(0,4),0],r)).join('')}</ul>
<a class="more" href="${r}habilidades/">Ver todas as habilidades e o que o mercado pede →</a></div>

<div class="sec"><h2>Como eu entrego: do requisito ao deploy</h2>
<p>Um sistema não fica bom só porque o código compila. Ele precisa de <b>requisitos claros, decisões documentadas, segurança desde a concepção, testes que provem o comportamento e operação em produção</b>. O ciclo que eu sigo tem ${STEPS.length} etapas: ${STEPS.map(s=>s.n.toLowerCase().replace('ci/cd','CI/CD')).join(' → ')}.</p>
<a class="more" href="${r}processo/">Ver o processo completo e exemplos de artefatos →</a></div>

<div class="sec"><h2>IA aplicada com engenharia</h2>
<p>Modelo bom não basta. Uma solução de IA em produção precisa de <b>dados bem preparados, avaliação contínua, controle de custo, privacidade e um humano no circuito</b> quando a ação tem consequência. É isso que eu construo no <a href="${r}projetos/aikit/">AiKit</a>, um kit open source de IA generativa para ASP.NET Core.</p>
<div class="cols">
<div><h3>RAG que cita a fonte</h3>Ingestão, fatiamento por seções, embeddings, busca híbrida (BM25 + vetor com RRF), pgvector e citação obrigatória da fonte.</div>
<div><h3>Agentes com aprovação humana</h3>Roteamento semântico e function calling. Consultas rodam na hora; ações viram propostas de uso único, com prazo e aprovação.</div>
<div><h3>Avaliação no CI</h3>Evals com modelo real a cada mudança, com precisão, recall e F1, e um caso fixo para cada erro encontrado.</div>
<div><h3>Custo e latência</h3>Cache semântico, modelos locais com Ollama para dados sensíveis, contagem de tokens e telemetria que mostra para onde vai cada segundo.</div>
<div><h3>Privacidade e LGPD</h3>Mascaramento de CPF, CNS e outros dados antes do modelo, auditoria sem conteúdo e telemetria sem dado pessoal.</div>
<div><h3>Guardrails no código</h3>Regras críticas validadas em C#, não no prompt: a IA extrai, o código decide. Riscos mapeados pelo OWASP LLM Top 10.</div>
</div>
${shots(SHOTS.slice(0,2),r)}
<p>Também uso IA como ferramenta de engenharia: para analisar código legado, investigar hipóteses e acelerar a implementação. <b>As decisões, a validação e a responsabilidade pelo que vai para produção continuam sendo minhas.</b></p></div>

<div class="sec"><h2>Da arquitetura à liderança técnica</h2>
<p>Trabalho com <b>assinatura digital ICP-Brasil, autenticação e sessão, integrações SOAP e REST com sistemas nacionais (CNES, CFM, cadastro de cidadãos), modernização de legados, testes automatizados e sustentação em produção</b>. E com o que faz o time andar junto:</p>
<div class="cols">
<div><h3>Causa raiz</h3>Uma mensagem de erro genérica, um trigger que aponta para o schema errado ou uma chave que não renova costumam esconder o problema real.</div>
<div><h3>Code review e "pronto"</h3>Revisão de regra de negócio, segurança, testes e legibilidade. Pronto é testado, revisado, documentado e com caminho de deploy.</div>
<div><h3>Decisões registradas</h3>ADRs e trade-offs documentados, para que quem chega depois entenda por que o sistema é como é.</div>
<div><h3>Ponte com o negócio</h3>Requisitos traduzidos em histórias e entregas incrementais, alinhadas com gestores e usuários.</div>
<div><h3>Dívida técnica visível</h3>Modernização incremental (Strangler Fig) em vez de reescritas arriscadas, com prioridade negociada.</div>
<div><h3>Conhecimento compartilhado</h3>Documentação, runbooks e apoio a colegas em diagnóstico, testes, segurança e uso responsável de IA.</div>
</div>
<div class="actions"><a class="btn" href="${r}contato/">DISCUTIR UM PROJETO</a></div></div>

</div>
<section class="faixa"><div class="wrap"><h2>Em números</h2>
<div class="nums">${[['24% → 88%','acerto do assistente RAG do AiKit no cenário de teste'],['385','testes xUnit passando no AiKit, com evals de LLM no CI'],['57','testes E2E com Playwright num sistema em produção'],['~5 s → <200 ms','tempo de login após a migração da autenticação'],['1.164','unidades de saúde migradas para um sistema reconstruído'],['1.299 de 1.315','testes passando num sistema em produção; o resto era teste desatualizado']].map(n=>`<div class="num"><b>${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div></div></section>
<div class="wrap">
<div class="sec"><h2>Últimas notas</h2>${postsTable(notes.slice(0,3),r)}</div>

</div>`});

// ---------- diagramas dos estudos de caso (em pé, para o texto continuar legível no celular) ----------
const dm=(id,vb,label,cap,x)=>`<figure class="diag"><svg class="dg" viewBox="${vb}" role="img" aria-label="${label}"><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>${x}</svg><figcaption>${cap}</figcaption></figure>`;
const dt=(x,y,t,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}"${c?` class="${c}"`:''}>${t}</text>`;
const cx=(x,y,w,h,c,l)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>${l.map((t,i)=>dt(x+w/2,y+h/2+5+(i-(l.length-1)/2)*18,t,i?'lb':'fo')).join('')}`;
const COL=[46,148,254,358];
const msg=(a,b,y,t,d)=>dt((COL[a]+COL[b])/2,y-8,t,'ms')+`<path class="ln${d?' tr':''}" d="M${COL[a]} ${y}H${COL[b]+(b>a?-2:2)}" marker-end="url(#ds)"/>`;
const DIAG={
'escalas-urgencia':{svg:dm('ds','0 0 400 470','Sequência da assinatura digital: o gestor pede, o sistema fala com a certificadora em OAuth e PAdES, guarda o PDF assinado e o validador do ITI baixa por link com código secreto','Quem fala com quem. O validador só baixa o PDF por link com código secreto.',
COL.map((x,i)=>`<path class="ln tr" d="M${x} 44V458"/>`+cx(x-[44,42,48,40][i],10,[88,84,96,80][i],34,i==1?'ov':'bx',[['Gestor'],['Sistema'],['Certificadora'],['ITI']][i])).join('')
+msg(0,1,86,'Assinar escala')+msg(1,2,126,'OAuth: sessão de assinatura')+msg(2,1,166,'Titular identificado',1)
+cx(70,184,156,42,'bx',['PDF com rodapé','do signatário e QR Code'])+msg(1,2,262,'PAdES: start, apply, finish')+msg(2,1,302,'PDF assinado',1)
+cx(70,320,156,30,'ov',['Guardado no sistema'])+msg(3,1,392,'Link com código secreto')+msg(1,3,432,'PDF para validação',1))},
'vigilancia-acidentes':{t:'Migração sem desligar tudo de uma vez',svg:dm('dv','0 0 400 440','Migração do sistema de acidentes: catálogos do SQL Server legado vão para o PostgreSQL com os identificadores originais; o sistema novo é construído em partes e a exportação oficial ficou pausada','Em roxo, o que é novo. Tracejado, o que ficou pausado de propósito até existir um layout oficial.',
cx(20,12,170,56,'bx',['Sistema legado','.NET Framework, MVC 5'])+cx(20,116,170,44,'bx',['SQL Server'])+'<path class="ln" d="M105 68V114" marker-end="url(#dv)"/>'
+cx(210,12,170,56,'nv2',['Sistema novo','ASP.NET Core MVC'])+cx(210,116,170,44,'nv2',['PostgreSQL'])+'<path class="ln" d="M295 68V114" marker-end="url(#dv)"/>'
+'<path class="ln" d="M105 160V192H295V162" marker-end="url(#dv)"/>'+dt(200,212,'Catálogos com os IDs originais','fo')+dt(200,230,'1.164 unidades · 236 nós da árvore de morbidade','lb')
+[['Ficha de Notificação','5 etapas'],['Login e permissões','LDAP, papel × tela × ação'],['Cadastro de cidadãos','integração SOAP'],['Relatórios','6, em Excel e PDF']].map((l,i)=>cx(20+(i%2)*190,252+Math.floor(i/2)*64,170,54,'nv2',l)).join('')
+cx(20,384,360,44,'pz',['Exportação oficial','pausada: sem layout de referência']))}
};

// ===================== PROJETOS =====================
page({path:'projetos/',active:'projetos',og:'og/projetos.png',title:'Projetos | Júlio Caetité',
desc:'Estudos de caso em arquitetura .NET, IA generativa e sistemas críticos de saúde pública: problema, papel, arquitetura, decisões, desafios e resultados.',
body:r=>`<div class="wrap">
<h1 class="ptitle">Projetos</h1>
<p class="pdesc">Estudos de caso em arquitetura .NET, IA generativa e sistemas críticos de saúde pública. Cada página mostra o problema, o meu papel, as decisões de arquitetura, os desafios e os resultados que posso medir.</p>
<ul class="toc">${CATS.map((c,i)=>`<li><a href="#c${i}">${c}</a></li>`).join('')}</ul>
${CATS.map((c,i)=>`<h2 class="cat" id="c${i}">${c}</h2><div class="cards">${P.filter(p=>p.cat===i).map(p=>card(p,r)).join('')}</div>`).join('')}
<a class="more" href="${r}repositorios/">Ver os repositórios públicos no GitHub →</a>
</div>`});

P.forEach((p,idx)=>{
 const prev=P[(idx-1+P.length)%P.length],next=P[(idx+1)%P.length];
 page({path:`projetos/${p.id}/`,active:'projetos',og:`og/${p.id}.png`,type:'article',title:`${p.title} | Júlio Caetité`,desc:p.desc,
 body:r=>{
  let h=`<div class="wrap pd"><a class="back" href="${r}projetos/">← Todos os projetos</a><h1>${p.title}</h1><p class="desc">${p.desc}</p>${tags(p)}${art(p.art)}
<h2 class="h3">Detalhes do projeto</h2><ul class="facts">${p.det.map(d=>`<li><b>${d[0]}:</b> ${d[1]}</li>`).join('')}</ul>
<h2 class="h3">Visão geral</h2><p>${p.over}</p>
<h2>Arquitetura</h2>${flow(p.flow)}`;
  if(p.mods)h+=`<h3>Pacotes</h3>${dl(p.mods)}`;
  if(p.flow2)h+=`<h3>${p.flow2.t}</h3>${DIAG[p.id]&&!DIAG[p.id].t?DIAG[p.id].svg:''}${flow(p.flow2.s)}`;
  if(DIAG[p.id]?.t)h+=`<h3>${DIAG[p.id].t}</h3>${DIAG[p.id].svg}`;
  if(p.flow3)h+=`<h3>${p.flow3.t}</h3>${flow(p.flow3.s)}`;
  if(p.shots)h+=`<h2>Telas</h2><p>Capturas do projeto de exemplo, com dados fictícios.</p>${shots(p.shots,r)}`;
  if(p.dec)h+=`<h2>Decisões e trade-offs</h2>${dl(p.dec)}`;
  if(p.prob)h+=`<h2>Desafios resolvidos</h2>${dl(p.prob)}`;
  if(p.sec)h+=`<h2>Segurança e privacidade</h2><ul>${p.sec.map(s=>`<li>${s}</li>`).join('')}</ul>`;
  if(p.tests)h+=`<h2>Qualidade e testes</h2><p>${p.tests}</p>`;
  if(p.nums)h+=`<h2>Resultados</h2><div class="nums">${p.nums.map(n=>`<div class="num"><b>${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div>${p.numsNote?`<p style="color:var(--mut);font-size:15px">${p.numsNote}</p>`:''}`;
  if(p.repo)h+=`<h2>Repositório</h2><div class="links2"><a href="${p.repo}">CÓDIGO NO GITHUB</a></div>`;
  if(p.ai)h+=`<p class="note"><b>IA no desenvolvimento.</b> ${p.ai}</p>`;
  h+=`<div class="pn"><a href="${r}projetos/${prev.id}/"><small>← Anterior</small>${prev.title}</a><a class="r" href="${r}projetos/${next.id}/"><small>Próximo →</small>${next.title}</a></div></div>`;
  return h;
 }});
});

// ===================== HABILIDADES =====================
page({path:'habilidades/',active:'habilidades',og:'og/habilidades.png',title:'Habilidades | Júlio Caetité',
desc:'Habilidades em .NET, IA generativa, dados, testes e segurança, cada uma ligada ao projeto onde foi usada e comparada com o que o mercado pede.',
body:r=>`<div class="wrap">
<h1 class="ptitle">Habilidades</h1>
<p class="pdesc">O que eu sei fazer, onde usei e o que o mercado pede.</p>
<p>Comparei ${REFS} referências de mercado, entre back-end e IA, com o que já construí. A barra mostra quantas delas citam cada habilidade.</p>
<ul class="leg"><li><span class="nv P">Produção</span> usado em sistema em operação no trabalho</li><li><span class="nv J">Projeto próprio</span> construído e testado em projeto meu ou freelance</li><li><span class="nv L">Laboratório</span> roda em teste local ou no CI, sem operação real</li></ul>
${SKILLS.map(([g,l])=>`<div class="sec"><h2>${g}</h2><ul class="skl">${l.map(s=>skillRow(s,r)).join('')}</ul></div>`).join('')}
<div class="sec"><h2>Da lacuna à entrega</h2><p>É assim que eu decido o que estudar e construir. Quando o mercado pede algo que eu ainda não pratiquei, isso vira uma rodada do AiKit: a IA compara a referência com o que já existe e aponta a lacuna; eu decido o que construir, reviso e publico.</p>
<ul class="tl">${TRILHA.map(([d,t,x,v])=>`<li><span class="per">${fmt(d)} · ${v}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ul></div>
<div class="sec"><h2>Próximos estudos</h2><div class="chips">${ESTUDO.map(s=>`<span>${s}</span>`).join('')}</div></div>
</div>`});

// ===================== PROCESSO =====================
const actor=(x,y,l)=>`<circle class="ln" cx="${x}" cy="${y}" r="10"/><path class="ln" d="M${x} ${y+10}v34M${x-16} ${y+22}h32M${x} ${y+44}l-13 24M${x} ${y+44}l13 24"/><text x="${x}" y="${y+88}" text-anchor="middle">${l}</text>`;
const ent=(x,y,n,f)=>`<rect class="th" x="${x}" y="${y}" width="150" height="26" rx="3"/><text class="tht" x="${x+10}" y="${y+18}">${n}</text><rect class="bx" x="${x}" y="${y+26}" width="150" height="${f.length*22+6}"/>${f.map((t,i)=>`<text x="${x+10}" y="${y+46+i*22}"${i===0?' style="font-weight:500"':''}>${t}</text>`).join('')}`;
const mk=id=>`<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
const ar=(d,id)=>`<path class="ln" d="${d}" marker-end="url(#${id})"/>`;
const tx=(x,y,t,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}"${c?` class="${c}"`:''}>${t}</text>`;

const SVG_FLUXO=`<svg class="dg" viewBox="0 0 560 520" role="img" aria-label="Fluxograma de exemplo do cadastro de um profissional">${mk('a1')}
<rect class="ov" x="210" y="8" width="140" height="38" rx="19"/>${tx(280,32,'Início')}
${ar('M280 46v22','a1')}<rect class="bx" x="160" y="70" width="240" height="44" rx="4"/>${tx(280,97,'Profissional preenche os dados')}
${ar('M280 114v23','a1')}<path class="dm" d="M280 139 400 185 280 231 160 185Z"/>${tx(280,181,'Registro no conselho')}${tx(280,198,'é válido?')}
${ar('M400 185h38','a1')}${tx(419,177,'não','middle','lb')}<rect class="no" x="440" y="163" width="112" height="44" rx="4"/>${tx(496,182,'Avisar e')}${tx(496,199,'encerrar')}
${ar('M280 231v29','a1')}${tx(292,250,'sim','start','lb')}<rect class="bx" x="160" y="262" width="240" height="44" rx="4"/>${tx(280,289,'Validar certificado digital')}
${ar('M280 306v22','a1')}<rect class="bx" x="160" y="330" width="240" height="44" rx="4"/>${tx(280,357,'Confirmar vínculo com a unidade')}
${ar('M280 374v22','a1')}<rect class="bx" x="140" y="398" width="280" height="44" rx="4"/>${tx(280,425,'Enviar códigos por e-mail e SMS (2FA)')}
${ar('M280 442v22','a1')}<rect class="ov" x="190" y="466" width="180" height="40" rx="20"/>${tx(280,491,'Usuário criado')}</svg>`;

const UC=[['Montar escala mensal',75],['Publicar escala',125],['Assinar digitalmente',175],['Consultar plantões',225],['Validar documento',275]];
const SVG_UC=`<svg class="dg" viewBox="0 0 560 330" role="img" aria-label="Diagrama de casos de uso de exemplo">
<rect class="bx" x="120" y="12" width="330" height="306" rx="6"/>${tx(285,36,'Sistema de escalas')}
${UC.map(([t,y])=>`<ellipse class="ov" cx="285" cy="${y}" rx="112" ry="21"/>${tx(285,y+5,t)}`).join('')}
${actor(52,58,'Gestor')}${actor(52,205,'Profissional')}${actor(510,140,'Validador')}
<path class="ln" d="M70 92 173 75M70 96 173 125M70 100 173 175M70 245 173 225M492 180 397 275"/></svg>`;

const SVG_DER=`<svg class="dg" viewBox="0 0 560 300" role="img" aria-label="Modelo entidade-relacionamento de exemplo">
${ent(5,15,'Vendedor',['id','nome','email'])}${ent(205,15,'Cliente',['id','nome','vendedor_id','ultima_compra'])}${ent(405,15,'Pedido',['id','cliente_id','status','total'])}
${ent(5,175,'Produto',['id','nome','preco'])}${ent(205,175,'ItemPedido',['id','pedido_id','produto_id','quantidade'])}
<path class="ln" d="M155 70h50M355 70h50M480 135v90h-125M155 230h50"/>
${tx(162,63,'1','start','lb')}${tx(198,63,'N','end','lb')}${tx(362,63,'1','start','lb')}${tx(398,63,'N','end','lb')}${tx(488,152,'1','start','lb')}${tx(362,222,'N','start','lb')}${tx(162,222,'1','start','lb')}${tx(198,222,'N','end','lb')}</svg>`;

const BOARD=`<div class="board">${[['A fazer',[['PRJ-142','Relatório mensal de plantões'],['PRJ-145','Exportar escala em Excel']]],['Em andamento',[['PRJ-138','Assinatura PAdES na escala'],['PRJ-140','Política de senha e reuso']]],['Em revisão',[['PRJ-136','Sessão única por usuário']]],['Concluído',[['PRJ-131','Login por cookie HttpOnly'],['PRJ-133','Testes E2E de frota']]]].map(([h,c])=>`<div><h4>${h}</h4>${c.map(([k,t])=>`<p><small>${k}</small>${t}</p>`).join('')}</div>`).join('')}</div>`;

const HIST=`<div class="doc"><h4>História de usuário</h4><p><b>Como</b> gestor da escala, <b>quero</b> publicar a escala mensal assinada digitalmente, <b>para que</b> ela tenha validade oficial sem ser impressa.</p>
<h5>Critérios de aceite</h5><p><b>Dado</b> uma escala completa, <b>quando</b> o gestor assina, <b>então</b> o PDF é gerado com assinatura ICP-Brasil válida no ITI e no Adobe.</p>
<p style="margin-top:6px"><b>Dado</b> uma escala com plantões vagos, <b>quando</b> o gestor tenta publicar, <b>então</b> o sistema bloqueia e mostra o que falta.</p>
<h5>Fora do escopo</h5><p>Validação por URL colada (risco de acesso indevido).</p></div>`;

const ADR=`<div class="doc"><h4>ADR-007 · Assinatura em PAdES nativo</h4><p><b>Status:</b> aceito</p>
<h5>Contexto</h5><p>A assinatura CAdES do hash era aceita pelo ITI, mas o Adobe não reconhecia o PDF como assinado.</p>
<h5>Decisão</h5><p>Usar o fluxo PAdES da certificadora (start → apply → finish), com anotação visível e QR Code de validação.</p>
<h5>Consequências</h5><p>+ Válido no ITI e no Adobe. − O PDF inteiro vai para a certificadora: tratado como decisão de compliance.</p></div>`;

const CHECK=`<div class="doc"><h4>Checklist de code review</h4><ul class="chk">${['A regra de negócio bate com os critérios de aceite','Entradas validadas no servidor, não só no cliente','Nenhum segredo, token ou dado pessoal em código ou log','Autorização verificada em cada endpoint novo','Consultas parametrizadas e sem N+1 óbvio','Testes cobrem o caminho feliz e os bloqueios','Migrations reversíveis e seguras para dados existentes','Nomes claros e sem código morto','Impacto em produção e plano de rollback conhecidos'].map(t=>`<li>${t}</li>`).join('')}</ul></div>`;

page({path:'processo/',active:'processo',og:'og/processo.png',title:'Como eu trabalho: do requisito ao deploy | Júlio Caetité',
desc:'O ciclo completo que eu sigo, do levantamento de requisitos ao deploy e à operação, com exemplos de artefatos: histórias de usuário, casos de uso, fluxogramas, MER/DER, Jira, ADRs e checklist de code review.',
body:r=>`<div class="wrap">
<h1 class="ptitle">Processo</h1>
<p class="pdesc">Do requisito ao deploy. Como eu transformo uma necessidade de negócio em um sistema que funciona em produção, e os artefatos que produzo em cada etapa.</p>
${STEPS.map((s,i)=>`<div class="pstep"><span class="stepn">${i+1}</span><div><h2>${s.n}</h2><p class="q">${s.s}</p><p>${s.d}</p><b>Artefatos</b><ul>${s.a.map(a=>`<li>${a}</li>`).join('')}</ul><div class="chips">${s.t.map(t=>`<span>${t}</span>`).join('')}</div></div></div>`).join('')}
<div class="sec"><h2>Exemplos de artefatos</h2>
<p>Exemplos ilustrativos, recriados sem dados reais, no mesmo formato que uso no dia a dia.</p>
<div class="gal">
<figure>${HIST}<figcaption>Requisito com critérios de aceite no formato Dado/Quando/Então.</figcaption></figure>
<figure>${SVG_UC}<figcaption><b>Diagrama de casos de uso</b>Atores, fronteira do sistema e o que cada um faz.</figcaption></figure>
<figure>${SVG_FLUXO}<figcaption><b>Fluxograma (draw.io)</b>Processo de cadastro com decisões e caminho de erro.</figcaption></figure>
<figure>${SVG_DER}<figcaption><b>MER/DER</b>Entidades, chaves e cardinalidades antes da primeira migration.</figcaption></figure>
<figure>${BOARD}<figcaption><b>Quadro no Jira</b>Histórias quebradas em tarefas pequenas, com o fluxo até o pronto.</figcaption></figure>
<figure>${ADR}<figcaption>Registro da decisão, do contexto e do trade-off.</figcaption></figure>
<figure>${CHECK}<figcaption>O que eu verifico antes de aprovar um merge request.</figcaption></figure>
</div></div>
<div class="actions"><a class="btn" href="${r}projetos/">VER OS ESTUDOS DE CASO</a><a class="btn o" href="${r}contato/">DISCUTIR UM PROJETO</a></div>
</div>`});

// ===================== NOTAS =====================
page({path:'notas/',active:'notas',og:'og/notas.png',title:'Notas técnicas | Júlio Caetité',
desc:'Notas curtas sobre IA generativa, RAG, arquitetura .NET, segurança e diagnóstico de problemas reais em produção.',
body:r=>`<div class="wrap">
<h1 class="ptitle">Notas</h1>
<p class="pdesc">IA aplicada, arquitetura .NET e problemas reais de produção.</p>
<div class="chips" style="margin:14px 0 6px">${[...new Set(notes.flatMap(n=>n.tags))].map(t=>`<span>${t}</span>`).join('')}</div>
<ul class="plist">${notes.map(n=>`<li><h3><a href="${r}notas/${n.id}/">${n.title}</a></h3><p>${n.desc}</p><small style="color:var(--mut)">${read(n.body)} min de leitura · ${fmt(n.date)}</small><div class="ptags">${n.tags.map(t=>`<span>${t}</span>`).join('')}</div></li>`).join('')}</ul>
</div>`});

notes.forEach(n=>page({path:`notas/${n.id}/`,date:n.date,active:'notas',og:`og/nota-${n.id}.png`,type:'article',title:`${n.title} | Júlio Caetité`,desc:n.desc,
body:r=>`<div class="wrap post"><a class="back" href="${r}notas/">← Todas as notas</a>
<h1>${n.title}</h1><div class="meta">${fmt(n.date)} · ${read(n.body)} min de leitura<div class="ptags">${n.tags.map(t=>`<span>${t}</span>`).join('')}</div></div>
<article>${n.body.replaceAll('{r}',r)}</article>
<p class="note">Quer discutir esse tema? <a href="${r}contato/">Vamos conversar</a> ou me encontre no <a href="${LINKEDIN}">LinkedIn</a>.</p></div>`}));

// ===================== REPOSITÓRIOS =====================
page({path:'repositorios/',active:'projetos',og:'og/repositorios.png',title:'Repositórios | Júlio Caetité',
desc:'Código aberto: AiKit, kit de IA generativa para ASP.NET Core, e outros repositórios públicos no GitHub.',
body:r=>`<div class="wrap">
<h1 class="ptitle">Repositórios</h1>
<p class="pdesc">Código aberto e experimentos públicos.</p>
<div class="sec"><h2>Em destaque</h2>
<ul class="pubs">${pubItem(byId('aikit'),r)}</ul></div>
<div class="sec"><h2>No GitHub</h2>
<div class="repos" id="repos" data-user="${GH_USER}"><a class="repo" href="${GITHUB}"><b>github.com/${GH_USER}</b><p>Veja todos os repositórios públicos no meu perfil do GitHub.</p></a></div></div>
</div>`});

// ===================== CV =====================
page({path:'cv/',active:'cv',og:'og/cv.png',title:'Currículo | Júlio Caetité',
desc:'Experiência, formação, cursos e competências de Júlio Caetité, desenvolvedor Full Stack C#/.NET com IA generativa.',
body:r=>`<div class="wrap">
<h1 class="ptitle">CV</h1>
<p class="pdesc">Desenvolvedor Full Stack C#/.NET · IA Generativa · São Paulo</p>
<div class="actions noprint"><a class="btn" href="${r}cv/julio-caetite-cv.pdf" download>BAIXAR PDF</a></div>
<div class="sec"><h2>Resumo</h2><p>Desenvolvedor Full Stack C#/.NET com atuação de ponta a ponta: requisitos, documentação, planejamento, arquitetura, implementação, code review, testes, deploy e sustentação. Experiência em sistemas críticos de saúde pública, assinatura digital ICP-Brasil, integrações SOAP e REST, modernização de legados e segurança de aplicações. Em IA generativa, construo RAG, agentes, MCP e avaliação automatizada em .NET, com foco em LGPD, custo e confiabilidade.</p></div>
<div class="sec"><h2>Experiência</h2><ul class="tl">
<li><span class="per">fev/2025 – atual · São Paulo, híbrido</span><h3>Analista Desenvolvedor Pleno (C#/.NET)</h3><p class="org">Consultoria de tecnologia · sistemas de saúde pública</p><p>Atuação de ponta a ponta em sistemas de uma rede pública de saúde: levantamento e refinamento de requisitos, arquitetura, desenvolvimento, code review, testes e deploy em produção. Assinatura digital ICP-Brasil (PAdES), reconstrução de um sistema de vigilância com migração incremental, integrações SOAP e REST com sistemas nacionais (CNES, CFM), recuperação de legados WebForms, endurecimento de segurança, testes E2E com Playwright e CI/CD no GitLab.</p></li>
<li><span class="per">2025 – atual · Independente</span><h3>Projetos independentes</h3><p class="org">Freelance e open source</p><p>CRM de retenção de clientes para uma distribuidora industrial (Next.js, TypeScript, Prisma e PostgreSQL), do levantamento de requisitos à entrega do MVP. Criador do AiKit, kit open source de IA generativa para ASP.NET Core com RAG, agentes com aprovação humana, MCP, LGPD e evals no CI.</p></li>
<li><span class="per">nov/2023 – fev/2025</span><h3>Desenvolvedor Full Stack</h3><p class="org">Empresa multinacional de tecnologia</p><p>Numa plataforma de trilhas de aprendizado corporativo, participei do levantamento de requisitos, da arquitetura e da modelagem de dados (MER/DER e UML), desenvolvi APIs REST com JWT, roles, claims e OAuth2, fiz o upload seguro de arquivos e trabalhei com CI/CD em time Scrum, com Jira e code review.</p></li></ul></div>
<div class="sec"><h2>Formação</h2><ul class="tl">
<li><span class="per">2024 – 2026</span><h3>Segurança da Informação</h3><p class="org">Uninove</p></li>
<li><span class="per">2021 – 2023</span><h3>Análise e Desenvolvimento de Sistemas</h3><p class="org">UNIP</p></li></ul></div>
<div class="sec"><h2>Cursos e certificações</h2><ul>
<li>Desenvolvimento de Soluções em Nuvem Azure · SENAC</li>
<li>CCNA: Switching, Routing and Wireless Essentials · SENAC/Cisco</li>
<li>Desenvolvimento Back-End com Node.js · SENAC</li>
<li>Programação em PHP · SENAC</li></ul></div>
<div class="sec"><h2>Competências</h2>${stackHtml}</div>
</div>`});

// ===================== CONTATO =====================
page({path:'contato/',active:'contato',og:'og/home.png',title:'Contato | Júlio Caetité',
desc:'Vamos conversar sobre arquitetura .NET, IA generativa ou segurança de aplicações.',
body:r=>`<div class="wrap">
<h1 class="ptitle">Contato</h1>
<p class="lead" style="font-size:24px">Quer conversar sobre arquitetura .NET, IA generativa ou segurança de aplicações?</p>
<div class="ct">
<div>E-mail: <a href="mailto:${EMAIL}">${EMAIL}</a> <button class="btn o" id="cp" data-v="${EMAIL}" style="min-height:40px;padding:4px 14px;margin-left:8px">Copiar</button></div>
<div>LinkedIn: <a href="${LINKEDIN}">linkedin.com/in/julio-caetite-395601206</a></div>
<div>GitHub: <a href="${GITHUB}">github.com/${GH_USER}</a></div>
<div>Site: juliotitedev.com.br</div></div>
</div>`});

// sitemap
writeFileSync(join(ROOT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p=>`<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(ROOT,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`${pages.length} páginas geradas`);

// ===================== IMAGENS DE PRÉVIA (1200x627) E PDF =====================
if(process.argv.includes('--no-media'))process.exit(0);
const CHROME=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
if(!CHROME){console.log('Chrome/Edge não encontrado: imagens e PDF não gerados');process.exit(0)}
const TMP=join(tmpdir(),'portfolio-og');mkdirSync(TMP,{recursive:true});mkdirSync(join(ROOT,'og'),{recursive:true});
const OGCSS=`*{box-sizing:border-box}body{margin:0;width:1200px;height:627px;overflow:hidden;background:#1e2647 radial-gradient(#ffffff1c 1.4px,transparent 1.5px) 0 0/26px 26px;font-family:Roboto,sans-serif;color:#fff;position:relative}
.lab{font:700 20px Roboto;letter-spacing:.12em;color:#7aaaff;text-transform:uppercase}.ft{position:absolute;left:64px;bottom:44px;font:400 22px Roboto;color:#cfd5ee}.ft b{font-weight:700;color:#fff}
.bar{position:absolute;left:0;top:0;bottom:0;width:12px;background:#1a64d6}`;
// --so=nome1,nome2 gera só essas imagens (e o PDF, se incluir cv)
const SO=(process.argv.find(a=>a.startsWith('--so='))||'').slice(5).split(',').filter(Boolean);
const shot=(name,inner)=>{
 if(SO.length&&!SO.includes(name))return;
 const f=join(TMP,name+'.html');
 writeFileSync(f,`<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet"><style>${OGCSS}</style></head><body><div class="bar"></div>${inner}</body></html>`);
 execFileSync(CHROME,['--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--window-size=1200,627','--virtual-time-budget=5000',`--screenshot=${join(ROOT,'og',name+'.png')}`,pathToFileURL(f).href],{stdio:'ignore'});
};
const foot=`<div class="ft"><b>Júlio</b> Caetité · juliotitedev.com.br</div>`;
const textCard=(label,title,sub)=>`<div style="padding:70px 80px 0 64px"><div class="lab">${label}</div><div style="font:500 56px/1.15 Roboto;margin:22px 0 22px;max-width:1060px">${title}</div><div style="font:300 28px/1.4 Roboto;color:#cfd5ee;max-width:1000px">${sub}</div></div>${foot}`;
// escudo de partículas da abertura, com sorteio fixo: a imagem sai igual a cada geração
const escudo=(()=>{let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 const along=(p,u)=>{const d=p.slice(1).map((q,i)=>Math.hypot(q[0]-p[i][0],q[1]-p[i][1]));let t=u*d.reduce((a,b)=>a+b);for(let i=0;i<d.length;i++){if(t<=d[i]){const k=t/d[i];return[p[i][0]+(p[i+1][0]-p[i][0])*k,p[i][1]+(p[i+1][1]-p[i][1])*k]}t-=d[i]}return p.at(-1)};
 const S=[[-1.9,1.9],[0,2.25],[1.9,1.9],[1.9,.4],[1.6,-.6],[1,-1.5],[0,-2.3],[-1,-1.5],[-1.6,-.6],[-1.9,.4],[-1.9,1.9]],K=[[-.8,.05],[-.15,-.65],[1,.75]];
 return Array.from({length:1500},(_,i)=>{const ok=i%4===0,q=along(ok?K:S,rnd()),k=ok?1:1-rnd()*.12;return`<circle cx="${(250+(q[0]*k+(rnd()-.5)*.07)*108).toFixed(1)}" cy="${(262-(q[1]*k+(rnd()-.5)*.07)*108).toFixed(1)}" r="${(1.5+rnd()*1.3).toFixed(1)}" fill="${ok?'#5ef2b4':i%3?'#6ec6ee':'#8a6bf0'}"/>`}).join('')})();
shot('home',`<style>body{background:#0d1230}</style><svg viewBox="0 0 500 530" style="position:absolute;right:44px;top:48px;width:500px;height:530px">${escudo}</svg><div style="position:relative;padding:128px 0 0 64px;width:680px"><div style="font:300 84px/1 Roboto"><b style="font-weight:700">Júlio</b> Caetité</div><div style="font:500 27px/1.35 Roboto;color:#5ef2b4;margin:24px 0 30px">Desenvolvedor Full Stack C#/.NET<br>Arquitetura e IA generativa</div><div style="font:300 34px/1.3 Roboto;color:#cfd8ff;max-width:560px">Como uma ideia vira um sistema que roda na saúde pública</div></div>${foot}`);
shot('projetos',textCard('Portfólio','Estudos de caso em arquitetura .NET, IA generativa e saúde pública',`${P.length} projetos com problema, arquitetura, decisões, desafios e resultados`));
shot('habilidades',textCard('Habilidades','O que eu sei fazer, onde usei e o que o mercado pede','C#/.NET · IA generativa · dados · testes · segurança'));
shot('processo',textCard('Como eu trabalho','Do requisito ao deploy','Requisitos, documentação, modelagem, Jira, implementação, code review, testes, CI/CD e operação'));
shot('notas',textCard('Notas técnicas','IA aplicada, arquitetura .NET e problemas reais de produção',notes.map(n=>'· '+n.title).slice(0,2).join('<br>')));
shot('repositorios',textCard('Código aberto','AiKit e outros repositórios','Kit open source de IA generativa para ASP.NET Core: RAG, agentes, MCP, LGPD e evals no CI'));
shot('cv',textCard('Currículo','Desenvolvedor Full Stack C#/.NET com IA generativa','Experiência, formação, cursos e competências'));
P.forEach(p=>shot(p.id,`<div style="display:flex;height:540px;align-items:center;padding-left:64px;gap:24px"><div style="width:560px"><div class="lab">Estudo de caso</div><div style="font:500 ${p.title.length>80?38:44}px/1.2 Roboto;margin:18px 0 22px">${p.title}</div><div style="display:flex;flex-wrap:wrap;gap:10px">${[p.status,...p.tags.slice(0,3)].filter(Boolean).map((t,i)=>`<span style="font:700 15px/1 Roboto;padding:9px 12px;border-radius:3px;background:${i?'#34507f':'#2e7d32'}">${t}</span>`).join('')}</div></div><svg viewBox="0 0 600 270" style="width:580px">${ART[p.art]}</svg></div>${foot}`));
notes.forEach(n=>shot('nota-'+n.id,textCard('Nota técnica',n.title,n.desc)));
// PDF do currículo
if(!SO.length||SO.includes('cv'))execFileSync(CHROME,['--headless=new','--disable-gpu','--no-pdf-header-footer','--virtual-time-budget=5000',`--print-to-pdf=${join(ROOT,'cv','julio-caetite-cv.pdf')}`,pathToFileURL(join(ROOT,'cv','index.html')).href],{stdio:'ignore'});
rmSync(TMP,{recursive:true,force:true});
console.log('imagens de prévia e PDF gerados');
