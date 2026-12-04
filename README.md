# Aurio Companion

A lightweight, mobile-first TypeScript PWA shell simulating a hearing aid companion app.

## What's included

- **Mobile phone viewport** centered on desktop browsers (full-screen on mobile)
- **3 tabs**:
  - **Sound** — switch listening programs, adjust volume (combined or split Left/Right), mute/unmute, toggle Speech Focus
  - **Hearing aids** — Left/Right connection & battery status plus static placeholder menu rows
  - **More** — static placeholder links and app info
- **PWA ready** — `manifest.webmanifest`, service worker (`public/sw.js`), standalone display mode

## Getting started

Run the app (installs dependencies if needed and starts the dev server):

```bash
./deploy
```

Build for production:

```bash
npm run build
npm run preview
```
