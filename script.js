/* ====== EDIT THESE ====== */
const CONFIG = {
  weddingDate: "2027-02-13T20:00:00+05:30",
  eventTitle: "Nimish & Swati's Wedding",
  eventPlace: "The Woods, Haridwar, Uttarakhand",
  gcalDates: "20270213T143000Z/20270213T180000Z", // 8:00 PM – 11:30 PM IST
  whatsappNumber: "91XXXXXXXXXX" // country code + number, no + or spaces
};

const $ = (id) => document.getElementById(id);
const bgm = $("bgm");

/* ---------- Envelope ---------- */
const envelope = $("envelope"), intro = $("intro");
let opened = false;
function openInvite() {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  bgm.volume = 0.6;
  bgm.play().then(() => $("musicBtn").classList.add("on")).catch(() => {});
  setTimeout(() => {
    intro.classList.add("gone");
    document.body.classList.remove("locked");
    document.body.classList.add("ready");
    window.scrollTo(0, 0);
    petals(16);
  }, 2300);
}
envelope.addEventListener("click", openInvite);
envelope.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") openInvite(); });
intro.addEventListener("click", openInvite);

/* ---------- Music ---------- */
$("musicBtn").addEventListener("click", () => {
  if (bgm.paused) { bgm.play(); $("musicBtn").classList.add("on"); }
  else { bgm.pause(); $("musicBtn").classList.remove("on"); }
});

/* ---------- Menu ---------- */
const menu = $("menu");
$("menuBtn").addEventListener("click", () => menu.classList.add("show"));
$("menuClose").addEventListener("click", () => menu.classList.remove("show"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("show")));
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

/* ---------- Scratch card ---------- */
(function scratch() {
  const c = $("scratchCanvas"), box = $("scratchBox"), ctx = c.getContext("2d");
  let drawing = false, revealed = false, w, h;
  function paint() {
    const r = box.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    w = r.width; h = r.height;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#8e6b8f"); g.addColorStop(.5, "#c9a96b"); g.addColorStop(1, "#8e6b8f");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.font = "600 20px Cinzel, serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("✦ SCRATCH HERE ✦", w / 2, h / 2);
  }
  function pos(e) { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function erase(e) {
    if (!drawing || revealed) return;
    const [x, y] = pos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill();
  }
  function check() {
    const dpr = window.devicePixelRatio || 1;
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < d.length; i += 160) { total++; if (d[i] === 0) clear++; }
    if (clear / total > 0.45 && !revealed) {
      revealed = true; c.classList.add("done"); petals(30);
    }
  }
  c.addEventListener("pointerdown", (e) => { drawing = true; c.setPointerCapture(e.pointerId); erase(e); });
  c.addEventListener("pointermove", erase);
  c.addEventListener("pointerup", () => { drawing = false; check(); });
  c.addEventListener("pointercancel", () => { drawing = false; });
  paint();
  window.addEventListener("resize", () => { if (!revealed) paint(); });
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

/* ---------- Add to calendar ---------- */
$("gcal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent(CONFIG.eventTitle) +
  "&dates=" + CONFIG.gcalDates +
  "&location=" + encodeURIComponent(CONFIG.eventPlace) +
  "&details=" + encodeURIComponent("Join us in celebrating the wedding of Dr. Nimish & Dr. Swati. – Gupta Family");
$("ics").addEventListener("click", () => {
  const [s, e] = CONFIG.gcalDates.split("/");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", "DTSTART:" + s, "DTEND:" + e,
    "SUMMARY:" + CONFIG.eventTitle, "LOCATION:" + CONFIG.eventPlace,
    "DESCRIPTION:Wedding of Dr. Nimish & Dr. Swati", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "Nimish-Swati-Wedding.ics";
  document.body.appendChild(a); a.click(); a.remove();
});

/* ---------- Memories marquee: duplicate for seamless loop ---------- */
(function marquee() {
  const t = $("track");
  t.innerHTML += t.innerHTML;
  // Pause while finger is touching
  t.addEventListener("touchstart", () => (t.style.animationPlayState = "paused"), { passive: true });
  t.addEventListener("touchend", () => (t.style.animationPlayState = "running"));
})();

/* ---------- Message -> WhatsApp ---------- */
$("send").addEventListener("click", () => {
  const n = $("gName").value.trim(), m = $("gMsg").value.trim();
  if (!n || !m) { alert("Please enter your name and message 🙏"); return; }
  const text = `💌 Wishes for Nimish & Swati\n\n${m}\n\n— ${n}`;
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
  $("gMsg").value = "";
});
