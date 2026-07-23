-- Prompt 7 - Initial flashcards for concepts, hanzi, vocabulary and phrases.

with flashcard_seed(slug, card_type, target_type, front, back, pinyin, hint_ptbr, explanation_ptbr, tags) as (
  values
  ('fc-conceito-som-pinyin-hanzi','concept','concept','O que o pinyin representa?','Um guia romanizado para o som do mandarim.',null,'Pense na ponte entre audio e estudo.','Pinyin ajuda a estudar pronuncia, mas nao substitui hanzi nem audio.',array['modulo-0','conceito']),
  ('fc-conceito-tom','concept','concept','Por que tons importam?','Porque a curva da voz pode mudar significado.',null,'Tom nao e enfeite.','Tons fazem parte da identidade sonora das palavras.',array['modulo-0','tons']),
  ('fc-conceito-hanzi','concept','concept','Hanzi e letra?','Nao. Hanzi e caractere escrito.',null,'Compare com portugues.','Mandarim nao usa alfabeto como portugues.',array['modulo-0','hanzi']),
  ('fc-conceito-pinyin-portugues','concept','concept','Pinyin deve ser lido como portugues?','Nao. Ele usa letras latinas com regras de mandarim.',null,'Cuidado com letras familiares.','Audio e comparacao corrigem habitos do portugues.',array['modulo-0','pinyin']),

  ('fc-ren-meaning','hanzi_to_meaning','character','人','pessoa','rén','Hanzi simples de pessoa.','人 significa pessoa.',array['hanzi']),
  ('fc-kou-meaning','hanzi_to_meaning','character','口','boca','kǒu','Parece uma abertura.','口 significa boca.',array['hanzi']),
  ('fc-ri-meaning','hanzi_to_meaning','character','日','sol; dia','rì','Ligado a tempo e luz.','日 significa sol ou dia.',array['hanzi']),
  ('fc-shui-meaning','hanzi_to_meaning','character','水','agua','shuǐ','Elemento basico.','水 significa agua.',array['hanzi']),
  ('fc-huo-meaning','hanzi_to_meaning','character','火','fogo','huǒ','Elemento basico.','火 significa fogo.',array['hanzi']),
  ('fc-da-meaning','hanzi_to_meaning','character','大','grande','dà','Pense em algo aberto e grande.','大 significa grande.',array['hanzi']),
  ('fc-xiao-meaning','hanzi_to_meaning','character','小','pequeno','xiǎo','O oposto de grande.','小 significa pequeno.',array['hanzi']),
  ('fc-yue-meaning','hanzi_to_meaning','character','月','lua; mes','yuè','Tambem aparece em datas.','月 significa lua ou mes.',array['hanzi']),
  ('fc-shan-meaning','hanzi_to_meaning','character','山','montanha','shān','Forma lembra picos.','山 significa montanha.',array['hanzi']),
  ('fc-mu-meaning','hanzi_to_meaning','character','木','madeira','mù','Ligado a arvore e madeira.','木 significa madeira.',array['hanzi']),

  ('fc-meaning-ren','meaning_to_hanzi','character','pessoa','人','rén',null,'Reconheca o hanzi de pessoa.',array['hanzi']),
  ('fc-meaning-shui','meaning_to_hanzi','character','agua','水','shuǐ',null,'Reconheca o hanzi de agua.',array['hanzi']),
  ('fc-meaning-huo','meaning_to_hanzi','character','fogo','火','huǒ',null,'Reconheca o hanzi de fogo.',array['hanzi']),
  ('fc-pinyin-ren','hanzi_to_pinyin','character','人','rén','rén',null,'Pinyin de 人.',array['pinyin']),
  ('fc-pinyin-kou','hanzi_to_pinyin','character','口','kǒu','kǒu',null,'Pinyin de 口.',array['pinyin']),
  ('fc-pinyin-shui','hanzi_to_pinyin','character','水','shuǐ','shuǐ',null,'Pinyin de 水.',array['pinyin']),

  ('fc-vocab-ni-hao','pinyin_to_meaning','vocabulary','nǐ hǎo','ola','你好',null,'Saudacao basica.',array['vocabulario']),
  ('fc-vocab-xiexie','pinyin_to_meaning','vocabulary','xièxie','obrigado','谢谢',null,'Agradecimento curto.',array['vocabulario']),
  ('fc-vocab-zhongguo','pinyin_to_meaning','vocabulary','Zhōngguó','China','中国',null,'Nome da China.',array['vocabulario']),
  ('fc-vocab-baxi','pinyin_to_meaning','vocabulary','Bāxī','Brasil','巴西',null,'Nome do Brasil.',array['vocabulario']),
  ('fc-vocab-bu','pinyin_to_meaning','vocabulary','bù','nao','不',null,'Negacao basica.',array['vocabulario']),

  ('fc-frase-ni-hao','phrase_to_translation','phrase','你好！','Ola!','nǐ hǎo',null,'Saudacao simples.',array['frase']),
  ('fc-frase-xiexie','phrase_to_translation','phrase','谢谢！','Obrigado!','xièxie',null,'Agradecimento simples.',array['frase']),
  ('fc-frase-wo-shi-baxi-ren','phrase_to_translation','phrase','我是巴西人。','Eu sou brasileiro.','wǒ shì Bāxī rén',null,'Frase de identidade.',array['frase']),
  ('fc-frase-wo-xiang-he-shui','phrase_to_translation','phrase','我想喝水。','Eu quero beber agua.','wǒ xiǎng hē shuǐ',null,'Pedido simples.',array['frase']),
  ('fc-frase-ni-hao-ma','phrase_to_translation','phrase','你好吗？','Tudo bem?','nǐ hǎo ma?',null,'Pergunta simples com ma.',array['frase'])
)
insert into public.flashcards (slug, card_type, target_type, front, back, pinyin, hint_ptbr, explanation_ptbr, tags, level, status, source_id)
select slug, card_type::public.flashcard_card_type, target_type::public.content_entity_type,
       front, back, pinyin, hint_ptbr, explanation_ptbr, tags, 'iniciante', 'published',
       (select id from public.content_sources where slug='mandarim-do-zero-autoral-chines-inicial')
from flashcard_seed
on conflict (slug) do update
set front=excluded.front, back=excluded.back, pinyin=excluded.pinyin, updated_at=now();
