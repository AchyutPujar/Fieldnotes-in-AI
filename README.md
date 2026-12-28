# AI Foundations to Generative AI

A static textbook website organized into four learning levels: AI Ready, AI Practitioner, AI Competent, and AI Expert. It includes a learning path, chapter-specific interview preparation, and an interview index.

## Read the textbook

Open [index.html](index.html) in a browser. To run a local server instead, execute the following from this folder:

```sh
python -m http.server 8000
```

Visit http://localhost:8000 and press Ctrl+C to stop the server. The website itself does not require package installation. Google Fonts are requested when available, with local fallbacks.

## Project structure

- `index.html` — website home page.
- `pages/` — learning path and interview index.
- `chapters/` — published chapter pages, including both 17A and 17B framework paths.
- `content/` — structured source content for generated chapters.
- `assets/` — browser styles and scripts.
- `data/` — generated chapter metadata.
- `examples/` — supporting code examples.
- `scripts/` — chapter generation and content verification tools.

## Update and verify content

Edit the relevant JSON file in `content/` and regenerate the chapter pages and interview index:

```sh
node scripts/build-chapters.js
```

Chapter 2 is maintained directly in `chapters/chapter-02.html`. Run the following checks after making changes:

```sh
node scripts/verify.js
node scripts/audit-content.js
```

These checks do not replace browser, accessibility, or subject-matter review.

## Content status

The curriculum is based on outlines pasted into the project conversation; the original Excel files were not directly inspected. Two Information Retrieval skills were truncated in the supplied text. Chapter depth varies, and further technical review and hands-on coverage are needed before the textbook can be considered complete.
