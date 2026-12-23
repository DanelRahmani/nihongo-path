@AGENTS.md

Personal Japanese study app: a static Next.js export, no backend, progress in `localStorage`. See `README.md` for the scripts and layout.

**Keep this file short.** It loads into every session: only lasting rules, what is next and what waits on the owner belong here. What was built, how it was checked, numbers and dated decisions go in `docs/HISTORY.md` (large: search it by phase id or feature, don't read it whole).

## Workflow
- Work on branch `features`. Push to `main` only when the owner asks: Vercel deploys the live site from it. No other deploys; leave hosting and protection settings alone.
- Before committing: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run a11y -- --route …` on the pages touched (needs a build). The full `npm run a11y` runs before `main`; try a sample route first.
- On Windows, `npm run a11y` needs extra steps after the build: see `BACKLOG.md`.
- JLPT phases: a checkpoint commit per finished unit, pushed to `features`, then a report and a stop at the end of the phase. Keep new tests to an absolute minimum.
- New lessons: writers on Opus, one at a time, following `docs/jlpt-writer-spec.md`; then one fresh reviewer per unit and a fixer, both on Sonnet; Haiku only for mechanical passes. Writers don't commit, push or edit this file.
- Installing devDependencies: `npx -y npm@11 i -D …` (npm 10 strips the lockfile's `libc` fields). Playwright stays pinned at 1.56.1.

## Content rules
`content/STYLE.md` has them all; read it before writing lessons, and its §6 before changing the reading engine (`lib/romaji.ts`, `lib/markup.ts`): the corpus snapshot must stay unchanged unless the change is the point.
- List every correct alternative of a typed answer, digit forms (3本) included. The checker folds only the spellings recorded in STYLE §5.
- Quizzes use fresh words, not the lesson's own lines or other units' (grep before writing an example).
- Quiz prompts name the register when both are possible, or list both answers.
- A quiz that tests a reading asks for kana and lists only kana answers.
- Pairs never claim two words sound the same; they "share a kana spelling".
- No stroke-order animation, tracing or stroke sheets. No speech synthesis. No Tatoeba.
- Don't ask again about the unverified book citations; they stay as they are.

## Code rules
- Every drill answer is logged through `logAnswer()` (or `recordReview()`) in `lib/stores.ts` with `{answer, ms, mode}`. Drills that introduce new cards also schedule them through `answerScheduled()`, which applies the daily limit. Lessons are marked done through `setLessonsDone()`, and only when the learner chooses.
- A new deck registers in `lib/review-data.ts` (`reviewData`, `reviewIds`), `components/review/ReviewQueue.tsx` (`queueFrom`) and, if the home page names it, `lib/notebook.ts`.
- Deck and card builders never import `content/reading.ts` or `lib/corpus.ts`. `lib/joyo.ts` and `content/data/joyo.json` stay out of client code; the client gets readings from `/dictionary-data.json`.
- `furiganaCss` (specificity 0,3,1) must stay less specific than the reading view's rules (0,3,2). New pages that show kanji outside the lessons and the dictionary add them to `furiganaKanji()`.
- Kanji decks: ids start with "kanji", a deck's same-word siblings go in different groups, and the answer side says which kanji a card is for.
- A word a lesson takes from the expansion leaves its batch (`// moved to the lessons`) and joins `MOVED_TO_LESSONS` in `content/words/expansion/index.ts`.
- Stores are versioned (`lib/envelope.ts`, `lib/schemas.ts`): a changed shape needs a new version and a migration. A changed export bumps `BACKUP_VERSION` (`docs/EXPORT_FORMAT.md`).
- To remove the service worker, set `RETIRE_WORKER` in `lib/service-worker.ts` and deploy; deleting the route isn't enough.

## Next
- **JLPT Phase 2 (N3) is finished** (2026-12-22, on `features`, not yet on `main`): 62 lessons in six units, 十四–十九. The lesson plan is in `docs/jlpt-phase2-inventory.md`; notes on each unit are in `docs/HISTORY.md`.
  - **Resume here:** the full accessibility sweep, not done for the Phase 1 and Phase 2 pages and required before `main`. It was started on 2026-12-23 and stopped before it gave results; the steps for this PC are in `BACKLOG.md`.
  - Phase 3 (N2, with placement to N2) and Phase 4 (an LLM sentence checker, design first) start only when the owner says so.
  - Before the next lessons: the word-to-lesson index is almost at its 64 KB test cap (raised from 60 KB in unit 十九).
  - Before the next release: merge `main` into `features` (it has one commit `features` lacks, `13c3204`).
  - Levels come from Bunpro, cross-checked with JLPT Sensei (`content/jlpt.ts`).
  - A longer N3 plan drafted on 2026-12-22 by mistake (101 lessons, with points this phase marks optional or skipped) is on the local branch `backup/phase2-duplicate-2026-12-22`: ideas for a later unit.
- `npm run expand-refresh` reports 17 "part of speech now …" findings on JMdict 3.6.2. They are reviewed corrections (`// pos: was X`); teach the script to accept them. Run it before each new expansion batch.
- Optional: more expansion batches, from candidate 2251 (rules under Next in `docs/HISTORY.md`); a sweep pass that fails if the home page shifts when the web fonts load.
- Live-site checks to do after the I1–I10 deploy: listed under Next in `docs/HISTORY.md`.

## Waiting on the owner
- JLPT Phase 1:
  - No native speaker has read the 74 new lessons; the reviewers were AI. Most worth a native check: the keigo lessons, the conditionals compared, the suffering passive, and quiz answer lists that accept contractions in polite answers (なきゃいけません, 起きたらよかったです).
  - 45 disputed JLPT levels (Bunpro vs JLPT Sensei), listed in `phase1-disputes.txt` in the session notes and on each topic.
  - Keigo has no cloze cards (the plain polite verb fits every gap); it is drilled by its quizzes and the trainer's honorific and humble forms.
  - Not done: the full accessibility sweep (`npm run a11y`) on the new pages, and an export downloaded in the browser (the export's JLPT fields were checked with a script).
- JLPT Phase 2, for a native speaker:
  - 十四: whether cause ために with a non-past state is "rather formal"; 約束を忘れるわけがない / 怒るわけがない (はずがない odd with your own will); わけにいかない and わけには いかない です as accepted forms.
  - 十五: 席は一つおきに or 一席おきに; positive or neutral ばかりだ (仕事は大変になるばかり); 季節の変化につれて.
  - 十六: 疲れるよりむしろ元気になります (`needsReview`); むしろ for かえって in 薬を飲んだけどむしろ悪くなった; a busy Sunday with にしては; 来週の金曜日というと、十日ですね; 安いにしては never heard; 意見に対して反対する; 食べ物についてはどうですか; 友達にとって、料理を作りました as the ✗; narrowed というのは cards where とは also fits.
  - 十七: あまり暑くて beside あまりに暑くて; もし…ても where the card wants たとえ; 全然 where it wants なかなか; こちらこそ followed by 本当に助かりました.
  - 十八: 日を決め直そう; 分からないところを聞き合おう (or 質問し合おう, 教え合おう); 食べかけパン as the ✗.
  - 十九: おいしいに違いないよ in a casual chat and 好きじゃないことはない (both `needsReview`); 部屋が広いように見えます beside 広く見えます; ことだ cards where んだ or ほうがいい can also be said; ちょうど accepted for まるで; かまいません cards that test only the ending.
- I2 keyboard steps not checked on real devices (written from general knowledge; the page says to search settings where names differ):
  - iOS 17–18: Settings → General → Keyboard → Keyboards → Add New Keyboard → Japanese → Romaji/Kana; whether kanji appear as you type by default; whether x/l small kana work on the Romaji layout; the ー key.
  - Gboard: the gear in its toolbar; Languages → Add keyboard → 日本語 → QWERTY or 12 keys; the globe key; x/l small kana.
  - Windows 11: Time & language → Language & region; the "Set as my Windows display language" box; Alt + ` switching A/あ on UK and US layouts; Space, Enter and F7 in the new Microsoft IME.
  - macOS Sonoma/Sequoia: Keyboard → Text Input → Edit → + → Japanese – Romaji; Live Conversion on by default; あ in the menu bar; Control + Space, the 🌐 key, the Caps Lock option; Control + J/K.
  - Every system: xtu/ltu/xya and thi/dhi accepted; . , ? / giving 。、？・.
- Menu marks: 丁寧 for Polite and casual names only the polite side (言い換え would cover both directions), and 読む (Reading) is the only verb among nouns (読み物 would match). The owner kept them (2026-10-15); a native speaker's view would still help.
- Held back (owner, 2026-10-15: not yet): けが (怪我: 怪 isn't 常用, so kana is right), くい (悔い), 決して and 引っ張る (the checker's っ rules). 出来事 and 流行る were added (I10).
- E2: unverified: the order in which real Japanese keyboards (iOS, Gboard, macOS, MS-IME) offer digits and variant spellings (5月, 子ども), which the checker names but rejects.
- C1 forms kept refused by the engine (owner, 2026-10-15); what would settle them:
  - the て and た forms of ゆく (written ゆって? いって?); a dictionary such as 明鏡 or 大辞林 would settle it;
  - the potentials いらっしゃれる and おっしゃれる (文化庁「敬語の指針」, 2007).
- Pitch accent: blocked on audio from a native speaker. No speech synthesis.
- JLPT N5/N4 lists: Jonathan Waller's site (tanos.co.uk) was unreachable on 2026-10-07 and 2026-10-08. Its licence (reportedly CC BY) is to be confirmed before the download. D1 shipped the lesson kanji; the N5/N4 kanji and E2's trainer wait for this.
- D1 to confirm:
  - The kanji reviewer remembers these "special" marks differently from the parsed table: 何 なん, 上 うわ and 七 なの are marked special; 今 キン, 京 ケイ and 音 イン aren't. The parser reads the PDF's indentation, so it is probably right; a look at those pages of joyokanjihyo_20101130.pdf would settle it.
  - KANJIDIC2's licence has extra conditions in its section 8 (believed to concern index codes D1 doesn't use). Reading the EDRDG licence page would settle it; I haven't fetched it.
  - Your suggestion of the "2242 Kanji Frequency List" (ResearchGate) is noted for E2/G; its licence would need checking first.
