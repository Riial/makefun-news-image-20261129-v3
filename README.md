# The World in One Day — Sunday 29 November 2026 (v3)

[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Riial/makefun-news-image-20261129-v3/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Riial/makefun-news-image-20261129-v3/reward.svg)](https://make.fun/bounty/news-image-20261129)

A one-page broadsheet summing up 29 November 2026's world news: 45 dated
stories, 9 regions, 19 fields. Spain's election result (PP 132, Vox 52,
PSOE 116 — a right bloc of 186, above the 176 majority) leads, with the
Taiwan local elections and the nuclear referendum as the other heroes, a
fourth straight Davis Cup for Italy, Zelenskyy's ceasefire offer, the
ISF pilot for Gaza, the Sebit rocket from Alcantara, and a DATE CHECK
listing what did NOT happen on 29 November.

## How it is built

- `data.json` — the 45-story dataset (audited: `news-dataset-check.py audit`
  passes with 0 fails, 0 warnings). Every story is dated 29 November 2026
  and verified against a primary source; Spain uses one consistent seat
  set (~99% counted: PP 132, PSOE 116, Vox 52).
- `build.mjs` — generates `page.html` from the dataset: typeset HTML/CSS
  (Noto Serif headlines, cream paper, red accents). All text is typeset;
  the illustrations are AI stills.
- `render.mjs` — renders the page with chrome-headless-shell at 1024×1024
  and measures every section (total exactly 1024px, zero clipped text).
- `main.ts` — the entrypoint: copies the pre-rendered `entry.png` to
  `/output/entry.png` with size, PNG-magic, and dimension checks.
  Deterministic: two runs produce a byte-identical file.

## Files

- `entry.png` — the submission (1024×1024, ≤1 MiB)
- `data.json` — the story dataset
- `illustrations/` — the 27 AI stills (14 reused from the v2 entry, 13 new)
- `processed/` — display-size JPEGs derived from the stills
- `build.mjs`, `render.mjs`, `prep-images.py`, `build-data.py` — the build
