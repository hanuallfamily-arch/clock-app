# Leer de klok — Brussel

A simple, kid-friendly web app for teaching a child how to read a clock, in Dutch.

## Features

- Real-time clock showing **Brussels time** (`Europe/Brussels`) every time it opens, regardless of device timezone
- **Analog clock** with big, clearly visible numbers 1–12 and minute tick marks
- **Broad hour and minute hands in two distinct colors** (blue = hours, orange = minutes), with labels on the hands
- **Digital clock** color-coded to match the hands, so the child can connect the two
- **Big Play button ("Luister")** that speaks slowly in Dutch: *"Hallo Jo Guhan, het is nu X uur en Y minuten."*
- **Dutch week strip** with activity icons: 🤸 Gymnastiek (woensdag), 🥋 Taekwondo (vrijdag), 🏊 Zwemmen (zaterdag) — today is highlighted
- Date and day names in Dutch
- Fully responsive — works on phones, tablets, and desktops

## One file, no setup

Everything (styles + script) is inside `index.html`. Open it in any browser — double-clicking the file is enough. If you see the clock but the time shows `--:--`, JavaScript is blocked in that viewer; open the file in Chrome, Safari, or Edge instead.

The voice uses the browser's built-in speech synthesis and prefers an installed Dutch (`nl`) voice. On Android/iOS, Google/Tesseract-style Dutch text-to-speech is usually preinstalled; on desktop, add a Dutch voice in the OS settings if none is available.

## Host it online (optional)

To get a link that works on a phone or tablet, enable GitHub Pages:

**Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / `/ (root)` → Save**

The app then lives at `https://<your-username>.github.io/clock-app/`.
