# Plano de Banco do MVP

## Objetivo

O banco planejado para o Mandarim do Zero organiza conteudo pedagogico versionado e dados privados de aprendizado. Ele prepara o app para Supabase/Postgres, mas neste Prompt 7 nao conecta o app ao Supabase real.

## Dados globais

Sao dados iguais para todos os usuarios:

- modulos e licoes;
- secoes das licoes;
- hanzi, radicais, vocabulario, frases e gramatica;
- quizzes e perguntas;
- flashcards base;
- audio assets planejados;
- fontes/licencas;
- versoes de conteudo;
- settings publicos do app.

Esses dados usam `status` e apenas `published` deve aparecer para usuarios.

## Dados privados do usuario

Sao dados protegidos por usuario:

- `profiles`;
- `user_progress`;
- `user_lesson_progress`;
- `reviews`;
- `favorites`;
- `quiz_attempts`;
- `user_errors`.

Esses dados devem ser acessados apenas pelo dono via RLS.

## Tabelas que entram agora

Entram no schema planejado:

- `profiles`;
- `user_progress`;
- `reviews`;
- `favorites`;
- `modules`;
- `lessons`;
- `lesson_sections`;
- `characters`;
- `radicals`;
- `vocabulary`;
- `phrases`;
- `grammar_points`;
- `quizzes`;
- `quiz_questions`;
- `flashcards`;
- `audio_assets`;
- `content_sources`;
- `content_versions`;
- `app_settings`;
- `quiz_attempts`;
- `user_lesson_progress`;
- `user_errors`.

## Tabelas futuras

Ficam para depois:

- comunidade: posts, comentarios, denuncias, bloqueios e moderacao;
- assinatura: subscriptions, entitlements, RevenueCat events e paywall events;
- admin completo: drafts, revisoes, publicacao, auditoria e fila editorial;
- notificacoes e pacotes offline completos.

## Versionamento de conteudo

Cada item global pode guardar `content_version`, `source_id`, `status`, `created_at` e `updated_at`. Mudancas pequenas podem preservar IDs. Mudancas que alteram sentido pedagogico devem criar novo item ou nova versao. Conteudo antigo deve ser arquivado em vez de apagado quando houver progresso vinculado.

## Fontes e licencas

`content_sources` registra origem, tipo, autor, licenca e notas de revisao. O conteudo criado no Prompt 7 e autoral. Materiais externos futuros devem registrar licenca e atribuicao antes de publicacao.

## Protecao de progresso

O progresso fica em tabelas privadas. RLS limita leitura/escrita ao dono. Em etapas futuras, regras de XP e conclusao podem migrar para RPCs auditadas se for necessario reduzir manipulacao pelo cliente.

## RLS

Conteudo global: usuario autenticado le apenas `published`; escrita global nao tem policy para cliente comum. Dados privados: usuario autenticado acessa somente linhas com `auth.uid() = user_id` ou `auth.uid() = id` em `profiles`.

## Seeds

Seeds locais preparam:

- 9 modulos do MVP;
- 54 licoes planejadas;
- conteudo real do Modulo 0;
- quizzes do Modulo 0;
- hanzi, radicais, vocabulario, frases e flashcards iniciais.

## Ainda nao conectado

O app ainda nao usa Supabase real. A UI continua com mocks em `src/data/mock.ts`. As migrations e seeds sao base local para prompts futuros.
