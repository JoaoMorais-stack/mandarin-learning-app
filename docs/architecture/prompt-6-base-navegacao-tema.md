# Prompt 6 - Base, Navegacao e Tema

## Correcao de pasta

Confirmado e executado: a pasta anterior com erro de digitacao foi renomeada para:

```powershell
C:\Users\Administrator\Desktop\Projeto China
```

O nome antigo foi removido das referencias principais em markdown.

## Auditoria feita

Foram revisados:

- raiz do projeto, `package.json`, scripts e dependencias;
- `app/`, incluindo rotas publicas, tabs e telas internas;
- `src/components/`, `src/theme/`, `src/data/`, `src/types/`, `src/services/`, `src/store/` e `src/utils/`;
- `docs/` e `supabase/`.

## Alteracoes principais

- `package.json` e `package-lock.json` agora usam `mandarin-learning-app`.
- Tema Linha Clara recebeu novas cores, superficies e variantes.
- `AppCard` foi corrigido para nao passar estilo de Pressable para View.
- Foram adicionados `SectionHeader` e `StatCard`.
- `Badge`, `ProgressBar`, cards de modulo/licao, `HanziCard` e `FlashcardView` foram melhorados.
- Dados mock foram reescritos com Unicode seguro para hanzi/pinyin.
- Foram adicionados 3 modulos, 6 licoes, 5 hanzi, 5 palavras, 5 frases, 3 perguntas de quiz e 5 flashcards.
- Telas de inicio, trilha, revisao, progresso, perfil, modulo, licao, quiz, flashcards, favoritos, configuracoes e onboarding foram refinadas.
- Servicos placeholder ficaram mais explicitos, sem implementar backend real.
- Criados `rodar-app.bat`, `rodar-android.bat` e `validar-projeto.bat`.

## Fora do escopo mantido

Nao foram implementados:

- Supabase real;
- auth real;
- banco real ou migracoes SQL;
- upload;
- progresso persistido real;
- quiz real com pontuacao;
- flashcards/SRS real;
- audio real;
- assinatura/RevenueCat;
- comunidade;
- admin;
- `npm audit fix`;
- Prompt 7.

## Comandos executados e resultados

```powershell
cd "C:\Users\Administrator\Desktop\Projeto China"
npm.cmd run typecheck
npm.cmd run lint
npx.cmd expo install --check
npx.cmd expo config --type public
npx.cmd expo export --platform web --output-dir dist-test
.\validar-projeto.bat
```

Resultados:

- `npm.cmd run typecheck`: passou.
- `npm.cmd run lint`: passou.
- `npx.cmd expo install --check`: passou, dependencias atualizadas.
- `npx.cmd expo config --type public`: passou, Expo SDK 56 detectado.
- `npx.cmd expo export --platform web --output-dir dist-test`: passou.
- `validar-projeto.bat`: passou apos ajuste com `call` nos comandos `.cmd`.

## Problemas observados

- A tentativa de abrir uma verificacao visual automatizada no Browser interno foi bloqueada pelo sandbox do Windows. As validacoes de build e export web passaram, entao a base foi considerada consistente para esta etapa.

## Proximos passos

- Prompt 7 deve partir da base navegavel atual.
- Definir o primeiro bloco de conteudo real.
- Planejar auth/Supabase somente quando solicitado.
- Trocar placeholders por fluxos reais em etapas pequenas.
