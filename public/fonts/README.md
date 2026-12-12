# Fonts

`npm run fonts` generates the Noto Serif SC and Newsreader subsets used by the site.

- Noto Serif SC, weight 700. Copyright The Noto Project Authors. [SIL Open Font License 1.1](./OFL.txt).
- Newsreader, weights 400 and 500. Copyright The Newsreader Project Authors (https://github.com/productiontype/newsreader). [SIL Open Font License 1.1](./OFL.txt).

- Fusion Pixel 12px Proportional SC. Copyright (c) 2022, TakWolf (https://takwolf.com). [SIL Open Font License 1.1](./fusion-pixel-OFL.txt).

Run `uv run scripts/subset-home-fonts.py` after building the site to generate the homepage subsets. The `classic-*.woff2` files use the local Noto Serif SC and Newsreader files. The pixel homepage embeds `valley.woff2`, derived from Fusion Pixel and renamed Valley. The original licenses apply to these subsets.
