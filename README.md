# Ha Mai Trinh Huynh - personal website

A simple academic homepage for GitHub Pages. Plain HTML and CSS with a small script for copying and revealing BibTeX and fading sections into view on scroll; no build dependencies.

The profile layout pairs your face-centered photo with slightly rounded corners with a short biography, using a white background and blue links. At 1280px and wider, the homepage uses two columns within a 1600px maximum width: introduction, news, and publications on the left; experience, education, and awards on the right. Narrower screens stack those columns in that order within the original 1040px maximum width. The desktop portrait remains 260 × 260px; on small screens, the 180 × 180px photo appears above the introduction.

Home, Blog, and RPD-PPO share one Arial typography scale in `style.css`: 19px body text, 38px page titles (34px on mobile), 24px section headings, 20px subheadings, 18px supporting text and contents links, 16px captions, and 15px citation code. Read More stays at its requested 16px size. Shared CSS variables keep matching text sizes consistent between pages.

Experience descriptions use 16px text beneath the 18px role labels. The introduction expands naturally and does not scroll internally. The remaining homepage sections have fixed heights: 520px for experience, 260px for news/education, and 480px for publications/awards. Overflow scrolls inside those sections, whose headings stay visible. Each scroll region supports keyboard focus and native scrolling; the print layout expands all content normally. Adjust `--home-row-first`, `--home-row-middle`, and `--home-row-last` to tune the heights.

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
- `blog.html`: the Blog tab in the shared navigation, starting with a clickable card for the G1 navigation discussion. The card opens the complete discussion in `work.html` and reuses the simulation preview. No publication date or additional author information is inferred.
- `work.html`: the RPD-PPO tab, presenting RPD-PPO's overview, method, equations, figures, videos, results, and limitations. Both pages use a shared header outside the content columns, so Home stays in the same horizontal and vertical position when navigating between them. The header remains visible while scrolling. The project page shows the bold black title “Regularised primal-dual optimisation for navigation among static and dynamic obstacles with G1” beside Home; the homepage has no separate project tab, and its Read More link opens this page.
- `assets/rpd-ppo/`: project figures, benchmark PDFs, and simulation videos copied from the supplied `RPD-PPO-main.zip`. The missing environment poster is omitted. No author list or publication status has been inferred. The project page omits the abstract, motivation, and BibTeX sections.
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

The work page uses MathJax 3.2.2 from jsDelivr to render the equations. All project figures and videos are served locally. Videos load metadata only and start when the visitor presses play.

The work page's arrow-only Back to Home control stays visible in the floating Contents panel while reading. It has no box or background and uses a black chevron that becomes bolder and blue on hover or keyboard focus. Contents links are regular-weight muted text when inactive and bold dark grey when current, hovered, or keyboard-focused, without a background fill; keyboard focus keeps a black outline. It has a 44px click target, a hover label, and keyboard focus styling. It and the Home navigation link restore the last Home scroll position, including the scroll position inside each homepage section. Position is saved in browser session storage when opening RPD-PPO or leaving Home. A direct visit without a saved position returns to the top, and ordinary browser Back keeps its native scroll restoration.

A floating Contents menu without a border or shadow links to all seven project sections and highlights the section currently being read. Its toolbar shares the Home header's page width and margins. Desktop screens align the section links directly below Home on the left of the article, with space reserved for the menu; narrower screens use a horizontally scrollable sticky bar above the project header. Anchor offsets leave headings visible below the bar. It supports native anchor navigation, keyboard focus, and reduced-motion preferences, and is hidden when printing. The project header has no separate resource links.

Publication resources share one row: arXiv and BibTeX. The Read more link sits beside the simulation preview caption and opens the RPD-PPO application page. It uses a simple right arrow and the site's existing blue link styling. Clicking BibTeX reveals the citation below and copies it to the clipboard, showing “Copied!” after success. The downloadable source remains in `assets/citations/tran2027lastiterate.bib`. Experience and awards have grey timeline markers along their right edge, with the newest entries first. Dates and inactive Contents links use the same muted grey. Hovering or focusing a row strengthens the grey line and marker and emphasises the date in bold dark grey (#404040) without a background fill.

Email, GitHub, arXiv, Read More, and BibTeX controls share matching labels on hover and keyboard focus. Profile icons, experience and award entries, education, and the publication summary and preview use hover scaling on devices with a mouse; hovering anywhere within an experience or award row, including its empty space, enlarges the entry and date. Clickable organization rows show a pointer cursor. The arXiv, Read More, and BibTeX controls keep a fixed size on hover and focus. Reduced-motion preferences disable scaling.

Publication content shows a pointer cursor. Grey timeline markers and dates respond to row hover. Sections below the initial viewport have a one-time fade on scroll, with passive wheel and scroll listeners and observer fallbacks. Reduced-motion preferences disable these animations. Safari behavior during fast Magic Mouse scrolling still needs visual verification.
