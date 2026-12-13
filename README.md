# TMUA Study Page

This independent guide contains five mathematics notes and three logic notes for the Test of Mathematics for University Admission. The homepage links to individual PDFs and LaTeX sources in the original, English and Chinese editions. Each edition is also available as a ZIP of all eight PDFs or all eight source files.

## Local preview

Open `index.html` directly in a browser, or run the following command from the repository root with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [the local preview](http://127.0.0.1:8000/) and press Ctrl+C in the terminal to stop the server. There is no build step or package installation.

## GitHub Pages

Use the root of `main` as the GitHub Pages publishing source. The site uses relative paths for the `/tmua/` project URL. The default Pages build reads `_config.yml` to exclude local scripts, drafts and contributor documentation. The homepage and its links work without JavaScript.

## Rebuilding the notes

With XeLaTeX installed, run `./notes/compile.sh` from the repository root. Each source in `notes/typeset/` produces a PDF with the same relative path and basename in `notes/compiled/`. This step is only needed when rebuilding the PDFs.

After updating any notes, check that compilation succeeded and run `python3 notes/package.py` to rebuild all six downloads in `notes/archives/`. Commit the updated sources, PDFs and ZIPs together.

## Contributing

See [Repository Guidelines](AGENTS.md) for HTML conventions and manual checks.

## Licence

Unless otherwise stated, original work in this repository is licensed under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/). See [LICENSE](LICENSE) for the full terms.

Third-party material, including official exam questions, remains subject to its own terms.
