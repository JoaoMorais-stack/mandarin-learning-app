-- Prompt 7 - MVP module and lesson structure.

insert into public.content_sources (slug, title, source_type, author, license_name, license_notes, status)
values (
  'mandarim-do-zero-autoral',
  'Conteudo autoral Mandarim do Zero',
  'authorial',
  'Mandarim do Zero',
  'authorial',
  'Conteudo criado internamente para o MVP. Revisar com especialista antes de publicar.',
  'published'
)
on conflict (slug) do update
set updated_at = now();

insert into public.content_versions (version, title, description, status, published_at)
values (
  'mvp-0.1',
  'MVP inicial',
  'Estrutura dos 9 modulos e conteudo inicial do Modulo 0.',
  'published',
  now()
)
on conflict (version) do update
set updated_at = now();

insert into public.modules (slug, title, description, objective, order_index, estimated_minutes, status, source_id, content_version, published_at)
values
('mapa-do-mandarim','Mapa do Mandarim','Entenda como o idioma funciona antes de memorizar.','Separar som, pinyin, tom, hanzi e significado.',0,24,'published',(select id from public.content_sources where slug='mandarim-do-zero-autoral'),'mvp-0.1',now()),
('pinyin-essencial','Pinyin Essencial','Aprenda a ler sons romanizados sem confundir com portugues.','Reconhecer iniciais, finais e silabas basicas.',1,48,'published',(select id from public.content_sources where slug='mandarim-do-zero-autoral'),'mvp-0.1',now()),
('tons-do-zero','Tons do Zero','Introducao progressiva aos tons do mandarim.','Perceber que tom muda significado e treinar os contornos principais.',2,50,'published',(select id from public.content_sources where slug='mandarim-do-zero-autoral'),'mvp-0.1',now()),
('som-hanzi-significado','Som, Hanzi e Significado','Mostre como som, caractere e palavra se relacionam.','Separar pinyin, hanzi, palavra e traducao.',3,32,'published',(select id from public.content_sources where slug='mandarim-do-zero-autoral'),'mvp-0.1',now()),
('primeiros-hanzi','Primeiros Hanzi','Perder o medo dos caracteres com exemplos simples.','Reconhecer hanzi iniciais por forma, sentido e uso.',4,44,'published',(select id from public.content_sources where slug='mandarim-do-zero-autoral'),'mvp-0.1',now()),
('radicais-e-tracos','Radicais e Tracos','Criar memoria visual por componentes e ordem.','Identificar radicais frequentes e regras basicas de tracos.',5,28,'published',(select id from public.content_sources where slug='mandarim-do-zero-autoral'),'mvp-0.1',now()),
('frases-de-sobrevivencia','Frases de Sobrevivencia','Usar mandarim em situacoes reais desde cedo.','Formar cumprimentos, apresentacao, nacionalidade e pedidos simples.',6,52,'published',(select id from public.content_sources where slug='mandarim-do-zero-autoral'),'mvp-0.1',now()),
('gramatica-inicial','Gramatica Inicial','Entender padroes curtos para montar frases.','Praticar ordem, negacao, perguntas e posse.',7,40,'published',(select id from public.content_sources where slug='mandarim-do-zero-autoral'),'mvp-0.1',now()),
('vocabulario-leitura-revisao','Vocabulario, Leitura e Revisao','Consolidar a base do MVP com leitura e revisao.','Revisar hanzi, palavras, frases e leitura curta.',8,30,'published',(select id from public.content_sources where slug='mandarim-do-zero-autoral'),'mvp-0.1',now())
on conflict (slug) do update
set title=excluded.title, description=excluded.description, objective=excluded.objective, updated_at=now();

update public.modules set prerequisite_module_id = (select id from public.modules where slug='mapa-do-mandarim') where slug='pinyin-essencial';
update public.modules set prerequisite_module_id = (select id from public.modules where slug='pinyin-essencial') where slug='tons-do-zero';
update public.modules set prerequisite_module_id = (select id from public.modules where slug='tons-do-zero') where slug='som-hanzi-significado';
update public.modules set prerequisite_module_id = (select id from public.modules where slug='som-hanzi-significado') where slug='primeiros-hanzi';
update public.modules set prerequisite_module_id = (select id from public.modules where slug='primeiros-hanzi') where slug='radicais-e-tracos';
update public.modules set prerequisite_module_id = (select id from public.modules where slug='radicais-e-tracos') where slug='frases-de-sobrevivencia';
update public.modules set prerequisite_module_id = (select id from public.modules where slug='frases-de-sobrevivencia') where slug='gramatica-inicial';
update public.modules set prerequisite_module_id = (select id from public.modules where slug='gramatica-inicial') where slug='vocabulario-leitura-revisao';

with planned_lessons(module_slug, slug, title, objective, order_index, estimated_minutes) as (
  values
  ('mapa-do-mandarim','chines-nao-funciona-como-portugues','Chines nao funciona como portugues','Entender que mandarim nao usa alfabeto como portugues.',0,6),
  ('mapa-do-mandarim','som-pinyin-tom-hanzi','Som, pinyin, tom e hanzi','Separar os quatro conceitos principais.',1,6),
  ('mapa-do-mandarim','pinyin-guia-de-som','Pinyin e guia de som, nao portugues','Entender que letras latinas no pinyin nao seguem leitura do portugues.',2,6),
  ('mapa-do-mandarim','tons-mudam-significado','Tons mudam significado','Introduzir tons sem sobrecarregar.',3,6),

  ('pinyin-essencial','iniciais-faceis','Iniciais faceis','Reconhecer sons iniciais proximos ao portugues.',0,6),
  ('pinyin-essencial','b-p-m-f','b, p, m, f','Diferenciar iniciais labiais basicas.',1,6),
  ('pinyin-essencial','d-t-n-l','d, t, n, l','Treinar iniciais com contraste simples.',2,6),
  ('pinyin-essencial','g-k-h','g, k, h','Perceber aspiracao e som de garganta leve.',3,6),
  ('pinyin-essencial','j-q-x','j, q, x','Introduzir sons que confundem brasileiros.',4,7),
  ('pinyin-essencial','zh-ch-sh-r','zh, ch, sh, r','Reconhecer sons retroflexos.',5,7),
  ('pinyin-essencial','finais-basicas','Finais basicas','Ler finais simples como a, o, e, i, u.',6,6),
  ('pinyin-essencial','silabas-curtas','Silabas curtas','Juntar inicial e final sem alongar demais.',7,6),

  ('tons-do-zero','primeiro-tom','Primeiro tom','Reconhecer tom alto e plano.',0,6),
  ('tons-do-zero','segundo-tom','Segundo tom','Reconhecer tom ascendente.',1,6),
  ('tons-do-zero','terceiro-tom','Terceiro tom','Reconhecer tom baixo com queda e subida.',2,7),
  ('tons-do-zero','quarto-tom','Quarto tom','Reconhecer tom descendente curto.',3,6),
  ('tons-do-zero','tom-neutro','Tom neutro','Entender a silaba leve.',4,6),
  ('tons-do-zero','pares-de-tons','Pares de tons','Perceber tons em sequencia.',5,7),
  ('tons-do-zero','tons-em-palavras','Tons em palavras','Ouvir tons em palavras reais.',6,6),
  ('tons-do-zero','erros-comuns-de-tom','Erros comuns de tom','Evitar monotonia e exagero.',7,6),

  ('som-hanzi-significado','mesmo-som-varios-caracteres','Mesmo som, varios caracteres','Entender que som nao basta para identificar significado.',0,6),
  ('som-hanzi-significado','um-hanzi-varias-palavras','Um hanzi, varias palavras','Ver caracteres combinados em palavras.',1,6),
  ('som-hanzi-significado','hanzi-nao-e-desenho-solto','Hanzi nao e desenho solto','Enxergar forma, componente e funcao.',2,7),
  ('som-hanzi-significado','palavra-com-dois-hanzi','Palavra com dois hanzi','Entender palavras compostas.',3,6),
  ('som-hanzi-significado','leitura-com-pinyin-opcional','Leitura com pinyin opcional','Usar pinyin como apoio temporario.',4,7),

  ('primeiros-hanzi','ren-pessoa','人 ren - pessoa','Reconhecer pessoa e seu uso inicial.',0,6),
  ('primeiros-hanzi','kou-boca','口 kou - boca','Reconhecer boca, abertura e fala.',1,6),
  ('primeiros-hanzi','ri-sol-dia','日 ri - sol/dia','Reconhecer sol e dia.',2,6),
  ('primeiros-hanzi','yue-lua-mes','月 yue - lua/mes','Reconhecer lua e mes.',3,6),
  ('primeiros-hanzi','da-e-xiao','大 e 小 - grande e pequeno','Comparar forma e significado.',4,7),
  ('primeiros-hanzi','shui-e-huo','水 e 火 - agua e fogo','Comparar elementos visuais.',5,7),
  ('primeiros-hanzi','primeira-revisao-de-hanzi','Primeira revisao de hanzi','Revisar dez caracteres iniciais.',6,6),

  ('radicais-e-tracos','o-que-e-radical','O que e radical','Entender radical como pista visual.',0,7),
  ('radicais-e-tracos','radicais-frequentes','Radicais frequentes','Reconhecer pessoa, boca, agua, fogo e mao.',1,7),
  ('radicais-e-tracos','ordem-basica-dos-tracos','Ordem basica dos tracos','Aprender regras de cima para baixo e esquerda para direita.',2,7),
  ('radicais-e-tracos','decompor-hanzi-simples','Decompor hanzi simples','Identificar partes sem decorar cegamente.',3,7),

  ('frases-de-sobrevivencia','ola-e-obrigado','Ola e obrigado','Usar saudacoes basicas.',0,6),
  ('frases-de-sobrevivencia','eu-e-voce','Eu e voce','Usar pronomes simples.',1,6),
  ('frases-de-sobrevivencia','sou-brasileiro','Sou brasileiro','Falar nacionalidade.',2,7),
  ('frases-de-sobrevivencia','quero-beber-agua','Quero beber agua','Pedir algo simples.',3,7),
  ('frases-de-sobrevivencia','pergunta-com-ma','Pergunta com ma','Transformar frase em pergunta simples.',4,7),
  ('frases-de-sobrevivencia','numeros-iniciais','Numeros iniciais','Reconhecer 1 a 10.',5,6),
  ('frases-de-sobrevivencia','quanto-custa','Quanto custa','Preparar pergunta de preco.',6,7),
  ('frases-de-sobrevivencia','dialogo-curto-1','Dialogo curto 1','Ler um dialogo minimo com apoio.',7,6),

  ('gramatica-inicial','ordem-svo','Ordem SVO','Entender sujeito, verbo e objeto.',0,7),
  ('gramatica-inicial','negacao-com-bu','Negacao com bu','Usar nao em frases simples.',1,7),
  ('gramatica-inicial','pergunta-com-ma-gramatica','Pergunta com ma','Usar ma no fim da frase.',2,6),
  ('gramatica-inicial','posse-com-de','Posse com de','Entender posse simples.',3,7),
  ('gramatica-inicial','classificadores-primeira-ideia','Classificadores: primeira ideia','Conhecer a logica sem aprofundar.',4,7),
  ('gramatica-inicial','montar-frases-curtas','Montar frases curtas','Ordenar blocos simples.',5,6),

  ('vocabulario-leitura-revisao','familia-e-pessoas','Familia e pessoas','Revisar vocabulario de pessoas.',0,7),
  ('vocabulario-leitura-revisao','comida-e-bebida','Comida e bebida','Reconhecer palavras uteis de comida.',1,7),
  ('vocabulario-leitura-revisao','tempo-e-dia','Tempo e dia','Ler palavras de tempo basicas.',2,8),
  ('vocabulario-leitura-revisao','revisao-final-do-mvp','Revisao final do MVP','Misturar leitura, hanzi e quiz final.',3,8)
)
insert into public.lessons (module_id, slug, title, objective, summary, order_index, estimated_minutes, status, source_id, content_version, published_at)
select
  m.id,
  planned_lessons.slug,
  planned_lessons.title,
  planned_lessons.objective,
  planned_lessons.objective,
  planned_lessons.order_index,
  planned_lessons.estimated_minutes,
  'published',
  (select id from public.content_sources where slug='mandarim-do-zero-autoral'),
  'mvp-0.1',
  now()
from planned_lessons
join public.modules m on m.slug = planned_lessons.module_slug
on conflict (module_id, slug) do update
set title=excluded.title, objective=excluded.objective, summary=excluded.summary, updated_at=now();
