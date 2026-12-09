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
   BACKGROUND MUSIC (AUTO-PLAYS ON INTERACTION)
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
      // Mobile browsers unlock audio on first tap/scroll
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

function openInvitation(e) {
  if (e) e.stopPropagation();
  startMusic();
  if (curtainOpened) return;
  curtainOpened = true;

  const curtainOverlay = document.getElementById("curtainOverlay");
  if (curtainOverlay) {
    curtainOverlay.classList.add("opened");
  }

  setTimeout(() => {
    document.body.classList.remove("locked");
  }, 1000);
}

window.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openCurtainBtn");
  if (openBtn) {
    openBtn.addEventListener("click", openInvitation);
    openBtn.addEventListener("touchend", openInvitation);
  }
  initScratchCoins();
});
/* ==================================
   WAX-SEALED ENVELOPE & 3 GOLD SCRATCH COINS
================================== */

let letterOpened = false;
let poppersFired = false;
const scratchedState = [false, false, false];

function openSealedLetter() {
  startMusic();
  if (letterOpened) return;
  letterOpened = true;

  document.getElementById("letterStage").classList.add("open");
  document.getElementById("sealHint").textContent =
    "Scratch or tap each gold circle below!";
}

function initScratchCoins() {
  const coinBoxes = document.querySelectorAll(".coin-box");

  coinBoxes.forEach((box, idx) => {
    const canvas = box.querySelector(".scratch-canvas");
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    // Paint metallic gold coin surface
    const grad = ctx.createRadialGradient(w * 0.3, h * 0.3, 6, w * 0.5, h * 0.5, w * 0.55);
    grad.addColorStop(0, "#f5d993");
    grad.addColorStop(0.55, "#c6973f");
    grad.addColorStop(1, "#8c621c");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2);
    ctx.fill();

    // Subtle inner gold ring
    ctx.strokeStyle = "rgba(255, 250, 240, 0.65)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 2 - 5, 0, Math.PI * 2);
    ctx.stroke();

    let isDrawing = false;

    function scratchAt(clientX, clientY) {
      if (!letterOpened) {
        openSealedLetter();
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * w;
      const y = ((clientY - rect.top) / rect.height) * h;

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();

      checkScratchCompletion(canvas, box, idx);
    }

    // Touch events for mobile scratching
    canvas.addEventListener("touchstart", e => {
      e.stopPropagation();
      isDrawing = true;
      const touch = e.touches[0];
      scratchAt(touch.clientX, touch.clientY);
    }, { passive: true });

    canvas.addEventListener("touchmove", e => {
      e.stopPropagation();
      if (!isDrawing) return;
      const touch = e.touches[0];
      scratchAt(touch.clientX, touch.clientY);
    }, { passive: true });

    canvas.addEventListener("touchend", () => {
      isDrawing = false;
    });

    // Mouse events for desktop scratching
    canvas.addEventListener("mousedown", e => {
      e.stopPropagation();
      isDrawing = true;
      scratchAt(e.clientX, e.clientY);
    });

    canvas.addEventListener("mousemove", e => {
      if (!isDrawing) return;
      scratchAt(e.clientX, e.clientY);
    });

    window.addEventListener("mouseup", () => {
      isDrawing = false;
    });

    // Single tap fallback so guests can also simply tap each coin
    canvas.addEventListener("click", e => {
      e.stopPropagation();
      if (!letterOpened) {
        openSealedLetter();
        return;
      }
      revealSingleCoin(box, idx);
    });
  });
}

function checkScratchCompletion(canvas, box, idx) {
  if (scratchedState[idx]) return;
  const ctx = canvas.getContext("2d");
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  let cleared = 0;
  const total = pixels.length / 4;

  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] === 0) cleared++;
  }

  if (cleared / total > 0.35) {
    revealSingleCoin(box, idx);
  }
}

function revealSingleCoin(box, idx) {
  if (scratchedState[idx]) return;
  scratchedState[idx] = true;
  box.classList.add("scratched");

  if (scratchedState.every(Boolean) && !poppersFired) {
    poppersFired = true;
    document.getElementById("scratchInstruction").textContent = "We're Getting Married!";
    document.getElementById("sealHint").textContent = "12th February 2027 • Save the Date!";
    fireSidePartyPoppers();
  }
}

function fireSidePartyPoppers() {
  const container = document.getElementById("confetti");
  const symbols = ["✦", "✧", "❁", "✨", "❋", "🎉", "♡"];
  const colors = ["#c6973f", "#7a1426", "#440926", "#e6be6a", "#d97724"];
