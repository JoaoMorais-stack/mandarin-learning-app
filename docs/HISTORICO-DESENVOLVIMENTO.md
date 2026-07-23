# Mandarim do Zero

Projeto Expo/React Native localizado em:

```powershell
cd "C:\Users\Administrator\Desktop\Projeto China"
```

## Status Prompt 11

O Prompt 11 corrige profissionalmente os assets PNG do Longzi e inicia bases simples de audio e SRS.

Criado ou atualizado:

- `tools/mascot/extract-longzi-poses.py`;
- 43 poses PNG reprocessadas com canal alpha;
- preview em `src/assets/mascot/longzi/preview/longzi-contact-sheet.png`;
- HTML de preview em `docs/design/longzi-assets-preview.html`;
- checklist `docs/design/LONGZI-QA-CHECKLIST.md`;
- `LongziMascotImage` com wrapper transparente, `compact` e fallback;
- Mood Engine com variantes aprovadas;
- base de audio em `src/services/audio` e `src/assets/audio`;
- SRS local inicial em `src/features/review/srs.ts`;
- Flashcards conectados ao agendamento local.

Por restricao de escrita deste ambiente, o Prompt 11 foi entregue como patch aplicavel em Documentos.

## Status Prompt 10B

O Prompt 10B corrige o aplicador do Prompt 10 e transforma Longzi PNG no mascote principal do app.

Criado ou atualizado:

- aplicadores seguros `aplicar-prompt10.bat` e `aplicar-prompt10b.bat`;
- 4 sheets oficiais em `src/assets/mascot/longzi/sheets`;
- 43 poses PNG em `src/assets/mascot/longzi/poses`;
- componente `LongziMascotImage` usando `Image` do React Native;
- `Mascot` mantido apenas como compatibilidade, sem SVG como principal;
- `LongziHint` usando PNGs;
- Mood Engine em `src/features/mascot/longziMoodEngine.ts`;
- telas principais usando `LongziMascotImage` e poses contextuais;
- documentacao em `docs/design/LONGZI-ASSETS-USO-NO-APP.md`.

Por restricao de escrita do ambiente Codex, este Prompt 10B foi entregue como patch aplicavel em Documentos.

## Status Prompt 10

O Prompt 10 adicionou Longzi como mascote oficial em PNG, preparou a camada de conteudo Supabase com fallback local e evoluiu o progresso para futura sincronizacao.

Criado ou atualizado:

- ativos `assets/longzi` com dez poses do Longzi recortadas da imagem de referencia;
- `Mascot` com `variant`, `size`, `mood`, `withAccessory` e `style`;
- `LongziHint` para dicas, estados vazios, erros e sucesso;
- Longzi presente em Welcome, Onboarding, Home, Trilha, Modulo, Licao, Quiz, Revisao, Flashcards, Dashboard, Perfil, Configuracoes e Favoritos;
- camada `src/services/content` com Supabase opcional e fallback local;
- hooks `src/features/content` usando TanStack Query;
- `src/features/progress/progressService.ts` para snapshot local e envio futuro a `user_progress`;
- `src/store/localProgress.ts` com modo demo/local/cloud, status de sync e fila pendente;
- documentacao em `docs/design`, `docs/database` e `docs/architecture`.

O app nao exige `.env` nem migracao para abrir. Se Supabase nao estiver configurado, usa conteudo e progresso locais.

## Status Prompt 9B

O Prompt 9B reforcou a identidade visual do app sem alterar a logica principal validada no Prompt 9.

Criado ou atualizado:

- mascote original `Longzi`, um pequeno dragao-jade minimalista;
- componentes SVG em `src/components/illustrations`;
- paleta Linha Clara mais viva, com jade, selo vermelho, dourado e papel;
- cards com tons de hero, licao, quiz, revisao e conquista;
- Welcome, Onboarding, Home, Trilha, Modulo, Licao, Quiz, Revisao, Flashcards, Dashboard, Perfil, Configuracoes e Favoritos redesenhados;
- warning web de shadow contornado com `boxShadow` no web e sombra nativa no Android/iOS;
- documentacao visual em `docs/architecture/prompt-9b-redesign-visual-identidade.md`.

Supabase Auth, modo demo, progresso local, quizzes, flashcards e favoritos continuam funcionando como no Prompt 9.

## Como rodar

```powershell
.\rodar-app.bat
```

## Como validar

```powershell
.\validar-projeto.bat
```
