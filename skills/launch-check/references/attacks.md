# Twenty attacks, and what stops each

Five of them are known from a big company: Google (1), Okta (2), GitLab (3), Stack Overflow (7) and Spotify (20). The others
are in every security course because they keep working.

| # | Attack | In plain words | Stops it | Only if you have |
|---|---|---|---|---|
| 1 | HTTP/2 Rapid Reset | Opens and cancels requests so fast the server drowns. Google saw 398 million a second | Sit behind Cloudflare, Vercel or similar, keep your own web server updated | your own web server |
| 2 | 52-character username | bcrypt reads only 72 bytes. Okta put ID, name and password together, so a long name pushed the password out | Hash the password alone, refuse more than 72 bytes | bcrypt or your own login |
| 3 | SAML bypass | Forged company login through a hole in the login library | Update the library, check the signature on the exact part you read | company login (SAML) |
| 4 | nOAuth | Changes the email of a Microsoft account to yours and logs in as you | Recognise people by the provider's ID (`sub`), never by email | login with Microsoft or another provider |
| 5 | GraphQL aliases | Packs 1,000 guesses into one request, so the rate limit counts 1 | Count guesses, not requests. Limit aliases. Turn GraphQL off if unused | GraphQL |
| 6 | 2FA code replay | Uses the same code twice | Mark a code as used at the first success | two-step codes |
| 7 | ReDoS | A text that makes a regex run for minutes. Took Stack Overflow down for 34 minutes | Limit the length first, no nested `(a+)+`, use a safe engine | regular expressions on user text |
| 8 | JWT algorithm mix-up | Signs a login with your public key, or with no signature | Fix the allowed algorithm in the check | login tokens (JWT) |
| 9 | Request smuggling | Proxy and server disagree where a request ends, a second one hides inside | HTTP/2 all the way, one well-kept proxy, refuse odd headers | your own proxy or load balancer |
| 10 | Cache poisoning | Gets a bad answer saved in the cache for everyone | Never build a page from headers like `X-Forwarded-Host`, or make them part of the cache key | a cache or CDN |
| 11 | Faked IP header | Sends a new `X-Forwarded-For` each time and dodges the limit | Trust that header only from your own proxy, count per account | limits per IP address |
| 12 | View around RLS | A database view reads with its owner's rights and ignores row security | `with (security_invoker = true)`, or no views in `public` | Postgres row security |
| 13 | `Math.random()` tokens | The next value can be worked out | `crypto.randomUUID()` or `crypto.getRandomValues()` | links, codes or tokens you make yourself |
| 14 | Timing | Guesses a token letter by letter from how long the check takes | `crypto.timingSafeEqual()` | secrets you compare yourself |
| 15 | Padding oracle | Decrypts a cookie by watching error messages | Use AES-GCM or a ready library, same error for everything | encryption you wrote yourself |
| 16 | Prototype pollution | Sends `__proto__` in JSON and changes every object in the program | Allowed fields only, no deep-merge of user data | JavaScript on the server |
| 17 | Template injection | Types code into a field that ends up in a template | Give user text to a template as data, never as template | templates: emails, pages, PDFs |
| 18 | XXE | An XML file that makes the server read its own files | Turn external entities off, or don't take XML | XML, SVG or Office uploads |
| 19 | WebSocket hijack | Another site opens your socket with your cookie | Check `Origin`, log in with a token inside the socket | WebSockets |
| 20 | Unicode twin | A name that looks like yours in other letters. On Spotify it even took over the account | Clean the name once (NFKC), store that, compare that. Log in by ID or email | names that people choose |

For each one write: not possible here (why), safe (file and line that stops it), or open. Prove the ones you can against a
local copy.

More: [Okta](https://trust.okta.com/security-advisories/okta-ad-ldap-delegated-authentication-username/), [Spotify](https://engineering.atspotify.com/2013/6/creative-usernames), [views and row security](https://supabase.com/docs/guides/observability/advisors.md).
