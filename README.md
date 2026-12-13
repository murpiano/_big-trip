# Big Trip

<img src="docs/screenshot.jpg" width="100%" alt="Big Trip: travel events with dates, prices and extra options">

---

Big Trip is a browser trip planner for organising travel events, dates and expenses in one place. This is a learning project built at HTML Academy in 2024 and kept here as part of my portfolio.

[![CI](https://github.com/murpiano/_big-trip/actions/workflows/check.yml/badge.svg)](https://github.com/murpiano/_big-trip/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-informational)](LICENSE)

[Demo](https://murpiano.github.io/_big-trip/)

[Features](#what-you-can-do)&emsp;[How it works](#how-it-works)&emsp;[Install](#install)&emsp;[Testing](#testing)&emsp;[Limitations](#rough-edges)

## What you can do

Plan flights, taxi rides, hotel stays and other travel events. See the route, dates and total cost, including selected extras. Filter events by future, present or past; sort by day, duration or price; add, edit, delete and favourite events.

This was the second of three projects I built at HTML Academy, from April to June 2024, on the course [JavaScript. Client application architecture](https://htmlacademy.ru/intensive/ecmascript). Mentor [Arthur Litovko](https://htmlacademy.ru/profile/id6927) reviewed the pull requests. The markup, styles and base framework were supplied with the assignment; my work covers the application logic and its integration. The [reviewed original](https://github.com/htmlacademy-ecmascript/2483435-big-trip-23) preserves the course submission; this copy includes subsequent maintenance fixes.

## How it works

The TypeScript application follows the model–view–presenter pattern. Models hold events, destinations, offers, filters and sorting; views render markup; presenters connect user actions to data updates. Observable models notify presenters when the list or an individual event needs refreshing.

The default demo uses a sample trip and saves changes in browser storage, so visitors have independent trips. The original API service remains available as an optional mode and converts the server's snake_case fields to camelCase and back. Forms keep an editable copy of an event, use flatpickr for dates, validate price and destination, and disable actions while saving. Failed requests leave the form available for another attempt. Requests time out after 15 seconds instead of leaving the page waiting indefinitely.

## Install

### For users

[Demo](https://murpiano.github.io/_big-trip/)

Open the demo to explore a sample trip. Choose **New event**, select a destination and dates, enter a price, and press **Save**. Use **Cancel** or Escape to discard a new event.

Changes stay in this browser and survive a reload; they are not sent to a server or shared with other visitors. Clearing this site's browser data restores the sample trip. If browser storage is blocked or full, saving fails and the form stays open.

### For developers

The original toolchain specifies Node.js 20 and npm. The production build has also been checked locally with Node.js 24.

```bash
git clone https://github.com/murpiano/_big-trip.git
cd _big-trip
npm ci
npm start
```

The development server opens the app in a browser. Run `npm run build` to generate the production files in `build/`.

## Requirements

Use a modern browser with site storage enabled to save changes. The demo needs no academy server or account; an internet connection is needed to open the hosted site.

## Configuration

The default mode is the local demo. Append `?source=api` to the page URL to use the original HTML Academy server at `https://23.objects.htmlacademy.pro/big-trip`. This mode shares the original course trip with other users and requires the academy server to be available.

## Testing

```bash
npm run lint
npx tsc --noEmit
npm run build
```

GitHub Actions runs these checks on pull requests and pushes to `master`, then publishes successful `master` builds to GitHub Pages. Browser checks cover sorting, form validation, saving and cancellation using isolated API fixtures. There is no committed automated test suite; `npm test` remains the original placeholder and exits with an error.

## Rough edges

- Demo changes are stored only in the current browser; there is no account, cross-device sync or backup.
- The optional academy API did not respond during the latest check. Its [original course demonstration](https://htmlacademy-ecmascript.github.io/2483435-big-trip-23/19/) is an older build; do not enter private travel plans in the shared API mode.
- Event and offer sorting are not implemented; those controls are disabled.
- The supplied layout is intended for wide screens and is not optimised for phones.
- The MIT license covers the author's contributions. Course-provided assets and framework retain their original attribution; this repository does not claim authorship of them.

---

<a href="https://github.com/murpiano"><img src="resources/murpiano-signature.gif" alt="Authored by murpiano" height="95"></a>
