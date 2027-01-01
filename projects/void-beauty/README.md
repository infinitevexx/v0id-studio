# VOID BEAUTY — AI Salon Assistant

Live site: [salon-worker.v0idstudio.workers.dev](https://salon-worker.v0idstudio.workers.dev/)

## Overview

VOID BEAUTY is a salon website with an AI assistant that answers questions about
services, prices and opening hours, and reads booking requests written in plain
words. The design follows the V0ID STUDIO style: black and white, large type and
a diagonal cut between the hero and the page. The whole interface is available
in English and Lithuanian.

## Sections

- **Home** — large wordmark, black and white nail image and a "Book a visit" button.
- **Our services** — eight services with prices.
- **Opening hours** — the full week, Monday to Sunday.
- **Book a visit** — booking request form.
- **Chat** — AI assistant, opened with the "Ask us" button on any part of the page.

## Features

- **English / Lithuanian switch** — a sliding EN / LT switch changes the whole
  page: menu, services, days, booking, chat and error messages. Times change
  from 12-hour to 24-hour format.
- The chosen language is saved in `localStorage`. On a first visit, the site
  follows the browser language.
- **AI assistant** — answers from the salon's own information, in the language
  the visitor writes in.
- **Booking in plain words** — the visitor writes one message, and the AI picks
  out the name, services, day and time. The site then adds up the price.
- Services, prices and opening hours come from one data file, shared by the page
  and the assistant.
- Message limits per visitor, to protect the AI from overuse.
- Responsive layout for desktop, tablet and phone.
- Keyboard access and reduced-motion support.
- Self-hosted fonts, with no requests to Google Fonts.

## Technologies

- HTML5
- CSS3 (Grid, Flexbox, multi-column layout, `clamp()`, `clip-path`)
- Vanilla JavaScript (Fetch API, Web Storage API)
- Cloudflare Workers
- Claude API (Anthropic)

## Disclaimer

VOID BEAUTY was created for portfolio purposes. The contact details are
placeholders, and the form checks a booking request but does not book an
appointment.

## Credits

- Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and
  [Space Mono](https://fonts.google.com/specimen/Space+Mono), SIL Open Font License 1.1.

## Author

Designed and developed by Nikoleta — 2026.
Part of the [V0ID STUDIO](https://v0id-studio.com/) portfolio.
