# Build it right from the first day

## Security

- **[MUST] Never save a whole request into the database.** Pick the allowed fields by name. A hacker adds `isAdmin: true` or `role: "admin"` to the sign-up request, and careless code stores it.
- **[MUST] The server decides the role.** Every new user is a normal user. Only an existing admin changes that.
- **[MUST] Keep a list of fields a user can never set:** `role`, `isAdmin`, `plan`, `user_id`, `price`, `credits`.
- **[MUST] Test it.** Send each create and update endpoint one extra privileged field. Then check that the account is still normal.
- **[MUST] Row level security on every Supabase table.** The public key is in your JavaScript, so anyone can use it. With security off, anyone reads the whole table. Users see and edit only their own rows.
  - How common is it? A 2025 scan of apps made with Lovable found it in 170 of 1,645. That is one tool, not all apps.
- **[MUST] No secret keys in the app or website.** Anything shipped to a phone or browser can be read. Secret keys stay on the server.

```js
// Wrong: takes whatever was sent
await db.users.insert(req.body);

// Right: takes two fields, and the server sets the role
const { name, email } = req.body;
await db.users.insert({ name, email, role: 'user' });
```

## Speed

- **[SHOULD] One trip, not a hundred.** A list of 100 products must not make 100 database calls (this is the "N+1" bug). Ask for everything in one query.
- **[SHOULD] Put server code and database in the same region.** Vercel runs functions in Washington, D.C. unless you change it. A database in Europe then costs an ocean crossing per query. Set `"regions"` in `vercel.json`.
  - This only matters when you have server functions. A static site that talks to Supabase straight from the browser has no such hop.
- **[SHOULD] Indexes** on every column you filter, join or sort by.
- **[SHOULD] Fetch only what the screen shows.** No long descriptions in a list, no unlimited lists.
- **[SHOULD] Cache what rarely changes,** first with a `cache-control` header. Redis comes much later.
- **[SHOULD] Load photos only when they come into view.** On the web: `loading="lazy"`. In React Native: `FlatList`.
- **[SHOULD] React at once.** Turn the heart red on tap, send afterwards, undo it if sending fails. Never do this for payments or deletes.

## Load, in the order it starts to matter

1. Indexes and one-trip queries. Free, do them always.
2. Slow work in the background: AI answers, emails, reading documents. The user gets an answer at once and the result later.
3. Load test before launch, with a tool like Locust or k6, against a test copy. Never against someone else's server.
4. Cache expensive queries (Redis).
5. Several servers behind a load balancer. With Supabase and Vercel you skip this for a long time.

## Tools worth knowing

- **Distance from one photo.** Depth Anything V2 Small tells near from far, may be used in paid apps (Apache 2.0), and
  Apple hosts an iPhone version. Apple's own Depth Pro 2 gives metres, but its licence is for research only, so not in an
  app you publish.
- **Hosting, Postgres, logins and an API in one place:** Supabase with Vercel, or the new AWS Amplify, which pauses at the
  free limit instead of billing. Good for a new project, no reason to move one that works.
- **Crashes:** Sentry, or the `crash` function in `examples/safety.sql`. **What people do in the app:** PostHog, named in
  the privacy policy. **Load tests:** Locust or k6. **Payments in apps:** RevenueCat.

