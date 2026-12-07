
# PLAN.md — Portfólio V2 · Minimalismo interativo

**Estado:** implementação em andamento.  
**Repositório:** `C:\dev\portfolio-rickluizms\frontend`  
**Branch de implementação:** `feat/portfolio-v2-interactive`

Implementação autorizada pelo pedido atual. O planejamento aprovado abaixo orienta as etapas.

## 1. Objetivo e decisões aprovadas

Evoluir o portfólio profissional de Luiz preservando sua identidade, conteúdo e organização. A V2 deve ser reconhecível como o mesmo site. O ganho visual virá da resposta ao ponteiro, da qualidade das transições e do cuidado com a leitura nos dois temas.

| Decisão | Direção aprovada |
|---|---|
| Background | Shader **Silk**, com dobras largas tom sobre tom, restrito à Hero. Centro visualmente calmo, iluminação lateral e reação sutil ao ponteiro. |
| Hero | Manter a digitação. Exibir **“Olá, eu sou o Luiz!”** e o subtítulo completos no primeiro quadro. Depois da pausa inicial, usar os sufixos profissionais existentes. |
| Sobre mim | Apresentar as quatro especialidades em sequência. A rolagem natural atualiza o índice. Os links do índice navegam até cada especialidade. |
| Projetos | Manter **Crypto Market Data Pipeline** como destaque e preservar a grade dos demais projetos. Aplicar spotlight apenas ao destaque. |
| Temas | Preservar Inter, a paleta neutra, o azul de ação e os temas claro e escuro. |
| Stack | Manter Next.js, React, TypeScript, Tailwind e o lockfile existentes. Previsão de **zero novos pacotes**. |
| Entrega | Validar em Preview Deployment da Vercel. A promoção para produção é uma decisão posterior. |

## 2. Linha de base e conteúdo a preservar

Na inspeção realizada durante o planejamento, `master`, `origin/master` e o HEAD remoto apontavam para `9fd70db`. O working tree estava limpo. Revalidar esse estado antes da implementação. Se este documento já estiver presente, preservá-lo ao preparar a branch.

A home usa Next.js 16.1.6 com App Router, React 19.2.3, TypeScript 5.9.3 e Tailwind CSS 4.2.0. O projeto já declara Framer Motion 12.34.3, Lucide, Radix, Recharts e o componente de visualização n8n. A configuração de build usa `output: 'standalone'`.

| Área | Linha de base |
|---|---|
| Composição | Header fixo com GitHub e alternância de tema. Ordem da home: Hero, Projetos, Sobre mim, Experiências, Estatísticas e Contato. Conteúdo com largura máxima predominante de `max-w-7xl` e margens laterais de 24 px. |
| Tipografia e cor | Inter confirmada no navegador. Hero centralizada, títulos com tracking fechado, texto secundário discreto, superfícies brancas ou quase pretas e azul nos estados ativos. |
| Hero | O título atual começa vazio. A digitação usa 111 ms por caractere. A fonte de verdade para os textos é `HERO_SUFFIXES`, em `lib/mock-data.ts`. Preservar também o subtítulo existente. |
| Projetos | Um projeto em destaque e quatro cards secundários na inspeção. A grade passa de uma para duas e três colunas. Preservar a paginação de seis itens, os links, o modal n8n e a rota `/cnpj-datalake`. |
| Sobre mim | `aboutSections` contém títulos, visão geral, atividades e resultado das quatro especialidades. Hoje um painel troca automaticamente a cada 15 segundos. Na V2, a pessoa controla o ritmo de leitura pela rolagem. |
| Experiências e contato | Preservar cargos, empresas, datas, descrições, tecnologias, ordem cronológica e destinos dos links. A linha cronológica já existe no desktop. |
| Estatísticas | Preservar gráficos, dados, skeleton e ação de nova tentativa. Na visita pública, a seção exibiu falha de carregamento. Testar sucesso e erro da API separadamente e registrar a condição do serviço durante a comparação. |

Preservar também os metadados, `lang="pt-BR"`, robots, sitemap, ícones e conteúdos de projeto. O trabalho visual não inclui reescrita editorial, criação de projetos ou atualização de informações profissionais. [Portfólio publicado](https://www.rickluizms.site/) · [Repositório](https://github.com/rickluizms/frontend-portfolio-rickluizms)

## 3. Referências visuais e seleção dos componentes

Na home do React Bits, o título ocupa uma área de contraste estável, a malha reage ao ponteiro em uma região de espaço livre e a demonstração de ondas fica em um quadro próprio. O princípio adotado é **delimitar onde o movimento pode ganhar contraste**. Na V2, as dobras ficam nas laterais da Hero e o spotlight segue os limites do projeto em destaque. [Home do React Bits](https://reactbits.dev/) · [Código da Hero examinada](https://github.com/DavidHDev/react-bits/blob/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/src/components/landingnew/Hero/Hero.jsx)

| Direção avaliada | Estética e compatibilidade | Decisão |
|---|---|---|
| **A · Geométrica** | Uma malha de pontos prolongaria a grade já presente no destaque. Uma versão própria em Canvas 2D poderia repousar quando o ponteiro para e usar CSS estático no touch. Magnet Lines orienta traços ao cursor. Grid Distortion exige uma imagem-base. | Alternativa de menor complexidade para uma futura superfície contínua. [Dot Grid](https://reactbits.dev/backgrounds/dot-grid) · [Magnet Lines](https://reactbits.dev/backgrounds/magnet-lines) · [Grid Distortion](https://reactbits.dev/backgrounds/grid-distortion) |
| **B · Orgânica** | Ondas ou fios oferecem deformação suave. A densidade das linhas exige ajuste em telas pequenas e junto a textos. O movimento contínuo também tem custo de renderização. | Alternativa considerada para a abertura. [Waves](https://reactbits.dev/backgrounds/waves) · [Threads](https://reactbits.dev/backgrounds/threads) |
| **C · Generativa** | Dobras largas criam profundidade com pouca cor. O enquadramento restrito à Hero oferece controle de custo, contraste e composição. | **Selecionada.** Usar Silk como base técnica e ShaderGradient como referência de textura e luz. [Silk](https://reactbits.dev/backgrounds/silk) · [ShaderGradient](https://shadergradient.co/) |

**Componentes selecionados:** incorporar a variante TypeScript/Tailwind de **Silk**. Usar **Spotlight Card**, **Fade Content**, **Animated Content** e a borda do **Magic Bento** como referências de comportamento para adaptações locais em CSS e React. [Spotlight Card](https://reactbits.dev/components/spotlight-card) · [Fade Content](https://reactbits.dev/animations/fade-content) · [Animated Content](https://reactbits.dev/animations/animated-content) · [Magic Bento](https://reactbits.dev/components/magic-bento)

A digitação já ocupa o papel de animação textual. Blur Text, Split Text e Shiny Text ficam fora da composição. Magnet e Dock servem apenas de referência para feedback de controles. Click Spark, Star Border, Particles, Balatro e Orb ficam fora da primeira entrega. Tilt, entradas em cascata e extensão do shader a outras seções são **experimentais**, sujeitos a uma decisão futura.

## 4. Especificação por seção

| Seção e prioridade | Implementação |
|---|---|
| **Hero · essencial** | Posicionar uma única camada decorativa atrás do conteúdo. Compor duas ou três dobras largas, luz lateral neutra e máscara suave atrás do texto. Começar com `speed=0.5`, `glow=0`, `clickRipple=false`, `intro=false` e baixo ruído. Usar opacidade inicial de 8% no claro e 12% no escuro. Fazer a textura desaparecer suavemente na borda inferior da Hero. |
| **Digitação · essencial** | Entregar nome e subtítulo no HTML inicial. Após a primeira pausa, iniciar o ciclo dos sufixos atuais. Reservar altura para a frase mais longa em cada breakpoint. Manter identificação estável para tecnologias assistivas e ocultar delas a camada que muda por caractere. Um controle discreto e acessível pausa ou retoma tanto a digitação quanto o shader. |
| **Projeto em destaque · essencial** | Preservar título, descrição, grade, tecnologias, CTAs e hierarquia. Substituir escala por scroll e luzes pulsantes por um spotlight de raio inicial de 160 px e opacidade máxima de 7%. Manter o texto com opacidade integral. A seta do GitHub pode avançar 2 px no hover ou foco. |
| **Outros projetos · essencial** | Preservar estrutura, links e paginação. Substituir o aumento de escala de 1,03 por elevação máxima de 2 px e transição de borda. Usar `focus-within` para identificar o card cujo link recebeu foco. |
| **Sobre mim · essencial** | Renderizar no HTML os quatro blocos de `aboutSections`, em ordem. Usar índice lateral sticky no desktop e índice compacto de âncoras no mobile. Cada destino recebe `id` estável e `scroll-margin` para o cabeçalho. Atualizar o indicador e `aria-current="location"` conforme cada título cruza o terço superior da viewport. Preservar a última seleção até a saída da seção. Rolagem passiva não desloca o foco. |
| **Experiências · complementar** | Reutilizar a linha cronológica e a hierarquia existentes. Aplicar uma entrada única por item, com deslocamento máximo de 6 px. Manter as informações legíveis durante a transição. |
| **Estatísticas · essencial para compatibilidade** | Usar superfície estável atrás de eixos, legendas e tooltips. Preservar carregamento, sucesso, falha e nova tentativa. |
| **Header e contato · essencial** | Preservar posição e destinos. Aplicar transições de cor, foco visível e deslocamento de até 2 px nas setas. Na alternância de tema, usar uma troca breve de opacidade entre os ícones de sol e lua. |

**Tempos iniciais:** pressão de 80–100 ms, hover e foco de 140–180 ms, indicador de categoria de 180–220 ms e entradas por scroll de 280–360 ms. Usar `ease-out` nas respostas diretas e `cubic-bezier(.22,1,.36,1)` nas entradas. No shader, buscar resposta ao ponteiro em cerca de 180 ms e retorno ao repouso em 400 ms. Aplicar rolagem suave nativa apenas a âncoras acionadas pela pessoa.

## 5. Arquitetura, arquivos e restrições

| Arquivo ou grupo | Responsabilidade |
|---|---|
| `components/hero/hero.tsx` | Preservar a composição, entregar o conteúdo inicial, coordenar digitação e pausa e carregar a camada gráfica sob demanda. Limpar intervalos e timeouts, inclusive os das pausas entre sufixos. |
| `components/hero/silk-background.tsx` **(novo)** | Conter a adaptação local de Silk, o ciclo de vida de WebGL 2, o limite de resolução e a reação ao ponteiro. Manter referência à revisão de origem e incluir o aviso de copyright e a licença que acompanham a cópia. |
| `app/globals.css`, `app/layout.tsx`, `components/header/header.tsx` | Centralizar tokens de cor e movimento, estilo do fallback, foco e movimento reduzido. Resolver o tema salvo antes da primeira pintura, com preferência do sistema como padrão. Atualizar a luz do shader ao trocar de tema sem reiniciar a digitação. |
| `components/projects/flagship-project.tsx`, `components/projects/projects.tsx` | Implementar o spotlight com gradiente CSS e coordenadas locais. Ajustar hover e foco dos cards. |
| `components/about/about.tsx` | Substituir o intervalo automático pela lista de blocos, âncoras e observação da categoria ativa. Reutilizar os dados existentes. |
| `components/ui/reveal.tsx` **(novo)**, componentes de Experiências, Estatísticas e Contato | Consolidar entradas por viewport com `IntersectionObserver` e CSS. Conteúdo visível por padrão, inclusive quando a inicialização do efeito falhar. |

A revisão de Silk examinada usa WebGL 2 diretamente e importa apenas React. Fixar a origem em `c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3`. Sua licença é **MIT + Commons Clause** e permite incorporação em um site sob as condições publicadas. As variantes oficiais dos reveals usam GSAP e ScrollTrigger. O comportamento selecionado cabe em CSS e `IntersectionObserver`. Assim, a implementação dispensa instalar GSAP, OGL, Three.js, React Three Fiber ou um segundo pacote de Motion. [Fonte de Silk](https://github.com/DavidHDev/react-bits/blob/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/src/ts-tailwind/Backgrounds/Silk/Silk.tsx) · [Licença da revisão](https://github.com/DavidHDev/react-bits/blob/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/LICENSE.md)

**Renderização e degradação**

- Preservar página e layout como Server Components. Isolar acesso a `window`, mídia, armazenamento, ponteiro e WebGL nos pontos que exigem cliente. O primeiro HTML deve ser determinístico.
- Entregar a composição estática da Hero em CSS. Verificar visibilidade, preferência de movimento e capacidade de interação antes de importar o shader. Exibir o canvas somente após o primeiro quadro válido. Usar `aria-hidden` e `pointer-events: none` na camada decorativa.
- Limitar o shader a **30 fps e DPR máximo de 1,5**. Pausar fora da viewport e em aba oculta. Se a taxa ficar abaixo de 24 fps por dois segundos de atividade, reduzir a resolução uma vez. Se a queda persistir, ativar o fallback estático.
- Usar textura fixa em touch, com movimento reduzido, WebGL 2 indisponível ou perda de contexto. Em `prefers-reduced-motion`, apresentar identificação estável, âncoras instantâneas e feedback por cor. Limpar listeners, observers, timers, frames e recursos gráficos ao desmontar.
- Derivar cores de `--background`, `--foreground`, `--muted` e `--primary`. Evitar neon, partículas decorativas, brilho pulsante, cursor personalizado, scroll hijacking e movimento simultâneo em vários componentes. Manter a leitura completa quando os efeitos estiverem desativados.

## 6. Sequência de implementação e Preview Deployment

1. **Preparar a branch após autorização de implementação.** Reconferir branch, HEAD e working tree. A primeira alteração de desenvolvimento será `git switch -c feat/portfolio-v2-interactive` a partir da `master` verificada. Preservar alterações legítimas encontradas no checkout.
2. **Medir a V1.** Registrar capturas nos dois temas, bytes de JavaScript inicial, três medições mobile sob condições idênticas e um perfil de interação. Registrar também o estado da API de estatísticas. Usar essa linha de base para a comparação final.
3. **Entregar a Hero primeiro.** Implementar conteúdo inicial e fallback CSS, digitação e pausa. Acrescentar Silk, tratamento dos temas e degradação por capacidade. Validar esta etapa antes de distribuir animações pelas demais seções.
4. **Refinar os componentes existentes.** Implementar spotlight, bordas, foco e estados de pressão. Em seguida, migrar o “Sobre mim”, validar as quatro âncoras e aplicar os reveals complementares.
5. **Gerar a prévia.** O repositório inclui Docker e Compose preparado para Easypanel/Traefik. O commit inspecionado também apresenta um deploy concluído da Vercel. Antes do push, verificar no projeto Vercel a branch de produção, a raiz do frontend, a habilitação de Preview e as variáveis da API. Verificar CORS para a origem da prévia e manter o identificador de analytics de produção fora desse ambiente. Se a integração Git estiver desconectada, usar a CLI em modo Preview vinculada ao projeto existente. [Deploy associado ao commit](https://vercel.com/rickluizms-projects/frontend-portfolio-rickluizms/4kwsfduNBwmQoT2FxyetZoNaCENs) · [Ambientes da Vercel](https://vercel.com/docs/deployments/environments)
6. **Entregar para revisão.** Fornecer URL do Preview, commit testado, comparação visual V1/V2, resultados dos testes e limitações observadas. Preservar branch, domínio e deploy de produção até decisão explícita de promoção.

## 7. Critérios de aceitação

| Verificação | Condição de aceite |
|---|---|
| **Identidade e responsividade** | Comparar V1 e V2 em **360, 390, 768 e 1440 px**, nos dois temas. Preservar textos, ordem, projetos e destinos. Nome e subtítulo legíveis no primeiro quadro. Sem salto perceptível ao trocar sufixos ou overflow horizontal da página. |
| **Hero e renderização** | No máximo um canvas ativo. Nenhum frame do shader após sair da Hero ou ocultar a aba. Pausa acessível interrompe shader e digitação. Testar touch, GPU lenta, WebGL indisponível, perda de contexto, alternância de tema e retorno à rota. |
| **Especialidades e teclado** | Os quatro links funcionam por teclado e URL com fragmento. O indicador acompanha a leitura nos dois sentidos. O cabeçalho não encobre o título de destino. A pessoa pode parar em qualquer bloco sem troca automática. |
| **Contraste e acessibilidade** | Contraste mínimo de **4,5:1** para texto normal e **3:1** para texto grande, inclusive sobre a dobra mais clara. Foco visível nos controles. Movimento reduzido respeitado. O leitor de tela não anuncia cada caractere digitado. |
| **Projetos e integrações** | Links, rota `/cnpj-datalake` e visualizador n8n funcionam. Escape fecha o modal e devolve foco ao acionador. Preservar a paginação de seis itens, validando-a com dados temporários de teste se o catálogo continuar menor. Verificar estados de sucesso, erro e nova tentativa das estatísticas. |
| **Performance** | Até **5 KB gzip adicionais de JavaScript inicial** na home em relação à linha de base. Shader em chunk assíncrono separado. Comparar medianas de três execuções equivalentes. Metas de campo no p75: **LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1**. No Preview, registrar LCP, CLS e latência das interações roteirizadas. A confirmação do INP de campo depende de tráfego real. [Core Web Vitals](https://web.dev/articles/vitals) |
| **Build, SEO e isolamento** | Executar `npm run lint`, `npx tsc --noEmit` e `npm run build`. Verificar `/`, `/cnpj-datalake`, metadados, robots e sitemap. Conferir a URL da prévia e confirmar que o domínio público continua servindo a versão anterior. |

**Pendências de validação:** configuração efetiva da Vercel, disponibilidade da API para a origem de Preview e custo do shader em hardware real. A calibração final das dobras deve ser feita com nome e subtítulo presentes, comparando os dois temas. Se o perfil de um dispositivo exceder o orçamento gráfico ou comprometer o contraste, a textura estática é a apresentação aprovada para esse perfil.


## 8. Progresso da implementação

- [x] Etapa 1: branch criada a partir de 9fd70db; HEAD remoto conferido. PLAN.md preexistente preservado.
- [x] Etapa 2: capturas V1 em 360/390/768/1440 nos dois temas, três medições mobile (CPU 4×, latência 150 ms, 200 KB/s) e JS inicial gzip registrados em docs/validation/v1. Build original aprovado; lint original com quatro erros preexistentes (Header e n8n).
- [x] Etapa 3: HTML inicial completo, pausa coordenada, tema pré-pintura e Silk assíncrono com limite de 30 fps/DPR 1,5 e fallback. TypeScript/build aprovados. Testes de navegador aprovados: pausa de texto/GPU, persistência de tema, perda de contexto, saída da Hero, movimento reduzido e WebGL indisponível. Capturas e resultados em docs/validation/hero-*.
- [x] Etapa 4: spotlight CSS local, cards com elevação de 2 px/foco, quatro especialidades no HTML com âncoras/índice sticky e reveals únicos de 6 px. Testes de teclado, fragmento direto, foco passivo, n8n/Escape/retorno do foco e estatísticas erro→retry→sucesso aprovados. Lint sem erros/avisos, TypeScript e build aprovados.
- [ ] Etapa 5: validações e Preview Vercel.


### Evidências parciais de validação

- JS inicial: V1 379.486 B gzip; V2 339.981 B gzip (−39.505 B). Silk em chunk dinâmico.
- Três execuções mobile equivalentes: mediana LCP V1 5.640 ms / V2 1.308 ms; CLS mediano V1 0,0335 / V2 0,0295. Medições locais de laboratório; INP de campo depende de tráfego real.
- Sem overflow em 360, 390, 768 e 1440 px nos temas claro/escuro.
- Vercel conferida: projeto existente, raiz padrão, produção master, integração Git presente, sem variáveis cadastradas. API configurada inacessível a partir deste ambiente; sucesso/erro/retry testados com respostas controladas. CORS real ainda não confirmado.
