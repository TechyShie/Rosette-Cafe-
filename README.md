# Rosette Café

A website for a fictional café, built as a portfolio project.

> **Demo only.** No real orders, payments or table bookings are made. Please don't enter real card or personal details.

## Features

- **Intro screen:** a coffee-pouring video that settles into the homepage hero. It plays once per browser tab and can be skipped.
- **Homepage:** hero, menu highlights, Our Story preview, experience gallery, testimonials and location map.
- **Menu:** a page-flip menu book with item previews.
- **Cart and checkout:** add items, check out (payment is a placeholder) and get a receipt with the total.
- **Table booking:** a short popup for date, time, guests and contact details.
- **Our Story:** the café's story, values and a founder's letter.

## Built with

React, TypeScript, Vite, React Router and plain CSS.

## Run it locally

You need Node.js and npm.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal. To create a production build:

```bash
npm run build
```

## Project structure

```
public/            images, logo, icons and the intro video
src/
  components/      reusable sections, each with its own CSS
  context/         cart and reservation state
  data/            menu content
  pages/           Home, Menu and Our Story
  App.tsx          routes and shared popups
```

## Replaying the intro

Run this in the browser console, then refresh the homepage:

```js
sessionStorage.removeItem('rosette-intro-seen')
```

If you change the hero image or the intro video, update the `END_FRAME` numbers in `LoadingScreen.tsx` so the two still line up.

## Security notes

This is a front-end demo with no server. Before using it for a real business:

- Check prices, orders and booking availability on a server.
- Take payments through a payment provider, and keep its secret keys on the server.
- Protect forms against spam.
- Tell visitors how their personal details are used, and follow local data protection law.