---
name: launch-check
description: Check an app or website before other people use it - security, 20 known attacks, speed, 37 ways to break it on a phone, App Store review, surprise bills, and how to learn where users come from. Has ready Supabase code for report, block, word filter, limits, crash log and delete account. Use before a launch, a store submission or a new release, and when starting any app with accounts, chat, uploads or payments.
license: MIT
---

# Launch check

Works through a project and says what is open, with proof. Open only the file for the job.

| The person wants | Read | Then |
|---|---|---|
| To start a new app | [references/build.md](references/build.md) | Follow it while building |
| "Is it safe?" | [references/attacks.md](references/attacks.md), and Security in `build.md` | Check, prove, fix |
| "Why is it slow?" | Speed in `build.md` | Measure first, then fix |
| "Does it break?" | [references/break-it.md](references/break-it.md) | Go line by line |
| To put it in the App Store | [references/store.md](references/store.md) | Play the reviewer |
| To launch | [references/store.md](references/store.md), the launch list, and [references/money.md](references/money.md) | Tick off or list as open |
| Chat, listings, profiles, comments | [examples/safety.sql](examples/safety.sql) | Adapt it, then run the test |

**[MUST]** gets the app rejected, hacked or billed. **[SHOULD]** costs users.

## How to check

1. Find out what the project has: accounts, payments, uploads, chat, AI calls, own server, app or website. Leave out every
   line that can't apply, and say in one sentence which ones.
2. For each line that is left, give one of four answers:
   - **fine**, with the file and line that makes it so
   - **broken**, with the file and line, and what someone could do
   - **needs a phone** or **needs the person**, with what exactly to try
   - **not checked**, with the reason
3. Prove what you can. A test on a local copy beats reading code. Send the extra field, tap twice, unplug the network.
4. Fix the broken ones, worst first, with the smallest change. Leave a test behind for everything about security or money.

Never test an attack or a load test on a server that does not belong to the person. On their own live server only do what
changes nothing, and ask first.

## What to hand over

The three worst things first, one sentence each: what can happen, to whom, and whether it is fixed. Then the full list.
Then what only a real phone, a lawyer or the person can settle. No score out of 100, because nobody can act on it.

Store rules, prices and free plans change. Look up the current page before saying that something is not allowed or costs
nothing.

## The ready code

[examples/safety.sql](examples/safety.sql) is for Supabase and works from an empty project. The app never touches a table,
it only calls functions:

```js
await supabase.rpc('send_message', { other: personId, words: text });
await supabase.rpc('report', { other: personId, why: 'spam', details: '' });
await supabase.rpc('block', { other: personId });
await supabase.rpc('crash', { app: '1.0.3', os: 'iOS 26.2', error: String(e.stack) });
```

Fill `private.bad_words` yourself, it starts empty. After changing the file run the test next to it:
`npm i -D @electric-sql/pglite && node --test`. It needs no Supabase account.

Other database? Take the idea and the test cases: closed tables, one function per action, the server decides who is
asking, limits are counted per account.
