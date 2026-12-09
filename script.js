/* ==================================
   WEDDING DETAILS
================================== */

const wedding = {
  groom: "Dr. Nimish",
  bride: "Dr. Swati",

  // February 12, 2027 at 8:00 PM IST
  date: "2027-02-12T20:00:00+05:30",

  venue: "The Woods : An Orchard Retreat",
  address: "Haridwar–Rishikesh Road, Raiwala, Uttarakhand – 249205 (near Rajaji National Park)",
  map: "https://maps.app.goo.gl/UgpdPvxH3ApqKJJh9",

  events: [
    {
      name: "Mandap",
      date: "10th February 2027",
      time: "7:00 PM Onwards",
      venue: "At Our Home",
      symbol: "🪔"
    },
    {
      name: "Haldi",
      date: "12th February 2027",
      time: "11:00 AM Onwards",
      venue: "The Woods : An Orchard Retreat, Raiwala",
      symbol: "🌼"
    },
    {
      name: "Wedding",
      date: "12th February 2027",
      time: "8:00 PM Onwards",
      venue: "The Woods : An Orchard Retreat, Raiwala",
      symbol: "💍"
    },
    {
      name: "Reception",
      date: "14th February 2027",
      time: "7:00 PM Onwards",
      venue: "City Hearts, Bareilly",
      symbol: "✨"
    }
  ]
};

/* ==================================
   BACKGROUND MUSIC (NO BUTTON)
================================== */

let musicStarted = false;

function startMusic() {
  if (musicStarted) return;
  const music = document.getElementById("weddingMusic");
  if (!music) return;

  music.play()
    .then(() => {
      musicStarted = true;
    })
    .catch(() => {
      // Browser blocked autoplay until first user interaction; listeners below will trigger it
    });
}

window.addEventListener("DOMContentLoaded", startMusic);
["click", "touchstart", "scroll", "keydown"].forEach(evt => {
  window.addEventListener(evt, startMusic, { passive: true });
});

/* ==================================
   CURTAIN OPENING INTO TIED-BACK FRAME
================================== */

let curtainOpened = false;

function openInvitation() {
  startMusic();
  if (curtainOpened) return;
  curtainOpened = true;

  const curtainOverlay = document.getElementById("curtainOverlay");
  curtainOverlay.classList.add("opened");

  setTimeout(() => {
    document.body.classList.remove("locked");
  }, 1200);
}

// Automatically part curtains after 2.4 seconds if guest hasn't tapped yet
window.addEventListener("DOMContentLoaded", () => {
  setTimeout(openInvitation, 2400);
});

/* ==================================
   SEALED LETTER & DUAL PARTY POPPERS
================================== */

let letterOpened = false;

function revealDate() {
  startMusic();
  const stage = document.getElementById("letterStage");
  const hint = document.getElementById("sealHint");

  if (!letterOpened) {
    letterOpened = true;
    stage.classList.add("open");
    hint.textContent = "Save the Date revealed!";
    setTimeout(fireSidePartyPoppers, 450);
  } else {
    fireSidePartyPoppers();
  }
}

function fireSidePartyPoppers() {
  const container = document.getElementById("confetti");
  const symbols = ["✦", "✧", "❀", "✨", "❋", "🎉", "♡"];
  const colors = ["#c59b48", "#601c2a", "#4a0e2e", "#e9c989", "#d97724"];

  // Burst from both Left (0vw) and Right (100vw) edges
  ["left", "right"].forEach(side => {
    for (let i = 0; i < 45; i++) {
      const piece = document.createElement("span");
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.position = "fixed";
      piece.style.top = (45 + Math.random() * 25) + "vh";
      piece.style.left = side === "left" ? "-10px" : "100vw";
      piece.style.zIndex = "2000";
      piece.style.pointerEvents = "none";
      piece.style.fontSize = (14 + Math.random() * 18) + "px";
      piece.style.color = colors[Math.floor(Math.random() * colors.length)];

      container.appendChild(piece);

      const xTravel = side === "left"
        ? (15 + Math.random() * 55) + "vw"
        : -(15 + Math.random() * 55) + "vw";
      const yPeak = -(20 + Math.random() * 35) + "vh";
      const yDrop = (35 + Math.random() * 45) + "vh";
      const duration = 1800 + Math.random() * 1400;

      piece.animate([
        { transform: "translate(0, 0) scale(0.4) rotate(0deg)", opacity: 1 },
        { transform: `translate(${xTravel}, ${yPeak}) scale(1.1) rotate(${Math.random() * 360}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${xTravel}, ${yDrop}) scale(0.9) rotate(${Math.random() * 720}deg)`, opacity: 0 }
      ], {
        duration: duration,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)"
      });

      setTimeout(() => piece.remove(), duration);
    }
  });
}

/* ==================================
   COUNTDOWN TIMER
================================== */

function padZero(num) {
  return String(num).padStart(2, "0");
}

function updateCountdown() {
  const target = new Date(wedding.date).getTime();
  const now = Date.now();
  const difference = target - now;

  if (difference <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  document.getElementById("days").textContent = padZero(days);
  document.getElementById("hours").textContent = padZero(hours);
  document.getElementById("minutes").textContent = padZero(minutes);
  document.getElementById("seconds").textContent = padZero(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ==================================
   ADD TO CALENDAR (.ICS)
================================== */

function addToCalendar() {
  const start = new Date(wedding.date);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);

  function formatDate(date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Niati Wedding//EN",
    "BEGIN:VEVENT",
    "DTSTART:" + formatDate(start),
    "DTEND:" + formatDate(end),
    "SUMMARY:Wedding of Dr. Nimish & Dr. Swati (#Niati)",
    "LOCATION:" + wedding.venue + ", " + wedding.address,
    "DESCRIPTION:Join us to celebrate the wedding of Dr. Nimish & Dr. Swati. Map: " + wedding.map,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "Niati-Wedding.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

/* ==================================
   POPULATE EVENTS TIMELINE & VENUE
================================== */

const timelineContainer = document.getElementById("timeline");

wedding.events.forEach(event => {
  timelineContainer.innerHTML += `
    <div class="timeline-item">
      <div class="timeline-header">
        <span class="timeline-symbol">${event.symbol}</span>
        <h3>${event.name}</h3>
      </div>
      <p class="timeline-datetime">${event.date} &bull; ${event.time}</p>
      <p class="timeline-venue">${event.venue}</p>
    </div>
  `;
});

document.getElementById("venueName").textContent = wedding.venue;
document.getElementById("venueAddress").textContent = wedding.address;
document.getElementById("mapLink").href = wedding.map;

/* ==================================
   LEAVE A MESSAGE FOR THE COUPLE
================================== */

document.getElementById("wishesForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const message = document.getElementById("guestMessage").value.trim();

  document.getElementById("formMessage").textContent =
    `Thank you, ${name}! Your message for Dr. Nimish & Dr. Swati has been received. ♡`;

  console.log("Guest:", name, "| Message:", message);
  this.reset();
});
