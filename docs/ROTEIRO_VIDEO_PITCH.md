# Roteiro do Vídeo Pitch (5 a 10 minutos) — Redesign Centrado no Usuário do Portal IFBA

**Duração planejada:** ~7 minutos e 30 segundos (ideal dentro da faixa de 5 a 10 minutos exigida pela atividade).  
**Formato sugerido:** Gravação de tela (OBS Studio, Loom, Clipchamp ou Google Meet) com webcam no canto + demonstração ao vivo do site rodando em `http://127.0.0.1:8000/`.  
**Preparação antes de gravar:**
1. Abra o terminal na pasta `portal-ifba-redesign` e rode `npm start`.
2. Deixe abertas 3 abas no navegador:
   - **Aba 1:** Relatório da Etapa 1 (PDF) nas páginas da Tabela 4 (p. 11) e dos Storyboards (pp. 39–41).
   - **Aba 2:** Redesign Final rodando em `http://127.0.0.1:8000/`.
   - **Aba 3:** Relatório `docs/RELATORIO_EVOLUCAO_DE_PARA.md` ou as evidências do Lighthouse e W3C (`evidencias/`).

---

## Estrutura e Roteiro Falado

### Bloco 1 — Abertura e Contextualização do Desafio (00:00 – 01:15)
**O que mostrar na tela:** Capa do relatório da Etapa 1 e depois a Tabela 4 (p. 11) com os 16 problemas.

**Fala sugerida:**
> "Olá, professora Amanda e colegas! Sou Daniel Richard, representando a nossa squad do Hub de Inovação junto com Guilherme Rezende e João Vitor.  
> O desafio que escolhemos foi investigar e redesenhar a página inicial do **Portal Oficial do IFBA**, com foco em **Design de Navegação**, **Design de Interação** e **Design de Interface**, priorizando usabilidade e acessibilidade real.  
> Na Etapa 1, realizamos uma avaliação heurística baseada nas 10 Heurísticas de Nielsen, princípios da Gestalt, Design System Gov.br e diretrizes WCAG 2.2, além da inspeção da árvore de acessibilidade no Chrome.  
> Encontramos **16 problemas**, sendo **5 de severidade alta**: um menu lateral extenso com 67 links e acionador móvel inacessível por teclado; tarefas essenciais empurradas para depois de cinco blocos editoriais; o link de *Licenciaturas* e o mapa de *Unidades* sem nome acessível; e 19 atalhos do Acesso Rápido expostos como nomes de arquivo como `suap.png` ou vazios.  
> Para guiar o redesign centrado no usuário, definimos duas personas: **Camila**, estudante cega de Jacobina que usa leitor de tela e teclado para buscar licenciaturas e o campus mais próximo, e **Lúcia**, servidora com baixa visão que precisa acessar o SUAP, o e-mail institucional e os avisos do banner."

---

### Bloco 2 — Evolução da Etapa 2 para a Etapa 3 e Design de Navegação (01:15 – 02:45)
**O que mostrar na tela:** Mostrar rapidamente um print da Etapa 2 (`evidencias/etapa2_desktop_1366x768.png`) e alternar para a **Aba 2** (`http://127.0.0.1:8000/`). Pressionar `Tab` no topo para mostrar os links de salto aparecendo!

**Fala sugerida:**
> "Antes de mostrar o redesign, vale um contexto técnico importante: o portal atual do IFBA utiliza o **Portal Padrão / IDG 1.0** no CMS **Plone**, um padrão federal legado de cerca de 2014 — por isso vemos o menu lateral extenso, componentes engessados e o rodapé que desaparece no celular. No nosso projeto, preservamos a identidade institucional do IFBA, mas evoluímos a arquitetura e os componentes para os princípios do **Design System Gov.br** atual (`gov.br/ds`) aliado à **WCAG 2.2**.  
> Na Etapa 2, construímos o primeiro protótipo funcional parcial, que já trouxe avanços importantes, mas ainda deixou pendências críticas: a lista pesquisável de campi, a consolidação editorial das notícias, a hierarquia de títulos onde um `h2` vinha antes do `h1`, duplicidades de links no diretório e a ausência do VLibras.  
> Aqui na tela está a nossa **versão final do Projeto Web — Etapa 3**, resolvendo todos os **16 problemas**.  
> Começando pelo **Design de Navegação**:  
> - Logo ao pressionar `Tab`, aparecem **4 links de salto** — conteúdo, menu, busca e rodapé — que funcionam tanto no desktop quanto no celular (P-03).  
> - Reduzimos o menu principal de **67 links para 7 entradas orientadas a tarefa** (P-01) e removemos as redes sociais que poluíam o cabeçalho.  
> - E na primeira tela, sem precisar rolar, colocamos um único `h1` — *'O que você procura no IFBA?'* — seguido imediatamente pelas **4 tarefas centrais**: Processos seletivos, Cursos, Campi e Serviços e sistemas (P-02 e P-07)."

---

### Bloco 3 — Demonstração Ao Vivo: Design de Interação e os 3 Storyboards (02:45 – 05:30)
**O que mostrar na tela:** Interagir ao vivo com cada seção na Aba 2!

1. **Storyboard 3 — Lúcia (Serviços e Sistemas, P-04 e P-10):**
   - Clicar nas abas **Servidores** e **Estudantes** na seção *Acesso rápido*.
   > "Validando o fluxo da **Lúcia** (Storyboard 3): todos os 19 serviços agora possuem **rótulo textual real e visível**, agrupados por público. Ela encontra imediatamente o **SUAP** — inclusive com o destino corrigido no rodapé, onde antes apontava para a biblioteca — e distinguimos claramente o **E-mail institucional (Google Workspace)** do **Webmail institucional (Zimbra)**, além do SouGov.br e do SEI."

2. **Carrossel Acessível (T4, P-13):**
   - Clicar em **Pausar rotação**, depois nas setas e nos seletores com assunto.
   > "Nos destaques em evidência, aplicamos o padrão **WAI-ARIA APG de Carrossel**: temos botão persistente de **Pausar e Retomar rotação**, pausa automática sob foco ou ponteiro, seletores nomeados pelo assunto em vez de números '1 a 4', e o texto principal com datas e chamadas está em HTML real fora da imagem."

3. **Storyboard 1 — Camila procura Licenciaturas (T2, P-09):**
   - Rolar para *Processos seletivos e nossos cursos* e clicar no filtro **Graduação (4)**.
   > "Validando o **Storyboard 1 da Camila**: agora todas as **12 modalidades oficiais** estão organizadas e filtráveis por nível, e **Cursos Superiores de Licenciatura** aparece em destaque, com texto visível e nome acessível completo."

4. **Storyboard 2 — Camila busca o Campus Jacobina (T3, P-08):**
   - Rolar para *Encontre um campus do IFBA*, digitar **`Jacobina`** no campo de busca (mostrar o contador `Exibindo 1 unidade...` e o cartão do Campus Jacobina ao lado do mapa).
   > "No **Storyboard 2**, antes a Camila encontrava apenas uma imagem clicável sem nome e a instrução visual 'clique na imagem acima'. Agora ela digita **'Jacobina'** — ou filtra pelo território **Piemonte da Diamantina** — e a região `aria-live` anuncia imediatamente o resultado com acesso direto ao **Campus Jacobina**, mantendo o mapa da Bahia como complemento visual."

5. **Consolidação Editorial, Documentos, e-MEC e Parceiros (P-06, P-10, P-12, P-16):**
   - Clicar na aba **Notas e comunicados** e **Reitoria e campi em foco** no bloco de notícias; mostrar o cartão do **QR Code do e-MEC** com botão textual adjacente e os **Órgãos parceiros** (destacando **SINASEFE IFBA** corrigido).
   > "Os cinco blocos editoriais fragmentados viraram uma única central filtrável, substituindo a imagem 'Notas e comunicados' por título real e eliminando todos os links genéricos 'Saiba mais'. Abaixo, temos os documentos institucionais indicando o formato PDF, o **QR Code do e-MEC** com link textual adjacente visível também no celular, e os parceiros com rótulos textuais."

---

### Bloco 4 — Design de Interface, Acessibilidade e Responsividade (05:30 – 06:30)
**O que mostrar na tela:**
1. Clicar em **Alto contraste** e em **A+** na barra superior.
2. Apontar para o botão azul do **VLibras** na lateral direita.
3. Abrir o DevTools (`F12` → modo celular `390×844`), clicar no botão **Menu** e rolar até o rodapé mostrando as 4 colunas empilhadas e visíveis.

**Fala sugerida:**
> "No **Design de Interface** e acessibilidade assistiva:  
> - O botão de **Alto Contraste** agora expõe seu estado programático (`aria-pressed`), aplica contraste WCAG AAA e adicionamos controle de tamanho de texto (`A-`, `A`, `A+`) pensando na Lúcia.  
> - Integramos o widget oficial do **VLibras** para usuários surdos (P-15).  
> - E no modo móvel (`390 px` e `360 px`), temos **zero rolagem horizontal**, botão de menu operável por teclado com fechamento por `Escape`, e um **rodapé sempre visível** com os 18 links essenciais e redes sociais consolidadas."

---

### Bloco 5 — Validação Automatizada (Lighthouse e W3C) e Encerramento (06:30 – 07:30)
**O que mostrar na tela:** Tabela de resultados do **Google Lighthouse** e do **W3C Validator** (`docs/RELATORIO_EVOLUCAO_DE_PARA.md` ou `evidencias/`).

**Fala sugerida:**
> "Para comprovar tecnicamente o resultado, submetemos a interface final a testes automatizados:  
> - No **Validador oficial da W3C**, alcançamos **0 erros e 0 avisos no HTML5** e **0 erros no CSS3**.  
> - No **Google Lighthouse**, atingimos **100 de 100 em Acessibilidade** (com zero auditorias reprovadas, inclusive WCAG 2.5.3 *Label in Name*), **100 em SEO**, **96 em Boas Práticas** (zero erros no console) e **95 em Performance no Desktop** (84 no Mobile).  
> - Como próximos passos naturais em um cenário real de produção no IFBA, recomendamos validar os fluxos com usuários reais e leitores de tela como NVDA e integrar a lista de campi e notícias diretamente à API do CMS institucional.  
> Muito obrigado! Ficamos à disposição para perguntas da banca."

---

## Bônus ("Algo a mais"): Prompt para Convidar uma IA para a Banca Simulada de Stakeholders

Caso o grupo queira gravar ou realizar ao vivo a simulação de banca com IA sugerida pela professora (*"Cada grupo poderá convidar uma IA para participar da banca final, simulando um pitch real para stakeholders"*), copie e cole o prompt abaixo em uma IA de voz/chat:

> **Prompt para a Banca Simulada:**  
> *"Atue como uma banca avaliadora multidisciplinar de stakeholders do IFBA ouvindo o pitch do nosso Hub de Inovação sobre o redesign acessível e responsivo do Portal Oficial do IFBA. A banca é composta por três perfis: (1) Diretor(a) de Comunicação da Reitoria, preocupado(a) com visibilidade de notícias e identidade institucional; (2) Coordenador(a) de TI, preocupado(a) com manutenção, desempenho, padrões W3C e integração de sistemas como SUAP, SEI e e-mails; e (3) Especialista em Acessibilidade Digital e Inclusão, focado(a) em WCAG 2.2, leitores de tela, navegação por teclado e VLibras. Ouça nossa apresentação e, ao final, faça 3 perguntas objetivas e desafiadoras (uma por perfil), avaliando nossas respostas com feedback construtivo de mercado."*
