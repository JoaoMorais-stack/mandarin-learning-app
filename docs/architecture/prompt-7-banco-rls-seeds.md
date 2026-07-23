# Prompt 7 - Banco, RLS, Seeds e Conteudo Inicial

## Resultado desta execucao

A sessao conseguiu ler o projeto oficial em:

```powershell
C:\Users\Administrator\Desktop\Projeto China
```

Mas a escrita direta nessa pasta foi bloqueada pelo sandbox. Como a ferramenta real de `request_permissions` nao estava disponivel nesta rodada, o Prompt 7B foi executado como patch aplicavel em:

```powershell
C:\Users\Administrator\Documents\Codex\Projeto-China-Prompt7-Patch
```

## Arquivos preparados

- `docs/database/PLANO-BANCO-MVP.md`
- `docs/database/RLS-MVP.md`
- `docs/content/CONTEUDO-MVP-MODULO-0.md`
- `docs/architecture/prompt-7-banco-rls-seeds.md`
- `supabase/migrations/001_schema_mvp.sql`
- `supabase/migrations/002_rls_policies_mvp.sql`
- `supabase/migrations/003_functions_triggers_mvp.sql`
- `supabase/seeds/001_seed_modules_lessons.sql`
- `supabase/seeds/002_seed_module_0_real_content.sql`
- `supabase/seeds/003_seed_module_0_quizzes.sql`
- `supabase/seeds/004_seed_initial_chinese_content.sql`
- `supabase/seeds/005_seed_flashcards_initial.sql`
- `src/types/index.ts`
- `README-PROJETO.md`
- `docs/README-PROJETO.md`
- `docs/architecture/DECISOES-TECNICAS.md`

## Como aplicar

Execute:

```powershell
cd "C:\Users\Administrator\Documents\Codex\Projeto-China-Prompt7-Patch"
.\aplicar-prompt7.bat
```

Depois valide:

```powershell
cd "C:\Users\Administrator\Desktop\Projeto China"
.\validar-projeto.bat
```

## O que ainda nao foi feito

- Nenhuma migration foi aplicada em Supabase real.
- Nenhuma URL ou anon key foi criada.
- A UI nao foi conectada ao banco.
- Auth real, progresso real, upload, audio real, assinatura, comunidade e admin continuam fora do escopo.

## Proximo passo recomendado

Aplicar o patch no projeto oficial e rodar `validar-projeto.bat`. Depois disso, o Prompt 8 pode partir da base com banco planejado e conteudo inicial documentado.
