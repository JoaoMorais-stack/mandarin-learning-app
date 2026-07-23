-- Prompt 7 - Real quizzes for Module 0.

with quiz_seed(lesson_slug, quiz_slug, title) as (
  values
  ('chines-nao-funciona-como-portugues','quiz-chines-nao-funciona-como-portugues','Quiz - Chines nao funciona como portugues'),
  ('som-pinyin-tom-hanzi','quiz-som-pinyin-tom-hanzi','Quiz - Som, pinyin, tom e hanzi'),
  ('pinyin-guia-de-som','quiz-pinyin-guia-de-som','Quiz - Pinyin e guia de som'),
  ('tons-mudam-significado','quiz-tons-mudam-significado','Quiz - Tons mudam significado')
)
insert into public.quizzes (lesson_id, slug, title, description, order_index, passing_score, status, source_id)
select l.id, q.quiz_slug, q.title, 'Quiz autoral do Modulo 0.', 0, 70, 'published',
       (select id from public.content_sources where slug='mandarim-do-zero-autoral')
from quiz_seed q
join public.lessons l on l.slug = q.lesson_slug
on conflict (slug) do update
set title=excluded.title, updated_at=now();

with question_seed(quiz_slug, slug, question_type, prompt, helper_text, options, correct_answer, explanation_ptbr, difficulty, order_index) as (
  values
  ('quiz-chines-nao-funciona-como-portugues','q-0-1-1','multiple_choice','Qual ideia melhor descreve o inicio do mandarim?','Pense no mapa do idioma.','["Decorar um alfabeto chines","Separar som, tom, pinyin e hanzi","Traduzir palavra por palavra"]','{"optionIndex":1}','Mandarim fica mais claro quando voce separa suas camadas.', 'easy',0),
  ('quiz-chines-nao-funciona-como-portugues','q-0-1-2','true_false','Hanzi funciona exatamente como letra do portugues.',null,'[true,false]','{"value":false}','Hanzi e caractere, nao letra alfabetica.', 'easy',1),
  ('quiz-chines-nao-funciona-como-portugues','q-0-1-3','concept_match','Associe a ideia correta: pinyin serve principalmente para...',null,'["mostrar som","mostrar preco","substituir todo hanzi"]','{"optionIndex":0}','Pinyin e apoio para som.', 'easy',2),
  ('quiz-chines-nao-funciona-como-portugues','q-0-1-4','fill_blank','Complete: mandarim usa sons, tons e _____.',null,'["caracteres","acentos do portugues","letras cedilha"]','{"optionIndex":0}','Caracteres escritos sao uma camada central.', 'easy',3),
  ('quiz-chines-nao-funciona-como-portugues','q-0-1-5','multiple_choice','O que evita confusao no comeco?','Uma boa estrategia reduz carga mental.','["Misturar tudo","Aprender por camadas","Ignorar tons"]','{"optionIndex":1}','Camadas deixam o sistema mais facil.', 'easy',4),

  ('quiz-som-pinyin-tom-hanzi','q-0-2-1','multiple_choice','O que e hanzi?',null,'["Caractere escrito","Traducao em portugues","Botao de audio"]','{"optionIndex":0}','Hanzi e a escrita em caracteres.', 'easy',0),
  ('quiz-som-pinyin-tom-hanzi','q-0-2-2','multiple_choice','O que e pinyin?',null,'["Guia romanizado de som","Radical de agua","Pontuacao chinesa"]','{"optionIndex":0}','Pinyin usa letras latinas para indicar som.', 'easy',1),
  ('quiz-som-pinyin-tom-hanzi','q-0-2-3','true_false','Tom e a curva da voz na silaba.',null,'[true,false]','{"value":true}','Tom faz parte da pronuncia.', 'easy',2),
  ('quiz-som-pinyin-tom-hanzi','q-0-2-4','concept_match','Em 你好, o que voce esta vendo?',null,'["Hanzi","Apenas pinyin","Traducao brasileira"]','{"optionIndex":0}','你好 e escrito em hanzi.', 'easy',3),
  ('quiz-som-pinyin-tom-hanzi','q-0-2-5','fill_blank','Complete: significado em portugues nao e a mesma coisa que _____.',null,'["som","caderno","senha"]','{"optionIndex":0}','Som e significado sao camadas diferentes.', 'medium',4),

  ('quiz-pinyin-guia-de-som','q-0-3-1','multiple_choice','Pinyin deve ser lido exatamente como portugues?',null,'["Sim","Nao","So quando tem acento agudo"]','{"optionIndex":1}','Pinyin usa letras latinas, mas regras proprias.', 'easy',0),
  ('quiz-pinyin-guia-de-som','q-0-3-2','true_false','Audio ajuda a corrigir habitos de leitura do portugues.',null,'[true,false]','{"value":true}','Audio e referencia essencial.', 'easy',1),
  ('quiz-pinyin-guia-de-som','q-0-3-3','fill_blank','Complete: pinyin e uma ponte para o _____.',null,'["som","pagamento","avatar"]','{"optionIndex":0}','Pinyin orienta pronuncia.', 'easy',2),
  ('quiz-pinyin-guia-de-som','q-0-3-4','multiple_choice','Qual cuidado e mais importante?',null,'["Ler por habito do portugues","Confirmar com audio","Ignorar tons"]','{"optionIndex":1}','Audio e tons completam o pinyin.', 'easy',3),
  ('quiz-pinyin-guia-de-som','q-0-3-5','concept_match','A letra x no pinyin deve ser tratada como...',null,'["um som especifico do mandarim","sempre x de xicara","uma letra muda"]','{"optionIndex":0}','Algumas letras do pinyin enganam brasileiros.', 'medium',4),

  ('quiz-tons-mudam-significado','q-0-4-1','true_false','Em mandarim, tom pode mudar significado.',null,'[true,false]','{"value":true}','Tom nao e enfeite; faz parte da palavra.', 'easy',0),
  ('quiz-tons-mudam-significado','q-0-4-2','multiple_choice','No inicio, qual meta e realista?',null,'["Perceber diferencas de tom","Falar perfeito no primeiro dia","Ignorar tom neutro"]','{"optionIndex":0}','Percepcao vem antes de perfeicao.', 'easy',1),
  ('quiz-tons-mudam-significado','q-0-4-3','fill_blank','Complete: tons sao a curva da _____.',null,'["voz","caneta","tela"]','{"optionIndex":0}','Tom e contorno vocal.', 'easy',2),
  ('quiz-tons-mudam-significado','q-0-4-4','multiple_choice','Qual erro vem do portugues?',null,'["Falar tudo com a mesma melodia","Ouvir comparacoes","Repetir devagar"]','{"optionIndex":0}','Portugues nao usa tom lexical do mesmo modo.', 'medium',3),
  ('quiz-tons-mudam-significado','q-0-4-5','concept_match','Tom deve ser estudado junto com...',null,'["som e audio","assinatura","foto de perfil"]','{"optionIndex":0}','Tom precisa de escuta e comparacao.', 'easy',4)
)
insert into public.quiz_questions (quiz_id, slug, question_type, prompt, helper_text, options, correct_answer, explanation_ptbr, difficulty, order_index, status, source_id)
select q.id, s.slug, s.question_type::public.quiz_question_type, s.prompt, s.helper_text, s.options::jsonb,
       s.correct_answer::jsonb, s.explanation_ptbr, s.difficulty, s.order_index, 'published',
       (select id from public.content_sources where slug='mandarim-do-zero-autoral')
from question_seed s
join public.quizzes q on q.slug = s.quiz_slug
on conflict (quiz_id, slug) do update
set prompt=excluded.prompt, options=excluded.options, correct_answer=excluded.correct_answer, updated_at=now();
