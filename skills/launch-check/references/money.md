# Bills, and where users come from

## Bills that cost people their sleep

- **Traffic attack on a static site: $104,500 at Netlify (2024).** One 3.4 MB sound file, 190 TB in four days. Netlify dropped the bill after the story went viral. Pick hosts that pause at the limit, and keep big files behind a cache.
- **A function that called itself: $72,000 at Google Cloud overnight (2020).** The team had a $7 budget. Google let them off too. A budget *alert* only sends an email. Use a spend cap, limit the number of instances, and give every loop an end.
- **Mass texts without written consent: $500 per text.** This is US law. Elsewhere other rules apply, but ask for consent before any marketing message anyway.

Sources: [Netlify](https://costgoat.com/bill-shock/netlify-104k-static-site-ddos), [Google Cloud](https://www.theregister.com/2020/12/10/google_cloud_over_run/).

For every service that can send a bill, write down: does it stop or charge at the limit, and which loop or public address
could run it up?

## Growth and money

- **[SHOULD] Ask "Where did you hear about us?" once, at sign-up.** Five or six buttons, nothing to type, can be skipped. Save the answer next to what the person buys. After a few weeks you see which place brings *paying* people. The video with the most views is often not that one.
- **[SHOULD] Catch people who close the payment sheet.** They were one tap from paying. RevenueCat reports it as `userCancelled`. Ask one question: "What stopped you?"
  - Too expensive: show the smaller or monthly option.
  - Not sure yet: let them try the feature once for free.
  - Just looking: leave them alone.
  - Ask once, not every time.

```js
import Purchases from 'react-native-purchases';

await Purchases.setAttributes({ heard_from: 'TikTok' });

try {
  await Purchases.purchasePackage(chosen);
} catch (e) {
  if (e.userCancelled) showWhatStoppedYou(chosen);
  else showError(e);
}
```
