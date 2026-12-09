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
      venue: "The Woods : An Orchard Retreat",
      symbol: "🪔"
    },
    {
      name: "Haldi",
      date: "12th February 2027",
      time: "11:00 AM Onwards",
      venue: "The Woods : An Orchard Retreat",
      symbol: "🌼"
    },
    {
      name: "Wedding",
      date: "12th February 2027",
      time: "8:00 PM Onwards",
      venue: "The Woods : An Orchard Retreat",
      symbol: "💍"
    },
    {
      name: "Reception",
      date: "14th February 2027",
      time: "7:00 PM Onwards",
      venue: "The Woods : An Orchard Retreat",
      symbol: "✨"
    }
  ]
};

/* ==================================
   AUTO-OPENING CURTAIN
================================== */

let curtainOpened = false;

function openInvitation() {
  if (curtainOpened) return;
  curtainOpened = true;

  const curtain = document.getElementById("curtain");
  curtain.classList.add("open");

  setTimeout(() => {
    curtain.style.display = "none";
  }, 2200);
}

// Automatically open the curtain 1.8 seconds after page load
window.addEventListener("DOMContentLoaded", () => {
  setTimeout(openInvitation, 1800);
});

/* ==================================
   MUSIC PLAYER
================================== */

function toggleMusic() {
  const music = document.getElementById("weddingMusic");
  const btn = document.getElementById("musicBtn");

  if (music.paused) {
    music.play()
      .then(() => {
        btn.textContent = "❚❚ Pause Music";
      })
      .catch(() => {
        btn.textContent = "♫ Music Unavailable";
      });
  } else {
    music.pause();
    btn.textContent = "♫ Play Music";
  }
}

/* ==================================
   DATE REVEAL
================================== */

function revealDate() {
  document.querySelector(".envelope").classList.add("open");

  const date = new Date(wedding.date);

  document.getElementById("revealedDate").textContent =
    date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  document.getElementById("revealedTime").textContent = "8:00 PM Onwards";
  document.getElementById("dateReveal").style.display = "block";
}

/* ==================================
   CONFETTI CELEBRATION
================================== */

function celebrate() {
  const container = document.getElementById("confetti");

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("span");

    piece.textContent = ["✦", "✧", "❀", "✨", "❋"][
      Math.floor(Math.random() * 5)
    ];

    piece.style.position = "fixed";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.top = "-20px";
    piece.style.zIndex = "2000";
    piece.style.pointerEvents = "none";
    piece.style.fontSize = (12 + Math.random() * 18) + "px";
    piece.style.color = ["#b18a45", "#601c2a", "#e9c989"][
      Math.floor(Math.random() * 3)
    ];

    container.appendChild(piece);

    const duration = 2000 + Math.random() * 2200;

    piece.animate([
      { transform: "translateY(0) rotate(0deg)", opacity: 1 },
      {
        transform: `translateY(110vh) rotate(${Math.random() * 720}deg)`,
        opacity: 0
      }
    ], {
      duration: duration,
      easing: "ease-in"
    });

    setTimeout(() => piece.remove(), duration);
  }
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

  const blob = new Blob([ics], {
    type: "text/calendar;charset=utf-8"
  });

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
   POPULATE EVENTS & TIMELINE
================================== */

const eventContainer = document.getElementById("eventCards");
const timelineContainer = document.getElementById("timeline");

wedding.events.forEach(event => {
  eventContainer.innerHTML += `
    <div class="event-card">
      <div class="event-symbol">${event.symbol}</div>
      <h3>${event.name}</h3>
      <p>${event.date}</p>
      <p>${event.time}</p>
      <p class="event-venue">${event.venue}</p>
    </div>
  `;

  timelineContainer.innerHTML += `
    <div class="timeline-item">
      <h3>${event.name}</h3>
      <p>${event.date} &bull; ${event.time}</p>
      <p>${event.venue}</p>
    </div>
  `;
});

/* ==================================
   VENUE DETAILS
================================== */

document.getElementById("venueName").textContent = wedding.venue;
document.getElementById("venueAddress").textContent = wedding.address;
document.getElementById("mapLink").href = wedding.map;

/* ==================================
   GALLERY FALLBACK HANDLER
================================== */

let missingGalleryCount = 0;

function handleGalleryError(imgElement) {
  imgElement.style.display = "none";
  missingGalleryCount++;
  if (missingGalleryCount >= 3) {
    document.getElementById("galleryGrid").style.display = "none";
  }
}

/* ==================================
   WISHES FORM
================================== */

document.getElementById("wishesForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const message = document.getElementById("guestMessage").value.trim();

  document.getElementById("formMessage").textContent =
    `Thank you, ${name}! Your warm wishes for Dr. Nimish & Dr. Swati have been received. ♡`;

  console.log("Guest:", name, "| Wishes:", message);
  this.reset();
});
