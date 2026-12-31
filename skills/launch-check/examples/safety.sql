-- Report, block, word filter, limits, crash log and "where did you hear about us" for a Supabase app where people write
-- to each other. Try it in a test project first. For a new project; in an old one, change the table names that clash.
-- No table is open. The app can only call the functions, and each function checks who is asking.
begin;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  role text not null default 'user',
  heard text
);
create table public.messages (
  id bigint generated always as identity primary key,
  from_id uuid not null references public.profiles on delete cascade,
  to_id uuid not null references public.profiles on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  at timestamptz not null default now()
);
create index on public.messages (from_id, at);
create index on public.messages (to_id, from_id, id);
create table public.blocks (
  by_id uuid not null references public.profiles on delete cascade,
  who_id uuid not null references public.profiles on delete cascade,
  primary key (by_id, who_id)
);
create index on public.blocks (who_id);
create table public.reports (
  id bigint generated always as identity primary key,
  by_id uuid references public.profiles on delete set null,
  who_id uuid not null references public.profiles on delete cascade,
  reason text not null check (reason in ('spam', 'fraud', 'abuse', 'sexual', 'other')),
  note text not null default '' check (char_length(note) <= 1000),
  at timestamptz not null default now(),
  done boolean not null default false
);
create index on public.reports (by_id, at);
create index on public.reports (who_id);
create table public.crashes (
  id bigint generated always as identity primary key,
  app text, os text, error text,
  at timestamptz not null default now()
);
create index on public.crashes (at);
-- Your own list, one row per word. Each row is a pattern, so 'spam(mer)?s?' works. Test it with real names and harmless
-- words in every language of your app before you switch it on.
create table private.bad_words (word text primary key);

alter table public.profiles enable row level security;
alter table public.messages enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;
alter table public.crashes enable row level security;
revoke all on public.profiles, public.messages, public.blocks, public.reports, public.crashes from public, anon, authenticated;

-- Takes out hidden characters and turns styled letters into normal ones, so they can't be used to dodge the filter.
-- shortcut: letters from other alphabets that look the same stay, add a translate() when someone uses them.
create function private.clean(v text) returns text language sql immutable set search_path = '' as $$
  select btrim(normalize(regexp_replace(v, '[\u00AD\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]', '', 'g'), NFKC));
$$;
create function private.rude(v text) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from private.bad_words where lower(private.clean(v)) ~ ('\m(' || word || ')\M'));
$$;
create function private.me() returns uuid language plpgsql stable set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Log in first.'; end if;
  return auth.uid();
end $$;
-- One request per person at a time, or two at once would both slip under the limit.
create function private.my_turn() returns uuid language plpgsql set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(private.me()::text, 0));
  return private.me();
end $$;

-- Anyone can send extra fields with a sign-up, such as role: admin. Only these two are ever read.
create function private.new_user() returns trigger language plpgsql security definer set search_path = '' as $$
declare wanted text := nullif(left(private.clean(new.raw_user_meta_data ->> 'name'), 60), '');
begin
  insert into public.profiles (id, name, heard) values (new.id,
    case when wanted is null or private.rude(wanted) then 'New user' else wanted end,
    case when new.raw_user_meta_data ->> 'heard' in ('TikTok', 'Instagram', 'YouTube', 'App Store', 'A friend', 'Somewhere else') then new.raw_user_meta_data ->> 'heard' end);
  return new;
end $$;
create trigger new_user after insert on auth.users for each row execute function private.new_user();

create function public.send_message(other uuid, words text) returns bigint language plpgsql security definer set search_path = '' as $$
declare me uuid := private.my_turn(); sent bigint;
begin
  if other = me or not exists (select 1 from public.profiles p where p.id = other)
    or exists (select 1 from public.blocks b where (b.by_id, b.who_id) in ((me, other), (other, me))) then
    raise exception 'You can''t write to this person.';
  end if;
  if char_length(btrim(coalesce(words, ''))) not between 1 and 2000 then raise exception 'Write between 1 and 2000 characters.'; end if;
  if private.rude(words) then raise exception 'This message has words that are not allowed here.'; end if;
  if (select count(*) from public.messages m where m.from_id = me and m.at > now() - interval '1 minute') >= 30 then
    raise exception 'Too many messages. Wait a minute.';
  end if;
  insert into public.messages (from_id, to_id, body) values (me, other, btrim(words)) returning id into sent;
  return sent;
end $$;

create function public.my_messages(other uuid, before bigint default null)
returns table (id bigint, mine boolean, body text, at timestamptz) language plpgsql stable security definer set search_path = '' as $$
declare me uuid := private.me();
begin
  return query select m.id, m.from_id = me, m.body, m.at from public.messages m
    where ((m.from_id = me and m.to_id = other) or (m.from_id = other and m.to_id = me)) and (before is null or m.id < before)
      and not exists (select 1 from public.blocks b where (b.by_id, b.who_id) in ((me, other), (other, me)))
    order by m.id desc limit 50;
end $$;

create function public.report(other uuid, why text, details text default '') returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := private.my_turn();
begin
  if (select count(*) from public.reports r where r.by_id = me and r.at > now() - interval '1 day') >= 20 then
    raise exception 'That is a lot of reports for one day. Try again tomorrow.';
  end if;
  insert into public.reports (by_id, who_id, reason, note) values (me, other, why, left(coalesce(details, ''), 1000));
end $$;

create function public.block(other uuid) returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := private.me();
begin
  if other = me then raise exception 'You can''t block yourself.'; end if;
  insert into public.blocks values (me, other) on conflict do nothing;
end $$;
create function public.unblock(other uuid) returns void language sql security definer set search_path = '' as $$
  delete from public.blocks b where b.by_id = private.me() and b.who_id = other;
$$;
create function public.my_blocks() returns table (id uuid, name text) language sql stable security definer set search_path = '' as $$
  select p.id, p.name from public.blocks b join public.profiles p on p.id = b.who_id where b.by_id = private.me() order by p.name;
$$;

-- Works without an account, because apps also crash on the login screen. So it has one limit for everybody
-- together. A stranger can use it up, and then you miss crash reports for an hour, nothing else.
create function public.crash(app text, os text, error text) returns void language plpgsql security definer set search_path = '' as $$
begin
  delete from public.crashes c where c.at < now() - interval '30 days';
  if (select count(*) from public.crashes c where c.at > now() - interval '1 hour') < 200 then
    insert into public.crashes (app, os, error) values (left(crash.app, 40), left(crash.os, 40), left(crash.error, 4000));
  end if;
end $$;

-- Deletes everything in the tables above too. Files in Supabase Storage are not touched, delete those through its API first.
create function public.delete_account() returns void language sql security definer set search_path = '' as $$
  delete from auth.users u where u.id = private.me();
$$;

-- Supabase lets everyone call a new function, so the rights are taken away first.
revoke execute on all functions in schema private from public, anon, authenticated;
revoke execute on function public.send_message, public.my_messages, public.report, public.block, public.unblock, public.my_blocks, public.crash, public.delete_account from public, anon, authenticated;
grant execute on function public.send_message, public.my_messages, public.report, public.block, public.unblock, public.my_blocks, public.crash, public.delete_account to authenticated;
grant execute on function public.crash to anon;

commit;

-- For you, in the SQL Editor:
--   select r.at, r.reason, r.note, p.name, r.who_id from reports r join profiles p on p.id = r.who_id where not r.done order by r.at;
--   select heard, count(*) from profiles group by heard order by 2 desc;
--   select at, app, os, left(error, 200) from crashes order by at desc limit 50;
