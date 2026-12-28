# AI Foundations to Generative AI

Phase 1 planning workspace for a textbook website spanning AI Ready, AI Practitioner, AI Competent, and AI Expert.

- [Curriculum and coverage map](docs/curriculum.md)
- [Textbook editorial standard](docs/editorial-standard.md)
- [Website blueprint](docs/website-blueprint.md)
- [Delivery roadmap](docs/roadmap.md)
- [Initial Phase 8 audit and issue register](docs/phase-8-audit.md)

## Run the Phase 2 prototype

Open [index.html](index.html) in a browser, or from this folder run:

    python -m http.server 8000

Then visit http://localhost:8000. Stop the server with Ctrl+C. Python is only needed for the local server; the site itself is static and has no package installation or build step. Google Fonts are requested when available, with local fallbacks for offline reading.

Run the local metadata and link check with:

    node scripts/verify.js
    node scripts/audit-content.js

The website includes the home page, learning path, interview index and initial drafts of Chapters 1 through 50, with both 17A and 17B available as alternative framework paths. All drafts require deeper source-skill coverage, tested hands-on exercises, and independent technical and accessibility review. The interview index is generated from the chapter sources; rerun the chapter builder after editing questions. Automated checks do not replace browser, accessibility or expert review.

Chapter pages are in `chapters/`; the learning path and interview index are in `pages/`. Browser styles and scripts are in `assets/`, build and validation tools are in `scripts/`, and the generated chapter manifest is in `data/`. Chapter 2 is maintained directly in `chapters/chapter-02.html`. The other published drafts are maintained in structured JSON under `content/` and rendered to static HTML with:

    node scripts/build-chapters.js

Edit the source JSON before rebuilding generated chapters. These chapters are initial drafts and require deeper source-skill coverage, hands-on activities and independent subject-matter review before being considered complete textbooks.

## Source and project status

The curriculum was mapped from outlines pasted in the conversation, not direct inspection of the protected Excel files. Two Information Retrieval skills were truncated in the pasted text. Phase 2 includes a pilot chapter, not the complete textbook. Its sources were checked; a subject-matter expert review and interactive browser/accessibility checks remain to be completed.
