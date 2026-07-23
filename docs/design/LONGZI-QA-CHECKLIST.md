# Longzi QA Checklist

Use esta lista antes de promover novas poses do Longzi para telas principais.

## Transparencia

- O PNG tem canal alpha.
- O fundo da sheet nao aparece como retangulo.
- O asset funciona sobre fundo claro.
- O asset funciona sobre fundo escuro.
- O asset funciona sobre fundo colorido/jade.

## Recorte

- Longzi nao esta cortado em cabeca, cauda, chifres ou acessorios importantes.
- Nao ha texto da sheet dentro do recorte, salvo quando fizer parte do asset.
- Nao ha pedaços de outra pose grudados no recorte principal.
- A margem ao redor do personagem e pequena, mas nao apertada.

## Borda

- Nao ha borda branca grossa.
- Nao ha sujeira bege visivel em volta.
- O contorno fica aceitavel em dark mode.
- Sombras externas so ficam se nao criarem quadrado.

## Uso no app

- O tamanho nao bloqueia leitura.
- O mascote nao aparece gigante em todo card.
- A pose combina com o contexto.
- A pose de erro acolhe o aluno.
- A pose cultural so aparece quando ha contexto cultural real.

## Performance

- O arquivo nao esta desnecessariamente grande.
- O export web inclui os assets sem erro.
- O app passa em `typecheck`, `lint` e `expo config`.

## Preview

Confira:

```text
src/assets/mascot/longzi/preview/longzi-contact-sheet.png
docs/design/longzi-assets-preview.html
```
