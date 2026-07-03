create extension if not exists pgcrypto;

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  prolific_pid text,
  session_id text,
  study_id text,
  status text not null default 'started' check (status in ('started', 'in_progress', 'completed')),
  completion_code text,
  additional_comments text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  completed_at timestamptz,
  unique (prolific_pid, session_id, study_id)
);

create table if not exists public.study_page_submissions (
  id uuid primary key default gen_random_uuid(),
  study_session_id uuid not null references public.study_sessions(id) on delete cascade,
  page_id text not null,
  page_kind text not null,
  video_number integer,
  task_number integer,
  questionnaire_number integer,
  elapsed_seconds integer not null default 0 check (elapsed_seconds >= 0),
  response_payload jsonb not null default '{}'::jsonb,
  submitted_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (study_session_id, page_id)
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_study_sessions_updated_at on public.study_sessions;
create trigger set_study_sessions_updated_at
before update on public.study_sessions
for each row
execute function public.set_updated_at();

drop trigger if exists set_study_page_submissions_updated_at on public.study_page_submissions;
create trigger set_study_page_submissions_updated_at
before update on public.study_page_submissions
for each row
execute function public.set_updated_at();

alter table public.study_sessions enable row level security;
alter table public.study_page_submissions enable row level security;

drop policy if exists "anon can insert study sessions" on public.study_sessions;
create policy "anon can insert study sessions"
on public.study_sessions
for insert
to anon
with check (true);

drop policy if exists "anon can update study sessions" on public.study_sessions;
create policy "anon can update study sessions"
on public.study_sessions
for update
to anon
using (true)
with check (true);

drop policy if exists "anon can select study sessions" on public.study_sessions;
create policy "anon can select study sessions"
on public.study_sessions
for select
to anon
using (true);

drop policy if exists "anon can insert page submissions" on public.study_page_submissions;
create policy "anon can insert page submissions"
on public.study_page_submissions
for insert
to anon
with check (true);

drop policy if exists "anon can update page submissions" on public.study_page_submissions;
create policy "anon can update page submissions"
on public.study_page_submissions
for update
to anon
using (true)
with check (true);

drop policy if exists "anon can select page submissions" on public.study_page_submissions;
create policy "anon can select page submissions"
on public.study_page_submissions
for select
to anon
using (true);
