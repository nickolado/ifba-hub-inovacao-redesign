# Roteiro do Vídeo Pitch (5 a 10 minutos) — Redesign Centrado no Usuário do Portal IFBA

**Duração planejada:** ~7 minutos e 30 segundos a 8 minutos (ideal dentro da faixa de 5 a 10 minutos exigida pela atividade; até ~9 min 30 s se incluírem o bônus da banca simulada com IA).  
**Equipe:** Daniel Richard dos Anjos Silva, Guilherme Rezende Inacio e João Vitor Lima Lago Santos.

---

## 1. Como Gravar (2 Opções Práticas)

### Opção A — Os 3 juntos em uma chamada (Google Meet / Discord / Teams)
- **Apenas UMA pessoa compartilha a tela** do início ao fim (ex.: Daniel) para evitar pausas trocando compartilhamento.
- **Gravação:** via botão nativo **Gravar reunião** do Google Meet (conta institucional) ou pelo **OBS Studio** / **Clipchamp** (Windows) capturando tela + áudio do microfone e da chamada.
- Deixem as 3 câmeras ligadas no canto e façam um teste de áudio de 20 segundos antes de começar.

### Opção B — Gravação assíncrona (cada um grava seu bloco no próprio horário)
- **Antes de gravar:** ative o **GitHub Pages** no repositório (`Settings → Pages → Branch: main / root → Save`) para que todos possam abrir o site direto em `https://nickolado.github.io/ifba-hub-inovacao-redesign/` sem precisar rodar `npm start`.
- **Padrão visual para os 3 clipes combinarem:**
  - Gravação horizontal em **16:9** (720p ou 1080p) e navegador em **zoom 100%**.
  - Se usarem webcam, combinem o **mesmo canto da tela** (ex.: canto inferior direito).
  - Deixem **1 segundo de silêncio** no início e no fim de cada clipe e usem as **frases de passagem de bastão** abaixo.
- **Junção rápida:** reunir os 3 `.mp4` em sequência no **Clipchamp** (nativo do Windows) ou **CapCut**, nivelar o volume dos microfones e exportar 1 único vídeo final.
- **Entrega no Classroom:** subir o vídeo final no YouTube (*Não listado*) ou Google Drive (*Qualquer pessoa com o link pode ver*); **os 3 integrantes anexam o mesmo link** na entrega individual de cada um.

---

## 2. Apoio Visual: Precisa de Slides?

**Slides não são obrigatórios** — vocês podem gravar alternando apenas entre o **PDF da Etapa 1**, o **site novo ao vivo** e o **relatório De/Para no GitHub**.

Se quiserem dar cara de **pitch executivo de Hub de Inovação** sem dar trabalho, usem o formato híbrido com **5 slides enxutos** (apenas para abrir e fechar), deixando o **miolo principal (5 minutos) 100% na demonstração ao vivo do site**:

| Momento | Apoio visual sugerido | Conteúdo enxuto |
| --- | --- | --- |
| **Abertura (00:00 – 01:30)** | **Slide 1 (Capa)** | Título do redesign, disciplina, campus e nome dos 3 integrantes. |
| **Abertura (00:00 – 01:30)** | **Slide 2 (Problema)** | Os 16 problemas da Etapa 1 (destacando os 5 de severidade alta) + print do portal original. |
| **Abertura (00:00 – 01:30)** | **Slide 3 (Personas)** | Cards curtos da **Camila** (cegueira, teclado/leitor de tela) e **Lúcia** (baixa visão, ampliador) + os 3 storyboards. |
| **Miolo (01:30 – 06:30)** | **100% Site ao Vivo** | Navegação prática no redesign (`http://127.0.0.1:8000/` ou GitHub Pages), validando os 3 pilares e os 3 storyboards. |
| **Fechamento (06:30 – 07:45)** | **Slide 4 (Resultados)** | Placar **Antes vs Depois**: W3C (`0 erros` HTML5/CSS3), Lighthouse (`100` Acessibilidade / `100` SEO / `96` Boas Práticas / `95` Perf Desktop) e `0 px` overflow. |
| **Fechamento (06:30 – 07:45)** | **Slide 5 (Etapa 4)** | **Ferramentas e Referências** (HTML5/CSS3/JS, Node.js, Chrome CDP, Lighthouse, W3C, VLibras, WCAG 2.2, Nielsen, Design System Gov.br) + próximos passos. |

### Preparação das abas no navegador (caso não usem slides)
1. **Aba 1:** PDF da Etapa 1 aberto na Tabela 4 (p. 11) e pronto para os Storyboards (pp. 39–41).
2. **Aba 2:** Redesign rodando no GitHub Pages ou local (`npm start` → `http://127.0.0.1:8000/`).
3. **Aba 3:** `docs/RELATORIO_EVOLUCAO_DE_PARA.md` aberto no GitHub na tabela do Lighthouse e W3C.

---

## 3. Roteiro Falado por Integrante (~7 min 45 s)

> *Observação:* a divisão abaixo acompanha a divisão natural da equipe (**Guilherme** na Etapa 1, **João Vitor** na evolução Etapa 2 → 3 e **Daniel** na demo final da Etapa 3 e validações). Se Guilherme e João Vitor preferirem inverter os Blocos 1 e 2, basta trocar os nomes nas passagens.

---

### Bloco 1 — Abertura e Estudo de Caso / Etapa 1 (00:00 – 02:00)
**Apresentador:** `[GUILHERME]`  
**Na tela:** Slides 1, 2 e 3 *(ou Aba 1: Capa do PDF → Tabela 4 na p. 11 → Storyboards nas pp. 39–41)*.

**Fala sugerida:**
> "Olá, professora Amanda e colegas! Sou Guilherme Rezende, apresentando junto com o João Vitor e o Daniel Richard o projeto da nossa squad no Hub de Inovação.  
> Escolhemos investigar e redesenhar a página inicial do **Portal Oficial do IFBA**, com foco em **Design de Navegação**, **Design de Interação** e **Design de Interface**, priorizando usabilidade e acessibilidade real.  
> Na Etapa 1, conduzimos uma avaliação heurística baseada nas 10 Heurísticas de Nielsen, princípios da Gestalt, Design System Gov.br e diretrizes WCAG 2.2, somada à inspeção do DOM, navegação por teclado e árvore de acessibilidade no Chrome.  
> Catalogamos **16 problemas**, sendo **5 de severidade alta**: um menu lateral com 67 links e acionador móvel inacessível por teclado; tarefas essenciais empurradas para depois de cinco blocos editoriais; o link de *Licenciaturas* e o mapa de *Unidades* sem nome acessível; e 19 atalhos do Acesso Rápido expostos com nomes de arquivo como `suap.png` ou vazios.  
> Para guiar um redesign realmente centrado no usuário, criamos duas personas e três storyboards: **Camila**, estudante cega de Jacobina que navega com teclado e leitor de tela para encontrar licenciaturas e o campus mais próximo, e **Lúcia**, servidora com baixa visão que precisa abrir o SUAP, o webmail e acompanhar os avisos do banner.  
> Agora o **João Vitor** vai mostrar a transição técnica da Etapa 2 para a nossa nova arquitetura de navegação."

---

### Bloco 2 — Evolução (Etapa 2 → 3), Padrão Gov.br e Design de Navegação (02:00 – 03:45)
**Apresentador:** `[JOÃO VITOR]`  
**Na tela:** Print da Etapa 2 (`evidencias/etapa2_desktop_1366x768.png`) → **Aba 2 (Site ao Vivo)**: pressionar `Tab` no topo para exibir os links de salto, mostrar barra superior, cabeçalho, menu e primeira tela.

**Fala sugerida:**
> "Obrigado, Guilherme! Antes de mostrar o redesign em funcionamento, vale destacar um contexto técnico importante: o portal oficial atual do IFBA ainda utiliza o **Portal Padrão / IDG 1.0** no CMS **Plone**, um padrão federal legado de cerca de 2014 — por isso o site original tem aquele menu lateral extenso, componentes rígidos e o rodapé que some no celular. No nosso projeto, preservamos a identidade institucional do IFBA, mas migramos a arquitetura e os componentes para os princípios do **Design System Gov.br** atual (`gov.br/ds`) aliado à **WCAG 2.2**.  
> Na Etapa 2, construímos o primeiro protótipo funcional parcial, que já resolveu boa parte das barreiras, mas ainda deixou pendências importantes: a lista pesquisável de campi, a consolidação editorial das notícias, um `h2` vindo antes do `h1`, duplicidades de links no diretório e a ausência do VLibras.  
> Aqui na tela já está a nossa **versão final do Projeto Web — Etapa 3**, fechando todos os **16 problemas**.  
> Começando pelo **Design de Navegação**:  
> - Ao pressionar `Tab`, aparecem **4 links de salto** — conteúdo, menu, busca e rodapé — funcionais tanto no desktop quanto no celular (P-03).  
> - Reduzimos o menu principal de **67 links para 7 entradas orientadas a tarefa** (P-01) e removemos as redes sociais que poluíam o topo.  
> - E já na primeira tela, sem rolagem, temos um único `h1` — *'O que você procura no IFBA?'* — seguido pelos **4 cartões de tarefas centrais**: Processos seletivos, Cursos, Campi e Serviços e sistemas (P-02 e P-07).  
> Para demonstrar essas melhorias na prática nos fluxos da Camila e da Lúcia, passo agora para o **Daniel**."

---

### Bloco 3 — Demonstração Ao Vivo: Design de Interação e os 3 Storyboards (03:45 – 06:00)
**Apresentador:** `[DANIEL]`  
**Na tela:** **Aba 2 (Site ao Vivo)** — interagir clicando em cada seção abaixo:

1. **Storyboard 3 — Lúcia (Serviços e Sistemas, P-04 e P-10):**
   - Clicar nos filtros **Servidores** e **Estudantes** em *Acesso rápido*.
   > "Valeu, João! Validando na prática o **Storyboard 3 da Lúcia**: todos os 19 serviços agora têm **rótulo textual real e visível**, agrupados por público. Ela localiza imediatamente o **SUAP** — inclusive com o link corrigido no rodapé, onde antes apontava para a biblioteca — e distinguimos claramente o **E-mail institucional (Google Workspace)** do **Webmail institucional (Zimbra)**, além do SouGov.br e do SEI."

2. **Carrossel Acessível (T4, P-13):**
   - Clicar em **Pausar rotação**, depois nas setas e nos seletores rotulados pelo assunto.
   > "Nos destaques em evidência, aplicamos o padrão **WAI-ARIA APG de Carrossel**: botão persistente de **Pausar e Retomar rotação**, pausa automática ao passar o mouse ou focar por teclado, seletores identificados pelo assunto em vez de '1 a 4', e as informações principais em texto HTML real fora da imagem."

3. **Storyboard 1 — Camila procura Licenciaturas (T2, P-09):**
   - Rolar para *Processos seletivos e nossos cursos* e clicar em **Graduação (4)**.
   > "No **Storyboard 1 da Camila**: todas as **12 modalidades oficiais** estão organizadas e filtráveis por nível, e **Cursos Superiores de Licenciatura** aparece logo em destaque, com texto visível e nome acessível completo."

4. **Storyboard 2 — Camila busca o Campus Jacobina (T3, P-08):**
   - Rolar para *Encontre um campus do IFBA* e digitar **`Jacobina`** no campo de busca (mostrar o aviso ao vivo `Exibindo 1 unidade...` e o cartão **Campus Jacobina** ao lado do mapa).
   > "No **Storyboard 2**, antes a Camila encontrava só uma imagem clicável sem nome e a instrução visual 'clique na imagem acima'. Agora ela digita **'Jacobina'** — ou filtra pelo território **Piemonte da Diamantina** — e a região `aria-live` anuncia o resultado com acesso direto ao **Campus Jacobina**, mantendo o mapa da Bahia como complemento."

5. **Bloco Editorial Único, Documentos, e-MEC e Parceiros (P-06, P-10, P-12, P-16):**
   - Clicar nas abas **Notas e comunicados** e **Reitoria e campi em foco**; mostrar o cartão do **QR Code do e-MEC** com botão textual e os **Órgãos parceiros** (destacando **SINASEFE IFBA** corrigido).
   > "Os cinco blocos editoriais fragmentados viraram uma única central filtrável, substituindo a imagem 'Notas e comunicados' por título real e eliminando todos os links genéricos 'Saiba mais'. Logo abaixo, documentos institucionais indicando o formato PDF, o **QR Code do e-MEC** com link textual adjacente e os órgãos parceiros com rótulos textuais."

---

### Bloco 4 — Design de Interface, Acessibilidade Assistiva e Responsividade (06:00 – 06:50)
**Apresentador:** `[DANIEL]`  
**Na tela:**
1. Clicar em **Alto contraste** e em **A+** na barra superior.
2. Apontar para o botão azul do **VLibras** na lateral direita.
3. Abrir o DevTools (`F12` → `390×844`), abrir o botão **Menu** e rolar até o rodapé empilhado.

**Fala sugerida:**
> "Fechando os recursos de **Design de Interface** e acessibilidade assistiva:  
> - O botão de **Alto Contraste** informa seu estado programático (`aria-pressed`), aplica contraste WCAG AAA e incluímos ajuste de fonte (`A-`, `A`, `A+`) para baixa visão.  
> - Integramos o widget oficial do **VLibras** para usuários surdos (P-15).  
> - No modo celular (`390 px` e `360 px`), temos **zero rolagem horizontal**, botão de menu operável por teclado com fechamento pela tecla `Escape`, e um **rodapé sempre visível** com 18 links úteis e redes sociais consolidadas."

---

### Bloco 5 — Validação Automatizada (W3C e Lighthouse), Ferramentas e Encerramento (06:50 – 07:45)
**Apresentador:** `[DANIEL]` *(ou fechamento dividido com uma frase final de cada integrante)*  
**Na tela:** Slides 4 e 5 *(ou Aba 3: tabela do Lighthouse, W3C e Referências em `docs/RELATORIO_EVOLUCAO_DE_PARA.md`)*.

**Fala sugerida:**
> "Para comprovar tecnicamente os ganhos, submetemos a interface final às validações automatizadas:  
> - No **Validador oficial da W3C**, alcançamos **0 erros e 0 avisos no HTML5** e **0 erros no CSS3**.  
> - No **Google Lighthouse**, obtivemos **100 de 100 em Acessibilidade** — com zero auditorias reprovadas, inclusive WCAG 2.5.3 *Label in Name* —, **100 em SEO**, **96 em Boas Práticas** sem nenhum erro de console e **95 em Performance no Desktop** (84 no Mobile).  
> - Utilizamos HTML5, CSS3, JavaScript puro, Node.js, Chrome DevTools Protocol, Google Lighthouse, validadores W3C e VLibras, com base nas Heurísticas de Nielsen, WCAG 2.2, WAI-ARIA APG e Design System Gov.br.  
> - Como próximos passos em um ambiente real de produção, recomendamos testes com participantes reais usando leitores de tela como o NVDA e integração dinâmica com o CMS do IFBA.  
> Em nome do Guilherme, do João Vitor e meu, muito obrigado! Ficamos à disposição para as perguntas da banca."

---

## 4. Bônus ("Algo a mais"): Banca Simulada com IA (07:45 – 09:30)

Para atender ao bônus sugerido pela professora (*"Cada grupo poderá convidar uma IA para participar da banca final, simulando um pitch real para stakeholders"*):
- **Em call:** abram a IA na tela compartilhada nos 2 minutos finais e respondam 1 pergunta por integrante (~25 s cada).
- **No formato assíncrono:** gerem as 3 perguntas antes com o prompt abaixo, cada integrante escolhe **1 pergunta** e grava sua resposta de ~25–30 s para entrar como bloco final do vídeo.

> **Prompt pronto para a Banca Simulada:**  
> *"Atue como uma banca avaliadora multidisciplinar de stakeholders do IFBA ouvindo o pitch do nosso Hub de Inovação sobre o redesign acessível e responsivo do Portal Oficial do IFBA. A banca é composta por três perfis: (1) Diretor(a) de Comunicação da Reitoria, preocupado(a) com visibilidade de notícias e identidade institucional; (2) Coordenador(a) de TI, preocupado(a) com manutenção, desempenho, padrões W3C e integração de sistemas como SUAP, SEI e e-mails; e (3) Especialista em Acessibilidade Digital e Inclusão, focado(a) em WCAG 2.2, leitores de tela, navegação por teclado e VLibras. Ouça nossa apresentação e, ao final, faça 3 perguntas objetivas e desafiadoras (uma por perfil), avaliando nossas respostas com feedback construtivo de mercado."*
