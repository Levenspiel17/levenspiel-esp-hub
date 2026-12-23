# Levenspiel Family Pass — Levenspiel ESP hub

Live site: **https://levenspiel-esp.vercel.app/**

A static, zero-cost, zero-tracking hub for Levenspiel ESP's books:
*Practical AI & Family Conversation Books — Large Print, Real QR Companions*.

## Pages

| Path | What it is |
|---|---|
| `/` | Hero + ticket, **Free Newsletter** block (top — inline Substack embed + one-click subscribe), **One Question Sunday**, bookshelf (4 live books + QR companion links), Coming Soon (2 slots), gift-guide teaser, honest-review card |
| `/gift/` | Seasonal Gift Guide — 3 occasion-filterable combos (For Parents Learning AI · For Grandparents & Game Night · For K-Culture Fans) |
| `/review/` | Honest Review Guide — book chooser → `https://www.amazon.com/review/create-review?asin={ASIN}` (no rewards, ever) |
| `/data/questions.json` | One Question Sunday questions (one entry per week, keyed by its Sunday date) |
| `/embed/family-pass-strip.html` | Self-contained footer banner snippet for the other Levenspiel ESP sites |

## Free newsletter block (top of home page)

Directly below the hero, `#newsletter` invites readers to *Levenspiel Magazine*
(the free Substack newsletter: K-POP magazine, free-book alerts, quizzes and
Korean-culture checklists — $0). It has two parts:

- an inline Substack form: `https://levenspielmag.substack.com/embed` (iframe,
  360px tall on desktop / 400px on mobile; UTM `utm_source=family_pass`)
- a one-click button: `https://levenspielmag.substack.com/subscribe`

The block is free (no paid tier, no paywall). The Substack iframe is a
third-party embed; the footer privacy note mentions that Substack handles the
email if a reader subscribes. To change the wording, edit the `#newsletter`
section in `index.html` and the `.sub-*` rules in `assets/css/hub.css`.

## Updating One Question Sunday (weekly)

Edit `data/questions.json` and add an entry — no build step:

```json
{
  "week": "2027-01-10",
  "theme": "Family",
  "question": "Your new question here?",
  "follow_up": "An optional follow-up prompt."
}
```

- `week` is the **Sunday** (YYYY-MM-DD) that starts the question's week; the page
  shows the latest question whose `week` is on or before today in Asia/Seoul.
- A GitHub Action (or a scheduled task) can simply append one object to
  `questions` and commit — the site is static, so the push deploys it.
- Entries dated after the current week are scheduled ahead: they stay hidden
  from the "Past questions" list until their Sunday arrives, and then become
  the current question automatically.
- Preview any week with `/?week=2027-01-10`.

## Books (all Amazon Live)

| # | Book | Paperback | Kindle | QR companion |
|---|---|---|---|---|
| 1 | Did We Really Do That?! — The 1960s (Large Print) | $12.99 `B0HX3K3RJ7` | $4.99 `B0HX3JWT6Y` | https://did-we-really-1960s.vercel.app/ |
| 2 | AI for Seniors Made Easy (Large Print) | $16.99 `B0HX47GKMR` | $9.99 `B0HX2TK5V9` | https://ai-for-seniors-made-easy.vercel.app/ |
| 3 | “Let’s Eat Sometime” Means Goodbye | $12.99 `B0HWYZDF8V` | $4.99 `B0HWWM6YM4` | https://lets-eat-sometime.vercel.app/ |
| 4 | K-POP Inc. : Music, Markets, and Soft Power | $9.99 `B0FR9HGSWJ` | $4.99 `B0FR4BPQ6M` | — |

Coming Soon: *Did We Really Say That?! — The 1960s Word Search (Large Print)*
(In Production) and *Who Knows Grandma Best?!*

### PROMO badge (remove after the free promotion)

“Let’s Eat Sometime” Means Goodbye is FREE on Kindle Dec 21–23, 2026 (PST) =
until **Dec 24, 2026 16:59 KST**. The badge lives in `index.html` and
`gift/index.html` inside clearly marked `PROMO` HTML comments — delete the
single `<p class="promo">…</p>` line (or the small `tag-series` FREE tag on the
gift page) when the promotion ends. The CSS classes can stay.

## Deployment

GitHub `Levenspiel17/levenspiel-esp-hub` → Vercel project `levenspiel-esp`
(static, no build command, output directory `.`). Pushing to `main` deploys.

## Embedding the footer strip on another site

Copy the block from `embed/family-pass-strip.html`, replace `SOURCE` in its two
links with the site's name (for example `ai_seniors_bonus` or
`did_we_really_1960s`), and paste it before the page's `<footer>`.
