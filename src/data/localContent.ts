import type { Character, Flashcard, Lesson, LessonSection, Module, Phrase, Quiz, QuizQuestion, VocabularyItem } from "@/types";

export const moduleZeroId = "modulo-0-mapa-do-mandarim";

export const localModules: Module[] = [
  {
    id: moduleZeroId,
    title: "Mapa do Mandarim",
    tagline: "Comece sem se perder",
    description: "Entenda como som, pinyin, tons, hanzi e significado se conectam antes de decorar listas.",
    objective: "Criar o mapa mental minimo para estudar mandarim com ordem.",
    orderIndex: 0,
    progress: 0,
    status: "in_progress",
    lessonCount: 4,
    estimatedMinutes: 28,
    focusAreas: ["visao geral", "pinyin", "tons", "hanzi"]
  },
  {
    id: "modulo-1-pinyin-essencial",
    title: "Pinyin Essencial",
    tagline: "Som escrito",
    description: "Aprenda a usar pinyin como guia de som, nao como portugues fantasiado.",
    objective: "Ler silabas basicas com mais seguranca.",
    orderIndex: 1,
    prerequisiteModuleId: moduleZeroId,
    progress: 0,
    status: "locked",
    lessonCount: 5,
    estimatedMinutes: 40,
    focusAreas: ["iniciais", "finais", "silabas"]
  },
  {
    id: "modulo-2-tons-do-zero",
    title: "Tons do Zero",
    tagline: "Contorno da voz",
    description: "Treine os quatro tons e o tom neutro sem teoria pesada logo no inicio.",
    objective: "Reconhecer que tom muda significado.",
    orderIndex: 2,
    progress: 0,
    status: "locked",
    lessonCount: 5,
    estimatedMinutes: 45,
    focusAreas: ["tons", "escuta", "ritmo"]
  },
  {
    id: "modulo-3-som-hanzi-significado",
    title: "Som, Hanzi e Significado",
    tagline: "Tres camadas",
    description: "Separe pronuncia, escrita e sentido para memorizar com menos confusao.",
    objective: "Ligar cada palavra a som, forma e ideia.",
    orderIndex: 3,
    progress: 0,
    status: "locked",
    lessonCount: 5,
    estimatedMinutes: 45,
    focusAreas: ["memoria", "associacao", "leitura"]
  },
  {
    id: "modulo-4-primeiros-hanzi",
    title: "Primeiros Hanzi",
    tagline: "Forma com sentido",
    description: "Conheca caracteres simples e frequentes com exemplos curtos.",
    objective: "Reconhecer hanzi iniciais sem depender de desenho decorativo.",
    orderIndex: 4,
    progress: 0,
    status: "locked",
    lessonCount: 6,
    estimatedMinutes: 54,
    focusAreas: ["hanzi", "forma", "sentido"]
  },
  {
    id: "modulo-5-radicais-e-tracos",
    title: "Radicais e Tracos",
    tagline: "Como olhar",
    description: "Aprenda a enxergar partes dos caracteres e ordem basica de tracos.",
    objective: "Dar estrutura visual ao estudo de hanzi.",
    orderIndex: 5,
    progress: 0,
    status: "locked",
    lessonCount: 6,
    estimatedMinutes: 60,
    focusAreas: ["radicais", "tracos", "observacao"]
  },
  {
    id: "modulo-6-frases-de-sobrevivencia",
    title: "Frases de Sobrevivencia",
    tagline: "Uso imediato",
    description: "Monte frases uteis com vocabulario controlado e pronuncia guiada.",
    objective: "Falar e reconhecer necessidades simples.",
    orderIndex: 6,
    progress: 0,
    status: "locked",
    lessonCount: 6,
    estimatedMinutes: 66,
    focusAreas: ["frases", "situacoes", "respostas"]
  },
  {
    id: "modulo-7-gramatica-inicial",
    title: "Gramatica Inicial",
    tagline: "Ordem da frase",
    description: "Entenda padroes simples sem transformar o estudo em tabela.",
    objective: "Criar frases curtas com sujeito, verbo e complemento.",
    orderIndex: 7,
    progress: 0,
    status: "locked",
    lessonCount: 6,
    estimatedMinutes: 66,
    focusAreas: ["estrutura", "particulas", "perguntas"]
  },
  {
    id: "modulo-8-vocabulario-leitura-revisao",
    title: "Vocabulario, Leitura e Revisao",
    tagline: "Consolidar",
    description: "Organize palavras, frases e revisoes para manter o que aprendeu.",
    objective: "Criar rotina de revisao com leitura curta.",
    orderIndex: 8,
    progress: 0,
    status: "locked",
    lessonCount: 8,
    estimatedMinutes: 80,
    focusAreas: ["vocabulario", "leitura", "revisao"]
  }
];

export const localLessons: Lesson[] = [
  {
    id: "licao-0-1-chines-nao-funciona-como-portugues",
    moduleId: moduleZeroId,
    title: "Chines nao funciona como portugues",
    objective: "Entender por que mandarim pede outra forma de pensar som, escrita e sentido.",
    summary: "Mandarim nao parte de alfabeto. Ele combina silabas, tons e caracteres.",
    estimatedMinutes: 7,
    xpReward: 25,
    orderIndex: 0,
    progress: 0,
    status: "available",
    characterIds: ["ren", "kou"],
    vocabularyIds: ["ni", "hao"],
    phraseIds: ["ni-hao"]
  },
  {
    id: "licao-0-2-som-pinyin-tom-hanzi",
    moduleId: moduleZeroId,
    title: "Som, pinyin, tom e hanzi",
    objective: "Separar as quatro camadas que aparecem quando voce encontra uma palavra chinesa.",
    summary: "Pinyin mostra o som, o tom molda a voz, hanzi guarda a forma e a traducao aponta o sentido.",
    estimatedMinutes: 7,
    xpReward: 25,
    orderIndex: 1,
    progress: 0,
    status: "locked",
    characterIds: ["ren", "kou", "ri"],
    vocabularyIds: ["ren", "kou"],
    phraseIds: ["wo-shi-ren"]
  },
  {
    id: "licao-0-3-pinyin-e-guia-de-som",
    moduleId: moduleZeroId,
    title: "Pinyin e guia de som, nao portugues",
    objective: "Usar pinyin como mapa de pronuncia sem ler tudo com som brasileiro.",
    summary: "As letras ajudam, mas cada combinacao segue o sistema do mandarim.",
    estimatedMinutes: 7,
    xpReward: 25,
    orderIndex: 2,
    progress: 0,
    status: "locked",
    characterIds: ["shui", "huo"],
    vocabularyIds: ["shui", "huo"],
    phraseIds: ["wo-yao-shui"]
  },
  {
    id: "licao-0-4-tons-mudam-significado",
    moduleId: moduleZeroId,
    title: "Tons mudam significado",
    objective: "Perceber que o contorno da voz faz parte da palavra.",
    summary: "No mandarim, mudar o tom pode trocar a palavra inteira.",
    estimatedMinutes: 7,
    xpReward: 30,
    orderIndex: 3,
    progress: 0,
    status: "locked",
    characterIds: ["ma1", "ma3", "ma4"],
    vocabularyIds: ["mae", "cavalo", "xingar"],
    phraseIds: ["tons-ma"]
  }
];

function section(
  lessonId: string,
  orderIndex: number,
  sectionType: LessonSection["sectionType"],
  title: string,
  bodyPtbr: string,
  content?: Record<string, unknown>
): LessonSection {
  return {
    bodyPtbr,
    content,
    id: `${lessonId}-${orderIndex}-${sectionType}`,
    isRequired: true,
    lessonId,
    orderIndex,
    sectionType,
    status: "published",
    title
  };
}

export const localLessonSections: LessonSection[] = [
  section(
    "licao-0-1-chines-nao-funciona-como-portugues",
    0,
    "intro",
    "Antes de decorar, entenda o mapa",
    "Portugues usa letras para aproximar som e escrita. Mandarim organiza a experiencia de outro jeito: uma silaba tem som, tom, forma escrita e significado."
  ),
  section(
    "licao-0-1-chines-nao-funciona-como-portugues",
    1,
    "explanation",
    "Nao procure um alfabeto secreto",
    "Hanzi nao sao letras. Cada caractere costuma representar uma unidade de sentido e pode aparecer em palavras maiores. Pinyin entra para mostrar pronuncia, mas ele nao substitui o caractere."
  ),
  section(
    "licao-0-1-chines-nao-funciona-como-portugues",
    2,
    "example",
    "Um exemplo simples",
    "Em 你好, voce ve dois caracteres. O pinyin e ni hao. A traducao natural e ola.",
    { hanzi: "\u4F60\u597D", pinyin: "ni hao", translationPt: "ola" }
  ),
  section(
    "licao-0-1-chines-nao-funciona-como-portugues",
    3,
    "common_mistake",
    "Erro comum",
    "Tentar ler pinyin como se fosse portugues puro. Ele usa letras familiares, mas segue regras proprias. O objetivo agora e separar as camadas."
  ),
  section(
    "licao-0-1-chines-nao-funciona-como-portugues",
    4,
    "mini_exercise",
    "Mini exercicio",
    "Ao ver 你好, diga para si: forma escrita, som guiado por pinyin e sentido em portugues.",
    { prompt: "Qual camada mostra a pronuncia romanizada?", answer: "pinyin" }
  ),
  section(
    "licao-0-1-chines-nao-funciona-como-portugues",
    5,
    "summary",
    "Resumo",
    "Mandarim fica mais leve quando voce nao tenta forcar tudo para caber na logica do portugues."
  ),
  section(
    "licao-0-1-chines-nao-funciona-como-portugues",
    6,
    "quiz_link",
    "Quiz",
    "Teste se voce separou alfabeto, pinyin, hanzi e significado.",
    { quizId: "quiz-0-1" }
  ),
  section(
    "licao-0-2-som-pinyin-tom-hanzi",
    0,
    "intro",
    "Quatro pecas no mesmo item",
    "Quando voce encontra uma palavra chinesa, pode olhar para quatro coisas: som, pinyin, tom e hanzi. Cada uma responde uma pergunta diferente."
  ),
  section(
    "licao-0-2-som-pinyin-tom-hanzi",
    1,
    "explanation",
    "Cada camada tem um trabalho",
    "O som e o que voce ouve. O pinyin registra esse som com letras. O tom mostra o contorno da voz. O hanzi e a forma escrita usada por nativos."
  ),
  section(
    "licao-0-2-som-pinyin-tom-hanzi",
    2,
    "example",
    "Pessoa",
    "人 tem pinyin ren e significa pessoa. O acento no pinyin indica que existe tom.",
    { hanzi: "\u4EBA", pinyin: "ren", translationPt: "pessoa" }
  ),
  section(
    "licao-0-2-som-pinyin-tom-hanzi",
    3,
    "common_mistake",
    "Erro comum",
    "Achar que aprender o pinyin ja e aprender a palavra inteira. Pinyin ajuda na entrada, mas voce tambem precisa reconhecer a forma e o sentido."
  ),
  section(
    "licao-0-2-som-pinyin-tom-hanzi",
    4,
    "mini_exercise",
    "Mini exercicio",
    "Olhe para 人 e nomeie as tres informacoes: hanzi, pinyin e significado.",
    { prompt: "人 significa o que?", answer: "pessoa" }
  ),
  section(
    "licao-0-2-som-pinyin-tom-hanzi",
    5,
    "summary",
    "Resumo",
    "Separar camadas evita confusao e cria um jeito adulto de estudar mandarim."
  ),
  section(
    "licao-0-2-som-pinyin-tom-hanzi",
    6,
    "quiz_link",
    "Quiz",
    "Confira se voce sabe qual papel cada camada cumpre.",
    { quizId: "quiz-0-2" }
  ),
  section(
    "licao-0-3-pinyin-e-guia-de-som",
    0,
    "intro",
    "Pinyin ajuda, mas nao fala por voce",
    "Pinyin e uma ferramenta. Ele aproxima a pronuncia, mas algumas letras nao soam como voce esperaria em portugues."
  ),
  section(
    "licao-0-3-pinyin-e-guia-de-som",
    1,
    "explanation",
    "Leia como sistema chines",
    "O erro nao e usar letras. O erro e esquecer que essas letras estao dentro de outro sistema. Primeiro voce usa pinyin para se orientar; depois confirma com escuta e repeticao."
  ),
  section(
    "licao-0-3-pinyin-e-guia-de-som",
    2,
    "example",
    "Agua",
    "水 aparece como shui no pinyin. A escrita nao parece com a palavra agua, entao voce cria uma associacao nova.",
    { hanzi: "\u6C34", pinyin: "shui", translationPt: "agua" }
  ),
  section(
    "licao-0-3-pinyin-e-guia-de-som",
    3,
    "common_mistake",
    "Erro comum",
    "Decorar a escrita romanizada sem olhar para o hanzi. Isso deixa voce dependente de uma muleta e atrasa a leitura real."
  ),
  section(
    "licao-0-3-pinyin-e-guia-de-som",
    4,
    "mini_exercise",
    "Mini exercicio",
    "Escolha um item: 水, shui, agua. Diga qual e hanzi, qual e pinyin e qual e traducao.",
    { prompt: "Em shui, qual e a funcao do pinyin?", answer: "guiar a pronuncia" }
  ),
  section(
    "licao-0-3-pinyin-e-guia-de-som",
    5,
    "summary",
    "Resumo",
    "Pinyin e ponte. Use a ponte, mas caminhe em direcao ao som real e ao hanzi."
  ),
  section(
    "licao-0-3-pinyin-e-guia-de-som",
    6,
    "quiz_link",
    "Quiz",
    "Pratique a diferenca entre pinyin e traducao.",
    { quizId: "quiz-0-3" }
  ),
  section(
    "licao-0-4-tons-mudam-significado",
    0,
    "intro",
    "Tom faz parte da palavra",
    "Em portugues, mudar a melodia costuma mudar emocao ou intencao. Em mandarim, o tom pode mudar a palavra."
  ),
  section(
    "licao-0-4-tons-mudam-significado",
    1,
    "explanation",
    "Nao e detalhe musical",
    "O tom pertence a silaba. Por isso, estudar mandarim sem tons e como estudar palavras faltando pedacos importantes."
  ),
  section(
    "licao-0-4-tons-mudam-significado",
    2,
    "example",
    "Ma nao e sempre ma",
    "A silaba ma pode mudar de sentido conforme o tom. Agora basta entender o principio.",
    { hanzi: "\u5988 / \u9A6C / \u9A82", pinyin: "ma1 / ma3 / ma4", translationPt: "mae / cavalo / xingar" }
  ),
  section(
    "licao-0-4-tons-mudam-significado",
    3,
    "common_mistake",
    "Erro comum",
    "Pensar que tons sao enfeite para falar bonito. Eles sao parte do reconhecimento da palavra."
  ),
  section(
    "licao-0-4-tons-mudam-significado",
    4,
    "mini_exercise",
    "Mini exercicio",
    "Compare ma1 e ma3. Mesmo som base, mas contorno diferente e sentido diferente.",
    { prompt: "Tons mudam somente emocao ou tambem significado?", answer: "tambem significado" }
  ),
  section(
    "licao-0-4-tons-mudam-significado",
    5,
    "summary",
    "Resumo",
    "Tons sao parte da palavra. Voce nao precisa dominar tudo hoje, so respeitar que eles existem."
  ),
  section(
    "licao-0-4-tons-mudam-significado",
    6,
    "quiz_link",
    "Quiz",
    "Feche o Modulo 0 testando a ideia central dos tons.",
    { quizId: "quiz-0-4" }
  )
];

export const localCharacters: Character[] = [
  { id: "ren", hanzi: "\u4EBA", pinyin: "ren", meaningPt: "pessoa", radical: "\u4EBA", strokeCount: 2 },
  { id: "kou", hanzi: "\u53E3", pinyin: "kou", meaningPt: "boca", radical: "\u53E3", strokeCount: 3 },
  { id: "ri", hanzi: "\u65E5", pinyin: "ri", meaningPt: "sol; dia", radical: "\u65E5", strokeCount: 4 },
  { id: "shui", hanzi: "\u6C34", pinyin: "shui", meaningPt: "agua", radical: "\u6C34", strokeCount: 4 },
  { id: "huo", hanzi: "\u706B", pinyin: "huo", meaningPt: "fogo", radical: "\u706B", strokeCount: 4 },
  { id: "ma1", hanzi: "\u5988", pinyin: "ma1", meaningPt: "mae", radical: "\u5973", strokeCount: 6 },
  { id: "ma3", hanzi: "\u9A6C", pinyin: "ma3", meaningPt: "cavalo", radical: "\u9A6C", strokeCount: 3 },
  { id: "ma4", hanzi: "\u9A82", pinyin: "ma4", meaningPt: "xingar", radical: "\u9A6C", strokeCount: 9 }
];

export const localVocabulary: VocabularyItem[] = [
  { id: "ni", hanzi: "\u4F60", pinyin: "ni", meaningPt: "voce", examplePt: "Usado para falar diretamente com alguem.", tags: ["pronome"] },
  { id: "hao", hanzi: "\u597D", pinyin: "hao", meaningPt: "bom; bem", examplePt: "Aparece em saudacoes e respostas simples.", tags: ["basico"] },
  { id: "ren", hanzi: "\u4EBA", pinyin: "ren", meaningPt: "pessoa", examplePt: "Ajuda a formar palavras sobre gente e identidade.", tags: ["hanzi"] },
  { id: "kou", hanzi: "\u53E3", pinyin: "kou", meaningPt: "boca", examplePt: "Bom para reconhecer partes visuais de caracteres.", tags: ["hanzi"] },
  { id: "shui", hanzi: "\u6C34", pinyin: "shui", meaningPt: "agua", examplePt: "Uma palavra util desde as primeiras frases.", tags: ["necessidade"] },
  { id: "huo", hanzi: "\u706B", pinyin: "huo", meaningPt: "fogo", examplePt: "Ajuda a comparar forma visual e significado.", tags: ["natureza"] },
  { id: "mae", hanzi: "\u5988", pinyin: "ma1", meaningPt: "mae", examplePt: "Exemplo classico para notar tons.", tags: ["tons"] },
  { id: "cavalo", hanzi: "\u9A6C", pinyin: "ma3", meaningPt: "cavalo", examplePt: "Mesma silaba base, outro tom e outro sentido.", tags: ["tons"] },
  { id: "xingar", hanzi: "\u9A82", pinyin: "ma4", meaningPt: "xingar", examplePt: "Mostra por que tom nao e detalhe.", tags: ["tons"] }
];

export const localPhrases: Phrase[] = [
  { id: "ni-hao", hanzi: "\u4F60\u597D", pinyin: "ni hao", translationPt: "Ola", notePt: "Literalmente junta voce + bom." },
  { id: "wo-shi-ren", hanzi: "\u6211\u662F\u4EBA", pinyin: "wo shi ren", translationPt: "Eu sou uma pessoa", notePt: "Frase artificial, util para fixar estrutura." },
  { id: "wo-yao-shui", hanzi: "\u6211\u8981\u6C34", pinyin: "wo yao shui", translationPt: "Eu quero agua", notePt: "Boa para treinar necessidade basica." },
  { id: "tons-ma", hanzi: "\u5988 / \u9A6C / \u9A82", pinyin: "ma1 / ma3 / ma4", translationPt: "mae / cavalo / xingar", notePt: "Exemplo de tons mudando significado." }
];

export const localQuizzes: Quiz[] = [
  { id: "quiz-0-1", lessonId: "licao-0-1-chines-nao-funciona-como-portugues", moduleId: moduleZeroId, title: "Quiz 0.1", orderIndex: 0, passingScore: 70, status: "published" },
  { id: "quiz-0-2", lessonId: "licao-0-2-som-pinyin-tom-hanzi", moduleId: moduleZeroId, title: "Quiz 0.2", orderIndex: 1, passingScore: 70, status: "published" },
  { id: "quiz-0-3", lessonId: "licao-0-3-pinyin-e-guia-de-som", moduleId: moduleZeroId, title: "Quiz 0.3", orderIndex: 2, passingScore: 70, status: "published" },
  { id: "quiz-0-4", lessonId: "licao-0-4-tons-mudam-significado", moduleId: moduleZeroId, title: "Quiz 0.4", orderIndex: 3, passingScore: 70, status: "published" }
];

export const localQuizQuestions: QuizQuestion[] = [
  {
    id: "q-0-1-1",
    lessonId: "licao-0-1-chines-nao-funciona-como-portugues",
    quizId: "quiz-0-1",
    questionType: "multiple_choice",
    prompt: "Qual frase descreve melhor hanzi?",
    options: ["Letras do alfabeto chines", "Forma escrita ligada a sentido", "Traducao em portugues"],
    correctOptionIndex: 1,
    explanationPt: "Hanzi nao sao letras; eles funcionam como formas escritas ligadas a unidades de sentido."
  },
  {
    id: "q-0-1-2",
    lessonId: "licao-0-1-chines-nao-funciona-como-portugues",
    quizId: "quiz-0-1",
    questionType: "true_false",
    prompt: "Pinyin substitui o hanzi na leitura real.",
    options: ["Verdadeiro", "Falso"],
    correctOptionIndex: 1,
    explanationPt: "Pinyin guia a pronuncia, mas nao substitui a escrita usada por nativos."
  },
  {
    id: "q-0-2-1",
    lessonId: "licao-0-2-som-pinyin-tom-hanzi",
    quizId: "quiz-0-2",
    questionType: "multiple_choice",
    prompt: "Em 人 ren pessoa, qual parte e o hanzi?",
    options: ["人", "ren", "pessoa"],
    correctOptionIndex: 0,
    explanationPt: "人 e a forma escrita. ren e pinyin. pessoa e traducao."
  },
  {
    id: "q-0-2-2",
    lessonId: "licao-0-2-som-pinyin-tom-hanzi",
    quizId: "quiz-0-2",
    questionType: "fill_blank",
    prompt: "Pinyin registra o ____ da palavra.",
    options: ["som", "sentido", "radical"],
    correctOptionIndex: 0,
    explanationPt: "Pinyin e uma escrita romanizada para guiar o som."
  },
  {
    id: "q-0-3-1",
    lessonId: "licao-0-3-pinyin-e-guia-de-som",
    quizId: "quiz-0-3",
    questionType: "multiple_choice",
    prompt: "O que shui faz no conjunto 水 / shui / agua?",
    options: ["Mostra o sentido em portugues", "Mostra o hanzi", "Guia a pronuncia"],
    correctOptionIndex: 2,
    explanationPt: "shui e pinyin. Ele guia a pronuncia da palavra."
  },
  {
    id: "q-0-3-2",
    lessonId: "licao-0-3-pinyin-e-guia-de-som",
    quizId: "quiz-0-3",
    questionType: "true_false",
    prompt: "Ler pinyin exatamente como portugues sempre funciona.",
    options: ["Verdadeiro", "Falso"],
    correctOptionIndex: 1,
    explanationPt: "As letras sao familiares, mas pertencem a outro sistema de pronuncia."
  },
  {
    id: "q-0-4-1",
    lessonId: "licao-0-4-tons-mudam-significado",
    quizId: "quiz-0-4",
    questionType: "multiple_choice",
    prompt: "Por que tons importam no mandarim?",
    options: ["Porque deixam a fala bonita", "Porque podem mudar significado", "Porque substituem hanzi"],
    correctOptionIndex: 1,
    explanationPt: "O tom faz parte da palavra e pode mudar o significado."
  },
  {
    id: "q-0-4-2",
    lessonId: "licao-0-4-tons-mudam-significado",
    quizId: "quiz-0-4",
    questionType: "fill_blank",
    prompt: "ma1, ma3 e ma4 mostram que a mesma silaba base pode ter ____ diferentes.",
    options: ["botoes", "sentidos", "alfabetos"],
    correctOptionIndex: 1,
    explanationPt: "O contorno tonal diferencia sentidos."
  }
];

export const localFlashcards: Flashcard[] = [
  { id: "flash-ren", front: "\u4EBA", back: "pessoa", pinyin: "ren", type: "character", targetType: "character", targetId: "ren" },
  { id: "flash-kou", front: "\u53E3", back: "boca", pinyin: "kou", type: "character", targetType: "character", targetId: "kou" },
  { id: "flash-shui", front: "\u6C34", back: "agua", pinyin: "shui", type: "character", targetType: "character", targetId: "shui" },
  { id: "flash-ni-hao", front: "\u4F60\u597D", back: "Ola", pinyin: "ni hao", type: "phrase", targetType: "phrase", targetId: "ni-hao" },
  { id: "flash-ma", front: "\u5988 / \u9A6C / \u9A82", back: "tons mudam significado", pinyin: "ma1 / ma3 / ma4", type: "concept" }
];

export function getLessonById(lessonId?: string) {
  return localLessons.find((lesson) => lesson.id === lessonId);
}

export function getModuleById(moduleId?: string) {
  return localModules.find((module) => module.id === moduleId);
}

export function getLessonsByModule(moduleId: string) {
  return localLessons.filter((lesson) => lesson.moduleId === moduleId).sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
}

export function getSectionsByLesson(lessonId: string) {
  return localLessonSections.filter((section) => section.lessonId === lessonId).sort((a, b) => a.orderIndex - b.orderIndex);
}

export function getQuizForLesson(lessonId: string) {
  return localQuizzes.find((quiz) => quiz.lessonId === lessonId);
}

export function getQuizByIdOrLessonId(id?: string) {
  return localQuizzes.find((quiz) => quiz.id === id || quiz.lessonId === id);
}

export function getQuestionsForQuiz(quizId: string) {
  return localQuizQuestions.filter((question) => question.quizId === quizId);
}

export const localDailyReviewCount = localFlashcards.length;

export const mockUserProfile = {
  id: "demo-local",
  email: "demo@mandarim.local",
  displayName: "Estudante",
  dailyGoalMinutes: 10,
  themeMode: "system" as const
};

