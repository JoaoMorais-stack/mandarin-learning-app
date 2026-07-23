-- Prompt 7 - Authorial real content for Module 0.

insert into public.lesson_sections (lesson_id, section_type, title, body_ptbr, order_index, content, status, source_id)
select l.id, s.section_type::public.lesson_section_type, s.title, s.body_ptbr, s.order_index, s.content::jsonb, 'published',
       (select id from public.content_sources where slug='mandarim-do-zero-autoral')
from public.lessons l
join (
  values
  ('chines-nao-funciona-como-portugues','intro','Antes de decorar, entenda o mapa','Mandarim nao comeca por um alfabeto como o portugues. O primeiro passo e entender que som, escrita e significado funcionam como camadas diferentes.',0,'{}'),
  ('chines-nao-funciona-como-portugues','explanation','Nao procure um alfabeto chines','Em portugues, letras ajudam a montar palavras. Em mandarim, voce aprende silabas faladas, tons e caracteres. O pinyin ajuda a representar o som, mas o caractere escrito e outra camada.',1,'{}'),
  ('chines-nao-funciona-como-portugues','example','Um caractere pode carregar uma ideia','O caractere 人 significa pessoa. Ele nao e uma letra: e uma unidade visual que aparece em palavras e tambem ajuda a formar outros caracteres.',2,'{"hanzi":"人","pinyin":"rén","translation_ptbr":"pessoa","note":"Um caractere simples para comecar."}'),
  ('chines-nao-funciona-como-portugues','common_mistake','Erro comum','Tentar encontrar uma letra para cada som costuma atrapalhar. Em vez disso, pense em silabas, tons e caracteres.',3,'{}'),
  ('chines-nao-funciona-como-portugues','mini_exercise','Mini exercicio','Qual frase esta mais correta? A: Mandarim tem letras iguais ao portugues. B: Mandarim usa sons, tons e caracteres.',4,'{"answer":"B"}'),
  ('chines-nao-funciona-como-portugues','summary','Resumo','Mandarim nao e portugues com outros simbolos. Voce vai aprender o sistema em partes: som, tom, pinyin, hanzi e significado.',5,'{}'),

  ('som-pinyin-tom-hanzi','intro','Quatro ideias separadas','Nesta licao, separe quatro coisas que iniciantes misturam: som, pinyin, tom e hanzi.',0,'{}'),
  ('som-pinyin-tom-hanzi','explanation','Cada camada tem uma funcao','Som e o que voce ouve. Pinyin e uma escrita auxiliar para esse som. Tom e a curva da voz. Hanzi e o caractere escrito.',1,'{}'),
  ('som-pinyin-tom-hanzi','example','Ola em camadas','Em 你好, voce ve hanzi. Em ni hao, voce ve pinyin. O significado em portugues e ola. A pronuncia real depende de som e tom.',2,'{"hanzi":"你好","pinyin":"nǐ hǎo","translation_ptbr":"ola","note":"Mesmo exemplo visto por quatro camadas."}'),
  ('som-pinyin-tom-hanzi','common_mistake','Erro comum','Achar que saber pinyin ja e saber ler mandarim inteiro. Pinyin ajuda muito, mas hanzi e tons tambem importam.',3,'{}'),
  ('som-pinyin-tom-hanzi','mini_exercise','Mini exercicio','Associe: pinyin = guia de som; hanzi = caractere escrito; tom = curva da voz.',4,'{"pairs":["pinyin-som","hanzi-escrita","tom-voz"]}'),
  ('som-pinyin-tom-hanzi','summary','Resumo','Quando voce olhar uma palavra, pergunte: qual e o som, qual e o tom, qual e o hanzi e qual e o significado?',5,'{}'),

  ('pinyin-guia-de-som','intro','Pinyin parece familiar, mas engana','Pinyin usa letras latinas, por isso parece facil. Mas as letras nao devem ser lidas automaticamente como em portugues.',0,'{}'),
  ('pinyin-guia-de-som','explanation','Use pinyin como mapa, nao como portugues','O pinyin foi criado para representar sons do mandarim. Algumas letras lembram portugues, outras nao. O audio e a referencia final.',1,'{}'),
  ('pinyin-guia-de-som','example','A letra pode enganar','A silaba xi nao e lida como xi de xicara em portugues. Ela aponta para um som especifico do mandarim, que precisa ser ouvido.',2,'{"pinyin":"xi","translation_ptbr":"exemplo de som","note":"Nao leia pelo habito do portugues."}'),
  ('pinyin-guia-de-som','common_mistake','Erro comum','Ler todo pinyin com sotaque de portugues cria pronuncia ruim desde o inicio.',3,'{}'),
  ('pinyin-guia-de-som','mini_exercise','Mini exercicio','Complete: pinyin e um guia de ____.',4,'{"answer":"som"}'),
  ('pinyin-guia-de-som','summary','Resumo','Pinyin e uma ponte. Use para estudar som, mas sempre confirme com audio e tons.',5,'{}'),

  ('tons-mudam-significado','intro','Tom nao e detalhe','Em mandarim, a curva da voz pode mudar o significado. Por isso tons entram desde cedo.',0,'{}'),
  ('tons-mudam-significado','explanation','A mesma silaba pode mudar','Uma silaba parecida pode ter sentidos diferentes dependendo do tom. No inicio, o objetivo e perceber a diferenca, nao falar perfeito.',1,'{}'),
  ('tons-mudam-significado','example','Ma como exemplo classico','A silaba ma pode ser usada para mostrar que tons diferentes criam palavras diferentes. Use isso como alerta: tom faz parte da palavra.',2,'{"pinyin":"ma","translation_ptbr":"exemplo de tons","note":"Exemplo conceitual para notar mudanca de tom."}'),
  ('tons-mudam-significado','common_mistake','Erro comum','Falar tudo com a mesma melodia porque em portugues o tom nao muda palavra do mesmo jeito.',3,'{}'),
  ('tons-mudam-significado','mini_exercise','Mini exercicio','Verdadeiro ou falso: em mandarim, tom pode mudar significado.',4,'{"answer":true}'),
  ('tons-mudam-significado','summary','Resumo','Tons fazem parte da identidade sonora da palavra. Escute, compare e avance em pequenas doses.',5,'{}')
) as s(lesson_slug, section_type, title, body_ptbr, order_index, content)
on l.slug = s.lesson_slug
on conflict (lesson_id, order_index) do update
set title=excluded.title, body_ptbr=excluded.body_ptbr, content=excluded.content, updated_at=now();
