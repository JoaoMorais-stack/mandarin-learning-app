# Prompt 9 - Fluxo local, progresso e UI

## Objetivo

Implementar o primeiro fluxo real navegavel do app usando conteudo local, progresso local e visual mais profissional, sem conectar conteudo remoto do Supabase.

## Modo demo

O app continua funcionando sem `.env`. Supabase Auth permanece preparado, mas o fluxo educacional do Prompt 9 usa dados locais e Zustand/AsyncStorage.

## Conteudo local

`src/data/localContent.ts` concentra:

- 9 modulos da trilha;
- 4 licoes reais do Modulo 0;
- secoes de licao: intro, explanation, example, common_mistake, mini_exercise, summary e quiz;
- hanzi, vocabulario e frases locais;
- quizzes locais;
- flashcards locais.

## Progresso local

`src/store/localProgress.ts` persiste:

- licoes concluidas;
- quizzes concluidos;
- XP;
- nivel;
- streak;
- ultima data de estudo;
- meta diaria;
- minutos estudados;
- modulo atual;
- favoritos;
- sessoes de revisao.

Funcoes principais:

- `completeLesson`;
- `completeQuiz`;
- `addXp`;
- `getModuleProgress`;
- `getNextLesson`;
- `markStudyActivity`;
- `resetLocalProgress`;
- `toggleFavorite`.

## Quiz local

A tela de quiz aceita `quizId` ou `lessonId`, mostra uma pergunta por vez, bloqueia resposta depois da selecao, exibe feedback e calcula pontuacao. Ao finalizar, marca quiz como concluido e, se a pontuacao for suficiente, conclui a licao.

## Trilha local

A trilha mostra todos os 9 modulos. O Modulo 0 fica liberado. Os demais aparecem bloqueados para indicar direcao futura sem prometer conteudo ainda nao implementado.

## UI e responsividade

O `ScreenContainer` limita largura maxima no web e centraliza conteudo, mantendo boa leitura em mobile. As telas principais receberam cards, badges, icones, progresso e CTAs mais claros.

## DotSlash

Os `.bat` agora definem `DOTSLASH_CACHE` em `C:\Users\Administrator\Documents\Codex\dotslash-cache`, alem de caches de npm/Expo em locais gravaveis.

## Como testar

```powershell
cd "C:\Users\Administrator\Desktop\Projeto China"
.\validar-projeto.bat
.\rodar-app.bat
```

Fluxo sugerido:

1. Abra Home.
2. Toque em Continuar estudo.
3. Leia a licao 0.1.
4. Faca o quiz.
5. Volte para Home e confira XP/progresso.
6. Abra Revisao e faca flashcards.
7. Abra Configuracoes e teste resetar progresso local.

## Limitacoes

- Conteudo remoto ainda nao esta conectado;
- progresso ainda nao sincroniza com Supabase;
- audio real nao foi implementado;
- revisao ainda nao tem SRS completo;
- favoritos ainda sao locais.

## Proximos passos

Prompt futuro deve conectar conteudo/progresso ao Supabase com RLS, preservar modo demo e manter o fluxo local como fallback.
