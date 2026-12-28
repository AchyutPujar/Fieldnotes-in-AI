(() => {
  const query = document.getElementById("query");
  const band = document.getElementById("band");
  const level = document.getElementById("level");
  const results = document.getElementById("results");
  const count = document.getElementById("result-count");
  function render() {
    const term = query.value.trim().toLocaleLowerCase();
    const filtered = (window.INTERVIEW_DATA || []).filter(item =>
      (!term || (item.title + " " + item.question).toLocaleLowerCase().includes(term)) &&
      (!band.value || item.band === band.value) &&
      (!level.value || item.level === level.value)
    );
    results.replaceChildren();
    count.textContent = filtered.length + (filtered.length === 1 ? " QUESTION" : " QUESTIONS");
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.textContent = "No questions match those filters. Try a broader search.";
      results.append(empty);
    }
    for (const item of filtered) {
      const card = document.createElement("article");
      card.className = "interview-card";
      const meta = document.createElement("p");
      meta.className = "eyebrow";
      meta.textContent = item.level + " / CHAPTER " + String(item.chapter).padStart(2,"0") + " / " + item.band;
      const title = document.createElement("h2");
      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.question;
      title.append(link);
      const context = document.createElement("p");
      context.textContent = item.title + " · Read answer in chapter →";
      card.append(meta,title,context);
      results.append(card);
    }
  }
  for (const control of [query,band,level]) {
    control.addEventListener(control === query ? "input" : "change", render);
  }
  render();
})();
