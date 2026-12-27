# nobomb

Research papers, minus the bombast.

Plain versions of real studies, for people with no training in the field. Each entry keeps the paper's numbers and its caveats, says what the study cannot prove, and ends with something you can do this week.

## Why

Started on 27 Dec 2026 after Jack Sim's Facebook post "Why Academia Speaks a Language Nobody Else Understands". His argument is that academic writing is built to impress other academics rather than to be understood. That is his claim, not a finding. This site is the translation work: keep the numbers, drop the armour.

The name shortens his word for the problem. He sets a bombastic sentence against a plain one. nobomb is the plain one.

## Pages

Live at https://gisc.github.io/nobomb/

- `index.html` — the home page: the start-here card, how an entry works, and the seven papers.
- `attention.html` — the start-here explainer of "Attention Is All You Need", written for younger readers, with cartoon illustrations and one tap-to-see demo.
- `about.html` — the motivation, what each entry gives you, and what the site will not do.
- `<slug>.html` — one page per paper: what they did, what they found, a test to try, and what the study does not prove.
- `*.jpg` — the illustrations, one per section of the explainer plus the home page hero.

The pages are generated from a single content file and a small build script, then committed here as plain HTML. Edit the content and rebuild rather than editing these pages by hand; the stylesheet and the filter script are inlined into each page so the site needs nothing else.

## Adding a paper

1. Add an entry to the content file: citation, one sentence from the abstract, a plain rewrite, what they did, what they found, what to try, what it does not prove.
2. Copy the numbers from the paper, not from a summary.
3. Rebuild, then read the page on a phone before committing.

## Rules we hold ourselves to

- Every entry links to the paper. If our summary and the paper disagree, the paper is right.
- Where the full text was paywalled, the entry says so and stays with the abstract.
- Observational studies are labelled, and effect sizes stay in.
- Weak results stay in. The growth mindset entry is here because the effect was small.

## Licence

Code: MIT. The written summaries: CC BY 4.0, credit nobomb. The papers belong to their authors and publishers.
