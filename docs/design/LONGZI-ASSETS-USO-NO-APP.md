# Longzi Assets - Uso no App

## Fonte oficial

O Prompt 10B usa somente as quatro imagens anexadas pelo usuario como fonte real dos assets do Longzi. Nada foi baixado da internet.

As folhas originais ficam em:

```text
src/assets/mascot/longzi/sheets/
  longzi-sheet-contextos.png
  longzi-sheet-emocoes.png
  longzi-sheet-cultura.png
  longzi-sheet-extra.png
```

As poses individuais ficam em:

```text
src/assets/mascot/longzi/poses/
```

## Mapeamento das folhas

- `longzi-sheet-contextos.png`: painel com abertura do app, home, missao concluida, quiz correto/incorreto, revisao, cultura e outros momentos.
- `longzi-sheet-emocoes.png`: folha base com feliz, triste, saudando, ensinando, comendo lamian, pensando, orgulhoso, descansando e incentivando.
- `longzi-sheet-cultura.png`: folha cultural com bandeira, lanterna, caligrafia, cha, Grande Muralha, festival, envelope vermelho, bolinho lunar, tons e hanzi.
- `longzi-sheet-extra.png`: folha extra com quadro, pergaminho, conquista, cumprimento, lamian, estudioso, vocabulario, duvida e incentivo.

## Poses criadas

Foram criadas 43 poses PNG, incluindo as obrigatorias:

- `longzi-greeting.png`
- `longzi-happy-01.png`
- `longzi-celebrating.png`
- `longzi-proud.png`
- `longzi-sad.png`
- `longzi-thinking.png`
- `longzi-sleeping.png`
- `longzi-teaching-board.png`
- `longzi-teaching-scroll.png`
- `longzi-review.png`
- `longzi-quiz-success.png`
- `longzi-quiz-error.png`

Tambem foram criadas poses extras para home, dashboard, cultura, tons, hanzi, vocabulario, flashcards, cha, Grande Muralha, festival e incentivo.

## Componente principal

Use `LongziMascotImage`:

```tsx
<LongziMascotImage size={112} variant="lessonGuide" />
```

`Mascot` continua existindo apenas como compatibilidade, mas o caminho principal do app e `LongziMascotImage`.

## Mood Engine

O arquivo `src/features/mascot/longziMoodEngine.ts` escolhe pose por contexto:

- abertura/home por horario;
- home por progresso, proxima licao e revisao;
- licao por dica, erro comum, hanzi e conclusao;
- quiz por acerto, erro e resultado;
- revisao por inicio, flashcard e fechamento;
- cultura por tema.

## Onde usar

- Welcome: grande, pose de boas-vindas conforme horario.
- Onboarding: pose diferente por etapa.
- Home: card principal e dicas contextuais.
- Trilha: guia da jornada e modulo bloqueado.
- Modulo: objetivo e bloqueio.
- Licao: header, dica, erro comum, hanzi e conclusao.
- Quiz: feedback de acerto, erro e resultado final.
- Revisao/Flashcards: treinador no inicio, nos cards e no fim.
- Dashboard: orgulhoso quando ha progresso, incentivando quando zerado.
- Perfil/Configuracoes: menor e discreto.
- Cultura: bandeira, lanterna, caligrafia, cha, muralha, tons e hanzi.

## Limitacoes atuais

No Prompt 11, as poses foram reprocessadas com transparencia real e preview em tres fundos. Alguns extras de folhas muito densas ainda podem precisar de refinamento artistico manual depois, mas as poses principais usadas no app foram selecionadas para evitar texto, cortes fortes e repeticao burra.

Arquivos de QA:

- `src/assets/mascot/longzi/preview/longzi-contact-sheet.png`
- `docs/design/longzi-assets-preview.html`
- `docs/design/LONGZI-QA-CHECKLIST.md`

## Regras de uso

- Longzi deve orientar o aluno, nao disputar atencao com o conteudo.
- Evite repetir a mesma pose em todos os cards.
- Use erro com acolhimento, nao com punicao visual.
- Use cultura quando houver conteudo cultural real.
- Em Perfil e Configuracoes, mantenha tamanho menor.
- Se uma tela ja esta densa, use `LongziHint` em vez de outra imagem grande.
