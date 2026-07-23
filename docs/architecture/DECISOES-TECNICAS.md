# Decisoes Tecnicas

## Caminho do projeto

```powershell
C:\Users\Administrator\Desktop\Projeto China
```

Use apenas esse caminho oficial.

## Stack

- Expo SDK 56 com React Native e Expo Router.
- TypeScript em modo estrito.
- Zustand com AsyncStorage para preferencias e progresso local.
- React Hook Form e Zod para formularios autenticados.
- Lucide React Native para icones.
- React Native SVG para ilustracoes leves.
- Supabase Auth preparado, sem exigencia de `.env` para modo demo.

## Identidade visual Prompt 9B

A identidade Linha Clara evoluiu para uma linguagem mais comercial e memoravel:

- verde jade como cor principal;
- vermelho de selo como destaque;
- dourado para conquista;
- papel quente no modo claro;
- carvao/verde escuro no modo escuro;
- mascote original Longzi;
- elementos sutis de montanhas, pincelada, lanternas, ondas de tom e hanzi.

## Longzi Prompt 10

Longzi agora usa PNGs recortados da imagem oficial enviada no Prompt 10. O componente `Mascot` aceita variantes sem quebrar a API anterior de `mood`, e `LongziHint` cria micro-orientacoes em estados de aprendizagem, erro, sucesso, vazio e bloqueio.

Variantes oficiais:

- `happy`
- `sad`
- `greeting`
- `teaching`
- `thinking`
- `proud`
- `sleeping`
- `encouraging`
- `culture`
- `eating`

## Longzi Prompt 10B

O Prompt 10B substitui o caminho principal do mascote:

- `LongziMascotImage` passa a ser o componente principal;
- `Mascot` vira wrapper de compatibilidade;
- o SVG antigo deixa de ser usado como principal;
- as imagens oficiais ficam em `src/assets/mascot/longzi/sheets`;
- as poses individuais ficam em `src/assets/mascot/longzi/poses`;
- `src/features/mascot/longziMoodEngine.ts` centraliza escolha contextual.

Os nomes de variante sao semanticos, como `welcome`, `lessonGuide`, `quizSuccess`, `quizError`, `reviewStart`, `dashboardProud`, `dashboardEmpty`, `cultureFlag`, `tones`, `hanzi` e `vocabulary`.

## Longzi Prompt 11

As poses foram reprocessadas por `tools/mascot/extract-longzi-poses.py` para remover fundo claro conectado as bordas e gerar PNG com alpha real. O componente `LongziMascotImage` nao aplica fundo proprio, usa `resizeMode="contain"`, aceita `compact` e possui fallback para `welcome`.

O controle visual fica em:

- `src/assets/mascot/longzi/preview/longzi-contact-sheet.png`
- `docs/design/longzi-assets-preview.html`
- `docs/design/LONGZI-QA-CHECKLIST.md`

## Audio Prompt 11

A base de audio e apenas preparatoria. `audioCatalog` define IDs e caminhos futuros; `audioPlaybackService` retorna mensagem amigavel quando o audio ainda nao existe. Nao ha arquivos de audio reais neste prompt.

## SRS Prompt 11

O SRS local inicial usa regras simples:

- `again`: 10 minutos
- `hard`: 1 dia
- `medium`: 3 dias
- `easy`: 7 dias

O estado fica no store local em `reviewStates`, por `flashcardId`.

## Conteudo e progresso Prompt 10

Conteudo passa por `src/services/content/contentService.ts`. O servico tenta Supabase somente quando `.env` existe; qualquer falha cai para `src/data/localContent.ts`.

Hooks de leitura ficam em `src/features/content`, com TanStack Query e `staleTime` curto para preview. As telas principais consomem hooks onde o fallback local e seguro.

Progresso continua local-first em Zustand/AsyncStorage, mas agora registra:

- modo `demo`, `local` ou `cloud`;
- status `local`, `syncing`, `synced`, `error` ou `not_configured`;
- fila `pendingSyncQueue` para eventos que poderao ser enviados depois.

`src/features/progress/progressService.ts` prepara envio resumido para `user_progress`, sem exigir migracao no Prompt 10.

## Sombra no web

O `AppCard` agora usa:

- `boxShadow` no web;
- `shadow*` e `elevation` apenas em native.

Isso evita o warning web de `shadow* style props are deprecated` sem quebrar Android.

## Fora do escopo atual

Nao foram implementados migracoes automaticas, sincronizacao bidirecional completa, audio real, SRS completo, assinatura, comunidade, admin ou Prompt 11.
