# Pitch do redesign da página inicial do IFBA

**Duração estimada** — 7 min 30 s, incluindo a demonstração. A faixa prevista para o vídeo é de 5 a 10 minutos.

**Antes de apresentar** — Rode `npm start` na pasta do projeto e abra o [protótipo local](http://127.0.0.1:8000/). Deixe o PowerPoint e o navegador prontos para alternar. No slide 6, demonstre a busca por Jacobina. Se precisar seguir só com a apresentação, use a captura que já está no slide. As demais ações ao vivo são opcionais.

## Roteiro de apresentação

### Slide 1 — Redesign do Portal Oficial do IFBA · 00:00–00:25

**Na tela** — Capa. Use o próprio nome caso cada integrante tenha uma parte.

> Olá, professora Amanda e colegas. Somos Daniel Richard, Guilherme Rezende e João Vitor. Neste trabalho do Hub de Inovação, redesenhamos a página inicial do Portal Oficial do IFBA. Partimos de uma pergunta bem prática. Uma pessoa que entra no portal pelo celular ou navega com teclado consegue encontrar rapidamente o curso, o campus ou o serviço que procura?

### Slide 2 — Problemática · 00:25–01:10

**Na tela** — Destaque os 16 problemas e use o menu e o mapa como exemplos.

> Na primeira etapa, avaliamos a página inicial usando as heurísticas de Nielsen, as diretrizes WCAG 2.2 e a inspeção do código, da navegação por teclado e dos nomes apresentados às tecnologias assistivas. O diagnóstico registrou 16 problemas, cinco de severidade alta. No portal avaliado, o menu lateral tinha 67 links e seu acionador móvel não podia ser operado pelo teclado. No corpo da página, o acesso às tarefas principais vinha depois de cinco blocos editoriais. O mapa de unidades e o link de Licenciaturas também estavam sem nome acessível. Para orientar o redesign, transformamos essas barreiras em situações concretas de uso.

### Slide 3 — Duas personas, três jornadas · 01:10–01:55

**Na tela** — Aponte para Camila nas duas primeiras jornadas e para Lúcia na terceira.

> A Camila representa uma estudante cega que navega com teclado e leitor de tela. No nosso estudo, ela quer encontrar as Licenciaturas e chegar à página do Campus Jacobina. A Lúcia representa uma servidora com baixa visão que usa ampliação de tela. A jornada dela é localizar o SUAP e identificar o webmail institucional. Os três cenários nos ajudaram a decidir o que precisava ganhar prioridade e quais controles precisavam de nomes mais claros.

### Slide 4 — Do protótipo parcial ao redesign final · 01:55–02:30

**Na tela** — Mostre primeiro a captura da esquerda, da Etapa 2, e depois a da direita, da Etapa 3.

> Na Etapa 2, já tínhamos reduzido o menu e levado o acesso rápido para cima. Ainda faltavam uma lista pesquisável de campi, uma ordem coerente para os títulos e a integração do VLibras. Na Etapa 3, organizamos a parte inicial pelas tarefas que priorizamos, reunimos notícias e avisos em uma seção e acrescentamos controles de acessibilidade. A imagem da direita mostra como essa organização aparece na página inicial.

### Slide 5 — Menos caminhos, mais clareza · 02:30–03:25

**Na tela** — Aponte os quatro cartões na captura desktop. Se alternar para o protótipo, pressione `Tab` no topo e mostre “Ir para o conteúdo principal”.

> O menu principal passou de 67 links no diagnóstico para sete entradas no redesign. Os atalhos para processos seletivos, cursos, campi e serviços aparecem logo no início da página. No celular, os cartões são empilhados. Também incluímos links de salto, que aparecem ao navegar com Tab, e disponibilizamos 18 links no rodapé nas larguras verificadas. No fluxo da Lúcia, o filtro “Servidores” ajuda a encontrar o SUAP e diferencia o e-mail institucional do Google do webmail Zimbra com rótulos próprios.

### Slide 6 — Encontrar o campus sem depender do mapa · 03:25–04:40

**Na tela** — No protótipo, abra **Campi**, digite **Jacobina** e aponte para a contagem e o link do campus. Se houver tempo, abra **Cursos**, selecione **Graduação (4)** e aponte para **Cursos Superiores de Licenciatura**. Volte à apresentação antes de avançar.

> Vamos percorrer a jornada da Camila. No diagnóstico, para localizar uma unidade era preciso identificar um mapa clicável cujo link não tinha nome acessível. No redesign, temos uma lista de 23 unidades, com busca pelo nome ou pela cidade e filtro por território. Vou digitar “Jacobina”. A lista passa a mostrar uma unidade, com link direto para o Campus Jacobina. O contador também atualiza uma região que o leitor de tela pode anunciar, e o mapa fica disponível como apoio visual. A outra jornada da Camila segue a mesma ideia. Na seção de cursos, o filtro de Graduação mostra “Cursos Superiores de Licenciatura” como um item com nome visível.

### Slide 7 — Acessibilidade e responsividade · 04:40–05:45

**Na tela** — Mostre a versão de alto contraste e as duas capturas do celular. Se usar o protótipo, ative **Alto contraste** e pressione **A**, depois **A+**, para mostrar o aumento a partir do tamanho padrão. No modo móvel, o botão **Menu** abre com Enter e fecha com Esc.

> Pensando na Lúcia, incluímos alto contraste e um controle de tamanho de texto. A interface mostra onde está o foco do teclado e organiza as seções com um título principal e subtítulos. Nos avisos, o carrossel pode ser pausado, e o título e o resumo ficam em texto na página. Também integramos o widget oficial do VLibras. Quanto ao layout, verificamos quatro larguras, de 360 a 1.366 pixels. Nessas medições, a página ficou sem rolagem horizontal, e os links do rodapé continuaram disponíveis no celular.

### Slide 8 — Resultados automatizados · 05:45–06:35

**Na tela** — Comece pela linha de acessibilidade. Aponte os resultados da Etapa 1 e depois os da Etapa 3 nos dois perfis.

> No portal original, o Lighthouse registrou 85 em acessibilidade no desktop e 84 no celular. Na Etapa 3, a nota chegou a 100 nos dois perfis. Em performance, as medições foram de 74 para 95 no desktop e de 25 para 84 no celular. Esses números vêm de auditorias automatizadas. Os fluxos ainda precisam ser avaliados com usuários e leitores de tela. Nos validadores do W3C, o HTML teve zero erros e zero avisos. O CSS teve zero erros e dez avisos.

### Slide 9 — Tecnologia, padrões e próximos passos · 06:35–07:10

**Na tela** — Aponte primeiro para a coluna de ferramentas e depois para a de próximos passos.

> O protótipo foi feito com HTML, CSS e JavaScript e roda em um servidor local em Node.js. O Design System Gov.br serviu de referência para as decisões de interface, e consultamos as diretrizes WCAG e os padrões WAI-ARIA para os componentes. Nossa próxima validação seria acompanhar pessoas realizando as jornadas de Camila e Lúcia, com teclado e leitor de tela. Também queremos corrigir o atalho para o menu no celular e investigar o que pesa no desempenho móvel.

### Slide 10 — Um portal orientado às necessidades do usuário · 07:10–07:30

**Na tela** — Mantenha a captura do tablet e encerre sem voltar à tabela.

> O protótipo coloca cursos, campi, processos seletivos e serviços em primeiro plano. Agora queremos observar como o público do IFBA realiza essas tarefas na nova página. Agradecemos a atenção e ficamos à disposição para perguntas.

## Validação dos slides

| Slide | Checagem e ajuste sugerido |
| --- | --- |
| **1 — Capa** | O título e os créditos são coerentes com o trabalho. Para explicitar o recorte, o título pode ser **“Redesign da página inicial do Portal Oficial do IFBA”**. |
| **2 — Problemática** | A matriz da Etapa 1 registra 16 problemas e cinco de severidade alta. As barreiras citadas correspondem ao diagnóstico. Corrija o título **“Problematica”** para **“Problemática”**. |
| **3 — Personas** | Corrija **“Persona 1: LÚCIA”** para **“Persona 2: LÚCIA”**. O título anuncia três jornadas e os cartões mostram apenas as descrições das personas. Inclua **“Encontrar Licenciaturas”** e **“Localizar Campus Jacobina”** no cartão de Camila e **“Acessar SUAP e webmail”** no de Lúcia. |
| **4 — Evolução** | As imagens correspondem às capturas desktop das Etapas 2 e 3 do repositório. Em **“busca”**, especifique **“busca de campi por cidade”** para diferenciar o recurso implementado da busca geral, que encaminha para o portal oficial. |
| **5 — Navegação** | Os sete itens do menu, quatro cartões e 18 links no rodapé conferem. No Chromium, os quatro cartões aparecem completos em **1366 × 768**. Em **390 × 844**, apenas o primeiro fica inteiramente visível sem rolar. Troque **“na primeira tela”** por **“no início da página”**. O link de salto **“Ir para o menu principal”** aponta para uma navegação que fica oculta quando o menu móvel está fechado. Ao ativar o link nessa condição, o menu continuou fechado e o foco voltou ao corpo da página. |
| **6 — Interação** | A busca retornou apenas **Campus Jacobina**, a busca por **vitoria** encontrou **Campus Vitória da Conquista** e o filtro **Piemonte da Diamantina** retornou Jacobina. O contador foi atualizado em uma região `aria-live` no navegador. A confirmação do anúncio por um leitor de tela fica para o teste assistivo. |
| **7 — Interface** | As capturas de alto contraste e celular correspondem às evidências do projeto. Foram verificados alto contraste, aumento de fonte e abertura e fechamento do menu por teclado. O layout ficou sem rolagem horizontal nas quatro dimensões testadas **360 × 800, 390 × 844, 768 × 900 e 1366 × 768**. |
| **8 — Auditorias** | As quatro notas de cada perfil da Etapa 1 conferem com as [capturas desktop](../evidencias/performance-ifba-desktop.png) e [mobile](../evidencias/performance-ifba-mobile.png). A Etapa 2 já marcava 100 em acessibilidade e ainda apresentava uma falha em `label-content-name-mismatch`, que passou na Etapa 3. O desconto de Boas Práticas da Etapa 3 foi associado à proporção de uma imagem do widget VLibras. |
| **9 — Próximos passos** | Os três banners sinalizados na auditoria estrutural carregaram ao abrir cada aviso e trazê-lo à área visível no Chromium. Sugestão de redação **“Revalidar o carregamento dos banners na auditoria estrutural”**. Mantenha os testes com usuários e tecnologias assistivas como próximos passos e inclua a revisão do link de salto do menu móvel. |
| **10 — Encerramento** | Se mantiver o rodapé sequencial, ajuste **11** para **09**. A frase final pode ser **“O redesign prioriza o acesso a processos seletivos, cursos, campi e serviços, com recursos de acessibilidade na página inicial.”** |

**Texto sugerido para o slide 8**

> A nota de acessibilidade do Lighthouse resume testes automatizados. A conformidade com as WCAG requer avaliação humana. No W3C, o HTML teve 0 erros e 0 avisos. O CSS teve 0 erros e 10 avisos.

**Fontes e escopo da validação** — Leitura e inspeção visual dos 10 slides, conferência das capturas com o repositório e teste pontual do protótipo local no Chromium, com solicitações externas desativadas. Os resultados de Lighthouse e W3C citados são os registrados no projeto. [Relatório técnico de evolução](RELATORIO_EVOLUCAO_DE_PARA.md) · [HTML do protótipo](../index.html) · [Interações em JavaScript](../script.js) · [Resumo do Lighthouse](../evidencias/lighthouse-summary.json) · [Relatório Lighthouse desktop da Etapa 3](../evidencias/lighthouse_etapa3_desktop.report.json) · [Resultados do W3C](../evidencias/w3c-results.json) · [Auditoria estrutural](../evidencias/audit-results.json) · [Como o Lighthouse calcula a nota de acessibilidade](https://developer.chrome.com/docs/lighthouse/accessibility/scoring) · [Orientação do W3C sobre avaliação de acessibilidade](https://www.w3.org/WAI/test-evaluate/).

---

## Bônus ("Algo a mais") — Prompt para convidar uma IA para a banca simulada de stakeholders

Caso o grupo queira gravar ou realizar ao vivo a simulação de banca com IA sugerida pela professora, use o prompt abaixo em uma IA de voz ou chat.

> Atue como uma banca avaliadora multidisciplinar de stakeholders do IFBA ouvindo o pitch do nosso Hub de Inovação sobre o redesign acessível e responsivo do Portal Oficial do IFBA. A banca é composta por três perfis: (1) Diretor(a) de Comunicação da Reitoria, preocupado(a) com visibilidade de notícias e identidade institucional; (2) Coordenador(a) de TI, preocupado(a) com manutenção, desempenho, padrões W3C e integração de sistemas como SUAP, SEI e e-mails; e (3) Especialista em Acessibilidade Digital e Inclusão, focado(a) em WCAG 2.2, leitores de tela, navegação por teclado e VLibras. Ouça nossa apresentação e, ao final, faça 3 perguntas objetivas e desafiadoras (uma por perfil), avaliando nossas respostas com feedback construtivo de mercado.
