# Longzi - Mascote Oficial

Longzi e o guia visual do Mandarim do Zero. No Prompt 10B, as quatro imagens oficiais anexadas foram preservadas como sheets e recortadas em poses reutilizaveis.

## Arquivos

- Sheets oficiais: `src/assets/mascot/longzi/sheets`.
- Poses recortadas: `src/assets/mascot/longzi/poses`.
- Guia completo de uso: `docs/design/LONGZI-ASSETS-USO-NO-APP.md`.

## Componente

Use `LongziMascotImage` em `src/components/illustrations/LongziMascotImage.tsx`.

Props principais:

- `variant`: escolhe a pose contextual.
- `size`: controla largura e altura.
- `style`: ajuste local do container.

Exemplo:

```tsx
<LongziMascotImage size={112} variant="lessonGuide" />
```

Para dicas curtas, use `LongziHint`:

```tsx
<LongziHint variant="commonMistake">Pense em uma camada por vez.</LongziHint>
```

`Mascot` continua no projeto apenas como wrapper de compatibilidade para telas antigas. O caminho principal deve ser `LongziMascotImage`.

## Regras de uso

- Longzi deve aparecer como guia, nao como decoracao aleatoria.
- Cada pose precisa combinar com o contexto da tela.
- Evite cobrir texto, botoes ou conteudo principal.
- Em estados vazios, erro, sucesso e bloqueio, Longzi deve explicar o estado com uma fala curta.
- A paleta de referencia segue jade, menta, dourado, coral e verde escuro.
