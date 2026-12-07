# Redesign Acessível e Responsivo do Portal Oficial do IFBA (Projeto Web — Etapa 3)

Proposta completa de redesign da página inicial do **Instituto Federal de Educação, Ciência e Tecnologia da Bahia (IFBA)** desenvolvida como parte da atividade **Hub de Inovação** da disciplina **Otimização de Software para Web** (Pós-graduação em Desenvolvimento Web — IFBA, Campus Vitória da Conquista).

O projeto evolui o diagnóstico técnico da **Etapa 1** (16 problemas catalogados, 2 personas e 3 storyboards) e o protótipo parcial da **Etapa 2**, entregando uma interface completa, responsiva e acessível fundamentada nos três pilares da atividade: **Design de Interação**, **Design de Navegação** e **Design de Interface**.

---

## Resultados das Validações Automatizadas

| Ferramenta / Auditoria | Resultado (Etapa 3) | Evidência |
| --- | --- | --- |
| **W3C Nu HTML5 Validator** | **0 erros, 0 avisos** | [`evidencias/w3c-results.json`](evidencias/w3c-results.json) |
| **W3C CSS3 Validator (Jigsaw)** | **Válido — 0 erros** | [`evidencias/w3c-results.json`](evidencias/w3c-results.json) |
| **Google Lighthouse — Desktop** | **95** Perf · **100** Acessibilidade · **96** Boas Práticas · **100** SEO | [`evidencias/lighthouse-summary.json`](evidencias/lighthouse-summary.json) |
| **Google Lighthouse — Mobile** | **84** Perf · **100** Acessibilidade · **96** Boas Práticas · **100** SEO | [`evidencias/lighthouse-summary.json`](evidencias/lighthouse-summary.json) |
| **Responsividade (Reflow WCAG 1.4.10)** | **0 px de overflow horizontal** em `360px`, `390px`, `768px` e `1366px` | [`evidencias/audit-results.json`](evidencias/audit-results.json) |
| **Testes de Interação (Personas Camila e Lúcia)** | Busca por "Jacobina", Licenciaturas visível, Pausa do carrossel, Abas editoriais, Alto contraste AAA e Menu móvel aprovados | [`evidencias/audit-results.json`](evidencias/audit-results.json) |

> **Observação sobre Boas Práticas (96/100):** a única auditoria descontada no Lighthouse (`image-aspect-ratio`) pertence exclusivamente ao recurso externo `vlibras-popup.webp` renderizado no Shadow DOM do widget oficial do governo federal (`vlibras.gov.br`), sem qualquer erro de console ou de imagem no código do projeto.

---

## Todos os 16 Problemas Atendidos (P-01 a P-16)

- **P-01 (Menu extenso e acionador móvel):** menu lateral de 67 links substituído por 7 entradas orientadas a tarefa; botão móvel `<button>` semântico com `aria-expanded`, `aria-controls` e fechamento via tecla `Escape`.
- **P-02 (Tarefas centrais abaixo de conteúdo editorial):** bloco **"O que você procura no IFBA?"** com Processos Seletivos, Cursos, Campi e Serviços posicionado na primeira tela (`1366×768` e `390×844`).
- **P-03 (Topo sobrecarregado):** remoção de redes sociais do cabeçalho, links de salto acessíveis tanto no desktop quanto no celular, barra governamental responsiva sem estourar largura e busca em destaque.
- **P-04 (Conteúdo repetido e destinos divergentes):** remoção de links duplicados (HTTP/HTTPS e rótulos repetidos), correção do destino do SUAP no rodapé e distinção clara entre **E-mail institucional (Google Workspace)** e **Webmail institucional (Zimbra)**.
- **P-05 (Rodapé extenso e oculto no mobile):** rodapé enxuto com 4 colunas temáticas visíveis e empilháveis em todas as larguras (`360px`, `390px`, `768px`, `1366px`) + botão acessível "Voltar ao topo".
- **P-06 (Notícias fragmentadas em 5 blocos):** consolidação de *Destaques*, *Lista de manchetes*, *Notas e comunicados*, *Acontece na Reitoria* e *Campus em foco* em um único bloco editorial com filtros acessíveis, resumo curto e etiquetas de categoria em todos os itens.
- **P-07 (Ausência de H1 e hierarquia quebrada):** `<h1>` único no topo do `<main>`, seguido de `<h2>` para seções e `<h3>` para cartões/subseções, substituindo a imagem "Notas e comunicados" por título textual real.
- **P-08 (Unidades: só mapa clicável sem lista):** buscador interativo de **23 campi** por cidade (com tolerância a acentos e `aria-live="polite"`) e filtro por Território de Identidade, mantendo o mapa da Bahia como complemento visual com link textual explícito (resolve o **Storyboard 2 — Camila busca Jacobina**).
- **P-09 (Licenciatura sem nome acessível):** seção completa com todas as **12 modalidades de cursos** filtráveis e texto visível para **Cursos Superiores de Licenciatura** (resolve o **Storyboard 1 — Camila procura licenciaturas**).
- **P-10 (Atalhos de imagem com nome de arquivo/vazio):** 19 serviços do Acesso Rápido agrupados por público (*Mais acessados*, *Estudantes*, *Servidores*, *Transparência*, *Todos*), 6 documentos institucionais com indicação `(PDF)` e 9 órgãos parceiros (corrigindo `senasefe` para **SINASEFE IFBA**) com rótulos textuais reais (resolve o **Storyboard 3 — Lúcia acessa o SUAP e e-mail**).
- **P-11 (Redes sociais com URL como nome):** consolidação no rodapé com rótulos descritivos (`IFBA no Instagram (@ifbaoficial)`, `TV IFBA no YouTube`, `Vozes do IFBA no Spotify`, `IFBA no Facebook`).
- **P-12 (QR Code e-MEC sem link adjacente):** cartão dedicado visível em desktop e celular exibindo o QR Code com texto alternativo e botão textual adjacente para consulta direta ao cadastro no e-MEC.
- **P-13 (Carrossel sem pausa persistente e seletores numéricos):** carrossel conforme WAI-ARIA APG com botão persistente **Pausar/Retomar rotação**, pausa automática por foco/ponteiro e `prefers-reduced-motion`, botões Anterior/Próximo (`44×44px`), seletores nomeados pelo assunto com navegação por setas e conteúdo textual real fora das imagens.
- **P-14 (Alto contraste sem estado):** botão `<button aria-pressed>` com persistência em `localStorage`, modo WCAG AAA (preto, branco e amarelo) e bônus de ajuste de tamanho de fonte (`A-`, `A`, `A+`) para baixa visão.
- **P-15 (VLibras ausente):** integração progressiva do widget oficial **VLibras** (`vlibras.gov.br`) com link informativo na barra de acessibilidade, mantendo o HTML estático 100% válido no W3C.
- **P-16 (Rótulos inconsistentes e "Saiba mais"):** padronização em caixa de frase e eliminação total de links genéricos como "Saiba mais" e "Clique aqui!".

---

## Como Executar Localmente

Pré-requisito: **Node.js 18+** (sem necessidade de instalar dependências externas).

```powershell
cd portal-ifba-redesign
npm start
```

Abra [http://127.0.0.1:8000/](http://127.0.0.1:8000/) no navegador. Para alterar a porta:

```powershell
$env:PORT=8080; npm start
```

---

## Estrutura do Projeto

- `index.html` — Estrutura semântica HTML5 (0 erros no W3C Validator).
- `style.css` — Design System responsivo, contraste WCAG AA/AAA e modo de alto contraste (0 erros no W3C CSS Validator).
- `script.js` — Interações acessíveis (filtros, busca de campi, carrossel WAI-ARIA APG, alto contraste, fonte, menu móvel e VLibras).
- `server.js` — Servidor HTTP local em Node.js puro.
- `assets/` — Recursos visuais otimizados e `favicon.svg`.
- `evidencias/` — Capturas de evolução (Etapa 2 vs Etapa 3) e relatórios automatizados (Lighthouse, W3C e Chrome CDP).
- `docs/RELATORIO_EVOLUCAO_DE_PARA.md` — Relatório técnico completo De/Para + Ferramentas e Referências (Etapa 4).
- `docs/ROTEIRO_VIDEO_PITCH.md` — Roteiro do Vídeo Pitch (5 a 10 minutos) + Prompt para Banca Simulada com IA.

---

## Ferramentas e Referências (Etapa 4)

### Ferramentas Utilizadas
- **HTML5, CSS3 e JavaScript (Vanilla ES6+)** com servidor local em **Node.js**.
- **Google Chrome & Chrome DevTools Protocol (CDP)** para inspeção do DOM, árvore de acessibilidade, sequência de foco por teclado (`Tab`) e capturas multi-viewport (`360px`, `390px`, `768px`, `1366px`).
- **Google Lighthouse** para auditoria automatizada de Performance, Acessibilidade, Boas Práticas e SEO.
- **W3C Markup Validation Service (Nu HTML Checker)** e **W3C CSS Validation Service (Jigsaw)** para validação de padrões Web.
- **VLibras (Governo Federal)** para tradução automática para Língua Brasileira de Sinais.
- **Git e GitHub** para versionamento e colaboração da squad.

### Referências
- BRASIL. **Design System Gov.br**. Disponível em: <https://www.gov.br/ds/home>.
- BRASIL. **VLibras — Suíte de Acessibilidade em Libras**. Disponível em: <https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras>.
- FERRAZ, Amanda. **Design da Experiência do Usuário (UX Design)**. Material didático da disciplina Otimização de Software para Web, IFBA Campus Vitória da Conquista, 2026.
- INSTITUTO FEDERAL DA BAHIA (IFBA). **Portal Oficial do IFBA**. Disponível em: <https://portal.ifba.edu.br/>.
- NIELSEN, Jakob. **10 Usability Heuristics for User Interface Design**. Nielsen Norman Group. Disponível em: <https://www.nngroup.com/articles/ten-usability-heuristics/>.
- W3C. **Web Content Accessibility Guidelines (WCAG) 2.2**. Disponível em: <https://www.w3.org/TR/WCAG22/>.
- W3C. **WAI-ARIA Authoring Practices Guide (APG): Carousel Pattern & Patterns**. Disponível em: <https://www.w3.org/WAI/ARIA/apg/>.
