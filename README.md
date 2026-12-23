# Levenspiel Family Pass — Levenspiel ESP hub

Live site: **https://levenspiel-esp.vercel.app/**
Pickle mini-app: **Levenspiel Family Pass** (same `index.html`, made with `mini-app create` from this folder)

A static, zero-cost, zero-tracking hub for Levenspiel ESP's books:
*Practical AI & Family Conversation Books — Large Print, Real QR Companions*.

## Pages

| Path | What it is |
|---|---|
| `/` | Hero + ticket, **Free Newsletter** block (top — inline Substack embed + one-click subscribe), **One Question Sunday**, bookshelf (5 book cards: cover, description, QR preview, `Try Free Preview ↗` + `Buy on Amazon ↗`), Coming Soon, gift-guide teaser, honest-review card |
| `/gift/` | Seasonal Gift Guide — 3 occasion-filterable combos (For Parents Learning AI · For Grandparents & Game Night · For K-Culture Fans) |
| `/review/` | Honest Review Guide — book chooser → `https://www.amazon.com/review/create-review?asin={ASIN}` (no rewards, ever) |
| `/data/questions.json` | One Question Sunday questions (one entry per week, keyed by its Sunday date) |
| `/assets/qr/*.png` | Scannable QR codes for each book's Vercel preview site (see table below) |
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
email if a reader subscribes. Inside the Pickle mini-app the iframe is blocked
(mini-apps cannot load other hosts) — the `Subscribe free ↗` button still opens
Substack in the browser. To change the wording, edit the `#newsletter` section
in `index.html` and the `.sub-*` rules in `assets/css/hub.css`.

## Bookshelf — 5 cards, in this order

Each card has: cover, description, a **free QR preview** panel (QR PNG +
preview summary + link) and two buttons — `Try Free Preview ↗` (the book's
Vercel preview site) and `Buy on Amazon ↗` (Kindle edition; Book 4 shows a
disabled `Coming Dec 27` chip instead).

| # | Book | Card id | Cover (`assets/books/`) | QR (`assets/qr/`) → Vercel preview | Amazon (Kindle / Paperback) |
|---|---|---|---|---|---|
| 1 | “Let’s Eat Sometime” Means Goodbye | `book-lets-eat` | `lets-eat-sometime.jpg` (v3a-final, 400×600) | `lets-eat.png` → https://lets-eat-sometime.vercel.app/ | `B0HWWM6YM4` / `B0HWYZDF8V` · $4.99 / $12.99 |
| 2 | AI for Seniors Made Easy (Large Print) | `book-ai-seniors` | `ai-for-seniors.jpg` (400×600) | `ai-seniors.png` → https://ai-for-seniors-made-easy.vercel.app/ | `B0HX2TK5V9` / `B0HX47GKMR` · $9.99 / $16.99 |
| 3 | Did We Really Do That?! — The 1960s (Large Print) | `book-1960s` | `did-we-really-1960s.jpg` (400×600) | `did-we-really-1960s.png` → https://did-we-really-1960s.vercel.app/ | `B0HX3JWT6Y` / `B0HX3K3RJ7` · $4.99 / $12.99 |
| — | K-POP Inc. : Music, Markets, and Soft Power — 2027 Updated Edition | `book-kpop` | `kpop-inc.jpg` (2027 cover, 400×640) | `kpop-inc-daily.png` → https://kpop-inc-daily.vercel.app/ | `B0FR4BPQ6M` / `B0FR9HGSWJ` · $4.99 / $9.99 |
| 4 | Did We Really Say That?! — The 1960s Word Search (Large Print) — **arriving Dec 27, 2026** | `book-word-search` | `wordsearch-1960s.jpg` (400×600) | `wordsearch-1960s.png` → https://did-we-really-wordsearch.vercel.app/ | Coming Dec 27 |

QR codes are generated with `qrcode` (ERROR_CORRECT_M, box_size 14, border 4,
518–574 px) and were decoded with `cv2.QRCodeDetector` + `zxingcpp` against the
exact URLs above. To regenerate one:

```python
import qrcode
img = qrcode.make("https://lets-eat-sometime.vercel.app/")  # then decode-verify
```

When the Word Search book goes live on Dec 27, replace the disabled
`<span class="btn off sm">Coming Dec 27</span>` in `index.html` with a
`Buy on Amazon ↗` link (`href="https://www.amazon.com/dp/{ASIN}"`).

Coming Soon section: only *Who Knows Grandma Best?!* remains there.

### PROMO badge (remove after the free promotion)

“Let’s Eat Sometime” Means Goodbye is FREE on Kindle Dec 21–23, 2026 (PST) =
until **Dec 24, 2026 16:59 KST**. The badge lives in `index.html`
(now on the Book 1 card) and `gift/index.html` inside clearly marked `PROMO`
HTML comments — delete the single `<p class="promo">…</p>` line (or the small
FREE tag on the gift page) when the promotion ends. The CSS classes can stay.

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
- **Also copy the new entry into `OQ_FALLBACK` in `assets/js/hub.js`.** The
  hub tries `data/questions.json` first; the embedded copy is used only when
  that fetch fails — which is the case inside the Pickle mini-app (mini-apps
  can fetch only their own backend, not static files).

## Deployment

GitHub `Levenspiel17/levenspiel-esp-hub` → Vercel project `levenspiel-esp`
(static, no build command, output directory `.`). Pushing to `main` deploys.
Vercel Web Analytics snippet (`/_vercel/insights/script.js`, cookie-free) is at
the bottom of every page.

## Pickle mini-app

`mini-app create index.html --icon 🎟️` from this folder bundles `index.html`
plus its subfolders (`assets/`, `fonts/`, `data/`, `gift/`, `review/` …) as the
mini-app **Levenspiel Family Pass** (the `<title>` is the mini-app's name).
Re-publish after edits with
`mini-app update <id> --file index.html --seen <marker>`.
Inside the mini-app external iframes are blocked (the Substack embed stays
empty — the `Subscribe free ↗` button works); every external link and QR tile
opens in the phone's browser after a tap.

## Embedding the footer strip on another site

Copy the block from `embed/family-pass-strip.html`, replace `SOURCE` in its two
links with the site's name (for example `ai_seniors_bonus` or
`did_we_really_1960s`), and paste it before the page's `<footer>`.
