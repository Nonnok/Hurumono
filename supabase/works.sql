create table public.works (
  id uuid not null default gen_random_uuid (),
  user_id uuid not null default auth.uid (),
  title text not null,
  medium text null,
  condition text null,
  damages text[] null,
  publication text null,
  edition text null,
  is_owned boolean not null default true,
  created_at timestamp with time zone not null default now(),
  memo text null,
  constraint works_pkey primary key (id),
  constraint works_user_id_fkey foreign KEY (user_id) references auth.users (id) on delete CASCADE
) TABLESPACE pg_default;

alter table public.works enable row level security;

GRANT SELECT, INSERT, DELETE, UPDATE ON public.works TO authenticated;

-- ポリシー
-- USING:すでにある行のうち、どれを読めるか・触れるか
-- WITH CHECK:新しく書き込む行が条件を満たしているか

create policy "works_select_own" on public.works
  for select to authenticated
  using (auth.uid() = user_id);

create policy "works_insert_own" on public.works
  for insert to authenticated
  with check (auth.uid() = user_id);

create policy "works_update_own" on public.works
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "works_delete_own" on public.works
  for delete to authenticated
  using (auth.uid() = user_id);

  -- 12/14：出版社（済み）
alter table public.works add column publisher text null;