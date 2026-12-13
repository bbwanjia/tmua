# GitHub Pages contributor guide

## Scope and starting point

This site helps students prepare for the Test of Mathematics for University Admission (TMUA). Prioritise accurate mathematics, clear explanations and resources that students can find and use on a phone or desktop.

- These instructions apply to this repository and its subdirectories. In the Cartel workspace, “tmua”, “./tmua” and “tmua github io” refer to `Test of Mathematics for University Admission/tmua/`. This directory is the Git root for `bbwanjia/tmua`.
- If starting in Cartel, run `cd "Test of Mathematics for University Admission/tmua"`. Run the commands below from the repository root. Check `git status --short --branch` and read `README.md` and the files relevant to the task. Check for more specific instructions in any subdirectory you edit.
- Keep changes within this repository unless the user specifies a wider scope. Preserve existing edits and untracked work. Keep unrelated formatting and files out of the change.
- Keep the GitHub repository link and licence information visible on the static homepage in `index.html`. Begin with the author's opening paragraph without an Introduction heading. The author's local draft `indexpage.md` is ignored by Git. Keep the published content in `index.html` self-contained. The site needs no local build step or package installation. The notes have a separate local PDF build.

## Finding and checking study material

On the Cartel machine, the parent folder contains optional reference material. A standalone clone may lack these files.

| Local path relative to this repository | Use |
| --- | --- |
| `../official stuff/` | Content specification and notes on mathematics, logic and proof |
| `../_papers/` | Past and specimen papers, answer keys and worked answers |
| `../TMUA_Paper_1_Questions_and_Worked_Answers.pdf` and `../TMUA_Paper_2_Questions_and_Worked_Answers.pdf` | Compilations for locating questions and solutions |
| `../Topic_Class_Packets/` | Maths and logic lecture notes, exercises and answer keys |

- Read the relevant source before relying on it. Check its date and edition. For current exam rules, syllabus, scoring, dates or registration details, verify the applicable cycle against the official provider and link the source. Check university-specific requirements on the relevant university's course page.
- Identify past questions by year or specimen, paper and question number. Match each answer key and worked solution to the same paper. Clearly label original practice, adaptations and unofficial explanations.
- Solve new or changed questions independently. Check assumptions, domains, boundary cases and any extraneous solutions. For single-answer questions, confirm that exactly one option works and that the answer letter matches the final option order. Resolve any discrepancy with the source before presenting an answer as settled.
- Use clear English and consistent notation. Show the reasoning behind the main steps. In logic questions, preserve quantifiers, negation and the direction of implications. Keep answers separate from the question so students can attempt it first.
- Treat local teaching materials as references. Prefer public source links for third-party resources. Check permission before republishing source files or extracts. Keep private notes, student information and machine-specific paths out of the published site.
- Unless otherwise stated, original work in this repository is licensed under [CC BY-NC-SA 4.0](LICENSE). Identify third-party material separately and preserve its attribution and licence notices.

## Preparing notes for publication

Keep `notes/typeset/`, `notes/compiled/` and the executable `notes/compile.sh` together. The script resolves paths relative to itself. Each PDF mirrors its source path and basename, for example `notes/typeset/en/mt1-e.tex` produces `notes/compiled/en/mt1-e.pdf`.

Use `mt1`–`mt5` for Maths and `lo1`–`lo3` for Logic. The original, English and Chinese editions use folders `or/`, `en/` and `cn/` and filename suffixes `-o`, `-e` and `-c` respectively.

Use the following workflow for new notes and revisions.

1. Run `./notes/compile.sh` from the repository root to compile all editions locally with XeLaTeX. Check for zero failures because a failed build can leave a previous PDF in place. Check the finished PDF for missing characters, broken equations, clipped TikZ diagrams and incorrect page breaks.
2. Publish the PDFs in `notes/compiled/` and the matching LaTeX files in `notes/typeset/`. Keep existing URLs stable. Exclude build scripts, intermediate files and private drafts from the site.
3. Run `python3 notes/package.py` to refresh the six ZIPs in `notes/archives/`. Each archive contains all eight files in one edition and format. Check its contents against the current individual files and commit updated archives with the notes.
4. Verify the links, PDF previews and downloads at desktop and mobile widths under the GitHub Pages project path.

Use two static tables on the homepage. In the first, put the note name in column 1, direct PDF links in columns 2–4 and downloadable `.tex` links in columns 5–7. Each group follows the order Original, English, Chinese. In the second, use the same edition order with one row for PDF ZIPs and one for LaTeX ZIPs. Use `latex.svg` for the typeset LaTeX wordmark. Keep links relative and use the HTML `download` attribute for sources and archives. Do not compile PDFs on GitHub Pages.

## Implementing the site

- Use a formal, Markdown-style book layout with modest type sizes, a single reading column and ordinary text links. Use a warm beige background by default and offer a soft charcoal dark mode. Avoid decorative plots.
- Use serif type throughout, with 1.125rem body text and 1.5rem section headings. Set the upright top-left heading to “Test of Mathematics for University Admission” followed by a line break and “TMUA Study Page”. Use “TMUA Study Page” as the homepage tab title. Omit the book icon and keep the external-link arrow to the left of GitHub.
- Keep `index.html` at the root. Use static HTML, CSS and JavaScript as needed. Reuse existing styles and components. Add tooling only when the task warrants it.
- Use four spaces for HTML indentation, lowercase tags and attribute names, double-quoted attributes and descriptive lowercase filenames such as `practice-questions.html`. Preserve the document language, UTF-8 declaration and viewport metadata.
- Use relative URLs for internal links, assets and downloads. A GitHub Pages project may be served under `/tmua/`. A leading slash points to the host root. Match filename case exactly and ensure every local target is part of the site.
- Use descriptive page titles, semantic headings, labelled controls, visible keyboard focus and meaningful link text. Identify PDF links and distinguish papers, keys and worked answers. Keep equations, diagrams and answer options legible at narrow widths. Provide text equivalents for informative images.

## Preview and verification

For a quick static preview, open `index.html` directly. For browser testing, run

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. Stop the server with Ctrl+C when finished. Serve only this repository because the parent directory contains local teaching materials.

- For page changes, check desktop and mobile widths. Follow changed links, open downloads, check assets and browser errors, and try affected controls with the keyboard. Confirm that equations render and that long content stays readable.
- For navigation or asset changes, check relative paths from nested pages. To test a project prefix, serve a temporary directory containing a `tmua/` copy of just the public site files and visit `/tmua/` on that server.
- For study content, verify the rendered question, options, answer and explanation together. Exercise any affected reveal, reset or scoring behaviour.
- For documentation-only changes, check the referenced paths and commands against the repository.
- For every change, review `git status --short`, `git diff` and `git diff --check`. Inspect new files separately because ordinary Git diffs omit untracked files.
- Report what changed, what you checked and any remaining uncertainty. When preparing a commit, use a short action-oriented subject. For a pull request, include the purpose, verification, relevant issue links and screenshots for visual changes.

## Keeping instructions current

Before finishing each TMUA task, check whether the user has established or revised a project decision, preference or workflow. Always record those decisions in this repository's `AGENTS.md` during the same task, without waiting for a reminder. This applies even when the decision is made in discussion and no website code changes. Keep proposals out of the guide until adopted.

Keep content conventions, directory paths, commands and verification steps current as the project evolves. Replace obsolete guidance and omit one-off task history.

Update `README.md` when the site description, setup or preview steps change. If tools generate local files, keep ignore rules specific and verify them with `git check-ignore -v -- <path>`.
