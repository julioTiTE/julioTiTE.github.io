// Conteúdo do portfólio. Edite aqui e rode: node _build/build.mjs
export const SITE = 'https://juliotitedev.com.br/';
export const EMAIL = 'juliotitedev@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/julio-caetite-395601206';
export const GITHUB = 'https://github.com/julioTiTE';
export const GH_USER = 'julioTiTE';

// ---------- ilustrações (SVG sobre fundo navy) ----------
const C={b:'#6ec6ee',p:'#e467b3',y:'#f3c46b',g:'#7fe0a6',l:'#cfd5ee',r:'#ee6b6b',m:'#7c86b8'};
const box=(x,y,w,h,c,r=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#1e2647" stroke="${c}" stroke-width="7"/>`;
const ln=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="9" rx="4.5" fill="${c}"/>`;
const dot=(x,y,c,r=11)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const dash=(d,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round"/>`;
const shield=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M50 0 100 18v34c0 30-22 50-50 62C22 102 0 82 0 52V18Z" fill="#1e2647" stroke="${c}" stroke-width="${7/s}"/>`;
const check=(x,y,c)=>`<path d="M${x} ${y}l14 14 26-28" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
const bot=(x,y,c)=>`${box(x,y,70,56,c,12)}<path d="M${x+35} ${y}v-16" stroke="${c}" stroke-width="6"/>${dot(x+35,y-20,c,7)}${dot(x+23,y+28,c,7)}${dot(x+47,y+28,c,7)}`;
const net=(pts)=>pts.map((p,i)=>i?`<line x1="${pts[i-1][0]}" y1="${pts[i-1][1]}" x2="${p[0]}" y2="${p[1]}" stroke="${C.m}" stroke-width="4"/>`:'').join('')+pts.map((p,i)=>dot(p[0],p[1],[C.b,C.l,C.p,C.y][i%4],10)).join('');
export const ART={
aikit:`${box(40,70,150,110,C.b)}${ln(62,98,100,C.l)}${ln(62,120,70,C.m)}${ln(62,142,90,C.m)}${box(230,40,140,80,C.p)}${box(230,140,140,80,C.y)}${box(410,70,150,110,C.g)}${dot(268,80,C.p)}${ln(290,76,60,C.l)}${dot(268,180,C.y)}${ln(290,176,60,C.l)}${shield(445,88,.8,C.g)}${check(462,126,C.g)}${dash('M190 125H230M370 80h20v45h20M370 180h20v-55',C.b)}`,
docsia:`${[0,1,2].map(i=>`<path d="M${50+i*24} ${50+i*18}h90l30 30v120H${50+i*24}Z" fill="#1e2647" stroke="${[C.m,C.l,C.b][i]}" stroke-width="7"/>`).join('')}${ln(118,120,80,C.l)}${ln(118,142,60,C.m)}${ln(118,164,80,C.m)}${dash('M230 140h60',C.b)}<ellipse cx="350" cy="80" rx="55" ry="16" fill="#1e2647" stroke="${C.p}" stroke-width="7"/><path d="M295 80v110c0 9 25 16 55 16s55-7 55-16V80" fill="none" stroke="${C.p}" stroke-width="7"/>${dot(330,130,C.y,8)}${dot(365,150,C.b,8)}${dot(345,175,C.g,8)}${box(440,70,140,110,C.g)}${ln(460,98,100,C.l)}${ln(460,120,70,C.m)}<rect x="460" y="142" width="60" height="18" rx="5" fill="${C.y}"/>${dash('M405 125h35',C.b)}`,
reviewia:`${box(40,60,170,150,C.l)}${[0,1,2,3].map(i=>`${ln(60,86+i*30,i==2?110:130,i==2?C.r:i==0?C.p:C.m)}`).join('')}${bot(300,50,C.b)}${bot(300,150,C.p)}${bot(440,100,C.y)}${dash('M210 100h80M210 170h80',C.b)}${dash('M370 78h40v40h30M370 178h40v-40',C.m)}${shield(450,10,.4,C.g)}`,
escalas:`${box(36,50,240,170,C.l)}${[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>`<rect x="${56+c*42}" y="${78+r*34}" width="30" height="22" rx="4" fill="${(r*5+c)%3==0?C.b:(r+c)%4==0?C.p:'#2b3463'}"/>`).join('')).join('')}<path d="M330 120h120l50 50v40H330Z" fill="#1e2647" stroke="${C.r}" stroke-width="7"/><path d="M380 145h30M395 130v30" stroke="${C.r}" stroke-width="8"/>${dot(370,212,C.l,16)}${dot(470,212,C.l,16)}<path d="M450 120v-30h30l20 30" fill="none" stroke="${C.r}" stroke-width="6"/>${box(470,30,90,70,C.g,10)}${check(490,62,C.g)}${dash('M276 135h44',C.b)}`,
vigilancia:`${box(40,40,170,190,C.l)}${[0,1,2,3,4].map(i=>`${dot(66,72+i*34,i<3?C.g:C.m,9)}${ln(84,67+i*34,100,C.m)}`).join('')}${net([[290,70],[340,110],[300,160],[360,200],[420,150],[400,80]])}${box(450,90,120,90,C.y)}<path d="M480 160V125l20-15 20 15v35" fill="none" stroke="${C.y}" stroke-width="6"/>${dash('M210 135h70',C.b)}`,
laudo:`${box(40,40,200,200,C.l)}${ln(66,72,120,C.p)}${ln(66,98,140,C.m)}${ln(66,124,110,C.m)}<path d="M70 196c20-30 40 10 60-18s30 10 50 0" fill="none" stroke="${C.b}" stroke-width="6"/>${[0,1,2,3,4,5].map(i=>`${dot(300+i*48,90,i<4?C.g:'#2b3463',16)}${i<5?`<path d="M${316+i*48} 90h16" stroke="${C.m}" stroke-width="5"/>`:''}`).join('')}<rect x="300" y="140" width="110" height="80" rx="12" fill="#1e2647" stroke="${C.y}" stroke-width="7"/><path d="M330 140v-18a25 25 0 0 1 50 0v18" fill="none" stroke="${C.y}" stroke-width="7"/>${dot(355,178,C.y,9)}${box(440,140,120,80,C.p)}${ln(460,164,80,C.l)}${ln(460,186,50,C.m)}`,
metas:`<path d="M60 110l80-50 80 50Z" fill="#1e2647" stroke="${C.l}" stroke-width="7"/>${[0,1,2,3].map(i=>`<rect x="${80+i*38}" y="122" width="16" height="80" fill="${C.l}"/>`).join('')}<rect x="56" y="210" width="168" height="14" rx="4" fill="${C.m}"/>${box(270,40,300,190,C.b)}${[[60,C.m],[100,C.b],[70,C.p],[130,C.g],[110,C.y]].map((v,i)=>`<rect x="${300+i*50}" y="${200-v[0]}" width="32" height="${v[0]}" rx="5" fill="${v[1]}"/>`).join('')}<path d="M300 72h240" stroke="${C.r}" stroke-width="5" stroke-dasharray="12 8"/>`,
animais:`<ellipse cx="140" cy="70" rx="80" ry="22" fill="#1e2647" stroke="${C.l}" stroke-width="7"/><path d="M60 70v130c0 12 36 22 80 22s80-10 80-22V70M60 135c0 12 36 22 80 22s80-10 80-22" fill="none" stroke="${C.l}" stroke-width="7"/><path d="M260 135h80" stroke="${C.b}" stroke-width="7"/><path d="M325 118l20 17-20 17" fill="none" stroke="${C.b}" stroke-width="7"/>${box(370,50,190,170,C.g)}<circle cx="430" cy="125" r="26" fill="none" stroke="${C.y}" stroke-width="8"/><path d="M456 125h70v26M500 125v20" fill="none" stroke="${C.y}" stroke-width="8"/>${ln(400,180,130,C.m)}`,
diagnostico:`${box(36,60,160,150,C.l)}${ln(56,90,110,C.m)}${ln(56,115,80,C.m)}<rect x="56" y="140" width="120" height="44" rx="8" fill="${C.r}"/>${ln(70,158,90,'#1e2647')}<circle cx="320" cy="130" r="62" fill="none" stroke="${C.l}" stroke-width="9"/><path d="M364 174l54 54" stroke="${C.y}" stroke-width="16" stroke-linecap="round"/>${net([[290,110],[320,150],[350,115],[322,95]])}${box(440,50,130,80,C.g,12)}${check(470,82,C.g)}${dash('M196 135h60',C.r)}${dash('M382 100h58',C.g)}`,
crm:`${box(40,40,230,190,C.l)}${[0,1,2].map(i=>`${dot(70,82+i*52,[C.g,C.y,C.r][i],14)}${ln(96,72+i*52,120,C.l)}${ln(96,92+i*52,80,C.m)}`).join('')}${box(310,40,260,190,C.b)}<polyline points="340,190 390,160 440,175 490,110 540,90" fill="none" stroke="${C.y}" stroke-width="7"/>${[[340,190],[390,160],[440,175],[490,110],[540,90]].map(p=>dot(p[0],p[1],C.y,8)).join('')}${box(430,190,120,60,C.p,10)}${ln(450,212,80,C.l)}`,
trilhas:`${net([[70,200],[130,150],[110,90],[190,70],[230,140]])}<path d="M260 120l60-30 60 30-60 30Z" fill="#1e2647" stroke="${C.b}" stroke-width="7"/><path d="M290 135v30c20 14 40 14 60 0v-30" fill="none" stroke="${C.b}" stroke-width="7"/>${box(410,60,160,160,C.l)}${[0,1,2,3].map(i=>`<rect x="430" y="${84+i*32}" width="22" height="22" rx="5" fill="none" stroke="${i==2?C.y:C.g}" stroke-width="5"/>${ln(466,90+i*32,80,C.m)}`).join('')}${dash('M230 140l30-12M380 120h30',C.b)}`
};

// ---------- telas reais (dados fictícios) ----------
export const SHOTS=[
['aikit-agente.webp','Agente do AiKit com uma proposta de agendamento e os botões Aprovar e Recusar','A IA propõe, a pessoa aprova','O agente preparou o agendamento, mas nada muda até alguém clicar em Aprovar. A proposta vale 10 minutos e só uma vez.'],
['aikit-grafo.webp','Tela do grafo listando telas, regras e mensagens de erro que dependem da coluna ficha.data_nascimento','O que quebra se eu mudar esta coluna?','O grafo sai do SQL, do C# e das telas. Aqui, 14 itens dependem de uma única coluna.'],
['aikit-swagger.webp','Swagger do AiKit 0.22.0 com o contrato OpenAPI 3.1','Contrato gerado do código','OpenAPI 3.1 com erros padronizados. O CI acusa quando o contrato muda.']
];

// ---------- habilidades: [nome, detalhe, nível, projetos, nº de referências de mercado (de 10) que citam] ----------
// Níveis: P = produção · J = projeto próprio · L = laboratório (roda em teste local ou no CI, sem operação real)
export const REFS=10;
export const SKILLS=[
['Back-end e dados',[
['C# e .NET','ASP.NET Core, Blazor, EF Core, Clean Architecture','P',['escalas-urgencia','vigilancia-acidentes','laudos-credenciados'],5],
['Bancos relacionais','PostgreSQL, SQL Server e Oracle: modelagem, migração e procedures','P',['vigilancia-acidentes','legado-cadastro-animais','metas-producao'],6],
['Mensageria','RabbitMQ e SQS com repetição, fila de erros e worker separado','L',['aikit'],4]]],
['IA generativa',[
['Agentes e tool calling','roteador semântico, aprovação humana e proteção contra injeção de prompt','J',['aikit'],4],
['Avaliação de LLMs','evals com modelo real no CI e nota mínima para aprovar','J',['aikit'],4],
['RAG e busca semântica','busca híbrida, pgvector, GraphRAG e citação da fonte','J',['aikit'],3],
['MCP','servidor em C# e cliente em Python, com chave por sistema','J',['aikit'],3],
['Python e LangGraph','agente que usa o AiKit por MCP; acertou os mesmos 47 casos da versão em C#','J',['aikit'],3]]],
['Qualidade e operação',[
['Testes automatizados','xUnit, integração com banco real e E2E com Playwright','P',['escalas-urgencia','aikit'],6],
['CI/CD','GitLab CI e GitHub Actions, com release por tag','P',['escalas-urgencia','laudos-credenciados','aikit'],5],
['Observabilidade','OpenTelemetry, Grafana, Jaeger e LangFuse, sem dado pessoal','J',['aikit'],5],
['Containers','Docker e Compose, imagem testada no CI','J',['aikit'],5],
['Kubernetes','Helm e cluster kind no CI, com duas réplicas','L',['aikit'],4],
['Nuvem e infraestrutura como código','Terraform para AWS (SQS, SNS, IAM), validado no LocalStack','L',['aikit'],7]]],
['Além do que o mercado pede',[
['Assinatura digital ICP-Brasil','PAdES válido no ITI e no Adobe','P',['escalas-urgencia'],0],
['Segurança de aplicações e LGPD','sessão, RBAC, 2FA, auditoria e mascaramento antes do modelo','P',['escalas-urgencia','vigilancia-acidentes','aikit'],0],
['Integrações em saúde','SOAP e REST com CNES, CFM e cadastro de cidadãos','P',['vigilancia-acidentes','laudos-credenciados','metas-producao'],0],
['Legado e causa raiz','Strangler Fig, recuperação de WebForms e diagnóstico com prova','P',['diagnostico-legado','legado-cadastro-animais','vigilancia-acidentes'],0],
['Produto direto com cliente','requisitos, regras de negócio e entrega de MVP em Next.js','J',['crm-retencao'],0]]]
];
export const SHORT={'aikit':'AiKit','escalas-urgencia':'Escalas de urgência','vigilancia-acidentes':'Vigilância de acidentes','laudos-credenciados':'Laudos','metas-producao':'Metas de produção','legado-cadastro-animais':'Cadastro de animais','diagnostico-legado':'Diagnóstico de legado','crm-retencao':'CRM de retenção'};
// lacuna que apareceu nas referências de mercado -> entrega
export const TRILHA=[
['2026-12-15','Kubernetes, Redis e filas','Helm e kind no CI, Redis entre réplicas e indexação com RabbitMQ','v0.13 e v0.14'],
['2026-12-16','Infraestrutura como código','Terraform com SQS e fluxos de agente com checkpoint','v0.15 e v0.16'],
['2026-12-22','GraphRAG e segurança de IA','grafo de impacto e defesa contra injeção de prompt','v0.17 e v0.18'],
['2026-12-24','LLMOps e gRPC','LangFuse, alerta quando a nota cai e contrato .proto','v0.19 e v0.20'],
['2026-12-29','Contrato de API','OpenAPI 3.1 gerado das rotas e erros padronizados','v0.22']
];
export const ESTUDO=['Azure','Azure API Management','Power Platform','Fine-tuning (LoRA)'];

// ---------- projetos ----------
export const CATS=['IA Generativa e Segurança de LLMs','Sistemas Críticos de Saúde Pública','Modernização de Legado e Diagnóstico','Produtos e Plataformas'];
export const CAT_ABBR=['IA · OSS','SAÚDE','LEGADO','PRODUTO'];
export const CAT_COLOR=['#1a64d6','#0f7b6c','#b4580f','#6b4bc4'];

export const P=[
{id:'aikit',cat:0,art:'aikit',title:'AiKit: kit open source de IA generativa para sistemas ASP.NET Core',status:'EM ANDAMENTO · v0.22.0',tags:['LLM AGENTS','RAG','AI GOVERNANCE','OBSERVABILITY','LLM EVALS'],
desc:'Kit em .NET 10 que leva assistente com RAG, ferramentas, revisor de formulário, agentes com aprovação humana, servidor MCP e avaliação a qualquer sistema ASP.NET Core, com LGPD, auditoria e observabilidade resolvidas uma vez só.',
det:[['Papel','Criador: direção técnica e prioridades de cada fase, revisão e merge dos PRs, releases, testes manuais, avaliações e experimentos de busca'],['Contexto','Projeto pessoal e open source; ainda não está integrado a nenhum sistema'],['Período','nov/2026 – atual'],['Stack','.NET 10, ASP.NET Core, Microsoft.Extensions.AI, Ollama (qwen2.5, bge-m3), PostgreSQL/pgvector (HNSW), SDK do MCP em C#, OpenTelemetry, Jaeger, Prometheus, Grafana, LangFuse, gRPC, Redis, RabbitMQ, Amazon SQS, Neo4j, Whisper, Kubernetes, Helm, Terraform, GitHub Actions, xUnit']],
over:'Cada sistema que quisesse IA teria de repetir provedor de modelo, mascaramento de dados pessoais (CPF, CNS etc.), auditoria e controle de custo, e cada um ficaria de um jeito. A ideia é que o kit concentre a parte difícil e cada sistema escreva só a funcionalidade de negócio. Ele reúne um assistente com RAG híbrido, um revisor de formulário em que a IA extrai e o código decide, e agentes que consultam sozinhos mas só alteram dados com aprovação humana, tudo rodando com modelos locais. Toda mudança que afeta a qualidade passa por avaliação com modelo real no CI, e a telemetria mostra para onde vai cada segundo sem registrar dado pessoal.',
flow:[['Código do sistema','referência NuGet no próprio processo, ou HTTP para legados e outras linguagens'],['Execução de ferramentas','ferramentas expostas só leem dados'],['OpenTelemetry','traces e métricas sem conteúdo'],['Auditoria','quem, funcionalidade, modelo, tokens, latência e hash do prompt; nunca o texto'],['Governança LGPD','mascara antes de enviar e restaura depois, inclusive em streaming'],['Provedor do modelo','Ollama local ou compatível com OpenAI']],
mods:[['AiKit.Core','provedores, LGPD, auditoria e telemetria'],['AiKit.Rag','fatiador por seções, busca híbrida (BM25 + vetor combinados por RRF), sincronização incremental, stores em arquivo ou pgvector'],['AiKit.Extract','schema → a IA extrai com evidência → validação e ancoragem no texto → um Decider em C# decide'],['AiKit.AspNetCore','widget do assistente com streaming (SSE) e cache semântico, ferramentas de leitura, revisor de formulário e revisão em segundo plano'],['AiKit.Agents','roteador semântico, AgentRunner, propostas de uso único com prazo, aprovação humana e proteções contra proposta falsa'],['AiKit.Mcp','as mesmas ferramentas expostas por MCP, com chave por cliente'],['AiKit.Studio','painel embutido com telemetria, ferramentas, agentes, revisor e avaliações'],['AiKit.Observability','OpenTelemetry com exportação OTLP, opcional e desligado por padrão'],['AiKit.Graph','GraphRAG: grafo extraído do SQL, do C# (Roslyn) e das telas, que responde "o que quebra se eu mudar isto?"; Neo4j opcional'],['AiKit.Rag.Whisper','áudio e vídeo como fonte, com transcrição local e citação do minuto'],['AiKit.RabbitMQ e AiKit.Sqs','indexação em fila com worker separado, repetição e fila de erros'],['AiKit.Agents.Framework','fluxos duráveis com checkpoint e retomada depois de reiniciar'],['AiKit.Grpc e AiKit.OpenApi','contratos para outros sistemas: .proto e OpenAPI 3.1 gerado das rotas']],
shots:SHOTS,
flow2:{t:'Fluxo de um pedido ao agente',s:[['Navegador','pedido em linguagem natural'],['Roteador semântico','escolhe o agente por embeddings'],['Modelo','decide entre consultar ou propor uma ação'],['Consulta ou proposta','consulta executa na hora; ação vira proposta de uso único, por usuário, com prazo de 10 minutos'],['Aprovação humana','o operador aprova no botão'],['Execução','com os argumentos exatos da proposta']]},
flow3:{t:'Telemetria sem dado pessoal',s:[['Sistema','exporta via OTLP'],['OpenTelemetry Collector','filtro LGPD apaga conteúdo gen_ai.* e query strings'],['Jaeger e Prometheus','traces e métricas'],['Grafana','painéis']]},
dec:[['Kit reutilizável','Em vez de reimplementar IA dentro de cada sistema, com cada um resolvendo LGPD, auditoria e custo de um jeito.'],['"A IA extrai, o código decide"','No revisor, a IA só extrai valores com evidência e a comparação é feita em C#. Ganha previsibilidade; o custo é um schema por formulário.'],['Ações viram propostas com aprovação humana','Uso único, por usuário e com prazo. Ganha segurança; a pessoa precisa clicar.'],['Travas no código, não no prompt','Dados obrigatórios precisam ter sido ditos, datas precisam ser futuras, o sistema valida os valores e o calendário dos próximos 7 dias é calculado pelo código. Motivo: nos testes, uma versão nova do prompt piorou o acerto de 82% para 68%, e a decisão foi não ajustar mais o prompt às cegas.'],['Busca híbrida em vez de só vetor','Termos exatos se perdiam na busca só vetorial.'],['bge-m3 no lugar do nomic-embed-text','O acerto subiu de 53% para 76%.'],['Modelo local para dado de paciente','Privacidade em primeiro lugar, ao custo de latência alta em CPU.'],['Limitação documentada','Dados ditos antes na conversa contam como "ditos". A proposta mostra o valor na tela e o operador recusa se estiver errado.']],
prob:[['Assistente com 24% de acerto no cenário de teste','Separei "buscou o trecho certo" de "respondeu certo". Depois vieram modelo 7b, embedding bge-m3, fatiador por seções, PDF limpo, busca híbrida e uma segunda tentativa automática quando o modelo recusa tendo o trecho certo.'],['Agente inventou a unidade e uma data de 2023','Travas de dado "dito", data futura, argumentos obrigatórios, validação e calendário calculado pelo código. O erro de "sexta-feira" que o eval achou foi resolvido pelo calendário.'],['Proposta falsa','O modelo escrevia "Aguardando aprovação" sem chamar a ação. Resolvi com proteções no código e casos fixos no eval. No caminho, o eval mostrou que o detector acusava as próprias frases honestas, e isso virou teste.'],['Brecha de LGPD na telemetria','O ponto do pipeline com OpenTelemetry via o texto antes do mascaramento. O conteúdo foi desligado explicitamente, com teste, e o coletor apaga esses campos por precaução.'],['Studio 3D com tela preta','Em máquina sem GPU, o painel cai sozinho para um modo 2D de reserva.']],
sec:['Mascaramento de CPF (com dígito), CNS, e-mail, telefone, CEP e nomes conhecidos antes do modelo, com políticas Mask, RouteToLocal e Block','Logs e telemetria nunca registram perguntas, argumentos ou usuário, com teste usando nome e CPF falsos','Ferramentas só de leitura; alterar dados exige proposta aprovada','Segredos só em variáveis de ambiente ou user-secrets; portas do coletor só em 127.0.0.1','Gateway com chave por sistema e MCP com chave por cliente','Cadeia de suprimentos: CodeQL, auditoria NuGet que quebra o build em vulnerabilidade alta ou crítica, Dependabot, procedência atestada nos pacotes e SECURITY.md'],
tests:'Na v0.22.0, 385 testes xUnit passam sem Docker; outros 20 só rodam com serviços reais (PostgreSQL, Redis, RabbitMQ, SQS e Neo4j). No CI, as avaliações rodam com modelo real: revisor com precisão de 93%, recall de 100% e F1 de 96% em 17 casos; ferramentas e agentes com 20 de 20 casos; ataques de injeção de prompt com 7 de 7. São conjuntos pequenos, com casos fictícios. Um teste de observabilidade de ponta a ponta sobe a pilha, roda o exemplo e confere métricas, traces e painel. As releases saem por tag: o pipeline testa, empacota, atesta a procedência e publica no GitHub Packages.',
nums:[['24% → 88%','acerto do assistente no cenário de teste (34 perguntas)'],['31/31','buscas com o trecho certo'],['100%','respostas com citação de fonte'],['96%','F1 do revisor de formulário'],['94% → 100%','acerto dos agentes com as proteções'],['80 s de 101 s','tempo na inferência em CPU: o gargalo é o modelo, não o código']],
numsNote:'Medido com modelos locais em CPU, num cenário de teste com documentos públicos de vigilância em saúde. O kit ainda não está integrado a nenhum sistema.',
repo:'https://github.com/julioTiTE/aikit',
ai:'Desenvolvido em pair programming com IA (Claude), que escreveu a maior parte do código e da documentação. A direção, a revisão, a validação, as releases e as decisões tomadas com base nos números foram minhas.'},

{id:'escalas-urgencia',cat:1,art:'escalas',title:'Escalas oficiais de plantão com assinatura digital ICP-Brasil para um serviço de urgência',status:'EM PRODUÇÃO',tags:['BLAZOR SERVER','DIGITAL SIGNATURE (PADES)','APPSEC','E2E TESTING','POSTGRESQL'],
desc:'Sistema de saúde pública para montar e publicar as escalas mensais de médicos, enfermeiros e condutores e controlar a frota de ambulâncias, com escalas oficiais assinadas no padrão ICP-Brasil e validáveis no ITI.',
det:[['Papel','Desenvolvedor .NET: desenvolvimento, segurança, testes e sustentação'],['Contexto','Sistema de uma rede pública de saúde'],['Período','2026 – atual'],['Stack','C#, ASP.NET Core, Blazor Server (.NET 10), EF Core, PostgreSQL, QuestPDF, Serilog, Hangfire, xUnit, Playwright, GitLab CI, IIS']],
over:'A escala publicada é um documento oficial e precisa de assinatura com validade jurídica. Antes, o fluxo era imprimir, assinar à mão e digitalizar. Integrei a assinatura digital ICP-Brasil em nuvem (PAdES), com documentos válidos no validador do ITI e no Adobe, migrei a autenticação para cookies HttpOnly, conduzi o endurecimento de segurança da aplicação, construí a suíte de testes de integração e E2E e atuei na estabilidade dos ambientes de homologação e produção.',
flow:[['Navegador','circuito SignalR do Blazor Server'],['IIS','pools separados por ambiente (homologação e produção)'],['Middlewares','cookie/Bearer · claims carregadas do banco a cada requisição · sessão única'],['Serviços de aplicação','regras de escala, frota, relatórios e assinatura'],['EF Core → PostgreSQL','repositórios com IDbContextFactory']],
flow2:{t:'Fluxo da assinatura digital',s:[['OAuth com a certificadora','escopo de sessão de assinatura'],['Identidade do titular','PDF gerado com rodapé do signatário'],['PAdES start → apply → finish','anotação visível e clicável no Adobe'],['PDF assinado armazenado','com QR Code de validação'],['Validador do ITI','baixa o PDF por link com código secreto, rate limit e CORS restrito']]},
dec:[['JWT em sessionStorage → cookie HttpOnly','Acabou com o redirecionamento para o login a cada F5, porque o servidor passou a ver a sessão. Custou reescrever o login, os componentes e os testes E2E.'],['CAdES só do hash → PAdES nativo','O ITI aceitava o primeiro formato, mas o Adobe não. O PAdES vale nos dois. O custo é enviar o PDF inteiro à certificadora, o que foi tratado como decisão de compliance.'],['Rodapé próprio e área clicável','A identidade visual institucional foi mantida sem perder o clique na assinatura dentro do Adobe.'],['Validação por "colar URL" recusada','Ela exigiria servir o PDF sem o código secreto, o que abre risco de acesso indevido (IDOR). Ficaram só o QR e o upload.'],['E2E no mesmo projeto, separado por Trait','Evitou uma segunda solution e um segundo pipeline. Os caminhos de bloqueio ficaram em testes de integração, que são mais estáveis.']],
prob:[['Loop de redirecionamento após renovação de chaves','A renovação periódica das chaves do Data Protection falhava porque o pool do IIS não carregava o perfil do usuário. Corrigi o ambiente afetado e apliquei a correção de forma preventiva nos demais.'],['Assinatura aceita pelo ITI e rejeitada pelo Adobe','Resolvido com a migração para PAdES, a correção do parser (a API devolvia um objeto, não um array) e o escopo OAuth certo.'],['Suíte E2E degradando','Os circuitos Blazor retidos esgotavam o pool de conexões do PostgreSQL. Reduzir o tempo de retenção resolveu.']],
sec:['Cookies HttpOnly, Secure e SameSite, sem token acessível por JavaScript','Tokens de definição e redefinição de senha opacos, guardados como hash, de uso único e com validade','Nenhum token em URL ou em log','Segredos fora do repositório, com arquivo de modelo e rotação','Endpoints internos com restrição de origem e comparação de token em tempo constante','Revisão das superfícies expostas: documentação da API, painéis administrativos e páginas de erro'],
tests:'57 testes E2E com Playwright cobrem escalas, cronograma de plantões, gestão de frotas e relatórios. Os testes de integração rodam em xUnit contra PostgreSQL real, com cenários de sessão única, política e reuso de senha e bloqueio de publicação. Com o ambiente configurado, 1.299 de 1.315 testes passavam; as falhas restantes eram de testes desatualizados. Também fiz o teste funcional de uma demanda de ajuste de escala: 28 cenários, 12 achados e 11 de 11 aprovados no reteste.',
nums:[['~5 s → <200 ms','tempo de login'],['~1,4 s → desprezível','heartbeat de sessão'],['ITI + Adobe','PDF assinado válido nos dois'],['0 papel','escala oficial sem imprimir e digitalizar']],
ai:'Usei IA (Claude) como assistente para diagnóstico, código, testes e documentação.'},

{id:'vigilancia-acidentes',cat:1,art:'vigilancia',title:'Reconstrução de um sistema de notificação compulsória de acidentes',status:'EM ANDAMENTO',tags:['LEGACY MODERNIZATION','STRANGLER FIG','RBAC','SOAP INTEGRATION','POSTGRESQL'],
desc:'Reconstrução em ASP.NET Core e PostgreSQL de um sistema de notificação compulsória de acidentes, que antes rodava em .NET Framework, MVC 5 e SQL Server.',
det:[['Papel','Desenvolvedor: decisões de rumo, investigação do legado, implementação e validação'],['Contexto','Sistema de vigilância em saúde de uma rede pública'],['Período','2026 – atual'],['Stack','C#, ASP.NET Core MVC, EF Core + Npgsql, PostgreSQL, LDAP/AD, QuestPDF, ClosedXML, Chart.js']],
over:'A notificação de acidentes (quedas, trânsito, transporte) é obrigatória e alimenta a vigilância em saúde. O sistema legado tinha tecnologia defasada, práticas de segurança desatualizadas, uma base com muito dado inconsistente e um gerador de exportação que nunca foi encontrado em forma utilizável. Optei por um projeto novo com migração incremental (Strangler Fig): reconstruí a Ficha de Notificação com a árvore completa de morbidade, migrei os catálogos oficiais preservando os identificadores originais e introduzi autenticação híbrida, RBAC, auditoria, relatórios e a integração SOAP com o cadastro de cidadãos.',
flow:[['Camada Web','controllers MVC, views Razor, filtro de permissão'],['Camada Application','interfaces (LDAP, auditoria, e-mail, cadastro de cidadãos) e modelos'],['Camada Infrastructure','DbContext, migrations, seeds, serviços e relatórios PDF'],['Camada Domain','entidades e enums'],['PostgreSQL','novo banco; o SQL Server legado serviu de origem']],
flow2:{t:'Fluxo da integração com o cadastro de cidadãos',s:[['Busca do cidadão','por CNS ou por nome, mãe, nascimento e CPF'],['Envelope SOAP','montado à mão, com header de autenticação'],['Resposta multipart/related','extraída e parseada'],['Mapeamento de códigos','sexo, raça e município (IBGE) normalizados'],['Ficha preenchida','menos digitação e menos erro']]},
dec:[['Projeto novo em vez de refatorar','Código limpo com Strangler Fig, inspirado em outro sistema que já estava em produção. O custo é reimplementar tudo.'],['Catálogos com IDs originais','A migração para PostgreSQL preservou os identificadores para não quebrar exportações futuras.'],['Login híbrido','LDAP para quem tem conta de rede e e-mail com senha (PBKDF2) para quem não tem, com aprovação pelo gestor da unidade.'],['RBAC papel × tela × ação','Substituiu 81 "aplicações" que misturavam páginas e permissões. Trade-off: as permissões viram claims no login, então uma mudança só vale no próximo acesso.'],['Seeds em SQL com ON CONFLICT','O HasData gerava diffs quebrados e violações de chave estrangeira.'],['Não inventar a exportação oficial','Sem um layout oficial de referência, o risco de gerar um arquivo inválido era alto. A exportação ficou pausada, com uma alternativa analítica proposta.']],
prob:[['Gerador do arquivo de exportação inexistente','Investiguei procedure (3.600+ linhas), controller e views do legado e concluí que nada gerava o arquivo. Isso evitou construir em cima de uma suposição.'],['Seed com violação de FK','Migration revertida, tabelas limpas e troca para SQL bruto ordenado.'],['JavaScript voltando como HTML','Um 302 para o login. Diagnóstico com fetch mostrando status, redirect e content-type: a causa era o nome do arquivo.'],['Códigos divergentes no cadastro de cidadãos','Resolvido com base no manual do serviço.'],['DateTime UTC no Npgsql','Datas gravadas em UTC e comportamento de timestamp ajustado.']],
sec:['Senha de rede validada no LDAP, nunca guardada','Senha local com hash PBKDF2 e política forte','Tokens com validade (48 h no primeiro acesso, 2 h na redefinição) e resposta genérica contra enumeração de e-mails','Cookie HttpOnly, SameSite e AntiForgery em todos os POSTs','Escopo de dados por unidade e papel administrativo protegido','Trilha de auditoria com usuário, IP, ação e entidade'],
tests:'A validação foi manual em cada fluxo, com contagens conferidas por SQL depois de cada migração e usuários fictícios para testar login e aprovação.',
nums:[['1.164','unidades de saúde importadas'],['236 nós','árvore de morbidade completa'],['6','relatórios com Excel e PDF'],['5 etapas','na nova Ficha de Notificação']],
ai:'Boa parte do desenho e do código foi proposta em sessões guiadas com IA (Claude). As decisões, a adaptação, a implementação e a validação foram minhas.'},

{id:'laudos-credenciados',cat:1,art:'laudo',title:'Plataforma de laudos de deficiência emitidos por profissionais credenciados',status:'EM ANDAMENTO',tags:['.NET 9','CLEAN ARCHITECTURE','STATE MACHINE','2FA','VUE 3'],
desc:'Plataforma para profissionais de saúde credenciados emitirem laudos de deficiência permanente, com cadastro em etapas que valida conselho, certificado digital e vínculo com a unidade antes de liberar o acesso.',
det:[['Papel','Desenvolvedor no time: adaptação do modelo ao PostgreSQL, configuração da API e etapa de definição de senha'],['Contexto','Sistema de uma rede pública de saúde'],['Período','2025 – atual'],['Stack','ASP.NET Core 9, EF Core, PostgreSQL, JWT, BCrypt, LDAP, Vue 3, TypeScript, PrimeVue, GitLab CI']],
over:'Só pode emitir laudo quem tem conselho, certificado digital e vínculo CNES validados. O cadastro funciona como uma máquina de estados com validade de 48 horas e integrações com CFM, LDAP corporativo, CNES, SMS e e-mail. Minha parte foi adaptar o modelo de dados ao PostgreSQL, configurar a API e o Swagger e implementar a etapa de definição de senha.',
flow:[['SPA Vue 3','HTTPS e JSON'],['API','controllers, middleware JWT, CORS'],['Application','serviços, DTOs e validadores'],['Domain ← Infrastructure','repositórios e AppDbContext'],['PostgreSQL','17 entidades, soft delete, JSONB no cadastro temporário']],
flow2:{t:'Cadastro em etapas (máquina de estados)',s:[['Conselho',''],['CFM','validação de CRM e UF via SOAP'],['Certificado digital',''],['CNES','vínculo com a unidade'],['Códigos por e-mail e SMS','2FA'],['Senha','minha implementação'],['Usuário e profissional criados','']]},
dec:[['Estado do cadastro em JSONB','Flexibilidade por etapa em troca de menos tipagem.'],['JWT de 15 minutos','Vida curta para reduzir a janela de um token vazado.'],['SQL Server → PostgreSQL','Migrations de ajuste de identity e nomes para o novo banco.']],
prob:[['Identity no PostgreSQL','Duas migrations de correção para ajustar identity e convenção de nomes.']],
sec:['Minha parte: senha com BCrypt (work factor 12), política de força (8+ caracteres, maiúscula, minúscula e especial) e bloqueio de reuso das últimas 10 senhas','Do sistema: 2FA por e-mail e SMS, tokens com expiração e marcação de uso, validação de CPF, logs de acesso e auditoria e termo de aceite versionado']},

{id:'metas-producao',cat:1,art:'metas',title:'Acompanhamento de metas de produção das unidades de saúde',status:'EM PRODUÇÃO',tags:['ASP.NET CORE','RAZOR PAGES','SYSTEMS INTEGRATION','IIS'],
desc:'Sistema que informatiza o registro e o acompanhamento das justificativas quando uma unidade de saúde não atinge a meta de produção, seguindo a hierarquia da rede.',
det:[['Papel','Desenvolvedor front-end num time de 3, com integração e sustentação em produção'],['Contexto','Sistema de uma rede pública de saúde'],['Período','2025 – atual'],['Stack','ASP.NET Core Razor Pages, PostgreSQL, Oracle, Bootstrap 5, jQuery, IIS']],
over:'O sistema substitui um processo manual e organiza o acesso pela hierarquia da rede: nível central, regional e local. Além das telas e da UX, integrei o CNES com fallback para uma base secundária, implementei o controle de acesso hierárquico e um serviço em background que gera os indicadores mensais, e resolvi problemas de produção no servidor e no firewall de aplicação.',
flow:[['Navegador',''],['Firewall de aplicação (WAF)',''],['IIS','monolito ASP.NET Core com Razor Pages e handlers AJAX'],['PostgreSQL','base principal'],['CNES com fallback','se o serviço falha, consulta uma base secundária (Oracle)']],
dec:[['CNES com fallback','A integração continua funcionando quando o serviço externo fica indisponível.'],['.env fora da pasta de deploy','Separa homologação e produção e sobrevive a cada novo deploy.'],['Modais próprios no lugar de alert()','Experiência consistente e dentro da identidade visual.']],
prob:[['502 intermitentes no IIS','A reciclagem do Application Pool perdia as chaves do Data Protection. Persistir as chaves resolveu.'],['Requisições bloqueadas em produção','Troubleshooting de SSL e das regras do WAF até liberar o fluxo.'],['Razor compilando CSS como C#','Regras com @ dentro do .cshtml; escapei como @@.']],
sec:['Termo de uso com referência à LGPD e aceite obrigatório','Validação no cliente e no servidor','Controle de acesso hierárquico e dashboard por perfil','Chaves do Data Protection persistidas']},

{id:'legado-cadastro-animais',cat:2,art:'animais',title:'Internalização de um sistema legado de cadastro de animais',status:'CONCLUÍDO',tags:['ASP.NET WEBFORMS','LEGACY MODERNIZATION','AUTHENTICATION','SQL SERVER'],
desc:'Trazer um sistema legado em WebForms para a infraestrutura própria e reduzir a dependência do componente de login de um fornecedor externo, sem reescrever o sistema.',
det:[['Papel','Desenvolvedor: recuperação do legado e migração da autenticação'],['Contexto','Sistema de vigilância em saúde de uma rede pública'],['Período','2025'],['Stack','C#, .NET Framework 4.8, ASP.NET WebForms, ADO.NET, SQL Server, Quartz.NET, ReportViewer']],
over:'O sistema cuida do registro de animais e proprietários, vacinação, esterilização, carteirinha e estabelecimentos parceiros. Recuperei a operação recriando mais de 22 stored procedures e migrei a autenticação do serviço externo para o sistema interno, devolvendo o sistema ao ar sem reescrevê-lo.',
flow:[['Apresentação','intranet, portal externo e web services'],['Business','regras de negócio'],['Dao / Repository','ADO.NET'],['SQL Server',''],['Batch','Windows Service com Quartz.NET para jobs agendados']],
dec:[['Recuperar em vez de reescrever','Devolver a operação rápido, mantendo a arquitetura em camadas que já existia.'],['Login interno com FormsAuthentication','Fim da dependência do componente de login do fornecedor, com a unidade do usuário carregada na sessão.']],
sec:['Consultas SQL parametrizadas no login','Sessão limpa ao abrir a tela de login','Proteção contra open redirect no returnUrl','Senha removida do resultado antes de ir para a sessão']},

{id:'diagnostico-legado',cat:2,art:'diagnostico',title:'Diagnóstico de causa raiz em um sistema legado de cadastro de cidadãos',status:'CONCLUÍDO',tags:['TROUBLESHOOTING','ROOT CAUSE ANALYSIS','SOAP INTEGRATION','SQL SERVER'],
desc:'Dois problemas bloqueavam a validação de um sistema legado de cadastro de cidadãos: o cadastro não salvava e a importação de dados de um serviço externo devolvia erro 500.',
det:[['Papel','Diagnóstico, correção e validação'],['Contexto','Sistema legado de uma rede pública de saúde'],['Período','2025'],['Stack','ASP.NET MVC 5, Entity Framework 6, SQL Server, WCF/SOAP, IIS']],
over:'O sistema estava sendo apresentado a um grupo de trabalho para validação. O erro aparente dizia "senha atual não confere", mas não tinha nada a ver com senha. Desci camada por camada até a exceção real e só considerei o problema resolvido com uma prova independente.',
flow:[['Reproduzir localmente','inspeção das requisições no navegador'],['Encontrar a mensagem no código','uma constante usada como erro genérico em todos os catch'],['Capturar a exceção real','o SQL Server não achava uma procedure'],['Consultar o catálogo do banco','a procedure existia, mas em outro schema'],['Corrigir e provar','cadastro salvando e teste independente da integração']],
dec:[['Reverter a mudança no dropdown','Ela piorou a tela: era sintoma, não causa.'],['Procedure no schema esperado pelo trigger','Entre desativar a auditoria, criar uma procedure vazia ou qualificar o trigger, escolhi a opção que mantinha a auditoria e resolvia rápido.'],['Exigir prova','Montei um teste no Postman, fora da aplicação, em vez de aceitar "nenhum resultado" como sucesso.']],
prob:[['Cadastro que não salvava','Um trigger de auditoria chamava a procedure sem qualificar o schema.'],['Erro 500 na integração','O serviço externo tinha migrado para HTTPS, com novas credenciais. Atualizei a configuração nos dois pontos.'],['Postman retorna dados, a aplicação não','O teste independente mostrou que a falha estava na aplicação, não no serviço.']],
nums:[['erro → sucesso','gravação do cadastro'],['500 → resposta','integração restabelecida']],
ai:'Usei IA (Claude) como apoio no diagnóstico. Algumas hipóteses sugeridas estavam erradas; as verificações e a decisão de exigir prova foram minhas.'},

{id:'crm-retencao',cat:3,art:'crm',title:'CRM de retenção de clientes para distribuidora industrial',status:'MVP ENTREGUE',tags:['NEXT.JS','TYPESCRIPT','PRISMA','POSTGRESQL'],
desc:'CRM sob medida para uma distribuidora industrial, focado em não perder clientes recorrentes e acompanhar orçamentos que não fecharam.',
det:[['Papel','Levantamento de requisitos com a cliente, decisões de produto e de stack, implementação'],['Contexto','Projeto freelance'],['Período','nov/2025'],['Stack','Next.js 16, React, TypeScript, Tailwind CSS v4, Prisma, PostgreSQL, Recharts']],
over:'O controle de vendas era feito por etiquetas no WhatsApp Business, sem visão de orçamentos abertos nem de clientes que pararam de comprar. A cliente tinha avaliado vários CRMs e nenhum tinha esse foco em alerta de ausência. Levantei os requisitos, defini as regras de prioridade e entreguei dashboard, clientes, produtos, orçamentos e pedidos, vendedores e relatórios.',
flow:[['Páginas client-side','dashboard, clientes, produtos, orçamentos, vendedores, relatórios'],['Route Handlers REST','GET, POST, PUT e DELETE por recurso'],['Prisma Client','singleton'],['PostgreSQL','Vendedor 1–N Cliente 1–N Pedido 1–N Item N–1 Produto']],
dec:[['Prioridade calculada na leitura','Verde até 3 meses sem compra, amarelo de 3 a 6, vermelho acima de 6. Sempre atual e sem job agendado, ao custo de recalcular a cada requisição.'],['Soft delete','Cliente, produto e vendedor ficam inativos e pedidos são cancelados, sem apagar o histórico.'],['WhatsApp numa fase posterior','O modelo de dados já tem as tabelas de etiquetas e interações.'],['Alertas gerados no dashboard','Simples para o MVP; o próximo passo é um job agendado.']],
prob:[['Next.js 15+','params virou uma Promise e o Prisma recebia id indefinido.'],['Tailwind v4','Migração das diretivas antigas para @import com @theme.'],['Enum de status','Mapeamento explícito nos dois sentidos entre front e banco.']],
ai:'Usei IA (ChatGPT e Claude) no briefing e na geração de código. Direcionar, integrar, testar e corrigir ficou comigo.'},

{id:'trilhas-aprendizado',cat:3,art:'trilhas',title:'Plataforma de trilhas de aprendizado corporativo',status:'CONCLUÍDO',tags:['ASP.NET CORE MVC','JWT','OAUTH2','SQL SERVER'],
desc:'Plataforma em que gestores definem trilhas de aprendizado personalizadas para cada colaborador, alinhadas a objetivos de desenvolvimento e performance.',
det:[['Papel','Desenvolvedor Full Stack'],['Contexto','Empresa multinacional de tecnologia'],['Período','nov/2023 – fev/2025'],['Stack','ASP.NET Core MVC, C#, Entity Framework, SQL Server, Razor, GitHub Actions, GitLab']],
over:'Participei da análise e do desenho da solução, com levantamento de requisitos, modelagem de dados (MER/DER) e documentação UML, e defini o modelo que sustenta trilhas, usuários e permissões. No back-end, desenvolvi APIs REST com autenticação JWT, autorização por roles e claims e integração OAuth2. Também fiz o upload seguro de arquivos e trabalhei com CI/CD em time Scrum, com refinamento de histórias no Jira e code review.',
flow:[['Front-end Razor','gestores e colaboradores'],['APIs REST','JWT, roles, claims e OAuth2'],['Entity Framework',''],['SQL Server','trilhas, usuários e permissões']]}
];

// projetos mostrados na home, no formato de "publicações selecionadas"
export const FEAT=['aikit','escalas-urgencia','vigilancia-acidentes','diagnostico-legado','crm-retencao'];

// ---------- processo: do requisito ao deploy ----------
export const STEPS=[
{n:'Descoberta e requisitos',s:'Entender a dor antes da solução.',d:'Conversas com usuários, gestores e áreas de negócio; levantamento de regras, requisitos funcionais e não funcionais; histórias de usuário com critérios de aceite e diagramas de casos de uso e de requisitos.',a:['Histórias de usuário com critérios de aceite','Diagrama de casos de uso e de requisitos','Lista de regras de negócio e dúvidas em aberto'],t:['Jira','draw.io','Reuniões de refinamento']},
{n:'Documentação',s:'Decisão que não está escrita se perde.',d:'Especificação funcional, ADRs (registros de decisão de arquitetura) com o trade-off de cada escolha, README, guias de implantação e runbooks para quem vai operar o sistema.',a:['ADRs','Especificação funcional','README, guia de implantação e runbook'],t:['Markdown','draw.io','Wiki do repositório']},
{n:'Modelagem e arquitetura',s:'Desenhar antes de codar.',d:'Modelo de dados (MER/DER), diagramas UML de classes e de sequência, fluxogramas de processo e de integração, e a divisão em camadas ou módulos antes da primeira linha de código.',a:['MER/DER','Fluxogramas de processo e de integração','Diagramas de sequência e de componentes'],t:['draw.io','Mermaid','UML']},
{n:'Planejamento',s:'Entregas pequenas, valor cedo.',d:'Quebra em épicos, histórias e tarefas no Jira, refinamento com o time, estimativa, priorização com o negócio e entregas incrementais, com o MVP primeiro.',a:['Backlog refinado e priorizado','Roadmap de entregas','Definition of Ready e Definition of Done'],t:['Jira','Scrum','Kanban']},
{n:'Implementação',s:'Segurança desde a concepção.',d:'C#/.NET com arquitetura em camadas ou Clean Architecture, front-end em Blazor, Razor, Vue ou React/Next.js, banco versionado com migrations e autenticação, autorização e LGPD pensadas desde o início.',a:['Código com testes','Migrations versionadas','Branches curtas e commits pequenos'],t:['.NET','EF Core','Git']},
{n:'Code review',s:'Revisar é compartilhar contexto.',d:'Revisão de merge requests com foco em regra de negócio, segurança (OWASP), legibilidade, testes e impacto em produção. Comentários objetivos, com sugestão e motivo.',a:['Checklist de revisão','Template de merge request','Padrões de código do time'],t:['GitLab','GitHub','Analisadores .NET']},
{n:'Testes e qualidade',s:'Nada é resolvido sem prova.',d:'Testes unitários, de integração contra banco real e E2E, além de plano de teste funcional com cenários, registro de achados e reteste.',a:['Plano de testes com cenários','Suíte automatizada no CI','Relatório de achados e reteste'],t:['xUnit','Playwright','Postman']},
{n:'Deploy e CI/CD',s:'Deploy previsível e reversível.',d:'Pipelines que testam, empacotam e publicam; ambientes separados de homologação e produção; segredos fora do código; deploy em IIS e containers.',a:['Pipeline de CI/CD','Checklist de deploy','Plano de rollback'],t:['GitLab CI','GitHub Actions','IIS · Docker']},
{n:'Operação e melhoria',s:'Produção ensina.',d:'Logs estruturados, telemetria e métricas, diagnóstico de causa raiz em incidentes e registro do aprendizado para que o problema não se repita.',a:['Análise de causa raiz','Dashboards de métricas','Registro pós-incidente'],t:['Serilog','OpenTelemetry','Grafana']}
];

// ---------- notas técnicas ----------
export const NOTES=[
{id:'rag-de-24-para-88',date:'2026-12-15',title:'De 24% para 88% de acerto: o que realmente melhorou o RAG do AiKit',tags:['rag','llms','evals','.net'],
desc:'Separar "buscou o trecho certo" de "respondeu certo" mudou a forma de corrigir um assistente com RAG rodando com modelos locais.',
body:`<p>O primeiro número do assistente do <a href="{r}projetos/aikit/">AiKit</a> foi ruim: <b>24% de acerto</b> num cenário de teste com 34 perguntas sobre documentos de vigilância em saúde. A tentação era mexer no prompt. Em vez disso, separei o problema em dois.</p>
<h2>1. A busca trouxe o trecho certo?</h2>
<p>Antes de avaliar a resposta, passei a avaliar a recuperação: para cada pergunta, o trecho que contém a resposta apareceu entre os resultados? Isso mostrou que boa parte dos erros não era do modelo, e sim da busca.</p>
<ul>
<li><b>Embedding melhor.</b> Trocar o nomic-embed-text pelo bge-m3 levou o acerto da busca de 53% para 76%.</li>
<li><b>Fatiador por seções.</b> Cortar o documento por tamanho fixo partia tabelas e listas no meio. Cortar por seção manteve o contexto junto.</li>
<li><b>PDF limpo.</b> Cabeçalhos, rodapés e quebras de linha do PDF poluíam os trechos.</li>
<li><b>Busca híbrida.</b> Termos exatos, como siglas e códigos, se perdiam na busca só vetorial. BM25 e vetor combinados por RRF resolveram.</li>
</ul>
<p>No fim, <b>31 de 31</b> buscas traziam o trecho certo.</p>
<h2>2. Com o trecho certo, a resposta saiu certa?</h2>
<p>Com a busca resolvida, o problema passou a ser o modelo. Subir para um modelo 7b ajudou, e uma segunda tentativa automática quando o modelo recusa responder <i>tendo</i> o trecho certo resolveu outra parte. Todas as respostas passaram a citar a fonte.</p>
<h2>O que eu levo disso</h2>
<ul>
<li><b>Meça cada etapa separadamente.</b> Um número único de acerto esconde onde está o problema.</li>
<li><b>Não ajuste o prompt às cegas.</b> Em outra parte do kit, uma versão "melhorada" do prompt derrubou o acerto de 82% para 68%. Regras importantes foram para o código.</li>
<li><b>Avaliação no CI.</b> Toda mudança que afeta a qualidade roda contra o modelo real antes de entrar.</li>
<li><b>Saiba onde está o tempo.</b> Dos 101 segundos de uma resposta em CPU, 80 eram inferência. O gargalo era o modelo, não o código.</li>
</ul>
<p>Resultado: <b>de 24% para 88%</b> de acerto, com 100% das respostas citando a fonte.</p>`},
{id:'pades-ou-cades',date:'2026-12-09',title:'PAdES ou CAdES: por que um PDF assinado era aceito pelo ITI e rejeitado pelo Adobe',tags:['icp-brasil','assinatura digital','.net','segurança'],
desc:'Uma assinatura ICP-Brasil válida no validador oficial e inválida no leitor de PDF mais usado. O formato fazia toda a diferença.',
body:`<p>Num sistema de <a href="{r}projetos/escalas-urgencia/">escalas oficiais de plantão</a>, a escala publicada é um documento oficial e precisa de assinatura digital ICP-Brasil. A primeira versão funcionava: o validador do ITI aceitava o documento. Mas, aberto no Adobe, ele aparecia como <b>sem assinatura válida</b>.</p>
<h2>O que estava acontecendo</h2>
<p>A integração com a certificadora em nuvem assinava apenas o <b>hash</b> do documento, gerando uma assinatura <b>CAdES</b> separada. O validador do ITI entende esse formato. Já o leitor de PDF espera encontrar a assinatura <b>dentro</b> do próprio arquivo, no padrão <b>PAdES</b>.</p>
<h2>A correção</h2>
<ul>
<li>Migrar para o fluxo PAdES nativo da certificadora: <b>start → apply → finish</b>.</li>
<li>Ajustar o escopo OAuth da sessão de assinatura.</li>
<li>Corrigir o parser: a API devolvia um objeto onde o código esperava um array.</li>
<li>Manter a identidade visual com rodapé próprio e uma área de assinatura visível e clicável no Adobe.</li>
<li>Adicionar QR Code de validação, com download por link com código secreto, rate limit e CORS restrito.</li>
</ul>
<h2>O trade-off</h2>
<p>No PAdES, o PDF inteiro vai para a certificadora, não só o hash. Isso foi tratado como uma decisão de compliance e registrado, não como um detalhe de implementação.</p>
<p>Também recusei uma funcionalidade de "colar a URL para validar": ela exigiria servir o PDF sem o código secreto, o que abre risco de acesso indevido a documentos de outras pessoas (IDOR).</p>
<h2>Resultado</h2>
<p>O PDF assinado passou a ser válido <b>no ITI e no Adobe</b>, e a escala oficial deixou de ser impressa, assinada à mão e digitalizada.</p>`},
{id:'erro-senha-era-trigger',date:'2026-12-03',title:'O erro dizia "senha atual não confere". A causa era um trigger.',tags:['troubleshooting','causa raiz','sql server','legado'],
desc:'Uma mensagem de erro genérica escondia uma procedure no schema errado. Diagnóstico camada por camada e a exigência de prova.',
body:`<p>Um sistema legado de cadastro de cidadãos estava sendo apresentado para validação quando o cadastro parou de salvar. A tela dizia: <b>"senha atual não confere"</b>. Ninguém estava trocando senha.</p>
<h2>Camada por camada</h2>
<ol>
<li><b>Reproduzir localmente</b>, inspecionando as requisições no navegador.</li>
<li><b>Achar a mensagem no código.</b> Era uma constante usada como erro genérico em todos os <code>catch</code>. Qualquer falha virava "senha atual não confere".</li>
<li><b>Capturar a exceção real.</b> O SQL Server não encontrava uma procedure.</li>
<li><b>Consultar o catálogo do banco.</b> A procedure existia, mas em outro schema. Um trigger de auditoria a chamava sem qualificar o schema.</li>
<li><b>Corrigir e provar.</b></li>
</ol>
<h2>Sintoma não é causa</h2>
<p>Antes disso, uma mudança num dropdown tinha sido feita "para resolver". Ela piorou a tela. Revertê-la foi o primeiro passo.</p>
<p>Para a correção havia três caminhos: desativar a auditoria, criar uma procedure vazia ou colocar a procedure no schema que o trigger esperava. Escolhi o último, porque mantinha a auditoria funcionando e resolvia rápido.</p>
<h2>O segundo problema</h2>
<p>A importação de dados de um serviço externo devolvia erro 500. O serviço tinha migrado para HTTPS, com novas credenciais. Para não aceitar "nenhum resultado" como sucesso, montei um teste no Postman, fora da aplicação: o serviço respondia com dados. A falha estava na configuração da aplicação, que foi corrigida nos dois pontos onde aparecia.</p>
<h2>O que eu levo disso</h2>
<ul>
<li>Mensagens de erro genéricas custam horas de diagnóstico.</li>
<li>Toda hipótese precisa de uma verificação independente.</li>
<li>Usei IA como apoio no diagnóstico, e algumas hipóteses sugeridas estavam erradas. A decisão de exigir prova foi o que fechou o caso.</li>
</ul>`}
];
