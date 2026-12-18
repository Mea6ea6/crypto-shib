<div align="center">
  <img src="img/favicon.svg" width="88" alt="Retro Shiba Inu icon">

# Retro Shiba Inu
**Presale landing page layout for a "Retro Shiba" coin.**

[![Live demo](https://img.shields.io/badge/Live%20demo-open-111827?style=for-the-badge)](https://mea6ea6.github.io/crypto-shib/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)

<img src="docs/screenshots/home-desktop.png" width="720" alt="Retro Shiba Inu home page, desktop">
</div>

## About

A static layout mockup of a Shiba-themed coin presale page ("Retro Shiba Inu"), made as practice in the Yandex Practicum web development course. A sibling of crypto-doge with the same section structure; prices and percentages are placeholders.

Educational layout mockup; not affiliated with the brand; names/logos belong to their owners.

## Screenshots

<p>
  <img src="docs/screenshots/home-desktop.png" width="560" alt="home-desktop">
  <img src="docs/screenshots/home-mobile.png" width="170" alt="home-mobile">
</p>

## Features

- Hero with the coin price line and "Buy Retro Shiba" button, neon-triangle artwork
- Sections: Pricing, QR ("Presale in minutes"), Calculator, About us, FAQ (five questions), "Join us"
- Profit calculator: `js/main.js` multiplies the entered amount by 5 (500% profit) and refreshes every 500 ms
- Wallet-address fields that copy to the clipboard on click and show an alert (`js/copy.js`)
- Responsive layout: media queries at 1440, 1200, 1199, 991, 767, 575, 405 and 350 px (kept in `scss/_media.scss`)
- Local Gilroy font files in `fonts/`

## Tech stack

- HTML5, CSS3 / SCSS (Flexbox, Grid), BEM naming
- Vanilla JavaScript
- Git

## Project structure

```text
css/    compiled styles (style.css)
scss/   SCSS sources (style.scss, _media.scss)
fonts/  local fonts
img/    logos, artwork, social icons, favicon.svg
js/     main.js (calculator), copy.js (copy address)
index.html
```

## Getting started

No build step. Open `index.html` in a browser, or serve the folder locally:

```bash
git clone https://github.com/Mea6ea6/crypto-shib.git
cd crypto-shib
npx serve .
```

Live demo: https://mea6ea6.github.io/crypto-shib/

## Related projects

Other pages from the same crypto landing-page practice series:

- [crypto-doge](https://github.com/Mea6ea6/crypto-doge)
- [crypto-terium](https://github.com/Mea6ea6/crypto-terium)
- [crypto-solscan-1](https://github.com/Mea6ea6/crypto-solscan-1)
- [crypto-solscan-2](https://github.com/Mea6ea6/crypto-solscan-2)
- [crypto-simple-swap](https://github.com/Mea6ea6/crypto-simple-swap)
- [crypto-serum](https://github.com/Mea6ea6/crypto-serum)
- [crypto-phantom](https://github.com/Mea6ea6/crypto-phantom)
- [crypto-magic-eden](https://github.com/Mea6ea6/crypto-magic-eden)
- [crypto-beastbot](https://github.com/Mea6ea6/crypto-beastbot)
- [crypto-aptos](https://github.com/Mea6ea6/crypto-aptos)

## Notes

- Educational layout mockup; not affiliated with the brand; names/logos belong to their owners.
- Made with the Yandex Practicum web development stack (HTML, CSS, JS, Git, Flexbox, Grid, BEM).
- The FAQ items are static text; there is no accordion script.
