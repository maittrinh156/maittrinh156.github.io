# Ha Mai Trinh Huynh - personal website

A simple academic homepage for GitHub Pages. Plain HTML and CSS with a small script for copying and revealing BibTeX, restoring Home scroll position, and tracking project contents; no build dependencies.

The profile layout pairs your face-centered photo with slightly rounded corners with a short biography, using a white background and blue links. At 1280px and wider, the homepage uses two columns within a 1600px maximum width: introduction, news, and publications on the left; experience, education, and awards on the right. Narrower screens stack those columns in that order within the original 1040px maximum width. The desktop portrait remains 260 × 260px; on small screens, the 180 × 180px photo appears above the introduction. The portrait uses a subtle 3px corner radius, matching the icon treatment; its size and face framing are preserved.

Home, Blog, and RPD-PPO use the visual style of [Hugo Bearblog](https://github.com/janraasch/hugo-bearblog), applied to the existing layout. The shared Verdana typography in `style.css` uses 16px body and supporting text, 24px page titles and section headings, 18px subheadings, and 14px captions and code. Dates use 16px monospace. Colors follow Bearblog: white background, #444 body text, #222 headings, and #3273dc links. The automatic dark palette uses #01242e, #ddd, #eee, and #8cc2dd respectively. The original MIT notice is in `assets/licenses/BEARBLOG-LICENSE.txt`. No Hugo build is needed.

Experience descriptions use 14px text beneath the 16px role labels. The introduction expands naturally and does not scroll internally. The remaining homepage sections have fixed heights: 520px for experience, 260px for news/education, and 480px for publications/awards. Overflow scrolls inside those sections, whose headings stay visible. Each scroll region supports keyboard focus and native scrolling; the print layout expands all content normally. Adjust `--home-row-first`, `--home-row-middle`, and `--home-row-last` to tune the heights.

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
- `blog.html`: the Blog tab in the shared navigation, starting with a clickable card for the G1 navigation discussion. The card opens the complete discussion in `work.html` and reuses the simulation preview. Its Bearblog treatment uses a regular-weight blue title, the theme's purple visited-link color, a monospace category label, a dashed separator, and a restrained 3px thumbnail radius. The existing thumbnail-and-text arrangement is preserved. No publication date or additional author information is inferred.
- `work.html`: the RPD-PPO tab, presenting RPD-PPO's overview, method, equations, figures, videos, results, and limitations. Both pages use a shared header outside the content columns, so Home stays in the same horizontal and vertical position when navigating between them. The header remains visible while scrolling. The project page shows the bold black title “Regularised primal-dual optimisation for navigation among static and dynamic obstacles with G1” beside Home; the homepage has no separate project tab, and its Read More link opens this page.
- `assets/rpd-ppo/`: project figures, benchmark PDFs, and simulation videos copied from the supplied `RPD-PPO-main.zip`. The missing environment poster is omitted. No author list or publication status has been inferred. The project page omits the abstract, motivation, and BibTeX sections.
- `style.css`: colors, typography, and spacing.
- `assets/images/profile.jpg`: your supplied portrait. CSS frames it without modifying the source image.
- `assets/images/iclr-navigation-preview.gif`: looping simulation preview converted from your MP4 at 320px and 10 fps, retaining the full 20 seconds. Reduced-motion preferences show a still frame.
- `assets/logos/`: actual organization logos for workplaces, education, SCPC, and ICPC. Icons retain their original brand colors. Profile marks are 22px (Gmail) and 26px (GitHub, compensating for source padding) inside the existing 36px hit areas; publication resources share an 18px height. Organization logos use proportional CSS crops at 80% of their previous size inside the same 88 × 56px alignment slots, with a restrained 3px corner radius. Dark mode supplies white backing where needed to keep original artwork legible. Source images and page arrangement remain unchanged. Sources are recorded in `CREDITS.md`.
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

Publication resources share one row: arXiv and BibTeX. The Read more link sits beside the simulation preview caption and opens the RPD-PPO application page. It uses a simple right arrow and the site's existing blue link styling. Clicking BibTeX reveals the citation below and copies it to the clipboard, showing “Copied!” after success. The downloadable source remains in `assets/citations/tran2027lastiterate.bib`. Experience and awards have grey timeline markers along their right edge, with the newest entries first. Dates and inactive Contents links use the same muted grey. Hovering or focusing a row strengthens the grey line and marker and emphasises the date in bold dark text (#222 in the light palette) without a background fill.

Email, GitHub, arXiv, Read More, and BibTeX controls share matching labels on hover and keyboard focus. Bearblog-style interactions use blue underlined links and stronger grey timeline markers instead of zooming, shadows, or section reveal animations. Clickable organization rows retain a pointer cursor and emphasize only their titles. Icons retain their size on hover. Keyboard focus remains visible; reduced-motion preferences disable tooltip transitions and replace the animated preview with its still image.

Publication content shows a pointer cursor. Grey timeline markers and dates respond to row hover. Sections render immediately while scrolling. The adaptation changes typography, colors, borders, and interaction styling; it preserves the original section order, responsive columns, panel heights, photo framing, and navigation positions.
