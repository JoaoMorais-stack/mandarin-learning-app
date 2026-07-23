-- Prompt 7 - Planned RLS policies for the MVP.
-- Local SQL only. Review in Supabase before applying.

alter table public.content_sources enable row level security;
alter table public.content_versions enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_sections enable row level security;
alter table public.radicals enable row level security;
alter table public.characters enable row level security;
alter table public.vocabulary enable row level security;
alter table public.phrases enable row level security;
alter table public.grammar_points enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.flashcards enable row level security;
alter table public.audio_assets enable row level security;
alter table public.app_settings enable row level security;
alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.user_lesson_progress enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.reviews enable row level security;
alter table public.favorites enable row level security;
alter table public.user_errors enable row level security;

create policy "published content sources are readable" on public.content_sources for select to authenticated using (status = 'published');
create policy "published content versions are readable" on public.content_versions for select to authenticated using (status = 'published');
create policy "published modules are readable" on public.modules for select to authenticated using (status = 'published');
create policy "published lessons are readable" on public.lessons for select to authenticated using (status = 'published');
create policy "published lesson sections are readable" on public.lesson_sections for select to authenticated using (status = 'published');
create policy "published radicals are readable" on public.radicals for select to authenticated using (status = 'published');
create policy "published characters are readable" on public.characters for select to authenticated using (status = 'published');
create policy "published vocabulary is readable" on public.vocabulary for select to authenticated using (status = 'published');
create policy "published phrases are readable" on public.phrases for select to authenticated using (status = 'published');
create policy "published grammar points are readable" on public.grammar_points for select to authenticated using (status = 'published');
create policy "published quizzes are readable" on public.quizzes for select to authenticated using (status = 'published');
create policy "published quiz questions are readable" on public.quiz_questions for select to authenticated using (status = 'published');
create policy "published flashcards are readable" on public.flashcards for select to authenticated using (status = 'published');
create policy "published audio assets are readable" on public.audio_assets for select to authenticated using (status = 'published');
create policy "public app settings are readable" on public.app_settings for select to authenticated using (status = 'published' and is_public = true);

create policy "users read own profile" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "users insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "users update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "users read own progress" on public.user_progress for select to authenticated using (auth.uid() = user_id);
create policy "users insert own progress" on public.user_progress for insert to authenticated with check (auth.uid() = user_id);
create policy "users update own progress" on public.user_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "users read own lesson progress" on public.user_lesson_progress for select to authenticated using (auth.uid() = user_id);
create policy "users insert own lesson progress" on public.user_lesson_progress for insert to authenticated with check (auth.uid() = user_id);
create policy "users update own lesson progress" on public.user_lesson_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "users read own quiz attempts" on public.quiz_attempts for select to authenticated using (auth.uid() = user_id);
create policy "users insert own quiz attempts" on public.quiz_attempts for insert to authenticated with check (auth.uid() = user_id);
create policy "users update own quiz attempts" on public.quiz_attempts for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "users read own reviews" on public.reviews for select to authenticated using (auth.uid() = user_id);
create policy "users insert own reviews" on public.reviews for insert to authenticated with check (auth.uid() = user_id);
create policy "users update own reviews" on public.reviews for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users delete own reviews" on public.reviews for delete to authenticated using (auth.uid() = user_id);

create policy "users read own favorites" on public.favorites for select to authenticated using (auth.uid() = user_id);
create policy "users insert own favorites" on public.favorites for insert to authenticated with check (auth.uid() = user_id);
create policy "users update own favorites" on public.favorites for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users delete own favorites" on public.favorites for delete to authenticated using (auth.uid() = user_id);

create policy "users read own errors" on public.user_errors for select to authenticated using (auth.uid() = user_id);
create policy "users insert own errors" on public.user_errors for insert to authenticated with check (auth.uid() = user_id);
create policy "users update own errors" on public.user_errors for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users delete own errors" on public.user_errors for delete to authenticated using (auth.uid() = user_id);

-- No insert/update/delete policies are defined for global content tables.
-- That intentionally blocks app clients from changing content. Future admin
-- writes should use service role, audited RPCs, or a separate CMS role.
