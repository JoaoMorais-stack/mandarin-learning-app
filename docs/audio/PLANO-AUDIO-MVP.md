# Plano Audio MVP

## Objetivo

Adicionar audio ao Mandarim do Zero sem comprometer tons, pronuncia ou performance. No Prompt 11 entra apenas a base tecnica: pastas, catalogo e servico seguro.

## Escopo do MVP

- Pinyin isolado.
- Tons com pares minimos.
- Hanzi frequentes.
- Palavras do Modulo 0.
- Frases curtas.
- Velocidade normal.
- Velocidade lenta.

## Estrutura de arquivos

```text
src/assets/audio/
  pinyin/
  tones/
  words/
  phrases/
```

Formato recomendado:

- `mp3` para compatibilidade e tamanho.
- `wav` apenas para fonte original de edicao fora do app.
- Nome sem acento e sem espaco, como `ni-hao.mp3`.

## Catalogo

`src/services/audio/audioCatalog.ts` guarda IDs planejados:

- `pinyin-ni`
- `pinyin-hao`
- `tone-ma1`
- `tone-ma3`
- `word-shui`
- `phrase-ni-hao`

Cada entrada tem caminho normal, caminho lento opcional e status `planned` ou `available`.

## Playback

`src/services/audio/audioPlaybackService.ts` retorna resultado seguro. Enquanto nao houver arquivo real, o botao mostra mensagem amigavel e nao quebra o app.

## TTS vs gravacao humana

TTS pode ser usado em prototipo, mas mandarim exige cuidado com tom. Para MVP publico, prefira gravacao humana ou TTS validado por falante competente.

## Cache

Audio local em `src/assets/audio` dispensa rede. Se houver audio remoto depois, adicionar cache e validacao de versao.

## Licencas

Nao usar audio sem licenca clara. Registrar origem, permissao e data.

## Evitar audio errado de tom

- Nunca gerar tons automaticamente sem revisar.
- Separar `ma1`, `ma3`, `ma4`.
- Manter audio lento para estudo inicial.
- Validar pares de tons antes de liberar.

## Proximos passos

- Adicionar arquivos reais.
- Marcar entradas como `available`.
- Implementar reproducao real usando a biblioteca de audio do Expo.
- Criar controles normal/lento.
