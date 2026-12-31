# App Store review and launch list

From the [App Store review guidelines](https://developer.apple.com/app-store/review/guidelines/), December 2026. Read the
current version before you submit.

## What gets apps rejected

- **[MUST] Every button works.** No "coming soon", no dummy text, no placeholder pictures.
- **[MUST] A test account in the review notes,** with the server running and real-looking content in it.
- **[MUST] Digital things are sold through Apple's in-app purchase.** That covers subscriptions, unlocks and credits.
  - Links to your own website for paying are allowed in the US store. In other stores they need a special permission from Apple. Physical goods and services used outside the app must *not* use in-app purchase.
- **[MUST] A clear reason for every permission,** in words a normal person understands.
- **[MUST] Screenshots show only what the app does today.**
- **[MUST] Delete account inside the app,** if people can create one.
- **[MUST] With Google or Facebook login, also offer a private login.** Sign in with Apple does the job.
  - An app with only its own email login does not need it.
- **[MUST] Say it when personal data goes to an AI company, and ask first.**
- **[MUST] Privacy policy** in App Store Connect *and* easy to find in the app.
- **[MUST] Support address or page** that really reaches you.
- **[MUST] If users post or write to each other: filter bad content, report it, block a person, show contact details.**
  - This is guideline 1.2. It hits every app with chat, comments, profiles or listings, and most people forget it. Working code: [examples/safety.sql](../examples/safety.sql)

## Before launch

- [ ] Support email on your own domain
- [ ] Privacy policy and terms, both online and linked in the app
- [ ] Password reset, sent from your own domain
- [ ] Name reserved in the App Store, domain bought, trademark search done
- [ ] Delete account works
- [ ] Error tracking (Sentry). Without it you never hear about crashes
- [ ] Product analytics (PostHog), named in the privacy policy
- [ ] Database backups, and one test restore. The Supabase free plan has none
- [ ] Rate limits on everything that costs money or can be spammed: AI calls, sign-up, messages, uploads
- [ ] Hard spend cap on every API key
- [ ] Website usable with only a keyboard, photos have descriptions
- [ ] Everything in [break-it.md](break-it.md) done on a real phone
