# Backlog

Things noticed while working on something else, left for later.

- **History size in localStorage** (2026-10-21, Phase 0): the answer log takes about 75 bytes an answer, so around 60,000 answers fill the usual 5 MB localStorage quota together with the other stores; writes then fail silently (`lib/storage.ts`). Before that matters, move `np:history` to IndexedDB, or warn on `/data` as it nears the quota.
- **Two clocks for "today"** (Phase 0): the Today card's days (`lib/today.ts dayKey`) use the browser's zone at answer time, the export's history days use the zone at export time. They differ only for answers given while travelling.
- **More N3 points, a possible seventh unit** (2026-12-22, JLPT Phase 2): `docs/jlpt-phase2-inventory.md` lists 43 optional N3 points the approved plan leaves out (connectors, としたら, とおり, 込む, っぱなし, だらけ, において…). A second, duplicate brief written on 2026-12-22 maps 101 lessons and adds a few more (ところだった, その結果, という理由で, 当たり, ことに, ことか, に合わせて); it is kept on the local branch `backup/phase2-duplicate-2026-12-22`, in its `docs/PLAN-jlpt-phase2.md`. The owner decides whether to write it.
- **The accessibility sweep on Windows** (2026-12-23): `npm run a11y` prints its findings only at the end, so a stopped run gives nothing. On this PC, in one PowerShell terminal:
  1. `npm run build`.
  2. Copy the nested page data files flat, after every build: Next's Windows build writes `__next.kana/__PAGE__.txt`, the browser asks for `__next.kana.__PAGE__.txt`. Save the script below outside the repo as `flat.mjs` and run `node flat.mjs out`.
  3. `$env:CHROME_PATH = "$env:LOCALAPPDATA\ms-playwright\chromium_headless_shell-1194\chrome-win\headless_shell.exe"` (Lighthouse: the full Chromium doesn't start here).
  4. `npm run a11y`, with no time limit: `/grammar` alone takes over 4½ minutes. It covers 220 pages with 8 browsers and left about 2.8 GB of memory free. In Git Bash, set `MSYS_NO_PATHCONV=1` before using `--route`.

  A full run takes about 20 minutes; the last one (2026-12-24) had no findings.

  ```js
  // Windows only: Next's export nests __next.a/b/__PAGE__.txt where the client asks for __next.a.b.__PAGE__.txt.
  import fs from "node:fs";import path from "node:path";let n=0;
  const walk=(d,base,pre)=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory()){if(pre)walk(p,base,pre+"."+e.name);else if(e.name.startsWith("__next."))walk(p,d,e.name);else if(e.name!=="_next")walk(p,null,null)}else if(pre){const t=path.join(base,pre+"."+e.name);if(!fs.existsSync(t)){fs.copyFileSync(p,t);n++}}}};
  walk(process.argv[2],null,null);console.log("copied",n);
  ```
- **The font trim is off on Vercel** (2026-12-24): since Next 16.5, Vercel's adapter copies the stylesheets and fonts during `next build`, before `scripts/fonts/run.ts` renames the trimmed ones, so the live site lost its styles until the trim was skipped there. Pages now load all 729 `@font-face` rules (about 350 KB more CSS, uncompressed). To bring it back, trim before the adapter collects the files, and check the result on a Vercel preview, not only in the local `out/`.
