# Explore Nepal — Travel Destinations Board

Submitted by: **Anish Lamichhane**

This web app is a community **travel board** showcasing must-visit destinations
across Nepal — from Himalayan treks and lakeside cities to sacred temples and
jungle safaris. Each destination is shown as a card with its region, a short
description, and a link to learn more.

Time spent: **2** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The app has a cohesive, unique theme** for events or resources relevant to a specific community (travel destinations in Nepal)
- [x] **Header/title describing the theme is displayed**
- [x] **At least 10 unique events or resources are displayed** in a responsive card format (12 destinations)
- [x] **There are at least 10 cards displayed** for 10 different destinations
- [x] **The cards are displayed in an organized format** (a responsive CSS grid)
- [x] **Each card includes some information** about the destination (region, name, description)

## Optional Features

The following **optional** features are implemented:

- [x] **Buttons or links to related resources are on each card** ("Learn more →" button that opens the destination's page in a new tab)
- [x] **The site is responsive** for both desktop and mobile formats (the grid auto-fills columns and wraps on narrow screens)

## Video Walkthrough

Here's a walkthrough of implemented features:

<img src='' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace the empty src above with your GIF link after recording. -->

GIF created with [Kap](https://getkap.co) / [ScreenToGif](https://www.screentogif.com).

## Notes

The app is built with **React + Vite**. The destination data lives in a single
array (`src/data/destinations.js`); `App.jsx` maps over it and passes each
item's fields as **props** to a reusable `DestinationCard` component
(`src/components/DestinationCard.jsx`). Each card has a gradient cover with an
emoji; to use a real photo instead, just add an `image` field (a URL) to a
destination and the card will display it automatically. Adding a new card is as
simple as adding an object to the data array.

## How to run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## License

    Copyright 2026 Anish Lamichhane

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
