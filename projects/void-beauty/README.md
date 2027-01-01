# VOID BEAUTY — AI Salon Assistant

Live site: [salon-worker.v0idstudio.workers.dev](https://salon-worker.v0idstudio.workers.dev/) ·
Code: [github.com/infinitevexx/void-beauty](https://github.com/infinitevexx/void-beauty)

## Overview

VOID BEAUTY is a salon website with an AI assistant that answers questions about
services, prices and opening hours, and reads booking requests written in plain
words. The design is dark and cinematic: one black and white photo, a light that
reveals it, wide rounded type and soft shapes. The whole interface is available
in English and Lithuanian.

## Sections

- **Home** — full-screen photo with the AI question field and example questions.
- **Our services** — eight services with prices. Choosing one adds it to the booking.
- **Opening hours** — the full week, Monday to Sunday.
- **Book a visit** — booking request form.
- **Footer** — link to the assistant, menu, contact and a large glowing wordmark.
- **Chat** — AI assistant, opened from the question field or the "Ask us" button.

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
- **Light that follows the mouse** — it moves across the hero photo and the large
  wordmark in the footer.
- Opening animations for the page, services, hours, booking and chat.
- Services, prices and opening hours come from one data file, shared by the page
  and the assistant.
- Message limits per visitor, to protect the AI from overuse.
- Responsive layout for desktop, tablet and phone.
- Keyboard access and reduced-motion support.
- Hero photo in AVIF and WebP, in three sizes, so each screen loads only what it needs.
- Self-hosted fonts, with no requests to Google Fonts.

## Technologies

- HTML5
- CSS3 (Grid, Flexbox, `clamp()`, `clip-path`, masks, blend modes, container query units)
- Vanilla JavaScript (Fetch API, Intersection Observer, View Transitions, Web Storage API)
- Cloudflare Workers
- Claude API (Anthropic)

## Disclaimer

VOID BEAUTY was created for portfolio purposes. The contact details are
placeholders, and the form checks a booking request but does not book an
appointment.

## Credits

- Hero photo: [Alexander Krivitskiy](https://unsplash.com/photos/a-black-and-white-photo-of-a-womans-face-gF78ebcwb6E)
  on Unsplash, [Unsplash License](https://unsplash.com/license).
- Fonts: [Unbounded](https://fonts.google.com/specimen/Unbounded) and
  [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans), SIL Open Font License 1.1.

## Author

Designed and developed by Nikoleta — 2026.
Part of the [V0ID STUDIO](https://v0id-studio.com/) portfolio.
