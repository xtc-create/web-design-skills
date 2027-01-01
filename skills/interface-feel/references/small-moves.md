# Small moves

A tap is a question: did it get my finger, is it working, did it work, what is missing? Each move here answers one. A move
without a question behind it is decoration, leave it out.

Working code without a library: [../examples/small-moves.html](../examples/small-moves.html). Open it in a browser and
take the parts you need. Names in brackets are the classes and functions in that file.

## Which one, when

| Moment | Move | Numbers |
|---|---|---|
| The button works on something | It shrinks to a circle with a spinner, then a tick, then goes on (`busy`) | Shrink 220 ms, tick stays 600 ms |
| Something is missing | The button is grey, can still be tapped, shakes and says what is missing (`why`) | 5 swings of 10 px and less, 55 ms each |
| It can't be taken back | Hold: it fills, and empties when the finger leaves too soon (`hold`) | 1,100 ms. Under 800 happens by accident, over 1,500 annoys |
| The biggest step: delete the account, pay | Slide the knob to the end (`slide`) | Counts from 92% on, else it springs back |
| Wrong code or password | The fields shake, the text stays, the code is emptied | Same shake, with the strong buzz on a phone |
| Saved, liked | The heart shrinks, jumps over its size and settles, a few dots fly off | 60% → about 115% → 100%, 8 dots, 750 ms |
| Copied | The label says "Copied" and goes back | 1.4 s |
| A switch | The knob slides a little too far and comes back | Spring with about 5% too far |
| More to do | A plus turns into an X and the actions come out of it | 135° |
| Several steps | The line from the last finished step grows to the next one | 380 ms, starts after the page arrived |
| A password | Each wish gets its tick while the person types | At once |
| Waiting | Grey shapes in the size of the content. The content fades in over them | Fade 260 ms, breathing 1.6 s |
| Swipe a row | The action grows with the finger instead of being there all at once | Full size at the width of the action |
| Text is selected, a message is held | The tools come to the text | After 280 ms of holding |
| The last row leaves | The others move up, then the empty page comes in | Leave 160 ms, move up 220 ms |
| Several things are dragged | They gather into one stack with a number | |
| A big thing is done | One tiny burst, once | 14 to 20 dots. Never for everyday things |

## Rules

1. **Hold, slide and swipe always have a second way.** A screen reader gets one plain action. A keyboard gets Enter.
   A swipe has the same action in a menu.
2. **Three things never look alike**: a button is filled, a field has a line around it, a list is rows. When people say
   "the buttons feel off" and can't say why, this is the first thing to check. The second is mixed corners.
3. **One shape.** Either everything is round or nothing is. Small things count too: checkboxes, thumbnails, chat bubbles.
4. **Ask for permission** (notifications, location) after something that makes the reason clear, never at the start.
5. **Icons without words** work for four places everybody knows. Keep the name for the screen reader.
6. **The same answer for "exists" and "does not exist"** on login, sign-up and reset. A friendlier message tells strangers
   who has an account.
7. With reduced motion on, show the end at once. Keep colour, text and buzz.
8. At most one move at a time on a screen. Two moves that compete are worse than none.

## React Native

The same numbers with Reanimated. What is different:

- Fill a hold button with two layers of the same label, the upper one in the fill and cut off by it. Then the words
  change colour exactly at the edge.
- Use `onPressIn` and `onPressOut` with a timer for a hold, and `onAccessibilityTap` for the second way.
- Springs: knob `{ stiffness: 520, damping: 19 }`, heart and ticks `{ stiffness: 420, damping: 13 }`, coming back from a
  press `{ stiffness: 400, damping: 24 }`.
- iOS brings the stretch at the end of a list itself. Don't build it again.
- Apple's push service needs a paid developer account. Without one, a phone can only look for news when iOS lets it.
