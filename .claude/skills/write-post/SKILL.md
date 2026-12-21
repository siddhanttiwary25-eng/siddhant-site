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
- Long, flowing sentences joined with "and", "so", "because" and commas, the way someone talks when telling a story. No short punchy sentences for effect (no "I just ask.", "It’s simple.", "Here’s the thing.").
- Curly quotes and apostrophes (’ “ ”). No em dashes, and go easy on colons: join ideas with commas and "and" instead.

## It must read like he wrote it, not an AI
Avoid these habits, which make writing sound machine-made:
- Short dramatic sentences or fragments for rhythm ("The plan is simple, maybe too simple.", "That’s the point.").
- Colons that set up a reveal or a list ("has a name for this: …", "tells me three things: …").
- Tidy lists of three used as a flourish, and doubled intensifiers ("never, ever", "very, very").
- "Not X, but Y" and "It’s not about X, it’s about Y" constructions.
- Stock framings: "Here’s the thing", "If X taught me anything", "What I’m really looking for is", "at the end of the day", "the truth is", "Her point is that".
- Over-polished or quotable closing lines, and words like "delve", "navigate", "journey", "tapestry", "testament", "resonate", "profound".
- Explaining the moral at the end. Let the story land on its own.
Casual, slightly loose phrasing is good ("basically", "a little too personal", "about as well as you’d expect").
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
