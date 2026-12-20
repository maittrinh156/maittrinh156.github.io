# Trinh Huynh - personal website

A simple academic homepage for GitHub Pages. Plain HTML and CSS, with no JavaScript or build dependencies.

The profile layout pairs your photo with a short biography, using a white background and blue links. On small screens, the photo appears above the introduction.

## Preview

From this folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000>, or open `index.html` directly.

## Live website and source

- Website: <https://maittrinh156.github.io/>
- Repository: <https://github.com/maittrinh156/maittrinh156.github.io>

GitHub Pages publishes the `main` branch from `/ (root)`. Edit the files in that repository and commit to `main` to update the site. No custom Actions workflow or build step is needed.

To create another copy, put these website files in a dedicated `YOUR-USERNAME.github.io` repository, then choose **Settings → Pages → Deploy from a branch → main → / (root)**.

## Edit

- `index.html`: biography, publication, experience, education, honors and awards, and links.
- `style.css`: colors, typography, and spacing.
- `assets/images/profile.jpg`: your supplied portrait. CSS frames it without modifying the source image.

The page uses the current role: **Research Engineer at VinRobotics**. Update the opening text when a PhD affiliation is confirmed. No CV file is attached or included in the deployment package.

## Check

```sh
python3 check_site.py
```

Checks local links, anchors, HTML structure, and asset references. Browser layout should also be reviewed before publishing.

See [CREDITS.md](CREDITS.md) for design references.
