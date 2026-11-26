# Learn to Tell Time — Brussels Clock

A simple, kid-friendly web app for teaching a child how to read a clock.

## Features

- Real-time clock showing **Brussels time** (`Europe/Brussels`) every time it opens, regardless of device timezone
- **Analog clock** with big, clearly visible numbers 1–12 and minute tick marks
- **Broad hour and minute hands in two distinct colors** (blue = hours, orange = minutes), with labels on the hands
- **Digital clock** color-coded to match the hands, so the child can connect the two
- Blinking colon and a smooth-moving second hand
- Fully responsive — works on phones, tablets, and desktops

## Run it

No build step or dependencies. Just open `index.html` in any browser, or serve it:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000.
