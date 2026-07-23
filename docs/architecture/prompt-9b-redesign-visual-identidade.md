# Prompt 9B - Redesign visual, identidade e mascote

## Problemas visuais encontrados

- A paleta estava correta, mas ainda plana e quase monocromatica.
- Muitas telas pareciam listas de cards com texto.
- Faltavam elementos memoraveis de marca.
- O app nao tinha mascote nem ilustracoes.
- Trilha, Home e Dashboard funcionavam, mas nao pareciam uma experiencia comercial.
- O web preview podia parecer largo e sem energia.
- `AppCard` usava `shadow*` no web, gerando warning.

## Nova direcao visual

A identidade Linha Clara ganhou mais personalidade:

- jade/teal como base;
- vermelho selo para acento;
- dourado para conquista;
- fundos de papel quente no modo claro;
- fundos carvao/jade escuro no modo escuro;
- cards por contexto: hero, lesson, quiz, review e achievement.

## Mascote

Foi criado `Longzi`, um pequeno dragao-jade minimalista e original, implementado em SVG via `src/components/illustrations/Mascot.tsx`.

Ele aparece em:

- Welcome;
- Onboarding;
- Home;
- Revisao concluida;
- Dashboard;
- Perfil;
- Configuracoes.

## Componentes de ilustracao

Criados em `src/components/illustrations`:

- `Mascot.tsx`;
- `ChinaMountains.tsx`;
- `LanternAccent.tsx`;
- `BrushStroke.tsx`;
- `ToneWaves.tsx`;
- `HanziPattern.tsx`.

Todos usam formas simples, sem imagens externas e sem assets protegidos.

## Telas melhoradas

- Welcome: hero com Longzi, montanhas, proposta clara e CTAs.
- Onboarding: fluxo visual com slide atual, progresso e exemplos.
- Home: central do aluno com plano de hoje, mascote, XP e revisao.
- Trilha: jornada com cards mais desejaveis.
- Modulo: hero do modulo e licoes com status mais visual.
- Licao: blocos de conteudo por tipo, hanzi grande, dica e erro comum.
- Quiz: pergunta e feedback com mais contraste e resultado com mascote.
- Revisao/Flashcards: treino mais vivo, cards maiores e conclusao visual.
- Dashboard: progresso com conquista e estatisticas mais claras.
- Perfil/Configuracoes: mais personalidade e melhor organizacao.

## Consistencia visual

Use os tons do `AppCard` por intencao:

- `hero` para entrada/contexto principal;
- `lesson` para conteudo didatico;
- `quiz` para perguntas/exercicios;
- `review` para pratica;
- `achievement` para progresso e conclusao.

## Limitacoes

- Ilustracoes sao vetoriais simples, nao uma direcao de arte final.
- Nao ha animacoes reais ainda.
- Audio, SRS completo e backend continuam fora do escopo.

## Proximos passos

No Prompt 10, se for pedido, conectar conteudo/progresso ao Supabase mantendo modo demo e identidade visual.

