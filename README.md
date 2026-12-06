# Invoice Generator

A simple, free invoice generator that runs entirely in your browser. Fill in your details, add services and export a ready-to-send PDF invoice. No server, no sign-up, no data leaves your computer.

## Features

- Editable "From" and "Invoice To" details
- Any number of services with quantity, unit price and automatic totals
- Live invoice preview
- One-click PDF export (A4)

## Project structure

```
index.html                 Page markup
css/style.css              Styles
js/app.js                  Application logic (live preview, totals, PDF export)
lib/jspdf.umd.min.js       jsPDF 2.5.1 (MIT) – PDF creation
lib/html2canvas.min.js     html2canvas 1.4.1 (MIT) – renders the invoice to an image
```

## Run locally

1. Download or clone this repository.
2. Open `index.html` in your browser (double-click it).

That's it – no build step, no installation and no internet connection needed. The PDF libraries
([jsPDF](https://github.com/parallax/jsPDF) and [html2canvas](https://github.com/niklasvh/html2canvas))
are bundled in the `lib/` folder.

Optional: serve it with a local web server instead, e.g. `python -m http.server` and open http://localhost:8000.

## Customize

The fields are pre-filled with fictional "John Doe" sample data. Replace the values in the form, or change the
default `value="..."` attributes in `index.html` and the default `services` list at the top of `js/app.js`.

## Deploy

Upload the whole folder (keeping the `css/`, `js/` and `lib/` folders) to any static hosting, for example
GitHub Pages, Netlify or a regular web host. `index.html` must be in the root of the site.
