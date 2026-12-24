/**
 * The build adapter (next.config.ts, adapterPath): trims the fonts of out/ inside `next build`, then hands over to the
 * host's own adapter. Vercel's (named in NEXT_ADAPTER_PATH) copies the export at the end of `next build`, so a trim that
 * ran afterwards would rename the stylesheets too late, and the site would lose its styles. On other machines there is
 * no host adapter, and only the trim runs.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const hostPath = process.env.NEXT_ADAPTER_PATH;
const hostModule = hostPath ? await import(pathToFileURL(createRequire(import.meta.url).resolve(hostPath)).href) : {};
const host = hostModule.default ?? hostModule;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = join(ROOT, "out");

/** The list Next made before the trim, brought up to date: files the trim deleted leave it, renamed ones join it. */
function relist(staticFiles) {
  const kept = staticFiles.filter((f) => existsSync(f.filePath));
  const listed = new Set(kept.map((f) => relative(OUT, f.filePath)));
  const added = readdirSync(OUT, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => relative(OUT, join(e.parentPath, e.name)))
    .filter((file) => !listed.has(file))
    .map((file) => ({ id: file, pathname: `/${file.split(sep).join("/")}`, filePath: join(OUT, file), type: "STATIC_FILE" }));
  return [...kept, ...added];
}

/** Every stylesheet a page names must be handed over: a missing one would leave the page without styles. */
function checkStyles(staticFiles) {
  const paths = new Set(staticFiles.map((f) => f.pathname));
  for (const f of staticFiles) {
    if (!f.filePath.endsWith(".html")) continue;
    for (const [sheet] of readFileSync(f.filePath, "utf8").matchAll(/\/_next\/static\/[\w./-]+\.css/g)) {
      if (!paths.has(sheet)) throw new Error(`${f.pathname} names ${sheet}, which isn't among the files to deploy.`);
    }
  }
}

const adapter = {
  ...host,
  name: host.name ? `${host.name}, after the font trim` : "font trim",
  async onBuildComplete(context) {
    const args = ["--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "--import", "./scripts/ts-paths.mjs", "scripts/fonts/run.ts"];
    execFileSync(process.execPath, args, { cwd: ROOT, stdio: "inherit" });
    const outputs = { ...context.outputs, staticFiles: relist(context.outputs.staticFiles) };
    checkStyles(outputs.staticFiles);
    await host.onBuildComplete?.({ ...context, outputs });
  },
};

export default adapter;
