-- Prompt 7 - Basic functions and triggers planned for the MVP.
-- Local SQL only. Review security definer behavior before production.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare
  table_name text;
  tables text[] := array[
    'content_sources','content_versions','modules','lessons','lesson_sections',
    'radicals','characters','vocabulary','phrases','grammar_points','quizzes',
    'quiz_questions','flashcards','audio_assets','app_settings','profiles',
    'user_progress','user_lesson_progress','quiz_attempts','reviews','favorites',
    'user_errors'
  ];
begin
  foreach table_name in array tables loop
    execute format('drop trigger if exists set_updated_at on public.%I', table_name);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      table_name
    );
  end loop;
end $$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  fallback_name text;
begin
  fallback_name := coalesce(
    new.raw_user_meta_data ->> 'display_name',
    new.raw_user_meta_data ->> 'name',
    split_part(new.email, '@', 1),
    'Aluno'
  );

  insert into public.profiles (id, email, display_name)
  values (new.id, coalesce(new.email, ''), fallback_name)
  on conflict (id) do nothing;

  insert into public.user_progress (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

create or replace function public.ensure_user_progress(p_user_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  progress_id uuid;
begin
  insert into public.user_progress (user_id)
  values (p_user_id)
  on conflict (user_id) do update
    set updated_at = public.user_progress.updated_at
  returning id into progress_id;

  return progress_id;
end;
$$;

-- XP, streak and SRS scheduling are intentionally not automated here.
-- The app/backend service layer should own that logic in later prompts.
