# nobomb

Research papers, minus the bombast.

Plain versions of real studies, for people with no training in the field. Each entry keeps the paper's numbers and its caveats, says what the study cannot prove, and ends with something you can do this week.

## Why

Started on 27 Dec 2026 after Jack Sim's Facebook post "Why Academia Speaks a Language Nobody Else Understands". His argument is that academic writing is built to impress other academics rather than to be understood. That is his claim, not a finding. This site is the translation work: keep the numbers, drop the armour.

The name shortens his word for the problem. He sets a bombastic sentence against a plain one. nobomb is the plain one.

## Pages

Live at https://gisc.github.io/nobomb/

- `_papers/<slug>.md`: one Markdown file per paper. Each becomes `<slug>.html`.
- `index.html`: the home page. The paper cards, topic filters and paper count come from `_papers/`.
- `attention.html`: the start-here explainer of "Attention Is All You Need", written for younger readers, with cartoon illustrations and one tap-to-see demo.
- `about.html`: the motivation, what each entry gives you, and what the site will not do.
- `_layouts/`: the shared header, footer, link preview and paper template.
- `site.css` and `site.js`: the styles, topic filter and demo.
- `*.jpg`: the illustrations.

## How the site is built

GitHub Pages builds the site with Jekyll, which is built into Pages. Edit a file, commit to `main`, and the live site updates a few minutes later. There is nothing to install and no generated pages to commit, so small fixes can be made on github.com.

To preview on your own computer, install Ruby, then run this from the repo folder:

```
gem install github-pages webrick
jekyll serve
```

Then open http://localhost:4000/nobomb/.

## Adding a paper

1. Copy the closest file in `_papers/` and rename it. The file name becomes the web address.
2. Fill in the block between the `---` lines at the top:
   - `title`, `summary` and `try` appear on the home page card. `title` and `summary` also head the paper's own page.
   - `order` sets its place in the list and the "Next" link. Give each paper its own number.
   - `category` is the topic filter. A new category adds its own filter button.
   - `stat` and `stat_label` are the big number. Leave both out if the paper has no single number worth showing.
   - `doi` is the bare DOI, without `https://doi.org/`.
   - `checked` says what you checked the entry against: the full text or only the abstract.
   - `quote` is one sentence from the paper, and `plain` is your rewrite of it.
3. Write the sections below: what they did, what they found, what later research says, what to try, and what it does not prove.
4. Copy the numbers from the paper, not from a summary.
5. Search for repeats of the study and newer reviews before you publish, and link the ones that matter, especially if they disagree.
6. Commit, then read the live page on a phone.

## Rules we hold ourselves to

- Every entry links to the paper. If our summary and the paper disagree, the paper is right.
- Where the full text was paywalled, the entry says so and stays with the abstract.
- Observational studies are labelled, and effect sizes stay in.
- If later research disagrees with a paper, the entry says so.
- Weak results stay in. The growth mindset entry is here because the effect was small.

## Licence

Code: [MIT](LICENSE). The written summaries: [CC BY 4.0](LICENSE-content.md), credit nobomb. The papers belong to their authors and publishers.
