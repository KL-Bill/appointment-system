# MedCare General Hospital — Demo Website

A complete frontend-only hospital appointment demo website built with vanilla HTML, CSS, and JavaScript. No frameworks, no backend, no build tools required.

## Features

- **Appointment booking** — full form with validation, generates a unique reference number
- **Status checker** — look up any appointment by reference number
- **Admin dashboard** — view stats, confirm/cancel/delete appointments
- **Sample data loader** — pre-populate with demo appointments for testing
- **Responsive** — works on desktop, tablet, and mobile
- **localStorage** — all data persists in the browser (no server needed)

## File Structure

```
appointment-system/
├── index.html   — all page sections and markup
├── style.css    — all styles (no frameworks)
├── script.js    — all JavaScript logic
└── README.md    — this file
```

## Run Locally

1. Clone or download this folder.
2. Open `index.html` directly in any modern browser — no server needed.

   On most systems you can double-click `index.html`, or drag it into a browser window.

   If you prefer a local server (avoids any file:// quirks):
   ```
   # Python 3
   python -m http.server 8080
   # then open http://localhost:8080
   ```

## Host on GitHub Pages

1. Push the folder contents to a GitHub repository (the files must be at the repo root or in a `docs/` folder).
2. Go to **Settings → Pages**.
3. Under **Source**, select your branch (e.g. `main`) and folder (`/ (root)` or `/docs`).
4. Click **Save**. GitHub will give you a URL like `https://yourusername.github.io/your-repo/`.

The site works as-is on GitHub Pages because it is 100% static — no server-side code.

## Demo Data Notes

- All appointments are stored in **browser localStorage** under the key `medcare_appointments`.
- Data is private to the browser and device — nothing is sent anywhere.
- Use **Load Sample Data** in the Admin section to populate test appointments.
- Use **Clear All Data** to reset.
- Refreshing or navigating away does **not** delete saved appointments.
