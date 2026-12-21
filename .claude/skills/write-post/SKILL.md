---
name: write-post
description: Write or rewrite an idea post or article for siddhanttiwary.com in Siddhant's own voice. Use whenever drafting, rewriting or editing the words of a post in src/content/ideas/ or src/writing/.
---

# Writing a post in Siddhant's voice

The reference is `src/content/ideas/why-my-first-dj-set-flopped.md`. Read it before writing. Every new post should sound like the same person wrote it.

## Voice
- First person, warm, a little self-deprecating. He laughs at himself ("in my more delusional moments", "with mixed results").
- Storytelling first: open with a scene or a personal setup, not a thesis. The idea comes out of the story.
- Playful phrasing and the odd twist on a familiar saying ("life handed me its own proverbial trick or treat", "closer to a battlefield than student housing").
- Asides in brackets, used often but lightly: "(as I’ll explain)", "(like, too well-lit)", "(don’t worry)".
- Shows his own thoughts in quotes: “How much can one song matter?” we thought.
- Honest about feelings, including the uncomfortable ones, and ends on a turn or a small realisation rather than a neat summary.
- Can call back to earlier posts when it fits naturally (e.g. the DJ set).

## Grammar and rhythm
- Mostly long, flowing sentences with commas and lists of three, broken up now and then by a short punchy one ("I just ask.", "How wrong we were.").
- Curly quotes and apostrophes (’ “ ”). No em dashes: use colons, commas and brackets rather than em dashes.
- American spelling to match existing posts ("agonizing", "favorite").
- Paragraphs of 3–6 sentences; about 4–6 paragraphs, roughly 350–500 words.

## Ideas, sources and facts
- When a post connects to a philosophy, cultural or research idea, name the thinker and the work in the text, explain it in one or two plain sentences, then tie it back to his story. List each work under `references:` in the frontmatter as "Author, Title (Year)".
- Only cite real works and describe them accurately. Never make up facts about Siddhant's life (people he met, family, events). If a detail is needed, ask him.

## Format
- File: `src/content/ideas/<slug>.md`. Frontmatter: `title`, `date` (YYYY-MM-DD), `summary` (one short line, plain, e.g. "Why my first DJ set flopped."), optional `references`, optional `draft: true`.
- Titles can be playful. Quote the title or summary in single quotes if it contains a colon or starts with a quote mark.
- Use *italics* for book, album and film titles in the body.
- Run `npm run build` after writing. Show him the draft before committing; never push or deploy without asking.
