# Big Trip

<img src="docs/screenshot.jpg" width="100%" alt="Big Trip: travel events with dates, prices and extra options">

---

Big Trip is a browser trip planner for organising travel events, dates and expenses in one place. This is a learning project built at HTML Academy in 2024 and kept here as part of my portfolio.

[![CI](https://github.com/murpiano/_big-trip/actions/workflows/check.yml/badge.svg)](https://github.com/murpiano/_big-trip/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-informational)](LICENSE)

[Features](#what-you-can-do)&emsp;[How it works](#how-it-works)&emsp;[Install](#install)&emsp;[Testing](#testing)&emsp;[Limitations](#rough-edges)

## What you can do

Plan flights, taxi rides, hotel stays and other travel events. See the route, dates and total cost, including selected extras. Filter events by future, present or past; sort by day, duration or price; add, edit, delete and favourite events.

This was the second of three projects I built at HTML Academy, from April to June 2024, on the course [JavaScript. Client application architecture](https://htmlacademy.ru/intensive/ecmascript). Mentor [Arthur Litovko](https://htmlacademy.ru/profile/id6927) reviewed the pull requests. The markup, styles and base framework were supplied with the assignment; my work covers the application logic and its integration. The [reviewed original](https://github.com/htmlacademy-ecmascript/2483435-big-trip-23) preserves the course submission; this copy includes subsequent maintenance fixes.

## How it works

The TypeScript application follows the model–view–presenter pattern. Models hold events, destinations, offers, filters and sorting; views render markup; presenters connect user actions to data updates. Observable models notify presenters when the list or an individual event needs refreshing.

The API service converts the server's snake_case fields to camelCase and back. Forms keep an editable copy of an event, use flatpickr for dates, validate price and destination, and disable actions while saving. Failed requests leave the form available for another attempt. Requests time out after 15 seconds instead of leaving the page waiting indefinitely.

## Install

### For users

Use the local setup below. The [original academy demonstration](https://htmlacademy-ecmascript.github.io/2483435-big-trip-23/19/) is an older course build; its data server did not respond during the latest check, so it is not presented as a working demo.

When the server is available, choose **New event**, select a destination and dates, enter a price, and press **Save**. Use **Cancel** or Escape to discard a new event.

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

A modern browser and network access to the HTML Academy API at `https://23.objects.htmlacademy.pro/big-trip` are required to load and save trip data.

## Testing

```bash
npm run lint
npx tsc --noEmit
npm run build
```

GitHub Actions runs these checks on pull requests and pushes to `master`. Browser checks cover sorting, form validation, saving and cancellation using isolated API fixtures. There is no committed automated test suite; `npm test` remains the original placeholder and exits with an error.

## Rough edges

- The app depends on an external academy server. If it is unavailable, the page displays a loading error; there is no offline mode.
- The original shared API configuration means users of this copy read and modify the same trip. Do not enter private travel plans.
- Event and offer sorting are not implemented; those controls are disabled.
- The supplied layout is intended for wide screens and is not optimised for phones.
- The MIT license covers the author's contributions. Course-provided assets and framework retain their original attribution; this repository does not claim authorship of them.

---

<a href="https://github.com/murpiano"><img src="resources/murpiano-signature.gif" alt="Authored by murpiano" height="95"></a>
