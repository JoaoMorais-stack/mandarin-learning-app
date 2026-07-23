# RLS do MVP

## Tabelas publicas/globais

Leitura planejada para usuarios autenticados somente quando `status = 'published'`:

- `content_sources`;
- `content_versions`;
- `modules`;
- `lessons`;
- `lesson_sections`;
- `radicals`;
- `characters`;
- `vocabulary`;
- `phrases`;
- `grammar_points`;
- `quizzes`;
- `quiz_questions`;
- `flashcards`;
- `audio_assets`;
- `app_settings` publicos.

Nao ha policies de insert/update/delete para cliente comum nessas tabelas. Escrita global fica para service role ou admin futuro.

## Tabelas privadas

Protegidas por dono:

- `profiles`;
- `user_progress`;
- `user_lesson_progress`;
- `quiz_attempts`;
- `reviews`;
- `favorites`;
- `user_errors`.

Regra padrao: `auth.uid() = user_id`. Em `profiles`, regra: `auth.uid() = id`.

## Riscos

- Policy ampla demais pode expor progresso ou dados de outro usuario.
- Liberar escrita global por engano pode permitir adulteracao de conteudo.
- Respostas de quiz ficam no cliente no MVP; isso e aceitavel enquanto nao houver certificacao, ranking ou premio.
- Atualizacao de XP direto pelo cliente pode ser manipulada; RPCs podem ser criadas depois.

## Como testar futuramente

1. Criar usuario A e usuario B no Supabase real.
2. Inserir dados privados para ambos.
3. Autenticar como usuario A.
4. Confirmar que A le apenas seus dados.
5. Confirmar que A nao atualiza dados de B.
6. Confirmar que A nao insere conteudo global.
7. Confirmar que A le apenas conteudo `published`.
8. Repetir como usuario B.

## Validacoes pendentes

- Aplicar migrations em projeto Supabase de teste.
- Rodar queries com JWTs reais.
- Testar trigger `handle_new_user`.
- Revisar se leitura anonima sera necessaria para onboarding.
- Definir futura estrategia admin/CMS.
