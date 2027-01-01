---
name: interface-feel
description: Rules with real numbers for how an interface behaves - touch sizes, menus, forms, waiting, errors, undo, moving between screens, speed of transitions, hold to confirm, shakes, ticks and other small moves. Use for any screen people tap, type into or wait for, or when an app feels slow, confusing or cheap and nobody can say why.
license: MIT
---

# Interface feel

`web-design-guidelines` checks the code. This one is about how it feels to use. Go through the moments a person has, in
this order, and use the ones the screen has. Most screens have four.

Building: apply the rules and name only the choices worth talking about. Reviewing: use the format at the end.

## 1. Arriving: "Where am I, what can I do?"

- One main action per screen, and it looks like the main action. Two equal buttons mean nobody decided.
- A button is filled, a field has a line around it, a list is rows. If two of them look alike, the page feels off and nobody
  can say why. The same goes for round and square corners mixed in one place.
- Things that belong together stand closer to each other than to anything else. 8 px within, 24 px around is a good
  start. If you need a line or a box to show what belongs together, the gaps are wrong.
- Put things where people know them from other apps. Search is at the top, the basket top right, settings behind the
  picture. Being different there costs more than it gives.
- An empty screen says what will be here and has the button that fills it.
- Whatever continues below the edge should be cut off by the edge, so people see that there is more.

## 2. Choosing: "Which one?"

- Up to about 5 options: show them all. 6 to 15: a list with the usual one first or already picked. More: add a search.
- Show what people used last. Recognising is easier than remembering.
- Rare settings go behind "More". Never hide the price, the cost of a choice, or the way out.
- A disabled button says why, right next to it. Better: leave it on and explain after the tap.

## 3. Touching: "Did it get my finger?"

| Thing | Number |
|---|---|
| Smallest target on touch | 44 × 44 pt on iPhone, 48 × 48 dp on Android |
| Smallest target on the web | 24 × 24 px is the WCAG 2.2 AA minimum, 44 is comfortable |
| Gap between targets | 8 px |
| Pressed look appears | Under 100 ms, on press and not on release |
| Tooltip opens | After 400 ms, the next one at once |

- Small icon, big target: grow the padding, not the icon.
- The main action on a phone sits low, where the thumb is. Delete does not sit next to it.
- What is dragged sticks to the finger with no delay. Let go near a stop and it goes there. Past the end it gets heavier
  and comes back.
- Every swipe has a button that does the same.
- A submenu stays open while the mouse moves towards it diagonally. Closing it straight away is why menus feel nervous.

## 4. Typing: "What does it want from me?"

- Every field you drop makes more people finish. Ask later, or work it out: the city comes from the postcode.
- The label stands above the field and stays there. A placeholder is an example, not a label.
- Take what people type: spaces in a card number, `+355` or `0`, capital letters in an email. Clean it up yourself.
- Check a field when the person leaves it, not while typing. Once it shows an error, check on every key, so the error
  goes away the moment it is right.
- The error says what to do: "Add the part after @", not "Invalid email". It stands at the field, and nothing typed is
  lost.
- Font size in fields is at least 16 px on the web. Below that, an iPhone zooms in.
- Use the right keyboard, autofill, and paste. Never block paste.

## 5. Waiting: "Is it broken?"

| It takes | Do |
|---|---|
| Under 100 ms | Nothing. It feels instant |
| Up to 1 s | Keep the old content, dim it a little. A spinner that flashes looks like a fault |
| 1 to 10 s | Grey shapes in the size of the real content, or a spinner with a word: "Saving…" |
| Over 10 s | A real progress bar, what it is doing now, and a cancel button. Let people leave and tell them when it is done |

- Show the result before the server answers when it nearly always works, like a like or a tick. If it fails, put it back
  and say so. Never do this with money or with sending.
- The button that was tapped shows that it is working and can't be tapped twice. It keeps its width.
- Content that arrives late must not push what someone is about to tap.

## 6. Going wrong: "Can I get back?"

- Undo beats "Are you sure?". Do it, and offer Undo for about 8 seconds.
- Ask first only when it can't be undone. The button then names the act: "Delete 3 photos", not "OK".
- Back goes back, with the scroll position, the filters and the half-written text as they were.
- Say what happened, what it means for them, and what to do. Leave out blame, error codes and "Oops".
- Offline is normal. Keep what they wrote and send it later.

## 7. Moving: "Where did it go?"

| Movement | Time |
|---|---|
| Press, tick, switch | 100 to 150 ms |
| Menu, tooltip, small panel | 150 to 200 ms |
| Sheet, dialog, new screen | 250 to 350 ms |
| Closing any of them | About two thirds of the opening |

- Things come from where they were called: a menu grows out of its button, a photo grows out of its thumbnail. They go
  back the same way.
- Slow down at the end when something arrives, speed up when it leaves. Same speed all the way only for spinners.
- What people do 50 times a day gets no animation, or one they never notice. The first time and the big moment may be
  slower.
- A tap during a movement counts at once. Never lock the screen for an animation.
- When a value changes without a tap, mark it briefly, or nobody sees it.
- With reduced motion, fade instead of slide. Don't take away the feedback.

### Small moves

Spinner that turns into a tick, hold or slide to confirm, a shake for no, a heart that pops, "Copied", progress that
connects, grey shapes that fade into the content: which one fits which moment, with the numbers, is in
[references/small-moves.md](references/small-moves.md). Working code without a library is in
[examples/small-moves.html](examples/small-moves.html).

## 8. Finishing: "Did it work?"

- Say it worked, and show the thing: the order number, the sent message in the list.
- Long tasks get a visible end from the start: step 2 of 3. Count what is already done.
- People remember the hardest moment and the last one. Fix the hardest first, then make the last one good.
- Then offer one next step. Not five.

## Reviewing

Use it once as a new person, with a thumb, on a slow connection. Then list, worst first:

```
[blocks | slows | annoys]  Where  -  What happens  -  Fix, with the number
blocks  Checkout, card field  -  Spaces are refused, pasted numbers fail  -  Accept them and strip them on submit
```

At most ten. Say which rule is about taste and which has a number behind it. If you could only read the code and not use
the screen, say that.
