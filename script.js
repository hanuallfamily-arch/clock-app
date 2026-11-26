const TIMEZONE = "Europe/Brussels";

const hourHand = document.getElementById("hour-hand");
const minuteHand = document.getElementById("minute-hand");
const secondHand = document.getElementById("second-hand");
const digitalHours = document.getElementById("digital-hours");
const digitalMinutes = document.getElementById("digital-minutes");
const dateEl = document.getElementById("date");
const numbersEl = document.getElementById("numbers");
const minuteMarksEl = document.getElementById("minute-marks");

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIMEZONE,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIMEZONE,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function buildClockFace() {
  for (let n = 1; n <= 12; n++) {
    const angle = (n * 30 - 90) * (Math.PI / 180);
    const x = 50 + 40 * Math.cos(angle);
    const y = 50 + 40 * Math.sin(angle);
    const el = document.createElement("span");
    el.className = "number";
    el.textContent = n;
    el.style.left = `${x}%`;
    el.style.top = `${y}%`;
    numbersEl.appendChild(el);
  }

  for (let m = 0; m < 60; m++) {
    const mark = document.createElement("span");
    mark.className = m % 5 === 0 ? "minute-mark mark-5" : "minute-mark";
    mark.style.transform = `rotate(${m * 6}deg)`;
    minuteMarksEl.appendChild(mark);
  }
}

function getBrusselsParts(now) {
  const parts = timeFormatter.formatToParts(now).reduce((acc, p) => {
    acc[p.type] = p.value;
    return acc;
  }, {});
  return {
    hours: parseInt(parts.hour, 10) % 24,
    minutes: parseInt(parts.minute, 10),
    seconds: parseInt(parts.second, 10),
  };
}

function updateClock() {
  const now = new Date();
  const { hours, minutes, seconds } = getBrusselsParts(now);

  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  digitalHours.textContent = String(displayHour).padStart(2, "0");
  digitalMinutes.textContent = String(minutes).padStart(2, "0");

  dateEl.textContent = dateFormatter.format(now);

  const secDeg = seconds * 6;
  const minDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = (hours % 12) * 30 + minutes * 0.5;

  hourHand.style.transform = `rotate(${hourDeg}deg)`;
  minuteHand.style.transform = `rotate(${minDeg}deg)`;
  secondHand.style.transform = `rotate(${secDeg}deg)`;
}

buildClockFace();
updateClock();
setInterval(updateClock, 1000);
