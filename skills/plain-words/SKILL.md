---
name: plain-words
description: Rewrite text so it sounds like a person who knows the subject, not like a chatbot or a brochure. For posts, emails, landing pages, app texts, essays and READMEs. Also removes invisible characters from text and personal details from Word files with a script. Use when text sounds like AI, sounds stiff, or is about to be published.
license: MIT
---

# Plain words

Text sounds like a machine when it says things nobody needed said, in a shape nobody talks in. Fixing single words is not
enough. Go through it in five passes, in this order.

## Pass 1: the point

- What does the reader need to know or do? That is the first sentence.
- Delete the warm-up ("In today's fast-paced world") and the goodbye ("In conclusion", "I hope this helps").
- For every paragraph: if it were missing, who would ask for it? Nobody? Delete it.

## Pass 2: facts for adjectives

- Swap praise for the thing that earned it. "Powerful search" becomes "Finds a file in 0.2 seconds".
- No fact? Ask the person for one, or leave the claim out. **Never make up a number, a story, a customer or a quote** to
  sound human. That is worse than sounding like AI.
- Name who did it. "It has been shown" hides that nobody checked.

## Pass 3: the shapes that give it away

People use every one of these now and then. The sign is how often. More than one per page of any row: rewrite.

| Shape | Sounds like | Say |
|---|---|---|
| Knocking down what nobody claimed | "It's not just a bakery, it's a community." | "Most people in line know each other." |
| Always three | "Fast, simple and reliable." | The one that is true and matters |
| Asking yourself | "The result? Happier customers." | "Customers came back." |
| Announcing | "Here's the thing:", "It's worth noting that" | The thing |
| Wrap-up on every paragraph | "And that makes all the difference." | Stop one sentence earlier |
| Verb turned into a noun | "carry out an evaluation of" | "check" |
| Fancy "is" | "serves as", "stands as", "boasts" | "is", "has" |
| The tail that explains | ", highlighting the importance of rest" | A full stop. Or say who thinks so |
| New name every time | "the app", "the platform", "the solution" | "the app", every time |
| Both sides of nothing | "While some may argue, others believe" | What you think, and why |
| Big for small | "journey", "landscape", "unlock", "elevate", "seamless" | The small word |
| One-line drama | "And then. Everything changed." | A normal sentence |
| Everything is a list | Five bullets, each with a bold start | Sentences, when the points hang together |

Also look at the punctuation. A long dash in every second sentence, an emoji in front of every heading, and Capitals In
Every Title all come from the same place.

Other languages have the same shapes with other words. Look for the shape, not for the English example.

## Pass 4: the ear

- Read it aloud. Change what you would not say to someone across a table.
- Sentence lengths should be uneven, because thoughts are. Don't make them uneven on purpose.
- Use the short forms you would say: "don't", "it's". Not in contracts.
- Start with "And" or "But" when you would.

## Pass 5: whose voice

- Got older texts by the person? Take from them: how they greet, how long the sentences are, words they like, words they
  never use. The newest three are enough.
- Keep their odd phrases and strong opinions. That is the part that was never AI.
- Don't add spelling mistakes, slang or fake memories.

## What you hand over

The finished text, then at most three lines: what you cut, which facts are missing, what you were not sure about. If the
original was fine, say so and leave it.

This makes text better to read. It does not promise that an AI detector says "human", because those tools guess, and they
are wrong in both directions. If a school or a client has a rule about AI, the rule still counts.

## The script

[scripts/scrub.py](scripts/scrub.py) changes no visible word. It needs Python 3 and nothing else.

```
python3 scrub.py < text.txt > clean.txt        hidden characters out, odd spaces to normal ones
python3 scrub.py letter.docx letter-clean.docx  the same, plus author, company and reviewer names
```

It prints what it found. The original file stays as it is. Comments and tracked changes stay in the document, only their
names become "Author". It does not clean pictures inside the file. Don't use it on a contract or on evidence, where the
names on the changes matter.
