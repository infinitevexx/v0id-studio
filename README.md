# V0ID STUDIO

**Independent digital studio — web design and front-end development.**

Live site: **[v0id-studio.com](https://v0id-studio.com/)**

V0ID STUDIO is the one-page portfolio of Nikoleta, a front-end developer based in
Vilnius and available worldwide. It presents six independent projects, an about
section, the services on offer and a contact form.

## Sections

1. **Hero** — large wordmark, short intro, portrait with a "Book now" button that leads to the contact form.
2. **Portfolio** — six project cards. Each whole card opens the live project in a new tab.
3. **About** — short introduction.
4. **Services** — Web Design, Front-End Development, Landing Pages, Responsive Websites and AI Assistant Integration.
5. **Process** — how a project works, in four steps.
6. **Common questions** — five questions that open and close.
7. **Contact** — form for name, email, project type, budget and message.

## Features

- Responsive layout for desktop, tablet and phone, with a mobile menu.
- Reveal animations on scroll, with full support for reduced-motion settings.
- Contact form sent through [Formspree](https://formspree.io/), with a hidden spam trap.
- Fast project images: each screenshot comes in 800px, 1600px and full size (WebP),
  and the browser downloads only the size it needs (`srcset`).
- Self-hosted fonts and inline SVG icons — no requests to Google Fonts or icon CDNs.
- Open Graph image and canonical URL for clean link previews.
- Footer year updates automatically.

## Technologies

- HTML5
- CSS3 (Flexbox, Grid, `clamp()`, `aspect-ratio`, `:has()`)
- Vanilla JavaScript (Intersection Observer)
- Formspree (contact form)
- GitHub Pages with a custom domain

## Project structure

```
V0ID Studio/
├── index.html
├── style.css
├── script.js
├── CNAME              # custom domain for GitHub Pages
├── README.md
├── fonts/             # Space Grotesk and Space Mono (WOFF2) + licences
├── images/            # hero, project screenshots (800 / 1600 / full), og-image
└── projects/          # a README for each portfolio project
```

## Portfolio projects

| # | Project | Type | Live | README |
|---|---|---|---|---|
| 01 | PROJECT V0ID | Concept website | [Visit](https://infinitevexx.github.io/project-v0id/) | [Read](projects/project-v0id/README.md) |
| 02 | ÉLORA | Specialty coffee café | [Visit](https://infinitevexx.github.io/elora-cafe/) | [Read](projects/elora-cafe/README.md) |
| 03 | VALOIR | Fashion concept store | [Visit](https://infinitevexx.github.io/valoir-store/) | [Read](projects/valoir-store/README.md) |
| 04 | NØIR MOTORS | Interactive automotive website | [Visit](https://infinitevexx.github.io/NOIR-Motors/) | [Read](projects/noir-motors/README.md) |
| 05 | YŪGEN | Aesthetic clinic | [Visit](https://infinitevexx.github.io/yugen-clinic/) | [Read](projects/yugen-clinic/README.md) |
| 06 | VOID BEAUTY | Salon website with AI assistant (EN / LT) | [Visit](https://salon-worker.v0idstudio.workers.dev/) | [Read](projects/void-beauty/README.md) |

## Getting started

1. Clone or download the repository.
2. Open the folder in Visual Studio Code.
3. Start `index.html` with Live Server.

No build step or backend is needed. The contact form only sends messages from the
live site (Formspree).

## Deployment

The site is published with GitHub Pages from the `main` branch. The `CNAME` file
points it at `v0id-studio.com`. Every push to `main` updates the live site within
a minute or two.

## Credits

- Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and
  [Space Mono](https://fonts.google.com/specimen/Space+Mono), SIL Open Font License 1.1
  (see `fonts/OFL-*.txt`).
- Footer icons: [Font Awesome Free](https://fontawesome.com/) 6.7.2, CC BY 4.0.

## Author

Designed and developed by Nikoleta — [GitHub](https://github.com/infinitevexx).

© 2026 V0ID STUDIO
