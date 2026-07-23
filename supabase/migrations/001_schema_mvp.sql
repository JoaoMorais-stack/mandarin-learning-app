-- Prompt 7 - MVP planned schema for Mandarim do Zero.
-- Local SQL only. Review before applying to Supabase.

create extension if not exists pgcrypto;

do $$ begin create type public.content_status as enum ('draft','reviewed','published','archived'); exception when duplicate_object then null; end $$;
do $$ begin create type public.lesson_section_type as enum ('intro','explanation','example','common_mistake','mini_exercise','summary','quiz_link','audio_practice'); exception when duplicate_object then null; end $$;
do $$ begin create type public.quiz_question_type as enum ('multiple_choice','true_false','concept_match','fill_blank','listening','ordering'); exception when duplicate_object then null; end $$;
do $$ begin create type public.content_entity_type as enum ('module','lesson','lesson_section','character','radical','vocabulary','phrase','grammar_point','quiz','quiz_question','flashcard','audio_asset','concept'); exception when duplicate_object then null; end $$;
do $$ begin create type public.flashcard_card_type as enum ('concept','hanzi_to_meaning','meaning_to_hanzi','hanzi_to_pinyin','phrase_to_translation','pinyin_to_meaning','listening'); exception when duplicate_object then null; end $$;
do $$ begin create type public.review_rating as enum ('again','hard','medium','easy'); exception when duplicate_object then null; end $$;

create table if not exists public.content_sources (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  source_type text not null default 'authorial',
  author text,
  url text,
  license_name text not null default 'authorial',
  license_notes text not null default '',
  review_notes text,
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.content_versions (
  id uuid primary key default gen_random_uuid(),
  version text not null unique,
  title text not null,
  description text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  objective text not null,
  order_index integer not null unique,
  prerequisite_module_id uuid references public.modules(id) on delete set null,
  estimated_minutes integer not null default 0 check (estimated_minutes >= 0),
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  content_version text not null default 'mvp-0.1',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  slug text not null,
  title text not null,
  objective text not null,
  summary text,
  order_index integer not null,
  estimated_minutes integer not null default 5 check (estimated_minutes > 0),
  xp_reward integer not null default 10 check (xp_reward >= 0),
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  content_version text not null default 'mvp-0.1',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (module_id, slug),
  unique (module_id, order_index)
);

create table if not exists public.lesson_sections (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  section_type public.lesson_section_type not null,
  title text not null,
  body_ptbr text not null,
  order_index integer not null,
  content jsonb not null default '{}'::jsonb,
  is_required boolean not null default true,
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (lesson_id, order_index)
);

create table if not exists public.radicals (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  symbol text not null,
  variants text[] not null default '{}',
  meaning_ptbr text not null,
  notes_ptbr text,
  order_index integer,
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.characters (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  hanzi text not null unique,
  pinyin text not null,
  meaning_ptbr text not null,
  radical_id uuid references public.radicals(id) on delete set null,
  stroke_count integer check (stroke_count is null or stroke_count > 0),
  hsk_level integer,
  level text not null default 'iniciante',
  tags text[] not null default '{}',
  notes_ptbr text,
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  content_version text not null default 'mvp-0.1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vocabulary (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  hanzi text not null,
  pinyin text not null,
  meaning_ptbr text not null,
  example_ptbr text,
  hsk_level integer,
  level text not null default 'iniciante',
  tags text[] not null default '{}',
  character_ids uuid[] not null default '{}',
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  content_version text not null default 'mvp-0.1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.phrases (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  hanzi text not null,
  pinyin text not null,
  translation_ptbr text not null,
  note_ptbr text,
  level text not null default 'iniciante',
  tags text[] not null default '{}',
  vocabulary_ids uuid[] not null default '{}',
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  content_version text not null default 'mvp-0.1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.grammar_points (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  pattern text,
  explanation_ptbr text not null,
  examples jsonb not null default '[]'::jsonb,
  level text not null default 'iniciante',
  tags text[] not null default '{}',
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  content_version text not null default 'mvp-0.1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references public.lessons(id) on delete cascade,
  module_id uuid references public.modules(id) on delete cascade,
  slug text not null unique,
  title text not null,
  description text,
  order_index integer not null default 0,
  passing_score numeric(5,2) not null default 70 check (passing_score >= 0 and passing_score <= 100),
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  content_version text not null default 'mvp-0.1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (lesson_id is not null or module_id is not null)
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  slug text not null,
  question_type public.quiz_question_type not null,
  prompt text not null,
  helper_text text,
  options jsonb not null default '[]'::jsonb,
  correct_answer jsonb not null,
  explanation_ptbr text not null,
  difficulty text not null default 'easy',
  order_index integer not null,
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (quiz_id, slug),
  unique (quiz_id, order_index)
);

create table if not exists public.flashcards (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  card_type public.flashcard_card_type not null,
  target_type public.content_entity_type,
  target_id uuid,
  front text not null,
  back text not null,
  pinyin text,
  hint_ptbr text,
  explanation_ptbr text,
  tags text[] not null default '{}',
  level text not null default 'iniciante',
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  content_version text not null default 'mvp-0.1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.audio_assets (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  entity_type public.content_entity_type,
  entity_id uuid,
  storage_path text not null,
  text_content text not null,
  pinyin text,
  voice_type text not null default 'planned',
  provider text,
  speed text not null default 'normal',
  duration_ms integer,
  license_notes text not null default '',
  status public.content_status not null default 'draft',
  source_id uuid references public.content_sources(id) on delete set null,
  content_version text not null default 'mvp-0.1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null,
  description text,
  is_public boolean not null default true,
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text not null,
  avatar_url text,
  daily_goal_minutes integer not null default 10 check (daily_goal_minutes between 1 and 180),
  theme_mode text not null default 'system' check (theme_mode in ('system','light','dark')),
  preferred_language text not null default 'pt-BR',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  xp integer not null default 0 check (xp >= 0),
  level integer not null default 1 check (level >= 1),
  streak_days integer not null default 0 check (streak_days >= 0),
  last_study_date date,
  total_study_seconds integer not null default 0 check (total_study_seconds >= 0),
  completed_lessons_count integer not null default 0 check (completed_lessons_count >= 0),
  completed_modules_count integer not null default 0 check (completed_modules_count >= 0),
  learned_characters_count integer not null default 0 check (learned_characters_count >= 0),
  learned_vocabulary_count integer not null default 0 check (learned_vocabulary_count >= 0),
  learned_phrases_count integer not null default 0 check (learned_phrases_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started','in_progress','completed')),
  progress numeric(5,4) not null default 0 check (progress >= 0 and progress <= 1),
  started_at timestamptz,
  completed_at timestamptz,
  last_opened_at timestamptz,
  xp_earned integer not null default 0 check (xp_earned >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete set null,
  score numeric(5,2) not null default 0 check (score >= 0 and score <= 100),
  correct_count integer not null default 0 check (correct_count >= 0),
  total_count integer not null default 0 check (total_count >= 0),
  answers jsonb not null default '[]'::jsonb,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  flashcard_id uuid not null references public.flashcards(id) on delete cascade,
  due_at timestamptz not null default now(),
  interval_days integer not null default 0 check (interval_days >= 0),
  ease_factor numeric(4,2) not null default 2.50 check (ease_factor >= 1),
  repetition_count integer not null default 0 check (repetition_count >= 0),
  lapses integer not null default 0 check (lapses >= 0),
  last_rating public.review_rating,
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, flashcard_id)
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entity_type public.content_entity_type not null,
  entity_id uuid not null,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, entity_type, entity_id)
);

create table if not exists public.user_errors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete set null,
  quiz_question_id uuid references public.quiz_questions(id) on delete set null,
  entity_type public.content_entity_type,
  entity_id uuid,
  error_type text not null,
  prompt_snapshot text,
  user_answer jsonb,
  correct_answer jsonb,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_modules_status_order on public.modules(status, order_index);
create index if not exists idx_lessons_module_status_order on public.lessons(module_id, status, order_index);
create index if not exists idx_lesson_sections_lesson_order on public.lesson_sections(lesson_id, order_index);
create index if not exists idx_characters_status_level on public.characters(status, level);
create index if not exists idx_vocabulary_status_level on public.vocabulary(status, level);
create index if not exists idx_phrases_status_level on public.phrases(status, level);
create index if not exists idx_quizzes_lesson on public.quizzes(lesson_id);
create index if not exists idx_quiz_questions_quiz_order on public.quiz_questions(quiz_id, order_index);
create index if not exists idx_flashcards_status_type on public.flashcards(status, card_type);
create index if not exists idx_reviews_user_due on public.reviews(user_id, due_at);
create index if not exists idx_favorites_user_type on public.favorites(user_id, entity_type);
create index if not exists idx_user_lesson_progress_user on public.user_lesson_progress(user_id, status);
create index if not exists idx_quiz_attempts_user_quiz on public.quiz_attempts(user_id, quiz_id);
create index if not exists idx_user_errors_user_created on public.user_errors(user_id, created_at desc);

-- Future-only domains intentionally not created here: community, subscriptions,
-- RevenueCat webhooks and complete admin/CMS tables.
