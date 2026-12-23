import { existsSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const issues = [];
const filesIn = (directory) => {
  if (!existsSync(directory)) return [];
  const files = [];
  for (const item of readdirSync(directory)) {
    const path = join(directory, item),
      stat = lstatSync(path);
    if (stat.isSymbolicLink()) {
      issues.push(`Public symlink is not allowed: ${relative(root, path)}`);
      continue;
    }
    if (stat.isDirectory()) {
      if (
        ["papers_raw", "private_inputs", "extracted", "ref_pages"].includes(
          item.toLowerCase(),
        )
      )
        issues.push(`Private directory in output: ${relative(root, path)}`);
      files.push(...filesIn(path));
    } else files.push(path);
  }
  return files;
};
const publicOnly = process.argv.includes("--public-only");
const directories = publicOnly ? ["public"] : ["public", "dist"];
for (const directory of directories) {
  for (const path of filesIn(join(root, directory))) {
    const file = relative(root, path);
    if (
      extname(path).toLowerCase() === ".pdf" ||
      readFileSync(path).subarray(0, 1024).includes(Buffer.from("%PDF-"))
    )
      issues.push(
        `PDF publication is disabled for the current private-CV workflow: ${file}`,
      );
    if (
      /(?:^|\/)(?:paper\.(?:txt|md)|page[-_]\d+\.(?:png|jpe?g|webp))$/i.test(
        file,
      )
    )
      issues.push(`Extraction intermediate in public output: ${file}`);
  }
}
let checked = 0;
if (!publicOnly) {
  const output = join(root, "dist");
  if (!existsSync(join(output, "index.html")))
    issues.push("Missing dist/index.html; build the site first.");
  const htmlFiles = filesIn(output).filter((path) => path.endsWith(".html"));
  const htmlCache = new Map(
    htmlFiles.map((path) => [path, readFileSync(path, "utf8")]),
  );
  const decode = (value) =>
    value.replaceAll("&amp;", "&").replaceAll("&#38;", "&");
  for (const [file, html] of htmlCache) {
    if (html.includes('class="katex-error"'))
      issues.push(`KaTeX error in ${relative(output, file)}`);
    const pagePath = relative(output, file).replace(/index\.html$/, "");
    for (const match of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
      const href = decode(match[1]);
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)) continue;
      const url = new URL(href, `https://local.invalid/${pagePath}`);
      let target = join(output, decodeURIComponent(url.pathname));
      if (existsSync(target) && lstatSync(target).isDirectory())
        target = join(target, "index.html");
      checked++;
      if (!existsSync(target)) {
        issues.push(`Broken local link in ${relative(output, file)}: ${href}`);
        continue;
      }
      if (url.hash && target.endsWith(".html")) {
        const id = decodeURIComponent(url.hash.slice(1));
        const targetHtml =
          htmlCache.get(target) ?? readFileSync(target, "utf8");
        const ids = [...targetHtml.matchAll(/\bid="([^"]+)"/g)].map(
          (match) => match[1],
        );
        if (!ids.includes(id))
          issues.push(`Missing anchor in ${relative(output, file)}: ${href}`);
      }
    }
  }
  for (const file of filesIn(output).filter((path) => path.endsWith(".css"))) {
    for (const match of readFileSync(file, "utf8").matchAll(
      /url\(\s*["']?([^"')\s]+)["']?\s*\)/g,
    )) {
      const url = match[1];
      if (/^(?:data:|https?:|#)/.test(url)) continue;
      const target = url.startsWith("/")
        ? join(output, url)
        : resolve(dirname(file), url);
      checked++;
      if (!existsSync(target))
        issues.push(
          `Missing CSS/font asset: ${relative(output, file)} → ${url}`,
        );
    }
  }
}
if (issues.length) {
  console.error(issues.join("\n"));
  process.exit(1);
}
console.log(
  publicOnly
    ? "Public source privacy check passed."
    : `Privacy and site checks passed: ${checked} local links, anchors, styles and font assets; no PDFs or extraction intermediates.`,
);
