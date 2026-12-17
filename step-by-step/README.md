# Leer de klok — stap voor stap (Brussel)

The step-by-step learning version of the clock app for Jo Guhan, in Dutch.

Open `step-by-step/index.html` in any browser (Chrome, Safari, or Edge), or use
GitHub Pages and visit `https://hanuallfamily-arch.github.io/clock-app/step-by-step/`.

## Tabs

* **⏰ Klok** — the original live Brussels clock: analog + digital, spoken time
  ("Luister"), Dutch date and weekly activity strip.
* **🎓 Oefenen** — new step-by-step practice mode with 5 levels:

| Level | Name | Practice |
| ----- | ---- | -------- |
| 1 | ⏰ Hele uren | whole hours only (small blue hand) |
| 2 | ½ Half uur | "half 4" style half hours (Belgian usage) |
| 3 | ¼ Kwartieren | kwart over / kwart voor |
| 4 | 5️⃣ Per 5 minuten | counting by fives on the orange hand |
| 5 | 🏆 Alles gemixt | all times mixed |

## How the practice mode works

* The clock shows a random time; the child taps one of 3 big answer buttons.
* Correct answer: confetti + spoken praise in Dutch.
* Wrong answer: the correct one is highlighted and a spoken clue is given.
* **💡 Hint** speaks a teaching explanation of how to read the hands.
* 10/10 correct earns a ⭐ per level (max 3 stars); progress is saved in the
  browser via localStorage.

One file, no setup. Everything (styles + script) lives in `index.html`.
