# Comando para o Antigravity (Modo Planning)

Quero construir meu novo portfólio neste projeto React + Vite + Tailwind CSS v4.
Abaixo estão o meu conteúdo (use o texto exatamente como escrevi, sem reescrever ou inventar métricas), minhas referências e o meu briefing com estilo, layout e o que eu NÃO quero.
Antes de escrever qualquer linha de código, me mostre um plano detalhado: quais componentes você vai criar, como será a estrutura de cada seção e quais variáveis de cores e fontes vai configurar no `@theme` do CSS.

---

# Sobre mim

Olá! Eu sou o Airam D'Avilla, estudante do 3º ano do Ensino Médio e do 3º semestre do curso Técnico em Desenvolvimento de Sistemas no SENAI. Desenvolvo aplicações web responsivas, interfaces acessíveis e APIs conectadas a bancos de dados. No curso, construí uma landing page instalável (PWA) para inscrições de evento e atuei no desenvolvimento de um sistema de notificações em grupo. Meu foco é escrever código limpo, semântico e bem estruturado.

# Projetos

## Landing page de evento

O que é: Página web responsiva e instalável (PWA) criada para divulgação e cadastro de participantes em um evento.
O que eu fiz: Desenvolvi toda a interface responsiva mobile-first, a estruturação semântica em React e a configuração de manifesto/service worker para instalação no celular.
Tecnologias: React, Vite, Tailwind CSS, PWA
Link: https://lp-game-jam-oc-48h-airam.vercel.app/
Código: https://github.com/Airam-D/lp-GameJam_OC_48h-Airam

## Sistema de Notificações (projeto em grupo)

O que é: Aplicação desenvolvida em equipe para envio, organização e gerenciamento de notificações de usuários.
A minha parte: Implementei as rotas e regras de negócio no back-end com Node.js, a modelagem/consultas no banco de dados SQL e a integração com os componentes de interface.
Tecnologias: React, Node.js, JavaScript, SQL, Tailwind CSS
Código: https://github.com/Airam-D/notificacoes-api-copia

## Automação e APIs (Projetos do Curso)

O que é: Conjunto de scripts de automação e APIs RESTful criados durante as aulas práticas do curso técnico no SENAI.
O que eu fiz: Desenvolvi fluxos automatizados em JavaScript/Node.js e estruturação de servidores para resolução de desafios de lógica e integração de dados.
Tecnologias: Node.js, JavaScript, SQL, Git
Código: https://github.com/airamdavilla

# O que eu sei usar

* **Front-end:** HTML5, CSS3, JavaScript (ES6+), React, Vite, Tailwind CSS v4, Figma (prototipação e leitura de layout)
* **Back-end & Dados:** Node.js, criação de APIs REST, bancos de dados relacionais (SQL)
* **Ferramentas & Práticas:** Git, GitHub, Vercel, Clean Code, Metodologias Ágeis/Ativas

# Contato

E-mail: davillaairam@gmail.com
GitHub: https://github.com/Airam-D
LinkedIn: https://www.linkedin.com/in/airam-davilla-94551a382/

---

# Referências

| Referência Link | O que eu quero levar (específico!) |
| :--- | :--- |
| https://minimal.gallery | Layout claro e editorial, com bastante respiro entre as seções e tipografia forte no topo alinhada à esquerda. |
| https://onepagelove.com | Projetos listados verticalmente um abaixo do outro, separados apenas por uma linha horizontal fina (`border-b`), sem cartões com sombra. |
| https://bestfolios.com | Cabeçalho de navegação discreto em uma linha só no topo, com âncoras diretas e apenas uma cor sólida de destaque para links e estados de foco. |

---

# Briefing do portfólio

## Estilo

* **Em três palavras, o meu portfólio é:** escuro, técnico, direto.
* **Cores (no `@theme`):** `#09090b` (fundo principal preto-carvão profundo `--color-bg`), `#121216` (superfície elevada `--color-surface`), `#f4f4f5` (texto principal `--color-ink`), `#a1a1aa` (texto secundário `--color-muted`), `#10b981` (verde-esmeralda técnico `--color-accent`).
* **Fonte (Google Fonts):** "Space Grotesk" nos títulos (`h1`, `h2`, `h3`), "Inter" no texto corrido e "JetBrains Mono" (`--font-mono`) em tags técnicas, numerações e metadados.

## Layout

* **O topo da página:** Cabeçalho fixo translúcido escuro (`bg-bg/85 backdrop-blur-md border-b border-white/10`). A seção `#sobre` usa uma grade arquitetônica sutil em CSS puro (linhas de `1px` em branco com `4%` de opacidade), tag técnica em monospace acima do `h1` (`SENAI • Técnico em Desenvolvimento de Sistemas`), `h1` grande em branco puro, subtítulo em `--color-accent`, apresentação e botões estilizados (principal sólido em `#10b981` com texto escuro e secundário escuro com borda).
* **Os projetos aparecem como:** Blocos horizontais largos (`bg-surface border border-white/10 rounded-xl`) em grade assimétrica de 2 colunas no desktop, com transição suave na borda ao passar o mouse (`hover:border-accent/60`), numeração em monospace (`01`, `02`, `03`), badges escuras para tecnologias e links destacados para "Ver projeto ↗" e "Código no GitHub ↗".
* **Habilidades e Contato:** "O que eu sei usar" em 3 painéis escuros numerados (`01 /`, `02 /`, `03 /`) e seção "Contato" em painel escuro de destaque com e-mail em tipografia grande e links estruturados para GitHub e LinkedIn.
* **Um elemento só meu:** Minha foto pessoal (`public/foto-perfil.png`) em moldura escura com borda dupla/deslocada (`ring-1 ring-white/15` + detalhe em `--color-accent`), acompanhada de legenda em fonte monospace indicando minha formação atual (3º ano do Ensino Médio + 3º semestre Técnico em Desenvolvimento de Sistemas no SENAI).

## O que NÃO quero

* Sem gradientes roxo/rosa/azul nos textos, botões ou fundos
* Sem emojis em nenhum título ou botão
* Sem números inventados (como "+10 projetos" ou "+500h") ou frases clichês ("apaixonado por tecnologia", "transformando ideias em realidade")
* Sem animações de entrada (`fade-in` / scroll reveal) nos blocos da página

## Técnico

* React + Vite + Tailwind CSS v4 (configurando cores e fontes exclusivamente via `@theme` no CSS, sem `tailwind.config.js`)
* Página única (`Single Page`) com navegação por âncoras (`#sobre`, `#projetos`, `#habilidades`, `#contato`)
* Acessível: apenas um `h1` na página, contraste mínimo AA entre texto e fundo, anel de foco visível na navegação por teclado (`focus-visible`) e atributo `alt` descritivo na foto
* Responsivo mobile-first, funcionando perfeitamente a partir de `360px` de largura