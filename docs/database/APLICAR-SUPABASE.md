# Aplicar Supabase - Prompt 10

Este prompt nao aplica migracoes automaticamente e nao exige chaves. O app continua funcionando em modo local quando `.env` nao existe.

## Variaveis esperadas

No arquivo `.env` do Expo:

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

Sem essas variaveis, a camada `src/services/content/contentService.ts` retorna os dados locais de `src/data/localContent.ts`.

## Tabelas esperadas para conteudo remoto

A camada remota tenta ler:

- `modules`
- `lessons`
- `lesson_sections`
- `characters`
- `vocabulary_items`
- `phrases`
- `quizzes`
- `quiz_questions`
- `flashcards`

Colunas recomendadas:

- `id`
- `slug`
- `title`
- `description`
- `status`
- `order_index`
- `content_version`
- campos especificos de cada entidade, como `hanzi`, `pinyin`, `meaning_pt`, `body_ptbr`, `options` e `correct_option_index`.

## Progresso

O servico `src/features/progress/progressService.ts` grava o resumo em `user_progress` quando Supabase estiver configurado.

Campos usados:

- `user_id`
- `xp`
- `level`
- `streak_days`
- `last_study_date`
- `total_study_seconds`
- `completed_lessons_count`
- `completed_modules_count`
- `learned_characters_count`
- `learned_vocabulary_count`
- `learned_phrases_count`
- `updated_at`

Se a tabela ainda nao existir, o app nao quebra: o erro fica limitado ao status de sincronizacao e o progresso local permanece em AsyncStorage.

## Passos manuais

1. Criar ou conferir as tabelas no Supabase.
2. Ativar RLS conforme os documentos existentes em `docs/database`.
3. Preencher `.env`.
4. Rodar `npm.cmd run typecheck`.
5. Rodar `npx.cmd expo config --type public`.
6. Abrir o app e verificar Settings/Profile para status de progresso.
