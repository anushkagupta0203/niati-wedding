window.__wedLoaded = true;
document.documentElement.classList.add("js");

/* ====== EDIT THESE ====== */
const CONFIG = {
  weddingDate: "2027-02-12T20:00:00+05:30",
  eventTitle: "Nimish & Swati's Wedding",
  eventPlace: "The Woods - An Orchard Retreat, Haridwar-Rishikesh Road, Raiwala, Uttarakhand",
  gcalDates: "20270212T143000Z/20270212T180000Z", // 8:00 PM - 11:30 PM IST
  whatsappNumber: "91XXXXXXXXXX" // country code + number, no + or spaces
};

const $ = (id) => document.getElementById(id);

/* Envelope opening and music start are handled inline in index.html */

/* ---------- Back to top ---------- */
$("toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Scroll progress ---------- */
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  $("progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
}, { passive: true });

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 0.12 + "s";
  io.observe(el);
});

/* ---------- Falling petals ---------- */
window.petals = petals;
function petals(n) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    const s = 8 + Math.random() * 10;
    p.className = "petal";
    p.style.cssText = `left:${Math.random() * 100}vw;width:${s}px;height:${s}px;animation-duration:${4 + Math.random() * 4}s;animation-delay:${Math.random() * 2}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 10000);
  }
}

/* ---------- Three scratch circles ---------- */
(function scratch() {
  const circles = document.querySelectorAll(".circle canvas");
  let revealedCount = 0;
  circles.forEach((c) => {
    const ctx = c.getContext("2d", { willReadFrequently: true });
    let drawing = false, done = false, size = 0, lastCheck = 0;
    function paint() {
      const r = c.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      size = r.width;
      c.width = size * dpr; c.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createRadialGradient(size * .35, size * .3, 4, size / 2, size / 2, size * .75);
      g.addColorStop(0, "#d9b46a"); g.addColorStop(1, "#a97c2a");
      ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = "rgba(255,255,255,.35)";
      ctx.font = "600 " + size * .3 + "px Cinzel, serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("✦", size / 2, size / 2);
    }
    let lx = null, ly = null;
    function scratchAt(e) {
      if (!drawing || done) return;
      const r = c.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = size * .34;
      ctx.beginPath(); ctx.moveTo(lx === null ? x : lx, ly === null ? y : ly); ctx.lineTo(x, y); ctx.stroke();
      lx = x; ly = y;
      const now = Date.now();
      if (now - lastCheck > 150) { lastCheck = now; check(); }
    }
    function check() {
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      let clear = 0, total = 0;
      for (let i = 3; i < d.length; i += 64) { total++; if (d[i] < 40) clear++; }
      if (clear / total > 0.35 && !done) {
        done = true; c.classList.add("done"); revealedCount++;
        if (revealedCount === circles.length) {
          $("dayline").classList.add("show"); $("scrLabel").textContent = "Mark your calendar!"; petals(30);
        }
      }
    }
    c.addEventListener("pointerdown", (e) => { drawing = true; lx = null; ly = null; c.setPointerCapture(e.pointerId); scratchAt(e); });
    c.addEventListener("pointermove", scratchAt);
    c.addEventListener("pointerup", () => { drawing = false; lx = null; ly = null; check(); });
    c.addEventListener("pointercancel", () => { drawing = false; });
    paint();
    window.addEventListener("resize", () => { if (!done) paint(); });
  });
})();

/* ---------- Countdown ---------- */
(function countdown() {
  const target = new Date(CONFIG.weddingDate).getTime();
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 864e5); diff %= 864e5;
    const h = Math.floor(diff / 36e5); diff %= 36e5;
    const m = Math.floor(diff / 6e4), s = Math.floor((diff % 6e4) / 1e3);
    $("cd-d").textContent = d; $("cd-h").textContent = String(h).padStart(2, "0");
    $("cd-m").textContent = String(m).padStart(2, "0"); $("cd-s").textContent = String(s).padStart(2, "0");
  }
  tick(); setInterval(tick, 1000);
})();

/* ---------- Add to Google Calendar ---------- */
$("gcal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent(CONFIG.eventTitle) +
  "&dates=" + CONFIG.gcalDates +
  "&location=" + encodeURIComponent(CONFIG.eventPlace) +
  "&details=" + encodeURIComponent("Join us in celebrating the wedding of Dr. Nimish & Dr. Swati. - Gupta Family");

/* ---------- Memories marquee: duplicate for seamless loop ---------- */
(function marquee() {
  const t = $("track");
  t.innerHTML += t.innerHTML;
  t.addEventListener("touchstart", () => (t.style.animationPlayState = "paused"), { passive: true });
  t.addEventListener("touchend", () => (t.style.animationPlayState = "running"));
})();

/* ---------- Message -> WhatsApp ---------- */
$("send").addEventListener("click", () => {
  const n = $("gName").value.trim(), m = $("gMsg").value.trim();
  if (!n || !m) { alert("Please enter your name and message"); return; }
  const text = `Wishes for Nimish & Swati\n\n${m}\n\n- ${n}`;
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
  $("gMsg").value = "";
});
