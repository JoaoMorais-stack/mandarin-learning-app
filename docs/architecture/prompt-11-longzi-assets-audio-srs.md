# Prompt 11 - Longzi Assets, Audio e SRS

## Problema corrigido

O Prompt 10B colocou Longzi no app, mas alguns PNGs ainda podiam parecer recortes de sheet com fundo claro. O Prompt 11 reprocessa os assets com canal alpha real, gera preview visual e evita que poses ruins sejam usadas na UI principal.

## Reprocessamento dos assets

Script criado:

```text
tools/mascot/extract-longzi-poses.py
```

O script:

- le as quatro sheets oficiais;
- recorta regioes registradas;
- detecta fundo claro/bege conectado as bordas;
- transforma fundo em alpha;
- aplica leve suavizacao na mascara;
- salva PNGs em `src/assets/mascot/longzi/poses`;
- gera log em `src/assets/mascot/longzi/preview/longzi-extraction-log.json`;
- gera preview em `src/assets/mascot/longzi/preview/longzi-contact-sheet.png`;
- gera HTML em `docs/design/longzi-assets-preview.html`.

## Poses finais

Foram geradas 43 poses. As obrigatorias do Prompt 11 estao presentes, incluindo:

- greeting
- happy
- celebrating
- proud
- sad
- thinking
- sleeping
- teaching board
- teaching scroll
- review
- flashcards
- quiz success
- quiz error
- encouraging
- eating lamian
- tea
- culture flag
- lantern
- calligraphy
- great wall
- tones
- hanzi
- vocabulary

## Uso no app

`LongziMascotImage` foi ajustado para:

- usar wrapper transparente;
- manter `resizeMode="contain"`;
- aceitar `compact`;
- usar fallback seguro;
- nao aplicar fundo branco.

`LongziHint` usa PNG transparente e card do tema. A Mood Engine mantem variantes aprovadas e evita pose fora de contexto.

## Audio

Base inicial criada:

- `src/assets/audio/pinyin`
- `src/assets/audio/tones`
- `src/assets/audio/words`
- `src/assets/audio/phrases`
- `src/services/audio/audioCatalog.ts`
- `src/services/audio/audioPlaybackService.ts`

Ainda nao ha audio real. O servico retorna mensagem amigavel.

## SRS

Base inicial criada:

```text
src/features/review/srs.ts
```

Regras:

- `again`: 10 minutos
- `hard`: 1 dia
- `medium`: 3 dias
- `easy`: 7 dias

O progresso local agora salva estado por flashcard, com `nextReviewAt`, `lastReviewedAt`, `ease`, `intervalDays`, `repetitions` e `lapses`.

## Limitacoes

- A transparencia e boa para uso no app, mas alguns recortes extras das sheets densas ainda podem precisar de refinamento manual antes de virarem destaque principal.
- Audio real nao entrou neste prompt.
- SRS e local-first e simples, sem sincronizacao remota ainda.

## Proximos passos

- Refinar manualmente poses extras que nao forem aprovadas na QA.
- Adicionar audio real validado.
- Implementar playback real normal/lento.
- Expandir SRS com tela de fila e historico.
