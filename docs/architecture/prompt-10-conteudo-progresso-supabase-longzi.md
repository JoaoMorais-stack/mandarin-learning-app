# Prompt 10 - Conteudo, Progresso e Longzi

## Objetivo

O Prompt 10 transforma Longzi em ativo visual oficial e prepara o app para conteudo/progresso via Supabase, mantendo fallback local completo.

## Longzi

A imagem enviada foi recortada em dez poses dentro de `assets/longzi`. O componente `Mascot` agora usa PNG real em vez de desenho vetorial generico.

As telas usam poses por contexto:

- Welcome e Perfil: feliz.
- Onboarding e Favoritos vazios: saudando.
- Home e Licao: ensinando.
- Trilha: cultura chinesa.
- Modulo bloqueado e Quiz: pensando.
- Erro comum e feedback incorreto: triste.
- Revisao, Dashboard e conclusoes: orgulhoso.
- Flashcards: comendo lamian.
- Configuracoes: descansando.
- Fechamentos e incentivo: encorajando.

## Conteudo

Nova camada:

- `src/services/content/contentService.ts`
- `src/features/content/useContent.ts`

Ela expõe:

- `getModules`
- `getModuleById`
- `getLessonsByModule`
- `getLessonById`
- `getQuizByLessonId`
- `getCharacters`
- `getVocabulary`
- `getPhrases`
- `getFlashcards`

Tambem foram adicionados auxiliares usados pelas telas:

- `getSectionsByLesson`
- `getQuizByIdOrLessonId`
- `getQuestionsForQuiz`

Quando Supabase esta configurado, o servico tenta carregar remoto. Se faltar tabela, chave, linha publicada ou rede, retorna conteudo local.

## Hooks

Os hooks usam TanStack Query:

- `useModules`
- `useModule`
- `useLessons`
- `useLesson`
- `useLessonQuiz`
- `useCharacters`
- `useVocabulary`
- `usePhrases`
- `useFlashcards`

Telas atualizadas para consumir hooks onde seguro: Home, Trilha, Modulo, Licao, Quiz, Revisao, Flashcards e Dashboard.

## Progresso

`src/store/localProgress.ts` agora diferencia:

- `progressMode`: `demo`, `local`, `cloud`
- `syncStatus`: `local`, `syncing`, `synced`, `error`, `not_configured`
- `pendingSyncQueue`: eventos locais aguardando sincronizacao futura

`src/features/progress/progressService.ts` oferece funcoes para salvar snapshot local, enviar resumo para `user_progress` e manter fallback quando Supabase nao esta pronto.

## Fora do escopo

- Migracoes automaticas.
- Seeds remotos novos.
- Sincronizacao bidirecional completa.
- SRS completo.
- Prompt 11.
