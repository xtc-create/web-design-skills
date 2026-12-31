# Web design skills

Eleven skills for Claude that help it build websites and apps that look designed, move well, read well and don't break.

Seven are mine. Four are open-source skills by other people, kept here so one install gets you
everything. Their names, licences and links are below.

## What's inside

| Skill | What it does | By | Licence |
|---|---|---|---|
| [`website-kit`](skills/website-kit) | Runs the others in the right order: look, build, motion, 3D, check. Start here | me | MIT |
| [`motion-design-toolkit`](skills/motion-design-toolkit) | Smooth scroll and animation with Lenis, GSAP and React Bits, and how to fix it when it lags | me | MIT |
| [`kinetic-type`](skills/kinetic-type) | Moving headlines, numbers and words. Small ready code, no library | me | MIT |
| [`style-picker`](skills/style-picker) | 18 styles with fonts, colours and layout, from Swiss to riso print, and how to choose | me | MIT |
| [`interface-feel`](skills/interface-feel) | Real numbers for touch, forms, waiting, errors and transitions | me | MIT |
| [`plain-words`](skills/plain-words) | Takes the AI sound out of text, and hidden characters and names out of files | me | MIT |
| [`launch-check`](skills/launch-check) | Before others use it: security, 20 attacks, 37 ways to break it, App Store rules, surprise bills. With tested Supabase code for report, block, word filter and limits | me | MIT |
| [`impeccable`](skills/impeccable) | The look. 24 commands like `critique`, `typeset`, `bolder`, `polish` | [Paul Bakaus](https://github.com/pbakaus/impeccable) | Apache 2.0 |
| [`web-design-guidelines`](skills/web-design-guidelines) | Checks your code for accessibility, forms, focus, touch and speed | [Vercel](https://github.com/vercel-labs/agent-skills) | MIT |
| [`clone-website`](skills/clone-website) | Rebuilds a site you own (or may copy) as clean code | [JCodesMore](https://github.com/JCodesMore/ai-website-cloner-template) | MIT |
| [`img2threejs`](skills/img2threejs) | Turns one photo of an object into an editable Three.js model | [img2threejs](https://github.com/img2threejs/img2threejs) | Apache 2.0 |

## Install

**Claude Code**, two lines:

```
/plugin marketplace add xtc-create/web-design-skills
/plugin install web-design-skills@web-design-skills
```

**Only one skill:** copy its folder from `skills/` into `~/.claude/skills/`, or into `.claude/skills/` in your project.

**claude.ai, also for the phone app:** open [claude.ai/plugins](https://claude.ai/plugins) in a browser → Add → Add marketplace →
`xtc-create/web-design-skills` → add the plugin. It is saved to your account, so your phone and Claude Code have it too.

## Try it

- *"Use website-kit to make a landing page for my barber shop. Dark, big type, one photo."*
- *"Critique this page and fix the worst three things."*
- *"Smooth scroll, and the headline comes in word by word."*
- *"Which style fits a gin bar? Show me a safe one and a brave one."*
- *"This text sounds like ChatGPT. Fix it."*
- *"Why does this checkout feel cheap?"*
- *"Check this form with web-design-guidelines."*
- *"Run launch-check on this project and fix the worst three."*

## Good to know

- `impeccable` downloads its own small program from its GitHub releases the first time it runs, and checks the
  checksum. It asks once about anonymous usage data. You can say no.
- `img2threejs` has a free mode (code only) and a textured mode that uses the paid Tripo service.
- The four borrowed skills are copies from 30 December 2026. For the newest version go to the original repo.

## More worth having

Not copied here, get them at the source:

- [Free skills from kenisbuilding.com](https://kenisbuilding.com/resources): his own skills on text animation, UX, styles
  and writing. They gave me the idea to write mine on the same subjects
- [awesome-design-md](https://github.com/VoltAgent/awesome-design-md): style files of well-known sites to learn from
- [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp): lets Claude see and debug your page in
  Chrome

## Licences

My seven skills are [MIT](LICENSE). The other four keep their own licence, which sits in each skill's folder. What I
changed in them is in [THIRD-PARTY.md](THIRD-PARTY.md).
