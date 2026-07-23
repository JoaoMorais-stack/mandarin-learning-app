# Mandarim do Zero - README do Projeto

## Caminho oficial

```powershell
cd "C:\Users\Administrator\Desktop\Projeto China"
```

## Status Prompt 11

O Prompt 11 priorizou a limpeza visual do Longzi:

- poses reprocessadas com transparencia real;
- contact sheet de QA em fundo claro, escuro e jade;
- componente `LongziMascotImage` sem fundo branco;
- checklist visual;
- base de audio placeholder;
- SRS local inicial para flashcards.

## Status Prompt 10B

O Prompt 10B corrige o aplicador e substitui o mascote SVG como caminho principal:

- `LongziMascotImage` e `LongziHint` carregam PNGs reais;
- as 4 imagens oficiais ficam preservadas como sheets;
- 43 poses foram recortadas para uso no app;
- Mood Engine decide pose por horario, progresso, licao, quiz, revisao e cultura;
- Welcome, Onboarding, Home, Trilha, Modulo, Licao, Quiz, Revisao, Flashcards, Dashboard, Perfil, Configuracoes e Favoritos usam Longzi PNG;
- docs de uso ficam em `docs/design/LONGZI-ASSETS-USO-NO-APP.md`.

## Status Prompt 10

O Prompt 10 consolidou Longzi como mascote oficial e preparou a arquitetura de conteudo/progresso:

- poses PNG em `assets/longzi`;
- componente `Mascot` com variantes;
- componente `LongziHint`;
- Longzi presente nas telas principais, incluindo estados vazios, bloqueados, erro e sucesso;
- servico de conteudo com Supabase opcional e fallback local;
- hooks de conteudo com TanStack Query;
- progresso local com modo demo/local/cloud, status de sync e fila pendente;
- docs em `docs/design/LONGZI-MASCOTE.md`, `docs/database/APLICAR-SUPABASE.md` e `docs/architecture/prompt-10-conteudo-progresso-supabase-longzi.md`.

## Status visual

O Prompt 9B criou uma identidade mais memoravel para o app:

- mascote original Longzi;
- ilustracoes leves em SVG;
- paleta com jade, selo vermelho, dourado e papel;
- cards visuais por contexto;
- telas principais com mais hierarquia, contraste e personalidade.

O foco segue mobile/Android, com largura maxima preservada para web preview.

## Funcionalidade preservada

Continuam locais e funcionais:

- modo demo;
- trilha local;
- progresso local;
- conclusao de licoes;
- quiz local;
- XP, nivel e streak;
- revisao e flashcards;
- favoritos;
- Settings;
- Supabase Auth quando `.env` existir.
- conteudo local quando Supabase nao estiver configurado.

## Validacao

```powershell
npm.cmd run typecheck
npm.cmd run lint
npx.cmd expo install --check
npx.cmd expo config --type public
.\validar-projeto.bat
```

Se `expo install --check` for bloqueado por `EACCES` de rede/permissao, o validador mostra aviso e segue com as demais validacoes.
