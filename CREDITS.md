# Credits

## Current visual styling

Typography, colors, restrained borders, and minimal hover effects are adapted from [Hugo Bearblog](https://github.com/janraasch/hugo-bearblog) by Jan Raasch, based on [Bear Blog](https://bearblog.dev/). The source reference is its `layouts/partials/style.html`. This adaptation retains the existing static HTML arrangement, portrait framing, navigation positions, responsive columns, content, and local assets. Verdana and monospace are system fonts; no external font service is used. The full MIT license is retained in `assets/licenses/BEARBLOG-LICENSE.txt`.


## RPD-PPO project page

`work.html` adapts the content of the user's supplied `RPD-PPO-main.zip`, whose original page is [RPD-PPO](https://humanoid-research.github.io/RPD-PPO/). Scientific text, equations, and result values are adapted from this archive. The presentation omits the abstract, motivation, and BibTeX sections. The layout uses this personal website's shared styling, placeholder resource links are removed, and the absent setup poster is omitted. Files in `assets/rpd-ppo/` are copied unchanged from that archive. The original page specifies [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), which is retained for this adaptation, and credits the [Nerfies template](https://nerfies.github.io/). Attribution appears on the work page. Equations use MathJax 3.2.2 from jsDelivr, following the supplied page's MathJax configuration.

The page is an original implementation inspired by the concise academic structure of [Jayden Teoh's website](https://jaydenteoh.github.io/) and the restrained styling of [Fellgate by 8B](https://8b.com/templates/fellgate/). No source code or personal images from either reference were copied. The blue accent complements the user's supplied portrait.

`assets/images/profile.jpg` is the user's supplied profile photograph, copied without alteration. Its displayed framing is controlled by CSS.

`assets/images/iclr-navigation-preview.gif` is a 320px, 10 fps conversion of the user's supplied `map_camera_episode_964_rpgpd.mp4`, retaining the full 20-second simulation. `assets/images/iclr-video-poster.jpg` is a still frame extracted from it for reduced-motion preferences.

The GitHub mark in `assets/icons/sprite.svg` comes from [GitHub's Octicons](https://github.com/primer/octicons/blob/main/icons/mark-github-16.svg), used under the MIT license. The full notice is retained in `assets/icons/OCTICONS-LICENSE.txt`. The remaining SVG symbols are original illustrations for awards and links.

Biography, research, experience, education, and publication details come from the user's CV and research statement. The user confirmed acceptance at ICLR 2027. The blue robot favicon is an original SVG created for this website, with no paid assets or third-party icon dependencies.

## Organization logos

Organization logos retain their original colors and proportions. The Bearblog adaptation adjusts only displayed size, proportional crops, and subtle corner rounding. No grayscale, inversion, or opacity filters are applied; source image files are unchanged. They identify the listed affiliations and award; trademarks and other rights remain with their respective owners. Downloaded assets are stored locally, without third-party image requests on page load. Experience, education, and award logos use CSS viewports to crop empty outer margins and scale their displayed size consistently; their colors, proportions, and source files are preserved.

- `assets/logos/vinrobotics.svg`: [VinRobotics official website](https://vinrobotics.net/introduction), [original SVG](https://d3ua5x8wkveuo2.cloudfront.net/logo_with_text_2ca8be46af.svg), unchanged.
- `assets/logos/vinmotion-gradient.png`: VinMotion gradient logo, downloaded unchanged from the [ITviec image selected by the user](https://itviec.com/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsiZGF0YSI6NjkwNzQ0MCwicHVyIjoiYmxvYl9pZCJ9fQ==--30f00460b3d669f2e3ae8b5a3498f5498426d98a/eyJfcmFpbHMiOnsiZGF0YSI6eyJmb3JtYXQiOiJwbmciLCJyZXNpemVfdG9fbGltaXQiOlszMDAsMzAwXX0sInB1ciI6InZhcmlhdGlvbiJ9fQ==--aa1464e8e6bcd982de6964c22807119ec733febd/logo%20-%20Gradient%20-%201.png).
- `assets/logos/realtime-robotics.svg`: [RT Robotics official website](https://rtrobotics.com/), [original monogram](https://rtrobotics.com/brand/rtr-monogram.svg), unchanged. This identifies the drone company with a Vietnam R&D center.
- `assets/logos/thoughtworks.png`: [Thoughtworks official brand page](https://www.thoughtworks.com/about-us/brand), [original 512px brand icon](https://www.thoughtworks.com/etc.clientlibs/thoughtworks/clientlibs/clientlib-site/resources/images/android-chrome-512x512.png), unchanged.
- `assets/logos/visenze.png`: ViSenze, [company-uploaded logo on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ViSenze_logo_file.png), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), unchanged.
- `assets/logos/hcmus.png`: [University of Science official English website](https://en.hcmus.edu.vn/), [original logo](https://en.hcmus.edu.vn/wp-content/uploads/2023/08/Logo-TA.png), unchanged.
- `assets/logos/acm-icpc.png`: ACM ICPC logo from the [JetBrains article selected by the user](https://blog.jetbrains.com/blog/2017/05/23/jetbrains-to-support-the-acm-icpc/), [original image](https://blog.jetbrains.com/wp-content/uploads/2017/05/icpc_logo.png). The source file is unchanged; CSS trims the empty outer margin for display.

- `assets/logos/scpc.png`: Samsung Collegiate Programming Cup logo, from [Samsung Research’s 2018 SCPC page](https://research.samsung.com/2018scpc), [original image](https://cdn.codeground.org/nsr/lsr/images/newsevent/scpc/m_scpc_logo.png), unchanged.

- `assets/logos/github.png`: GitHub's official black mark from its [logo assets](https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png), displayed unchanged for the profile link. See the [GitHub brand toolkit](https://brand.github.com/foundations/logo).
- `assets/logos/gmail.png`: Google's full-color Gmail icon from its [official branding asset server](https://www.gstatic.com/images/branding/product/2x/gmail_2020q4_48dp.png), displayed unchanged for the email link.

- `assets/logos/arxiv.svg`: original-color small logomark from [arXiv's official documentation repository](https://github.com/arXiv/arxiv-docs/blob/develop/source/assets/arxiv-logomark-small-ORIG-COLORS.svg), unchanged. See [arXiv's brand assets](https://info.arxiv.org/brand/logos.html).
- `assets/logos/rpd-ppo.svg`: the [paper project page's own favicon](https://humanoid-research.github.io/RPD-PPO/static/images/favicon.svg), unchanged.
- `assets/logos/bibtex.svg`: BibTeX wordmark by Grendelkhan, released into the public domain; [source and rights statement](https://commons.wikimedia.org/wiki/File:BibTeX_logo.svg), unchanged.

- `assets/logos/kitemetric.svg`: [KiteMetric’s official website](https://kitemetric.com/vi/index.html#how), [original logo mark](https://kitemetric.com/favicon_6916a7ec58.svg), unchanged. Research Student dates (Aug 2019 - Sep 2020) were supplied by the user.

- `assets/logos/tma-solutions.png`: [TMA Solutions’ official website](https://www.tmasolutions.com/), [original logo image](https://www.tmasolutions.com/TMA-logo.png), unchanged. CSS trims the empty blue outer margin for display. Software Engineer Intern dates (Aug 2018 - Apr 2019) were supplied by the user.
