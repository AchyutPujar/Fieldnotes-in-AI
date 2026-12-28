// Checks structural content rules. This does not assess factual correctness.
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const files = fs.readdirSync(path.join(root,"content")).filter(f => f.endsWith(".json")).sort();
const expectedBands = ["0–2 YEARS","3–5 YEARS","6–8 YEARS","9–12 YEARS"];
const errors = [];
for (const file of files) {
  const c = JSON.parse(fs.readFileSync(path.join(root,"content",file),"utf8"));
  const bands = c.interviews.map(q => q.band);
  if (bands.length !== 4 || expectedBands.some(b => !bands.includes(b))) errors.push(file + ": interview bands missing or repeated");
  for (const question of c.extraInterviews || []) {
    if (!expectedBands.includes(question.band) || !question.question || !question.answer) errors.push(file + ": invalid additional interview question");
  }
  if (c.codeExample && !fs.existsSync(path.join(root, c.codeExample.path))) errors.push(file + ": missing Python example");
  if (!c.references.length) errors.push(file + ": no references");
  for (const ref of c.references) {
    try { if (new URL(ref.url).protocol !== "https:") throw Error("not HTTPS"); }
    catch { errors.push(file + ": invalid HTTPS reference " + ref.url); }
  }
  for (const section of c.sections) {
    for (const field of ["technical","plain","deep","example"]) if (!section[field] || !section[field].trim()) errors.push(file + ": missing " + field);
    for (const match of section.technical.matchAll(/\[(\d+)\]/g)) {
      if (+match[1] < 1 || +match[1] > c.references.length) errors.push(file + ": invalid citation [" + match[1] + "]");
    }
  }
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Checked structure, interview bands, reference URL format and technical-section citation numbers in " + files.length + " chapter sources.");
console.log("Chapter 02 is manually maintained and needs separate review; this check does not verify facts, source availability or accessibility.");
