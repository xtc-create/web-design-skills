// npm i -D @electric-sql/pglite && node --test      Runs safety.sql in a throwaway Postgres and tries to get around it.
import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';

const db = new PGlite();
let ann, ben, cat;
before(async () => {
  // The parts of Supabase that the file needs. It also hands out rights on everything new, as Supabase does.
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth; grant usage on schema auth, public to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant execute on functions to anon, authenticated;
    create table auth.users (id uuid primary key, raw_user_meta_data jsonb);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.uid', true), '')::uuid $$;
  `);
  await db.exec(readFileSync(new URL('safety.sql', import.meta.url), 'utf8'));
  await db.exec(`insert into private.bad_words values ('darn(ed)?')`);
  [ann, ben, cat] = [await join({ name: 'Ann' }), await join({ name: 'Ben' }), await join({ name: 'Cat' })];
});
const as = (uid, sql, args = []) => db.transaction(async (tx) => {
  await tx.query(`select set_config('app.uid', $1, true)`, [uid ?? '']);
  await tx.exec(`set local role ${uid ? 'authenticated' : 'anon'}`);
  return (await tx.query(sql, args)).rows;
});
const say = (from, to, words) => as(from, 'select public.send_message($1, $2)', [to, words]);
const read = (who, other) => as(who, 'select * from public.my_messages($1)', [other]);
async function join(data) {
  const id = randomUUID();
  await db.query('insert into auth.users values ($1, $2)', [id, data]);
  return id;
}
const profile = async (id) => (await db.query('select name, role, heard from profiles where id = $1', [id])).rows[0];

test('extra fields at sign-up change nothing', async () => {
  const id = await join({ name: ' E\u200bve ', role: 'admin', isAdmin: true, id: ann, heard: 'TikTok' });
  assert.deepEqual(await profile(id), { name: 'Eve', role: 'user', heard: 'TikTok' });
  assert.deepEqual(await profile(await join({ name: 'darn', heard: 'x'.repeat(9999) })), { name: 'New user', role: 'user', heard: null });
  assert.equal((await profile(await join(null))).name, 'New user');
});

test('every table is closed, and strangers can only call crash', async () => {
  for (const table of ['profiles', 'messages', 'blocks', 'reports', 'crashes']) {
    for (const who of [null, ann]) await assert.rejects(as(who, `select * from public.${table}`), /permission denied/);
    await assert.rejects(as(ann, `delete from public.${table}`), /permission denied/);
  }
  await assert.rejects(as(ann, 'select * from private.bad_words'), /permission denied/);
  const { rows } = await db.query(`select proname from pg_proc where pronamespace = 'public'::regnamespace and has_function_privilege('anon', oid, 'execute')`);
  assert.deepEqual(rows, [{ proname: 'crash' }]);
});

test('messages arrive, only for the two people', async () => {
  await say(ann, ben, ' Hi Ben ');
  assert.deepEqual((await read(ben, ann)).map((m) => [m.mine, m.body]), [[false, 'Hi Ben']]);
  assert.deepEqual((await read(ann, ben)).map((m) => m.mine), [true]);
  assert.equal((await read(cat, ann)).length, 0);
  for (const words of ['', '   ', null, 'x'.repeat(2001)]) await assert.rejects(say(ann, ben, words), /between 1 and 2000/);
  await assert.rejects(say(ann, ann, 'me'), /can't write/);
  await assert.rejects(say(ann, randomUUID(), 'who'), /can't write/);
});

test('the filter sees through tricks and leaves normal words alone', async () => {
  for (const words of ['darn you', 'DARNED', 'da\u200brn', '\uff44\uff41\uff52\uff4e']) await assert.rejects(say(ann, ben, words), /not allowed/);
  await say(ann, ben, 'I am darning a sock');
});

test('a block works in both directions, and can be undone', async () => {
  await say(cat, ann, 'Hello');
  await as(ann, 'select public.block($1)', [cat]);
  await as(ann, 'select public.block($1)', [cat]);
  await assert.rejects(say(cat, ann, 'Why?'), /can't write/);
  await assert.rejects(say(ann, cat, 'Because'), /can't write/);
  assert.equal((await read(cat, ann)).length, 0);
  assert.deepEqual(await as(ann, 'select name from public.my_blocks()'), [{ name: 'Cat' }]);
  await as(cat, 'select public.unblock($1)', [ann]);
  await assert.rejects(say(cat, ann, 'Hello?'), /can't write/);
  await as(ann, 'select public.unblock($1)', [cat]);
  await say(cat, ann, 'Thanks');
});

test('limits: messages, reports, crashes', async () => {
  const dan = await join({ name: 'Dan' });
  for (let i = 0; i < 30; i++) await say(dan, ben, `${i}`);
  await assert.rejects(say(dan, cat, 'one more'), /Too many/);
  await assert.rejects(as(dan, `select public.report($1, 'boring')`, [ben]), /check constraint/);
  for (let i = 0; i < 20; i++) await as(dan, `select public.report($1, 'spam', 'x')`, [ben]);
  await assert.rejects(as(dan, `select public.report($1, 'spam')`, [ben]), /tomorrow/);
  await db.exec(`insert into crashes (error, at) values ('old', now() - interval '31 days')`);
  for (let i = 0; i < 205; i++) await as(null, `select public.crash('1.0', 'iOS', $1)`, ['x'.repeat(5000)]);
  assert.deepEqual((await db.query('select count(*)::int n, max(char_length(error)) len from crashes')).rows, [{ n: 200, len: 4000 }]);
});

test('deleting an account removes the person and keeps the reports they made', async () => {
  const fay = await join({ name: 'Fay' });
  await say(fay, ben, 'Bye');
  await as(fay, `select public.report($1, 'fraud')`, [ben]);
  await as(fay, 'select public.delete_account()');
  assert.equal(await profile(fay), undefined);
  assert.equal((await db.query('select 1 from messages where from_id = $1', [fay])).rows.length, 0);
  assert.equal((await db.query(`select by_id from reports where reason = 'fraud'`)).rows[0].by_id, null);
  await assert.rejects(as(null, 'select public.delete_account()'), /permission denied/);
});
