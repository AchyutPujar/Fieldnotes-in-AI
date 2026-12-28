const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "data", "chapters.json"), "utf8"));
const interviewPage = "pages/interviews.html";
const files = ["index.html", "pages/learn.html", interviewPage, ...manifest.chapters.map(chapter => chapter.path)];
const errors = [];
const ids = new Set();
global.window = {};
require(path.join(root, "assets", "interview-data.js"));
for (const chapter of manifest.chapters) {
  if (ids.has(chapter.id)) errors.push("Duplicate chapter ID: " + chapter.id);
  ids.add(chapter.id);
  for (const field of ["id", "slug", "title", "level", "status", "path", "sourceOutline"]) {
    if (!chapter[field]) errors.push("Missing " + field + " in chapter " + chapter.id);
  }
  if (!fs.existsSync(path.join(root, chapter.path))) errors.push("Missing chapter: " + chapter.path);
}
for (const item of window.INTERVIEW_DATA) {
  const [file, anchor] = item.href.split("#");
  const target = path.resolve(root, path.dirname(interviewPage), file);
  if (!anchor || !fs.existsSync(target) || !fs.readFileSync(target,"utf8").includes('id="'+anchor+'"')) {
    errors.push("Missing interview target: " + item.href);
  }
}
for (const file of files) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  if (!html.includes('lang="en"') || !html.includes('id="main"')) errors.push(file + ": missing language or main landmark");
  const anchors = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    const [target, fragment] = href.split("#");
    const targetPath = target ? path.resolve(root, path.dirname(file), target) : path.join(root, file);
    if (!fs.existsSync(targetPath)) { errors.push(file + ": missing link or asset " + href); continue; }
    if (fragment) {
      const targetHtml = target ? fs.readFileSync(targetPath, "utf8") : html;
      const targetIds = target ? new Set([...targetHtml.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])) : anchors;
      if (!targetIds.has(fragment)) errors.push(file + ": missing anchor " + href);
    }
  }
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Verified chapter manifest, " + window.INTERVIEW_DATA.length + " interview targets, and local links across " + files.length + " pages.");
