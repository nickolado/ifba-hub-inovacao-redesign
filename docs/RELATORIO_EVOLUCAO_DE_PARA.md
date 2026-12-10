# Relatório Técnico de Evolução (De/Para) — Projeto Web: Redesign do Portal Oficial do IFBA

**Disciplina:** Otimização de Software para Web — Pós-graduação em Desenvolvimento Web (IFBA, Campus Vitória da Conquista)  
**Professora:** Profa. Msc. Amanda Ferraz de Oliveira Passos  
**Equipe (Hub de Inovação):** Daniel Richard dos Anjos Silva, Guilherme Rezende Inacio e João Vitor Lima Lago Santos  
**Etapa:** Etapa 3 — Projeto Web (Redesign completo responsivo e acessível) + Validação Automatizada (Lighthouse e W3C) + Ferramentas e Referências (Etapa 4)

---

## 1. Visão Geral da Evolução (Etapa 1 → Etapa 2 → Etapa 3)

Este documento registra a evolução completa do redesign da página inicial do Portal Oficial do IFBA (`https://portal.ifba.edu.br/`), conectando o estudo de caso da **Etapa 1** (16 problemas catalogados, 2 personas — **Camila** e **Lúcia** — e 3 storyboards) e o protótipo inicial da **Etapa 2** (`jao241/desafio-hub-inovacoes`) até a **versão final responsiva e acessível da Etapa 3** (`portal-ifba-redesign`).

As intervenções foram estruturadas nos três pilares centrais exigidos pela atividade:
1. **Design de Interação (IxD):** buscador interativo de campi por cidade/território com retorno `aria-live`, carrossel conforme WAI-ARIA APG com pausa persistente, filtros acessíveis por perfil/categoria com suporte a setas do teclado, controle de alto contraste com estado (`aria-pressed`), ajuste de tamanho da fonte (`A-`, `A`, `A+`) e integração do VLibras.
2. **Design de Navegação (Arquitetura da Informação):** redução de 67 links laterais para 7 rotas por tarefa, bloco **"O que você procura no IFBA?"** acima da dobra, eliminação de links duplicados/conflitantes, consolidação editorial única e rodapé adaptável sempre visível no celular.
3. **Design de Interface (UI):** hierarquia tipográfica clara (`h1` único → `h2` → `h3`), paleta institucional inspirada no IFBA e no Design System Gov.br com contraste validado WCAG AA/AAA, alvos de toque `≥ 44×44 px`, foco visível de alto destaque e zero overflow horizontal (`360 px` a `1366 px`).

---

## 2. Matriz Completa De/Para dos 16 Problemas (P-01 a P-16)

| ID | Severidade | Etapa 1 (Portal Original) | Etapa 2 (Protótipo Parcial) | Etapa 3 (Redesign Final) | Pilar |
| --- | --- | --- | --- | --- | --- |
| **P-01** | Alta | Menu lateral com 67 links; acionador móvel `<span>` fora da ordem de `Tab`; rótulo ambíguo "Imagem campi". | Menu reduzido a 7 links e botão móvel `<button>`, porém diretório inferior ainda mantinha links brutos e duplicados. | 7 rotas por tarefa no topo; botão móvel acessível com `aria-expanded` e fechamento por `Escape`; rótulos claros ("Lista de campi") e diretório 100% limpo. | Navegação / Interação |
| **P-02** | Alta | Tarefas centrais (Processos seletivos, Cursos, Campi, Sistemas) só apareciam após 5 blocos editoriais (125ª parada no `Tab`). | Bloco *Acesso rápido* subiu para o topo, porém `<h2>` aparecia antes do `<h1>` e faltava destaque para prazos/processos seletivos. | Bloco **"O que você procura no IFBA?"** com `<h1>` único e 4 cartões prioritários (Processos seletivos, Cursos, Campi, Serviços) visíveis na 1ª tela (`1366×768` e `390×844`). | Navegação / Interface |
| **P-03** | Média | 18 links concorrentes no topo; links de salto ocultos em `390 px`; barra de governo estourando 10 px na largura móvel. | Cabeçalho simplificado, mas com apenas 1 link de salto e sem barra governamental completa. | 4 links de salto funcionais em desktop e celular; barra governamental responsiva (`0 px` overflow); redes sociais removidas do topo; busca ampla em destaque. | Interface / Navegação |
| **P-04** | Média | Destinos duplicados/divergentes: SUAP no rodapé apontava para a biblioteca; Webmail apontava ora para Gmail ora para Zimbra; HTTP e HTTPS misturados. | SUAP corrigido e e-mails diferenciados, mas o diretório `<details>` ainda repetia SUAP 3x, SEI 2x, Licitações 3x e redes sociais em HTTP+HTTPS. | 100% deduplicado: destino único em HTTPS por serviço, SUAP corrigido em todas as áreas e distinção explícita entre **E-mail institucional (Google Workspace)** e **Webmail institucional (Zimbra)**. | Navegação |
| **P-05** | Média | Rodapé com 47 links no desktop e colunas ocultas em `360`, `390` e `768 px`. | Rodapé responsivo com 9 links visíveis, porém sem redes sociais, cursos ou botão "Voltar ao topo". | Rodapé com 4 colunas enxutas e **18 links úteis visíveis em todas as larguras** (`360px` a `1366px`) + botão acessível "Voltar ao topo". | Navegação / Interface |
| **P-06** | Média | Notícias e avisos fragmentados em 5 blocos; título "Notas e comunicados" era uma imagem (`notas-e-comunicados.png`). | Consolidação parcial (*Reitoria e campi em foco* continuava separado e *Notas* ficava escondido no diretório). | **Bloco Editorial Único** filtrável (*Destaques*, *Notícias*, *Notas e comunicados*, *Reitoria e campi em foco*), com título textual real, resumo curto e etiqueta de categoria em 100% dos cartões. | Interface / Interação |
| **P-07** | Média | Ausência de `<h1>`; 15 `<h2>` e 14 `<h4>` misturando seções e manchetes no mesmo nível. | Tinha `<h1>`, mas o primeiro título da página era `<h2>` (*Acesso rápido*), quebrando a sequência semântica. | Hierarquia estrita: **1 `<h1>` como primeiro título do `<main>`**, seguido de 9 `<h2>` de seção e `<h3>` nos itens internos (sem saltos de nível). | Interface |
| **P-08** | Alta | Seção *Unidades* com apenas um mapa clicável de nome vazio (`138ª` parada no `Tab`) e instrução visual ("Clique na imagem acima"). | Pendente na Etapa 2 (apenas link externo para `/campi/escolhacampus/`). | **Buscador interativo de 23 campi** por cidade (tolerante a acentos) e filtro por Território de Identidade com `aria-live="polite"`, mantendo o mapa da Bahia como complemento com link textual explícito. | Interação / Navegação |
| **P-09** | Alta | Link de *Superiores Licenciatura* tinha nome vazio na árvore de acessibilidade (`132ª` parada). | Exibia link textual de Licenciaturas, mas omitia 7 das 12 modalidades oficiais e deixava Licenciatura sem ícone. | **Todas as 12 modalidades oficiais** filtráveis por nível (*Graduação*, *Técnicos*, *Pós-graduação*, *Extensão*) com **Cursos Superiores de Licenciatura** em destaque e texto visível. | Interface / Navegação |
| **P-10** | Alta | 19 atalhos do Acesso Rápido e 9 parceiros com `alt` igual ao nome de arquivo (`suap.png`, `senasefe`) ou vazio. | Apenas 7 serviços em destaque; demais sistemas, documentos e parceiros ficaram ocultos em listas `<details>`. | **19 serviços agrupados por público** (*Mais acessados*, *Estudantes*, *Servidores*, *Transparência*, *Todos*), 6 documentos com indicação `(PDF)` e 9 parceiros (corrigindo para **SINASEFE IFBA**) com texto real visível. | Interface / Interação |
| **P-11** | Média | 4 cartões de redes sociais com a URL completa como nome acessível. | Links de redes sociais escondidos em `<details>` e duplicados em HTTP/HTTPS. | Redes sociais consolidadas no rodapé com rótulos descritivos (*IFBA no Instagram (@ifbaoficial)*, *TV IFBA no YouTube*, *Vozes do IFBA no Spotify*, *IFBA no Facebook*). | Interface |
| **P-12** | Baixa | QR Code do e-MEC sem link adjacente e oculto no celular (`390 px`). | Apenas link textual no rodapé, sem o cartão do QR Code. | Cartão dedicado **visível no desktop e no celular** exibindo o QR Code com `alt` descritivo e botão adjacente **"Consultar cadastro no sistema e-MEC"**. | Interface / Interação |
| **P-13** | Média | Banner girava a cada ~4 s sem pausa persistente, com seletores numéricos ("1" a "4") e sem suporte a setas. | Rotação automática removida, porém sem botão de controle persistente e com textos essenciais ainda presos nas imagens. | Carrossel **WAI-ARIA APG**: botão persistente **Pausar/Retomar rotação** (`aria-pressed`), intervalo confortável (7 s), pausa automática em hover/foco/`prefers-reduced-motion`, setas do teclado nos seletores nomeados pelo assunto e painel textual real com datas e CTA descritivo. | Interação |
| **P-14** | Baixa | Alto contraste funcionava visualmente, mas era um link `#` sem expor estado programático. | Botão `<button aria-pressed>` implementado. | Botão `<button aria-pressed>` com persistência em `localStorage`, anúncio em `aria-live`, modo WCAG AAA completo + **controle de tamanho de fonte (`A-`, `A`, `A+`)** para baixa visão. | Interação |
| **P-15** | Baixa | VLibras não localizado nas sessões observadas. | Permaneceu pendente na Etapa 2. | **Widget oficial VLibras** integrado progressivamente via DOM (`vlibras.gov.br`), ativo em desktop e mobile, sem violar a validação W3C HTML5. | Interação |
| **P-16** | Média | 3 links genéricos "Saiba mais", "Clique aqui!" e variação inconsistente de caixa. | Melhorado nos blocos principais, mas o diretório ainda continha rótulos como *"Clique aqui!"* e *"Ir para a busca 3"*. | **Zero links genéricos** ("Saiba mais", "Clique aqui!") em toda a página; caixa de frase padronizada e rótulos autoexplicativos em 100% dos links. | Interface / Navegação |

---

## 3. Validação das Personas, Tarefas (T1–T5) e Storyboards

| Fluxo / Persona | Cenário Anterior (Etapa 1) | Resultado Validado na Etapa 3 |
| --- | --- | --- |
| **T1 — Localizar Processo Seletivo** | 40ª parada no `Tab` pelo menu ou 125ª parada pelo corpo. | Disponível na barra de navegação principal e no **1º cartão da primeira tela** ("O que você procura?"), além de banner dedicado em `#processos-seletivos`. |
| **T2 / Storyboard 1 — Camila procura Licenciaturas** | Sem `<h1>`; link de Licenciatura na 132ª parada com nome vazio na árvore de acessibilidade. | `<h1>` único no topo; filtro "Graduação" exibe **Cursos Superiores de Licenciatura** com texto real visível e acessível na árvore do Chrome (`a11yFailed: []`). |
| **T3 / Storyboard 2 — Camila consulta Campus Jacobina** | Mapa na 138ª parada sem nome acessível e sem lista de campi; instrução visual ("clique na imagem acima"). | Ao digitar **"Jacobina"** no campo *Buscar campus por cidade ou nome*, a interface anuncia em `aria-live`: *"Exibindo 1 unidade (de 23 unidades do IFBA) para 'Jacobina'."* e exibe o cartão direto **Campus Jacobina** (`https://portal.ifba.edu.br/jacobina`). |
| **T4 — Lúcia lê avisos do banner** | Rotação rápida (~4 s) sem pausa persistente; seletores "1"–"4". | Botão persistente **Pausar rotação**, pausa automática sob foco/ponteiro, seletores descritivos e painel textual real com datas e resumo fora da imagem. |
| **T5 / Storyboard 3 — Lúcia abre SUAP e Webmail** | 19 ícones com nomes de arquivo (`suap.png`), vazios ou URLs; SUAP do rodapé ia para biblioteca; Webmail ambíguo. | Filtro *Servidores* / *Mais acessados* apresenta **Sistema Unificado de Administração Pública (SUAP)**, **E-mail institucional (Google Workspace)**, **Webmail institucional (Zimbra)** e **Aplicativo SouGov.br** com rótulos textuais claros e destinos consistentes. |

---

## 4. Resultados das Auditorias Automatizadas (Google Lighthouse, W3C e Chrome CDP)

### 4.1 Validador Oficial W3C (HTML5 e CSS3)
- **W3C Markup Validation Service (`validator.w3.org/nu/`):** **0 erros e 0 avisos** (`totalMessages: 0`) em `index.html`.
- **W3C CSS Validation Service (`jigsaw.w3.org/css-validator/`):** **Válido (`validity: true`), 0 erros** em `style.css`.

### 4.2 Google Lighthouse nas Etapas 1, 2 e 3

| Categoria Lighthouse | Etapa 1 (Desktop) | Etapa 1 (Mobile) | Etapa 2 (Desktop) | Etapa 3 (Desktop) | Etapa 3 (Mobile) |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Performance** | 74 | 25 | 93 | **95** | **84** |
| **Acessibilidade** | 85 | 84 | 100 *(1 falha em `label-content-name-mismatch`)* | **100 *(0 falhas)*** | **100 *(0 falhas)*** |
| **Boas Práticas** | 69 | 69 | 92 *(erros no console + resolução de imagem)* | **96 *(0 erros no console)*** | **96 *(0 erros no console)*** |
| **SEO** | 85 | 85 | 100 | **100** | **100** |

As notas da Etapa 1 vêm das capturas do Lighthouse no portal original do IFBA. [Captura desktop](../evidencias/performance-ifba-desktop.png) · [Captura mobile](../evidencias/performance-ifba-mobile.png).

> *Nota técnica:* Na Etapa 3, `a11yFailed` é uma lista vazia (`[]`), inclusive atendendo integralmente ao critério WCAG 2.5.3 (*Label in Name*). Em Boas Práticas (96/100), não há nenhum erro de console; o único apontamento residual (`image-aspect-ratio`) é interno ao widget governamental externo `vlibras.gov.br` (`vlibras-popup.webp`).

### 4.3 Verificação Estrutural e Responsiva (Chrome DevTools Protocol)
- **Overflow horizontal:** `0 px` em `360×800`, `390×844`, `768×900` e `1366×768` (WCAG 1.4.10 Reflow).
- **Links de rodapé visíveis no celular:** subiu de `0` (Etapa 1) e `9` (Etapa 2) para **18 links** visíveis e empilhados em todas as larguras.
- **Integridade semântica:** `0` imagens sem `alt`, `0` `alt` com nome de arquivo, `0` links vazios, `0` links genéricos, `0` nomes acessíveis em formato de URL, `VLibras` ativo (`vlibrasPresent: true`).

---

## 5. Registro Visual de Evolução (Prints em `evidencias/`)

| Arquivo | Descrição |
| --- | --- |
| `evidencias/performance-ifba-desktop.png` | Notas do Lighthouse do portal original em desktop. |
| `evidencias/performance-ifba-mobile.png` | Notas do Lighthouse do portal original em celular. |
| `evidencias/etapa2_desktop_1366x768.png` | Protótipo inicial da Etapa 2 em desktop (`1366×768`). |
| `evidencias/etapa2_mobile_390x844.png` | Protótipo inicial da Etapa 2 em celular (`390×844`). |
| `evidencias/etapa3_desktop_1366x768.png` | Redesign final da Etapa 3 — primeira tela desktop (`1366×768`) com VLibras ativo e bloco "O que você procura?". |
| `evidencias/etapa3_desktop_full.png` | Redesign final da Etapa 3 — página inteira em desktop. |
| `evidencias/etapa3_alto_contraste_1366x768.png` | Modo de Alto Contraste WCAG AAA ativado (`aria-pressed="true"`). |
| `evidencias/etapa3_busca_campi_jacobina.png` | Validação do Storyboard 2 — busca ao vivo por "Jacobina" exibindo o Campus Jacobina ao lado do mapa da Bahia. |
| `evidencias/etapa3_tablet_768x900.png` | Responsividade em tablet (`768×900`). |
| `evidencias/etapa3_mobile_390x844.png` | Redesign final em celular (`390×844`) sem overflow horizontal. |
| `evidencias/etapa3_mobile_menu_aberto.png` | Menu móvel acessível aberto via `<button aria-expanded="true">`. |

---

## 6. Ferramentas e Referências (Etapa 4)

### 6.1 Ferramentas Utilizadas
1. **HTML5, CSS3 e JavaScript (ES6+):** desenvolvimento da interface responsiva e interativa sem dependência de frameworks pesados.
2. **Node.js (v24):** servidor HTTP local estático (`server.js`) e automação dos scripts de auditoria.
3. **Google Chrome & Chrome DevTools Protocol (CDP):** validação de árvore de acessibilidade, navegação por teclado (`Tab`), testes funcionais automatizados e capturas multi-resolução.
4. **Google Lighthouse:** auditoria automatizada de Performance, Acessibilidade, Boas Práticas e SEO (Desktop e Mobile).
5. **W3C Markup Validation Service (Nu HTML Checker) & W3C CSS Validation Service (Jigsaw):** validação formal de conformidade com os padrões HTML5 e CSS3.
6. **VLibras (Governo Federal):** integração do tradutor automático para Libras.
7. **Git e GitHub:** controle de versão e compartilhamento entre os integrantes da squad.

### 6.2 Referências
- BRASIL. **Design System Gov.br**. Ministério da Gestão e da Inovação em Serviços Públicos. Disponível em: <https://www.gov.br/ds/home>. Acesso em: dez. 2026.
- BRASIL. **VLibras — Tradução digital de conteúdo para Libras**. Governo Digital. Disponível em: <https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras>. Acesso em: dez. 2026.
- FERRAZ, Amanda. **Design da Experiência do Usuário (UX Design)**. Slides da disciplina Otimização de Software para Web. Vitória da Conquista: IFBA, 2026.
- INSTITUTO FEDERAL DE EDUCAÇÃO, CIÊNCIA E TECNOLOGIA DA BAHIA (IFBA). **Portal Oficial do IFBA**. Disponível em: <https://portal.ifba.edu.br/>. Acesso em: dez. 2026.
- NIELSEN, Jakob. **10 Usability Heuristics for User Interface Design**. Nielsen Norman Group, 1994 (atualizado em 2024). Disponível em: <https://www.nngroup.com/articles/ten-usability-heuristics/>. Acesso em: dez. 2026.
- W3C. **Web Content Accessibility Guidelines (WCAG) 2.2**. W3C Recommendation, 2023. Disponível em: <https://www.w3.org/TR/WCAG22/>. Acesso em: dez. 2026.
- W3C. **WAI-ARIA Authoring Practices Guide (APG): Carousel (Slide Show) Pattern**. Disponível em: <https://www.w3.org/WAI/ARIA/apg/patterns/carousel/>. Acesso em: dez. 2026.
