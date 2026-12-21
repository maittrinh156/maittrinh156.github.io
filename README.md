# Ha Mai Trinh Huynh - personal website

A simple academic homepage for GitHub Pages. Plain HTML and CSS with a small script for copying and revealing BibTeX and fading sections into view on scroll; no build dependencies.

The profile layout pairs your face-centered photo with slightly rounded corners with a short biography, using a white background and blue links. The desktop layout has a 1040px maximum width and a 260 × 260px portrait, matching the sizing of the reference website. On small screens, the 180 × 180px photo appears above the introduction.

## Preview

From this folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000>, or open `index.html` directly.

Use the local server for the icon preview: SVG symbols load from `assets/icons/sprite.svg` and browsers may block them when opening HTML directly from disk. Changes remain local until explicitly approved for publishing.

## Live website and source

- Website: <https://maittrinh156.github.io/>
- Repository: <https://github.com/maittrinh156/maittrinh156.github.io>

GitHub Pages publishes the `main` branch from `/ (root)`. Edit the files in that repository and commit to `main` to update the site. No custom Actions workflow or build step is needed.

To create another copy, put these website files in a dedicated `YOUR-USERNAME.github.io` repository, then choose **Settings → Pages → Deploy from a branch → main → / (root)**.

## Edit

- `index.html`: biography, publication, experience, education (including the undergraduate thesis), honors and awards, and links.
- `style.css`: colors, typography, and spacing.
- `assets/images/profile.jpg`: your supplied portrait. CSS frames it without modifying the source image.
- `assets/images/iclr-navigation-preview.gif`: looping simulation preview converted from your MP4 at 320px and 10 fps, retaining the full 20 seconds. Reduced-motion preferences show a still frame.
- `assets/logos/`: actual organization logos for workplaces, education, SCPC, and ICPC. Experience, education, and award logos use CSS viewports to trim empty margins and fill an 88 × 56px area proportionally. Sources are recorded in `CREDITS.md`.
- `assets/icons/sprite.svg`: remaining award and link icons. Profile links use locally stored GitHub and Gmail brand images in `assets/logos/`. The older Octicons mark remains in the sprite with its MIT license beside it.

The page uses the current role: **Research Engineer at VinRobotics**. Update the opening text when a PhD affiliation is confirmed. No CV file is attached or included in the deployment package.

Each full experience, education, and award row links to its organization or competition, including its logo, text, dates, and empty space. The supervisor's Google Scholar link remains independently clickable. The National Olympiad row links to a VOI overview and problem archive; its logo space remains empty.

## Check

```sh
python3 check_site.py
```

Checks local links, anchors, HTML structure, and asset references. Browser layout should also be reviewed before publishing.

See [CREDITS.md](CREDITS.md) for design references.

Publication resources share one row: arXiv, the project page, and BibTeX. Clicking BibTeX reveals the citation below and copies it to the clipboard, showing “Copied!” after success. The downloadable source remains in `assets/citations/tran2027lastiterate.bib`. Experience and awards have grey timeline markers along their right edge, with the newest entries first.

Email, GitHub, arXiv, Project page, and BibTeX controls share matching labels on hover and keyboard focus. Profile icons, experience and award entries, education, and the publication summary and preview use hover scaling on devices with a mouse; hovering anywhere within an experience or award row, including its empty space, enlarges the entry and date. Clickable organization rows show a pointer cursor. The arXiv, project page, and BibTeX controls keep a fixed size on hover and focus. Reduced-motion preferences disable scaling.

Publication content shows a pointer cursor. Grey timeline markers respond to row hover. Sections below the initial viewport have a one-time fade on scroll, with passive wheel and scroll listeners and observer fallbacks. Reduced-motion preferences disable these animations. Safari behavior during fast Magic Mouse scrolling still needs visual verification.
