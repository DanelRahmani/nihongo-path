# Backlog

Things noticed while working on something else, left for later.

- **History size in localStorage** (2026-10-21, Phase 0): the answer log takes about 75 bytes an answer, so around 60,000 answers fill the usual 5 MB localStorage quota together with the other stores; writes then fail silently (`lib/storage.ts`). Before that matters, move `np:history` to IndexedDB, or warn on `/data` as it nears the quota.
- **Two clocks for "today"** (Phase 0): the Today card's days (`lib/today.ts dayKey`) use the browser's zone at answer time, the export's history days use the zone at export time. They differ only for answers given while travelling.
- **Font trim deletes every font on Windows** (2026-10-21, JLPT Phase 1): `unnamedFonts` in `scripts/fonts/trim.ts` takes the base name after the last `/`, but `scripts/fonts/run.ts` lists files with Windows backslashes, so no font matches its stylesheet and all 729 `.woff2` files are deleted from `out/` ("729 of 729 font files deleted"). Linux builds (Vercel) are unaffected. Fix: `path.basename`, or split on either slash.
- **More N3 points, a possible seventh unit** (2026-12-22, JLPT Phase 2): `docs/jlpt-phase2-inventory.md` lists 43 optional N3 points the approved plan leaves out (connectors, としたら, とおり, 込む, っぱなし, だらけ, において…). A second, duplicate brief written on 2026-12-22 maps 101 lessons and adds a few more (ところだった, その結果, という理由で, 当たり, ことに, ことか, に合わせて); it is kept on the local branch `backup/phase2-duplicate-2026-12-22`, in its `docs/PLAN-jlpt-phase2.md`. The owner decides whether to write it.
