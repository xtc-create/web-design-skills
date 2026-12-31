---
name: kinetic-type
description: Animate words on a web page - headlines that rise in, letters that flip, typing, scrambled text that settles, numbers that count up, a word that changes, marker, underline, strike-through, outline that fills. Ready code without a library. Use when someone wants moving text, or a headline or number feels flat.
license: MIT
---

# Kinetic type

Ten small text effects in [examples/kinetic.js](examples/kinetic.js) and [examples/kinetic.css](examples/kinetic.css).
No library. Open [examples/demo.html](examples/demo.html) through a local server to see all of them.

Already on GSAP, or building long scroll scenes? Use `motion-design-toolkit`. Still take the choices and timings from
here.

## Choose by what the words have to do

| The words must | Use | Not when |
|---|---|---|
| Open the page | `rise(el)` | The headline is longer than about 12 words |
| Feel like a sign or a ticket | `flip(el)` | More than 12 letters |
| Feel like someone is typing now | `type(el)` | People need the text at once, like an error or a price |
| Feel technical: codes, names, coordinates | `decode(el)` | Normal sentences. Nobody can read them until it ends |
| Prove something with a number | `count(el)` | The number is small (3 offices), or it is live data |
| Fit several cases into one sentence | `swap(el, words)` | The words have different grammar, or there are more than 4 |
| Point at the one phrase that matters | class `k-mark` | More than once per screen |
| Look clickable | class `k-line` | It is not a link |
| Show old and new, like a price | `<del class="k-strike">` | The old value is made up |
| Fill a big single word | class `k-fill` | Text smaller than about 48 px |

One moving headline per screen. If everything moves, nothing is the headline.

## How to use it

Copy the two files into the project. Then:

```js
import { rise, count, swap, whenSeen } from './kinetic.js';

rise(document.querySelector('h1'));
whenSeen(document.querySelector('#loaves'), count);                       // <b id="loaves" data-to="12480">12,480</b>
const stop = swap(document.querySelector('#how'), ['at night', 'in stone', 'by hand']);
whenSeen(document.querySelector('.k-mark'), (el) => el.classList.add('k-on'));
```

React: call it in an effect with a ref, give the element a `key` that changes with its text, and call `stop()` in the
clean-up. The functions replace what is inside the element, so React must not re-render that text halfway.

The final text always goes into the HTML. The script only plays with text that is already there, so search engines, slow
phones and people without scripts get the page as well.

## Timing

| What | Start with |
|---|---|
| Words one after another | 60 ms apart, 700 ms each |
| Letters one after another | 40 ms apart, 520 ms each |
| Everything finished | Within 1.5 s. For a long line make the gap smaller, not the movement |
| Count up | 1.2 s, fast at first and slow at the end |
| Changing word | 2.2 s to read each one |
| Marker or underline | 0.7 s, after the text stands still |

Arriving is fast, then slow. Leaving is short, about half as long. Bounce only fits a playful brand, and one bounce is
enough.

## Do not break these

1. **Nothing jumps.** The space for the final text is there from the first frame. Check it: measure the height of the
   element before, during and after.
2. **Reduced motion gives the finished text at once.** The functions do this. Keep it in code you write yourself.
3. **Screen readers hear the sentence once**, not letter by letter. That is what the hidden `k-read` copy is for.
4. **No endless loops next to text.** `swap` goes round once and stops. If the person wants it to go on, add a pause
   button.
5. **Selecting and copying works** when the effect is over.
6. **Never move text someone must act on**: errors, prices at checkout, form labels, legal lines.

## Before you finish

Play it at 360 px and at 1440 px, with reduced motion on, and once with the network set to slow. Then ask: does the page
still work if this effect is deleted? If not, the effect is doing a job that the text should do.
