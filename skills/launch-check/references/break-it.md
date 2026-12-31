# Try to break it

Do every line on a real phone before each release.

## People doing odd things

| # | Try this | It must |
|---|---|---|
| 1 | Double tap Pay, Sign up, Send | happen once |
| 2 | Go back in the middle of checkout | charge nothing, keep the cart |
| 3 | Leave the email empty | stop on the phone with a clear message |
| 4 | Password of only spaces | be refused |
| 5 | Emoji in the name | show correctly everywhere |
| 6 | 40-character name | be cut or wrapped, not push buttons away |
| 7 | 5,000-word bio | hit a limit with a message |
| 8 | Phone number with dashes or spaces | be accepted |
| 9 | Negative age, birthday in the future | be refused, on the server too |
| 10 | Address with an apartment number | have a place for it |
| 11 | Huge photo (10 GB), or a file it can't read | be refused with a reason |
| 12 | Tap a button before the page has loaded | wait, never show `undefined`, `null` or `NaN` |
| 13 | Quit in the middle of onboarding | continue or start clean |
| 14 | Delete the account, sign up again with the same email | work |
| 15 | Open a shared link without an account | show the page or a clean login, not an error |
| 16 | Same account on two phones, or two tabs | show the same data |

## Phone settings

| # | Try this | It must |
|---|---|---|
| 17 | Airplane mode in the middle of an upload | stop, explain, offer a retry, lose nothing |
| 18 | Slow mobile data | show progress |
| 19 | Rotate the phone | keep the button reachable, or lock to portrait |
| 20 | Biggest text size | cut nothing off |
| 21 | Dark mode | stay readable, or lock to light |
| 22 | Say no to every permission | still work, explain, and have a button that opens Settings |
| 23 | Another time zone | show correct times |
| 24 | Phone in Arabic (right to left) | not show raw keys like `settings.title` |
| 25 | Folding phone or iPad | not leave black bars or stretched photos |
| 26 | Sign in with Apple, "Hide My Email" | not greet someone as `x7k2pq9fmb` |

## After an iOS update

| # | What breaks | Prevent it |
|---|---|---|
| 27 | Permissions are asked again | ask in context, survive a "no" |
| 28 | Buttons in the screen corners get cut off | safe areas, never fixed corner positions |
| 29 | Fonts change size | flexible heights |
| 30 | Notifications are bundled and hidden | put anything important in the app too |
| 31 | An old app version opens to a blank screen | never remove or change a server function old versions use, and show an error screen instead of nothing |
| 32 | Your help text points to a moved setting | open Settings from a button, don't describe the path |
| 33 | A privacy pop-up scares people away | ask only for what you need, no tracking |
| 34 | Old login method stops | keep a second way in |
| 35 | Layout stretches on new screens | test the smallest and the largest |
| 36 | Animations stutter | test in a release build |
| 37 | The update needs an iOS people don't have | keep the lowest version low. Apple's numbers from June 2026: 79% on iOS 26, 14% on iOS 18, 7% older |
