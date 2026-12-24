# JLPT Phase 3: N2 grammar

**Status (2026-12-24), the resume point:** all 108 lessons are approved by the owner. Done: the preparation and units 二十 to 二十二 (`n3-more`, `n2-reasons`, `n2-time`), 37 lessons. Next: unit 二十三, `n2-conditions` (two writers). Units run one after another without waiting for a new approval.

A brief for a fresh session. Read this file, then `CLAUDE.md`, `AGENTS.md`, `content/STYLE.md` (all of it; §6 before touching `lib/romaji.ts` or `lib/markup.ts`), `docs/jlpt-phase3-inventory.md` and `docs/jlpt-writer-spec.md` (the spec every writer follows). Search `docs/HISTORY.md` for "JLPT Phase 2" rather than reading it whole. Stop at the end of the phase; Phase 4 is not part of it.

## The goal and rules

Nihongo Path's grammar should cover JLPT N5 to N2, in the style and quality of the existing lessons, with every new point wired into the drills. Phases 1 and 2 added N4 and N3 (136 lessons, units 九–十九). Phase 3 adds N2.

- Follow the existing conventions exactly; don't break progress (a published slug never changes).
- Accuracy over volume: at least 4 natural examples per point, vocabulary at or below N2, never invented usage. Uncertain lines get `needsReview`, and phrasings for a native speaker are listed in `docs/HISTORY.md`.
- Levels: Bunpro first, JLPT Sensei as the cross-check, disputes recorded on the topic. A Bunpro N3 point taught here is tagged N3.
- New tests to an absolute minimum. Unrelated bugs go to `BACKLOG.md`.
- Push only `features`. No push to `main`, no deploys, no force-push, no hosting changes. `CLAUDE.md` is edited by the orchestrating session only: list what should change there.
- Stop and ask about downloads beyond the two grammar lists, deletions of existing content, or a change to how existing pages look or work.

## Before resuming

1. `git fetch`; `features` must equal `origin/features`. Check the working tree: an agent stopped by a usage limit leaves its files, so read them and resume that work rather than rewriting it.
2. `git log --oneline -15` and the status line above say which unit is next. Grep `content/lessons` and `content/grammar.ts` for a point before writing it.

## Scope

The inventory places every point of both N2 lists exactly once: of Bunpro's 221, 5 are taught already, 171 planned, 2 optional, 43 skipped (nearly all adverbs, conjunctions and set phrases, which are vocabulary). 39 Bunpro N3 points that Phase 2 left optional or skipped are planned too, because the goal is N5 to N2: 25 of them fill unit 二十, and 14 sit in an N2 lesson beside the point they are confused with (どころか with どころではない, ばかりに with せいか).

| Unit | Slug | Theme | Lessons |
|---|---|---|---|
| 二十 | `n3-more` | N3 points left out of Phase 2 | 16 |
| 二十一 | `n2-reasons` | Reasons, triggers and results | 11 |
| 二十二 | `n2-time` | Occasions, order and change | 10 |
| 二十三 | `n2-conditions` | If, even if, regardless | 15 |
| 二十四 | `n2-relations` | Scope, basis and viewpoint | 11 |
| 二十五 | `n2-scope` | Adding, limiting and contrasting | 14 |
| 二十六 | `n2-options` | Can't, must and no other way | 15 |
| 二十七 | `n2-judgement` | Feelings, guesses and verdicts | 16 |

108 lessons in all: 92 for N2 and 16 in the N3 unit. A lesson teaches several points only when they are look-alikes and the contrast is the lesson; its dense ones (`te-wa`, `ni-shitemo`, `kara-miru-to`, `connectors-add`, `requests-formal`, `guess-adverbs`) may be split by the writer if four examples per point make them too long, and the split is reported.

## How the work runs

- The session leads; subagents write. Writers run **one at a time**, on Opus, about 7–10 lessons each, from `docs/jlpt-writer-spec.md` with the batch in the prompt (unit, slugs, levels and disputes, what each builds on). Units of 14 to 16 lessons take two writers.
- Then one fresh Sonnet reviewer per unit, on `npm run dump -- <unit>` and `content/STYLE.md`, writing to a findings file in the shared notes folder, and a Sonnet fixer. Haiku only for mechanical passes. Writers don't commit, push or edit `CLAUDE.md`.
- A mistake later units would repeat goes into the spec's "What reviewers kept finding" at once. A gap in the checker or resolver that affects a whole unit is fixed once, in `lib/quiz.ts` or `lib/words.ts`.
- Extra care for N2: many points are written or formal. The lesson says so, its polite/casual `alt` is given only where both are natural, and the everyday equivalent is named. Look-alikes from N3 lessons (につれて, しかない, に違いない, ずにはいられない) are contrasted, not taught again.
- たまえ (`requests-formal`) is dated and mostly male or superior speech: the lesson discusses it for recognition, as STYLE §9 requires.

## Preparation, before unit 二十 (one commit)

1. **The word-to-lesson index.** It is 63,983 bytes against the test's 64,000. The cause is its format: each of 988 words repeats its full id (`[食|た]べる#verb`) as a key, though the same file already carries the words in order. Store the links as an array in the order of `words`, with each lesson number as the difference from the one before it. Measured on today's content:

   | Form | Bytes | Gzipped |
   |---|---|---|
   | Now | 63,983 | 22,721 |
   | Array in word order | 40,589 | 14,330 |
   | Array and differences | 33,008 | 12,661 |

   With 108 more lessons this should reach roughly 50 KB (an estimate from today's size per lesson), so the 64 KB cap stays. The change touches `wordLessonLinks()` in `lib/word-lessons.ts`, `lessonsOf()` in `lib/lookup.ts` and their existing test; the word card shows the same links. An old cached file with new code, or the reverse, shows no lesson links until the next load rather than failing; check that in the service worker's update path. The file is already loaded only when a learner opens a word, so splitting it further isn't needed.
2. `KANJI_NUMERALS` in `content/units.ts` goes to 二十七; check the path tabs and the breadcrumb (第二十七章) at 375 px.
3. The writer spec: vocabulary level, numerals and the N2 notes above.
4. Extract JMdict common words and KANJIDIC2 from the zips the spec names (present on 2026-12-24) into the session's scratchpad.

## Per unit

Write, review, fix; then `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, every lesson of the unit at 375 px, and a sample `npm run a11y -- --route …` (Windows steps in `BACKLOG.md`). Two slow tests can time out beside other heavy jobs: rerun them alone before treating that as a failure. Then the checkpoint commit, pushed to `features`, with this file's status line and a `docs/HISTORY.md` entry in it.

## Placement to N2

- Each new unit adds its two hand-picked quiz questions to `PICKS` in `lib/placement-bands.ts` in its own checkpoint, so placement grows with the units and never points at a missing one. The result's level comes from the unit's lessons, so an N2 unit gives "around JLPT N2" without new code; unit 二十 gives N3.
- The check grows from 36 to 52 questions for someone who passes every unit. It still stops at the first unit with two misses, so most learners see no difference. Shortening it would change how the page works, so it is not planned.
- At the end: walk the check in a browser to an N2 band and to the "No unit stopped you" result.

## Wiring

- **Resolver** (`lib/words.ts`): stems + 抜く, 込む, がたい, かねる, 得る, っぱなし, げ, つつ; まい, ぬ and ねば forms. Labels in `lib/lookup.ts`.
- **Trainer**: no new forms planned; まい and ぬ are for recognition.
- **`/grammar`**: the N2 filter exists already. Groups are closed at first, so the page's Tab stops grow by one per unit.
- **Export**: nothing new.

## The end of the phase

- Counts by a one-off script: lessons and points per level and unit; any point with fewer than 3 cloze cards or 2 Type it lines needs more examples or a reason.
- The full `npm run a11y` with no findings (220 pages took about 20 minutes; 328 will take longer; no time limit).
- Browser at 375 px, light and dark: a lesson per unit, `/grammar` filtered to N2, the placement check, the cloze and polite ↔ casual drills with a new line.
- A final report: counts, every `needsReview` left, disputed levels, points added or skipped with reasons, and what should change in `CLAUDE.md`. Then stop.
