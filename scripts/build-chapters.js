// Generates static chapter pages from the reviewed source data in content/.
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const content = path.join(root, "content");
const chapterDir = path.join(root, "chapters");
fs.mkdirSync(chapterDir, { recursive: true });
const escape = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const paragraph = s => "<p>" + escape(s).replace(/\[(\d+)\]/g, '<a href="#ref-$1">[$1]</a>') + "</p>";
const slug = n => String(n).padStart(2,"0");
const chapterOrder = (a,b) => String(a).localeCompare(String(b), "en", {numeric:true, sensitivity:"base"});
const data = fs.readdirSync(content).filter(f => f.endsWith(".json")).sort().map(f => JSON.parse(fs.readFileSync(path.join(content,f),"utf8")));
for (const c of data) {
  for (const key of ["number","title","description","objectives","prerequisitesText","sections","practice","interviews","references"]) {
    if (!c[key]) throw Error("Chapter " + c.number + " missing " + key);
  }
  if (c.interviews.length !== 4) throw Error("Chapter " + c.number + " must have four interview bands.");
  for (const s of c.sections) for (const key of ["title","technical","plain","deep","example"]) {
    if (!s[key]) throw Error("Chapter " + c.number + " missing section " + key);
  }
  const sectionLinks = c.sections.map((s,i) => '<a href="#concept-'+(i+1)+'">'+String(i+1).padStart(2,"0")+' &nbsp; '+escape(s.title)+'</a>').join("");
  const sections = c.sections.map((s,i) => '<section class="concept" id="concept-'+(i+1)+'"><p class="section-kicker">'+String(i+1).padStart(2,"0")+' / CONCEPT</p><h2>'+escape(s.title)+'</h2><h3>Technical explanation</h3>'+paragraph(s.technical)+'<div class="plain-box"><span>IN PLAIN LANGUAGE</span>'+paragraph(s.plain)+'</div><h3>Go deeper</h3>'+paragraph(s.deep)+(s.details || []).map(d => '<h4>'+escape(d.title)+'</h4>'+paragraph(d.text)).join("")+'<div class="example"><span>WORKED EXAMPLE</span>'+paragraph(s.example)+'</div></section>').join("");
  const caseStudy = c.caseStudy ? '<section class="concept" id="case-study"><p class="section-kicker">CONNECT THE IDEAS</p><h2>'+escape(c.caseStudy.title)+'</h2>'+c.caseStudy.paragraphs.map(paragraph).join("")+'</section>' : '';
  const exercises = c.exercises ? '<h3>Review exercises</h3>'+c.exercises.map((x,i) => '<details><summary>Exercise '+(i+1)+': '+escape(x.question)+'</summary>'+paragraph(x.answer)+'</details>').join("") : '';
  const interviewQuestions = c.interviews.concat(c.extraInterviews || []);
  const interviews = interviewQuestions.map((x,i) => '<details id="interview-'+(i+1)+'"><summary><span>'+escape(x.band)+'</span> &nbsp; '+escape(x.question)+'</summary>'+paragraph(x.answer)+'</details>').join("");
  const codeExample = c.codeExample ? '<section class="concept" id="code-example"><p class="section-kicker">HANDS-ON</p><h2>'+escape(c.codeExample.title)+'</h2>'+paragraph(c.codeExample.description)+'<p><strong>Run:</strong> <code>'+escape(c.codeExample.command)+'</code></p><pre class="code-example"><code>'+escape(c.codeExample.code)+'</code></pre>'+paragraph(c.codeExample.expected)+'<p><a href="'+escape(c.codeExample.path)+'">Open the complete Python example</a></p></section>' : '';
  const references = c.references.map((x,i) => '<li id="ref-'+(i+1)+'">['+(i+1)+'] '+escape(x.label)+' <a href="'+escape(x.url)+'">Read source ↗</a>.</li>').join("");
  const html = '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="'+escape(c.description)+'"><title>'+escape(c.title)+' — Fieldnotes in AI</title><script src="theme.js"></script><link rel="stylesheet" href="site.css"><script src="site.js" defer></script></head><body><a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="header-inner"><a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">✳</span><span>Fieldnotes <em>in</em> AI<small>THE AI TEXTBOOK PROJECT</small></span></a><nav aria-label="Main navigation"><a href="index.html">Home</a><a href="learn.html">Learning path</a><a aria-current="page" href="chapter-'+slug(c.number)+'.html">Chapter '+slug(c.number)+' ↗</a></nav></div></header><main id="main" class="reader-layout wrap"><aside class="reader-sidebar"><p class="eyebrow">YOUR LOCATION</p><a class="back-link" href="learn.html">← &nbsp; AI READY / FOUNDATION</a><p class="sidebar-title">In this chapter</p><nav aria-label="Chapter contents"><a href="#overview">Overview</a>'+sectionLinks+(c.caseStudy ? '<a href="#case-study">Case study</a>' : '')+(c.codeExample ? '<a href="#code-example">Python example</a>' : '')+'<a href="#practice">Practice &amp; takeaways</a><a href="#interviews">Interview preparation</a><a href="#references">References</a></nav></aside><article class="chapter"><header class="chapter-header" id="overview"><p class="eyebrow"><a href="learn.html">AI READY</a> &nbsp; / &nbsp; CHAPTER '+slug(c.number)+'</p><h1>'+escape(c.title)+'</h1><p class="chapter-lede">'+escape(c.description)+'</p><div class="chapter-meta"><span>FOUNDATION</span><span>~'+c.readingMinutes+' MIN READ</span><span>DRAFT CHAPTER</span></div></header><div class="chapter-intro"><p class="eyebrow">BEFORE YOU BEGIN</p><div><h2>What you will learn</h2>'+paragraph(c.objectives)+'<p><strong>Prerequisites:</strong> '+escape(c.prerequisitesText)+'</p></div></div>'+sections+caseStudy+codeExample+'<section class="concept" id="practice"><p class="section-kicker">PUT IT TO WORK</p><h2>Practice &amp; takeaways</h2>'+paragraph(c.practice.question)+'<details><summary>Reveal answer and reasoning</summary>'+paragraph(c.practice.answer)+'</details>'+exercises+'<h3>Common mistakes</h3><ul>'+c.mistakes.map(x=>'<li>'+escape(x)+'</li>').join("")+'</ul><h3>Remember</h3>'+paragraph(c.takeaway)+'</section><section class="concept" id="interviews"><p class="section-kicker">PREPARE TO EXPLAIN</p><h2>Interview practice</h2><p>Experience bands suggest discussion depth; everyone can try every question.</p>'+interviews+'</section><section class="concept references" id="references"><p class="section-kicker">KEEP EXPLORING</p><h2>References &amp; further reading</h2><p>Source information checked 28 December 2026. Bracketed numbers in the text refer to this list.</p><ol>'+references+'</ol></section><div class="chapter-end"><div><p class="eyebrow">KEEP LEARNING</p><h2>One idea at a time.</h2><p>Return to the learning path for the next chapter.</p><a class="button primary" href="learn.html">Explore the learning path ↗</a></div><span aria-hidden="true">✳</span></div></article></main><footer class="wrap footer"><span>✳ &nbsp; Fieldnotes in AI</span><span>A learning journey, one idea at a time.</span><span>FOUNDATION / DRAFT EDITION</span></footer></body></html>\n';
  const level = c.level || "AI Ready";
  const group = ({"AI Ready":"FOUNDATION","AI Practitioner":"CORE","AI Competent":"SPECIALIZATION","AI Expert":"GENERATIVE AI","Integration":"INTEGRATION"})[level];
  if (!group) throw Error("Unknown level: " + level);
  const rendered = html.replaceAll("AI READY / FOUNDATION", escape(level.toUpperCase()) + " / " + group)
    .replaceAll(">AI READY</a>", ">" + escape(level.toUpperCase()) + "</a>")
    .replaceAll("<span>FOUNDATION</span>", "<span>" + group + "</span>")
    .replaceAll("FOUNDATION / DRAFT EDITION", group + " / DRAFT EDITION")
    .replaceAll('src="theme.js"', 'src="../assets/theme.js"')
    .replaceAll('src="site.js"', 'src="../assets/site.js"')
    .replaceAll('href="site.css"', 'href="../assets/site.css"')
    .replaceAll('href="index.html"', 'href="../index.html"')
    .replaceAll('href="learn.html"', 'href="../pages/learn.html"')
    .replaceAll('href="examples/', 'href="../examples/');
  fs.writeFileSync(path.join(chapterDir,"chapter-"+slug(c.number)+".html"), rendered);
}
const manifestPath = path.join(root,"data","chapters.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath,"utf8"));
manifest.chapters = manifest.chapters.filter(c => c.id === "ch-02").map(c => ({...c, path:"chapters/chapter-02.html"})).concat(data.map(c => ({
  id:"ch-"+slug(c.number), slug:"chapter-"+slug(c.number), title:c.title, level:c.level || "AI Ready",
  status:"draft", order:c.number, path:"chapters/chapter-"+slug(c.number)+".html",
  sourceOutline: c.sourceOutline || (c.number === 1 ? "Learning pathway" : c.number <= 5 ? "Statistical Thinking and Applications Fundamentals" : c.number <= 8 ? "Deep Learning Fundamentals" : "Beyond LLMs: Prompts, Agents, and RAG"),
  prerequisites:[], prerequisitesText:c.prerequisitesText, readingMinutes:c.readingMinutes
}))).sort((a,b)=>chapterOrder(a.order,b.order));
fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2)+"\n");
const interviewItems = data.flatMap(c => c.interviews.concat(c.extraInterviews || []).map((item,i) => ({
  chapter:c.number, title:c.title, level:c.level || "AI Ready",
  band:item.band, question:item.question, href:"../chapters/chapter-"+slug(c.number)+".html#interview-"+(i+1)
})));
const pilot = fs.readFileSync(path.join(chapterDir,"chapter-02.html"),"utf8");
const pilotQuestions = [
  ["0–2 YEARS","interview-early"], ["3–5 YEARS","interview-mid"],
  ["6–8 YEARS","interview-senior"], ["9–12 YEARS","interview-lead"],
  ["0–2 YEARS","interview-early-extra"], ["3–5 YEARS","interview-mid-extra"],
  ["6–8 YEARS","interview-senior-extra"], ["9–12 YEARS","interview-lead-extra"]
];
for (const [band, id] of pilotQuestions) {
  const match = pilot.match(new RegExp('<details id="'+id+'"><summary>([\\s\\S]*?)</summary>'));
  if (!match) throw Error("Missing pilot interview question: " + id);
  const question = match[1].replace(/<span>[\s\S]*?<\/span>/,"").replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").trim();
  interviewItems.push({chapter:2,title:"Probability and Uncertainty",level:"AI Ready",band,question,href:"../chapters/chapter-02.html#"+id});
}
interviewItems.sort((a,b)=>chapterOrder(a.chapter,b.chapter));
fs.writeFileSync(path.join(root,"assets","interview-data.js"),"window.INTERVIEW_DATA = "+JSON.stringify(interviewItems,null,2)+";\n");
console.log("Built " + data.length + " chapter pages.");
