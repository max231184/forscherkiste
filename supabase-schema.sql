-- Einmal im Supabase "SQL Editor" einfügen und auf "Run" klicken.
-- Mehrfaches Ausführen ist unproblematisch.

-- Kinderprofile, eigene Themen, Belohnungen, Einstellungen
create table if not exists public.records (
  user_id    uuid    not null default auth.uid() references auth.users on delete cascade,
  id         text    not null,
  kind       text    not null check (kind in ('child', 'topic', 'reward', 'settings')),
  data       jsonb   not null,
  updated_at bigint  not null,
  deleted    boolean not null default false,
  primary key (user_id, id)
);

-- Lernfortschritt: Es wird immer nur ergänzt, nie überschrieben.
-- So geht nichts verloren, auch wenn beide iPads gleichzeitig offline waren.
create table if not exists public.events (
  user_id    uuid    not null default auth.uid() references auth.users on delete cascade,
  id         uuid    not null,
  seq        bigint  generated always as identity,
  child_id   text    not null,
  type       text    not null,
  points     integer not null default 0,
  data       jsonb   not null default '{}',
  created_at bigint  not null,
  primary key (user_id, id)
);
create index if not exists events_user_seq on public.events (user_id, seq);

-- Jede Familie sieht ausschließlich ihre eigenen Daten.
alter table public.records enable row level security;
alter table public.events  enable row level security;

drop policy if exists "eigene records" on public.records;
create policy "eigene records" on public.records for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "eigene events" on public.events;
create policy "eigene events" on public.events for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

revoke all on public.records, public.events from anon;
grant select, insert, update, delete on public.records, public.events to authenticated;

-- Eine ältere Änderung (z. B. von einem iPad, das lange offline war)
-- darf eine neuere nicht überschreiben.
create or replace function public.keep_newest() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.updated_at < old.updated_at then return null; end if;
  return new;
end $$;

drop trigger if exists keep_newest on public.records;
create trigger keep_newest before update on public.records
  for each row execute function public.keep_newest();
