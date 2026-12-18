# NØIR MOTORS

**BEYOND PERFORMANCE.** Power. Precision. Presence.

Live site: [infinitevexx.github.io/NOIR-Motors](https://infinitevexx.github.io/NOIR-Motors/) ·
Code: [github.com/infinitevexx/NOIR-Motors](https://github.com/infinitevexx/NOIR-Motors)

## Overview

NØIR MOTORS is a luxury automotive dealership concept built as a front-end
portfolio project. It combines a cinematic dark look, interactive 3D vehicle
viewing, exterior paint customisation and a responsive layout across three pages:
the collection, a vehicle configurator and a favourites list.

## Features

- Cinematic hero entrance animation.
- Exclusive inventory of six performance vehicles.
- Interactive 360° 3D vehicle viewer with automatic rotation and camera controls.
- Six exterior paint options with real-time 3D colour updates.
- 36 exterior concept images and interactive vehicle galleries.
- Configured price that updates with every choice.
- Favourites saved in `localStorage`, with animated removal.
- Scroll-triggered reveal animations and a responsive mobile menu.
- Contact and vehicle inquiry interfaces.
- Reduced-motion accessibility support.

## Vehicle collection

| Manufacturer | Model |
|---|---|
| BMW | M5 F10 |
| BMW | M4 F82 |
| Porsche | Panamera Turbo |
| Mercedes-Benz | C63 AMG Black Series |
| Audi | RS7 |
| Bugatti | Veyron Super Sport |

## Exterior configuration

Alpine White · Black Sapphire · Matte Black · Silver Metallic · Midnight Blue · Bordeaux Red

Each paint choice updates the 3D model, the exterior preview, the selected
gallery image and the configured price.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Google Model Viewer 4.0.0 (GLB / glTF models)
- Intersection Observer API
- Web Storage API (`localStorage`)
- PNG / WebP images
- Git and GitHub Pages

## Project structure

```
NOIR-Motors/
├── index.html        # collection
├── vehicle.html      # 3D viewer and configurator
├── favorites.html    # saved vehicles
├── style.css
├── script.js
├── cars.js           # vehicle data
├── vehicle.js
├── favorites.js
├── images/           # hero, vehicles, colours, galleries, scenes
└── models/           # GLB 3D models
```

## Getting started

1. Clone or download the repository.
2. Open the folder in Visual Studio Code.
3. Start `index.html` with Live Server.
4. Explore the collection and the vehicle configurator.

No build step or backend is needed. An internet connection is needed to load the
Model Viewer library.

## Disclaimer

NØIR MOTORS is a fictional dealership created for educational and portfolio
purposes. Prices, location and opening hours are illustrative, and the contact
and inquiry forms do not send messages. Exterior images are AI-generated concept
illustrations and may differ from the real vehicles. Vehicle names and trademarks
belong to their owners; the project is not affiliated with any manufacturer.

## 3D model credits

All 3D vehicle models come from Sketchfab and are licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

| Vehicle | Creator | Original model |
|---|---|---|
| BMW M5 F10 | DisneyCars | [Sketchfab](https://sketchfab.com/3d-models/2013-bmw-m5-f10-a15e3c976d08487c9464f11aa8c4671a) |
| BMW M4 F82 | fvrenbld | [Sketchfab](https://sketchfab.com/3d-models/bmw-m4-f82-d5ef4f7ef9de458fb2e0c8acf84d0231) |
| Porsche Panamera Turbo | Galaxy Car Showroom | [Sketchfab](https://sketchfab.com/3d-models/2010-porsche-panamera-turbo-bf9186606d40493fb72274ff40f4269d) |
| Mercedes-Benz C63 AMG Black Series | DisneyCars | [Sketchfab](https://sketchfab.com/3d-models/2012-mercedes-benz-c63-amg-black-series-w204-579aa14ef12e4f3da84367337ac876b2) |
| Audi RS7 | DrBanana | [Sketchfab](https://sketchfab.com/3d-models/audi-rs7-2014-384931e3cff9451db310bc74e45b99b6) |
| Bugatti Veyron Super Sport | Ddiaz Design | [Sketchfab](https://sketchfab.com/3d-models/2010-bugatti-veyron-164-super-sport-431-kmh-0bafa5fd4e754305b01e67510143fdc8) |

Changes: dynamic exterior paint colours and material adjustments for the
configurator. All original model credits belong to their creators.

## Author

Designed and developed by Nikoleta — 2026.
Part of the [V0ID STUDIO](https://v0id-studio.com/) portfolio.
