# Big Trip

<img src="docs/screenshot.jpg" width="100%" alt="Big Trip: travel events with dates, prices and extra options">

---

Big Trip is an HTML Academy training project for the browser: plan travel events, organise dates, and keep track of trip expenses. Kept in my portfolio as an example of my early web development work.

[![CI](https://github.com/murpiano/_big-trip/actions/workflows/check.yml/badge.svg)](https://github.com/murpiano/_big-trip/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-informational)](LICENSE)

[Demo](https://murpiano.github.io/_big-trip/)

[What you can do](#what-you-can-do)&emsp;[How it works](#how-it-works)&emsp;[Install](#install)&emsp;[Testing](#testing)&emsp;[Rough edges](#rough-edges)

## What you can do

- Plan flights, taxi rides, hotel stays and other travel events.
- See the route, dates and total cost, including selected extras.
- Filter events by future, present or past; sort by day, duration or price.
- Add, edit, delete and favourite events; keep demo changes in your browser.

## How it works

### Learning background

This is the second of three projects I built at HTML Academy in 2024, written from April to June on the course [JavaScript. Client application architecture](https://htmlacademy.ru/intensive/ecmascript). Mentor [Arthur Litovko](https://htmlacademy.ru/profile/id6927) reviewed the pull requests. HTML Academy supplied the markup, styles and base framework; I implemented the application logic and its integration.

The reviewed original is preserved in [htmlacademy-ecmascript/2483435-big-trip-23](https://github.com/htmlacademy-ecmascript/2483435-big-trip-23). This portfolio copy includes small maintenance fixes and an independent demo. The demo builds from this repository's current `master` branch. The MIT license covers my contributions; course-provided assets and framework retain their original attribution.

### Trip planner and storage

The TypeScript application follows the model–view–presenter pattern. Models hold events, destinations, offers, filters and sorting; views render markup; presenters connect user actions to data updates. Observable models notify presenters when the list or an individual event needs refreshing.

The default demo uses a sample trip and saves changes in browser storage, so visitors have independent trips. The original API service remains available as an optional mode and converts the server's snake_case fields to camelCase and back. Forms keep an editable copy of an event, use flatpickr for dates, validate price and destination, and disable actions while saving. Failed requests leave the form available for another attempt. Requests time out after 15 seconds instead of leaving the page waiting indefinitely.

Append `?source=api` to the page URL to use the original HTML Academy server at `https://23.objects.htmlacademy.pro/big-trip`. This optional mode shares the original course trip with other users and requires the academy server to be available.

## Install

### For users

[Demo](https://murpiano.github.io/_big-trip/)

Open the demo to explore a sample trip. The interface is in English. No account or installation is required. Choose **New event**, select a destination and dates, enter a price, and press **Save**. Use **Cancel** or Escape to discard a new event.

Enable site storage to save changes. Changes stay in this browser and survive a reload; they are not sent to a server or shared with other visitors. Clearing this site's browser data restores the sample trip. If browser storage is blocked or full, saving fails and the form stays open.

### For developers

The original toolchain specifies Node.js 20 and npm. The production build has also been checked locally with Node.js 24.

```bash
git clone https://github.com/murpiano/_big-trip.git
cd _big-trip
npm ci
npm start
```

The development server opens the app in a browser. To build:

```bash
npm run build
```

The production output is `build/`.

## Testing

```bash
npm run lint
npx tsc --noEmit
npm run build
```

GitHub Actions runs these checks on pull requests and pushes to `master`, then publishes successful `master` builds to GitHub Pages. Browser checks cover filters, sorting, form validation, creation, editing, deletion, favourites, persistence and save failure recovery. There is no committed automated test suite; `npm test` remains the original placeholder and exits with an error.

## Rough edges

- This is a training interface, not a production travel service. Demo changes are stored only in the current browser; there is no account, cross-device sync or backup.
- The optional academy API did not respond during the latest check. Its [original course demonstration](https://htmlacademy-ecmascript.github.io/2483435-big-trip-23/19/) is an older build; do not enter private travel plans in the shared API mode.
- Event and offer sorting are not implemented; those controls are disabled.
- The original fixed-width layout is intended for desktop browsers; it is not optimized for phones.

---

<a href="https://github.com/murpiano"><img src="resources/murpiano-signature.gif" alt="Authored by murpiano" height="95"></a>
