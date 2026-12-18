# VALOIR

**Beyond the Ordinary.**

Live site: [infinitevexx.github.io/valoir-store](https://infinitevexx.github.io/valoir-store/) ·
Code: [github.com/infinitevexx/valoir-store](https://github.com/infinitevexx/valoir-store)

## Overview

VALOIR is a fashion concept store based in Milan, presenting its Autumn Winter
2026 collection. The website focuses on timeless design and uncompromising
quality, with an editorial look and a working shopping bag.

## Sections

- **Hero** — Autumn Winter 2026 campaign with an "Explore Collection" button.
- **The Collections** — Women and Men collection cards.
- **New Arrivals** — eight products with search and category filters.
- **Footer** — navigation and contact.
- **Shopping bag** — slide-in cart panel.

## Features

- **Product filters** — All, Women and Men.
- **Live search** — the Search button opens a search field; results update as you
  type and work together with the active filter, with a "No products found" message.
- **Shopping bag** — add products, remove them, see the running total.
  The bag is saved in `localStorage`, so it survives a page reload.
- Cart counter in the navigation.
- Women / Men links jump to New Arrivals with the matching filter applied.
- Responsive layout with an accessible mobile menu (`aria-expanded`).
- Scroll-triggered reveal animations (Intersection Observer).

## Products

| Women | Price | Men | Price |
|---|---|---|---|
| Leather Jacket | €189 | Wool Peacoat | €249 |
| Tailored Vest | €89 | Cashmere Sweater | €119 |
| Leather Trousers | €129 | Vintage Denim | €99 |
| Leather Handbag | €149 | Suede Sneakers | €139 |

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Web Storage API (`localStorage`)
- Intersection Observer API
- Git and GitHub Pages

## Project structure

```
valoir-store/
├── index.html
├── style.css
├── script.js
└── images/        # hero, collections and product photos
```

## Getting started

1. Clone or download the repository.
2. Open the folder in Visual Studio Code.
3. Start `index.html` with Live Server.

No build step or backend is needed.

## Disclaimer

VALOIR is a fictional brand created for portfolio purposes. Products and prices
are illustrative, and checkout is a demonstration: no order is placed and no
payment is taken.

## Author

Designed and developed by Nikoleta — 2026.
Part of the [V0ID STUDIO](https://v0id-studio.com/) portfolio.
