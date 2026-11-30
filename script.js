
/* ==================================
   WEDDING DETAILS - EDIT THESE LATER
================================== */

const wedding = {
  groom: "Dr. Nimish",
  bride: "Dr. Swati",

  // Change this to the actual wedding date and time
  date: "2027-01-15T18:00:00",

  venue: "Wedding Venue Name",
  address: "Wedding venue address",
  map: "https://maps.google.com",

  events: [
    {
      name: "Haldi",
      date: "Date to be announced",
      time: "Time to be announced",
      venue: "Venue to be announced",
      symbol: "🌼"
    },
    {
      name: "Mehendi",
      date: "Date to be announced",
      time: "Time to be announced",
      venue: "Venue to be announced",
      symbol: "🌿"
    },
    {
      name: "Sangeet",
      date: "Date to be announced",
      time: "Time to be announced",
      venue: "Venue to be announced",
      symbol: "🎶"
    },
    {
      name: "Wedding",
      date: "Date to be announced",
      time: "Time to be announced",
      venue: "Venue to be announced",
      symbol: "💍"
    },
    {
      name: "Reception",
      date: "Date to be announced",
      time: "Time to be announced",
      venue: "Venue to be announced",
      symbol: "✨"
    }
  ]
};


/* ==================================
   CURTAIN OPENING
================================== */

function openInvitation() {
  document.getElementById("curtain").classList.add("open");

  setTimeout(() => {
    document.getElementById("curtain").style.display = "none";
    document.getElementById("website").style.display = "block";
    window.scrollTo(0, 0);
  }, 2100);
}


/* ==================================
   MUSIC
================================== */

function toggleMusic() {
  const music = document.getElementById("weddingMusic");

  if (music.paused) {
    music.play();
  } else {
    music.pause();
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

  document.getElementById("dateReveal").style.display = "block";
}


/* ==================================
   CONFETTI CELEBRATION
================================== */

function celebrate() {
  const container = document.getElementById("confetti");

  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("span");

    piece.textContent = ["✦", "✧", "❀", "✨", "❋"][
      Math.floor(Math.random() * 5)
    ];

    piece.style.position = "fixed";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.top = "-20px";
    piece.style.zIndex = "2000";
    piece.style.pointerEvents = "none";
    piece.style.fontSize = (12 + Math.random() * 20) + "px";
    piece.style.color = ["#b18a45", "#601c2a", "#e9c989"][
      Math.floor(Math.random() * 3)
    ];

    container.appendChild(piece);

    const duration = 2000 + Math.random() * 2500;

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

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* ==================================
   ADD TO CALENDAR
================================== */

function addToCalendar() {
  const start = new Date(wedding.date);

  // Default event duration: 4 hours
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
    "SUMMARY:Wedding of Dr. Nimish and Dr. Swati",
    "LOCATION:" + wedding.venue + ", " + wedding.address,
    "DESCRIPTION:Join us to celebrate #Niati",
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
  link.click();

  URL.revokeObjectURL(url);
}


/* ==================================
   WEDDING EVENTS
================================== */

const eventContainer = document.getElementById("eventCards");
const timelineContainer = document.getElementById("timeline");

wedding.events.forEach((event, index) => {

  eventContainer.innerHTML += `
    <div class="event-card">
      <div style="font-size:35px">${event.symbol}</div>
      <h3>${event.name}</h3>
      <p>${event.date}</p>
      <p>${event.time}</p>
      <p>${event.venue}</p>
    </div>
  `;

  timelineContainer.innerHTML += `
    <div class="timeline-item">
      <h3>${event.name}</h3>
      <p>${event.date} | ${event.time}</p>
      <p>${event.venue}</p>
    </div>
  `;
});


/* ==================================
   VENUE DETAILS
================================== */

document.getElementById("venueAddress").textContent =
  wedding.address;

document.getElementById("mapLink").href = wedding.map;


/* ==================================
   WISHES FORM
================================== */

document.getElementById("wishesForm").addEventListener(
  "submit",
  function(event) {
    event.preventDefault();

    const name = document.getElementById("guestName").value;
    const message = document.getElementById("guestMessage").value;

    document.getElementById("formMessage").textContent =
      `Thank you, ${name}! Your wishes are beautiful. ♡`;

    console.log("Guest:", name);
    console.log("Wishes:", message);

    this.reset();
  }
);
