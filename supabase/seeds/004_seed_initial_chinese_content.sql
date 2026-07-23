-- Prompt 7 - Initial hanzi, radicals, vocabulary and phrases.

insert into public.content_sources (slug, title, source_type, author, license_name, license_notes, status)
values ('mandarim-do-zero-autoral-chines-inicial','Conteudo chines inicial autoral','authorial','Mandarim do Zero','authorial','Listas e explicacoes autorais para MVP; revisar com especialista antes de publicar.','published')
on conflict (slug) do update set updated_at=now();

with radical_seed(slug, symbol, variants, meaning_ptbr, notes_ptbr, order_index) as (
  values
  ('radical-pessoa','人',array['亻'],'pessoa','Aparece em muitos caracteres ligados a pessoas.',0),
  ('radical-boca','口',array[]::text[],'boca, abertura ou fala','Pode indicar boca, fala ou abertura.',1),
  ('radical-sol-dia','日',array[]::text[],'sol ou dia','Aparece em ideias de tempo e luz.',2),
  ('radical-agua','水',array['氵'],'agua ou liquido','A variante氵 aparece do lado esquerdo.',3),
  ('radical-fogo','火',array['灬'],'fogo ou calor','A variante灬 costuma aparecer embaixo.',4),
  ('radical-madeira','木',array[]::text[],'madeira ou arvore','Componente visual ligado a madeira e arvores.',5),
  ('radical-montanha','山',array[]::text[],'montanha','Forma simples associada a montanha.',6),
  ('radical-mulher','女',array[]::text[],'mulher ou feminino','Radical frequente em caracteres ligados a pessoas e relacoes.',7),
  ('radical-coracao','心',array['忄'],'coracao ou sentimento','Ligado a mente, emocao e sentimento.',8),
  ('radical-mao','手',array['扌'],'mao ou acao manual','A variante扌 aparece do lado esquerdo.',9)
)
insert into public.radicals (slug, symbol, variants, meaning_ptbr, notes_ptbr, order_index, status, source_id)
select slug, symbol, variants, meaning_ptbr, notes_ptbr, order_index, 'published',
       (select id from public.content_sources where slug='mandarim-do-zero-autoral-chines-inicial')
from radical_seed
on conflict (slug) do update
set symbol=excluded.symbol, variants=excluded.variants, meaning_ptbr=excluded.meaning_ptbr, updated_at=now();

with character_seed(slug, hanzi, pinyin, meaning_ptbr, radical_slug, stroke_count, tags) as (
  values
  ('ren','人','rén','pessoa','radical-pessoa',2,array['hanzi','basico']),
  ('kou','口','kǒu','boca','radical-boca',3,array['hanzi','basico']),
  ('ri','日','rì','sol; dia','radical-sol-dia',4,array['hanzi','tempo']),
  ('shui','水','shuǐ','agua','radical-agua',4,array['hanzi','natureza']),
  ('huo','火','huǒ','fogo','radical-fogo',4,array['hanzi','natureza']),
  ('da','大','dà','grande','radical-pessoa',3,array['hanzi','adjetivo']),
  ('xiao','小','xiǎo','pequeno','radical-pessoa',3,array['hanzi','adjetivo']),
  ('yue','月','yuè','lua; mes','radical-sol-dia',4,array['hanzi','tempo']),
  ('shan','山','shān','montanha','radical-montanha',3,array['hanzi','natureza']),
  ('mu','木','mù','madeira','radical-madeira',4,array['hanzi','natureza'])
)
insert into public.characters (slug, hanzi, pinyin, meaning_ptbr, radical_id, stroke_count, level, tags, status, source_id)
select c.slug, c.hanzi, c.pinyin, c.meaning_ptbr, r.id, c.stroke_count, 'iniciante', c.tags, 'published',
       (select id from public.content_sources where slug='mandarim-do-zero-autoral-chines-inicial')
from character_seed c
left join public.radicals r on r.slug = c.radical_slug
on conflict (slug) do update
set hanzi=excluded.hanzi, pinyin=excluded.pinyin, meaning_ptbr=excluded.meaning_ptbr, updated_at=now();

with vocab_seed(slug, hanzi, pinyin, meaning_ptbr, example_ptbr, tags) as (
  values
  ('ni-hao','你好','nǐ hǎo','ola','Saudacao basica e muito frequente.',array['cumprimento']),
  ('xiexie','谢谢','xièxie','obrigado','Forma simples de agradecer.',array['cumprimento']),
  ('shui-vocab','水','shuǐ','agua','Palavra util em pedidos simples.',array['necessidade']),
  ('ren-vocab','人','rén','pessoa','Base para falar de pessoas e nacionalidade.',array['pessoa']),
  ('zhongguo','中国','Zhōngguó','China','Nome do pais China em mandarim.',array['pais']),
  ('baxi','巴西','Bāxī','Brasil','Nome do Brasil em mandarim.',array['pais']),
  ('wo','我','wǒ','eu','Pronome de primeira pessoa.',array['pronome']),
  ('ni','你','nǐ','voce','Pronome para falar diretamente com alguem.',array['pronome']),
  ('shi','是','shì','ser; estar','Verbo comum para identidade.',array['verbo']),
  ('bu','不','bù','nao','Negacao basica.',array['gramatica'])
)
insert into public.vocabulary (slug, hanzi, pinyin, meaning_ptbr, example_ptbr, level, tags, status, source_id)
select slug, hanzi, pinyin, meaning_ptbr, example_ptbr, 'iniciante', tags, 'published',
       (select id from public.content_sources where slug='mandarim-do-zero-autoral-chines-inicial')
from vocab_seed
on conflict (slug) do update
set hanzi=excluded.hanzi, pinyin=excluded.pinyin, meaning_ptbr=excluded.meaning_ptbr, updated_at=now();

with phrase_seed(slug, hanzi, pinyin, translation_ptbr, note_ptbr, tags) as (
  values
  ('frase-ni-hao','你好！','nǐ hǎo','Ola!','Saudacao basica.',array['cumprimento']),
  ('frase-xiexie','谢谢！','xièxie','Obrigado!','Agradecimento curto.',array['cumprimento']),
  ('frase-wo-shi-baxi-ren','我是巴西人。','wǒ shì Bāxī rén','Eu sou brasileiro.','Literalmente: eu sou Brasil pessoa.',array['identidade']),
  ('frase-wo-xiang-he-shui','我想喝水。','wǒ xiǎng hē shuǐ','Eu quero beber agua.','Frase util para necessidade basica.',array['necessidade']),
  ('frase-ni-hao-ma','你好吗？','nǐ hǎo ma?','Tudo bem?','Pergunta simples com ma.',array['pergunta'])
)
insert into public.phrases (slug, hanzi, pinyin, translation_ptbr, note_ptbr, level, tags, status, source_id)
select slug, hanzi, pinyin, translation_ptbr, note_ptbr, 'iniciante', tags, 'published',
       (select id from public.content_sources where slug='mandarim-do-zero-autoral-chines-inicial')
from phrase_seed
on conflict (slug) do update
set hanzi=excluded.hanzi, pinyin=excluded.pinyin, translation_ptbr=excluded.translation_ptbr, updated_at=now();
