
:root {
  --ivory: #fffaf0;
  --gold: #b18a45;
  --dark-gold: #82612c;
  --maroon: #601c2a;
  --text: #49352b;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--ivory);
  color: var(--text);
  font-family: 'Cormorant Garamond', serif;
  text-align: center;
}

section {
  padding: 85px 20px;
  overflow: hidden;
}

h1, h2 {
  font-family: 'Playfair Display', serif;
  color: var(--maroon);
}

h2 {
  font-size: clamp(32px, 5vw, 48px);
  margin: 15px 0 35px;
}

.small-heading {
  color: var(--gold);
  letter-spacing: 4px;
  font-size: 13px;
  font-weight: bold;
}

.script {
  font-family: 'Great Vibes', cursive;
  font-size: 30px;
  color: var(--gold);
}

.hashtag {
  color: var(--gold);
  font-size: 22px;
  margin: 15px;
}

/* CURTAINS */

#curtain {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--maroon);
  color: var(--ivory);
}

.curtain {
  position: absolute;
  width: 50%;
  height: 100%;
  top: 0;
  background: repeating-linear-gradient(
    90deg, #4c101e, #771f32 35px, #52121f 70px
  );
  transition: transform 2s ease-in-out;
  z-index: 2;
}

.curtain.left {
  left: 0;
  border-right: 5px solid var(--gold);
}

.curtain.right {
  right: 0;
  border-left: 5px solid var(--gold);
}

#curtain.open .left {
  transform: translateX(-100%);
}

#curtain.open .right {
  transform: translateX(100%);
}

.welcome {
  position: relative;
  z-index: 3;
  padding: 20px;
}

.welcome h1 {
  color: var(--ivory);
  font-size: clamp(28px, 6vw, 55px);
  margin: 25px 0;
}

.welcome h1 span {
  color: var(--gold);
}

.welcome button {
  margin-top: 30px;
  background: var(--gold);
  color: white;
  border: none;
  padding: 14px 30px;
  cursor: pointer;
  font-family: inherit;
  font-size: 18px;
}

#website {
  display: none;
}

.hero {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(#fffaf0e8, #fffaf0ed),
    url("images/venue.jpg") center/cover;
}

.hero h1 {
  font-size: clamp(36px, 8vw, 75px);
  margin-top: 25px;
}

.hero h1 span {
  color: var(--gold);
}

/* COUPLE PROFILES */

.couple-section {
  background: #f6eddf;
}

.alternate {
  background: #fffaf0;
}

.person-card {
  max-width: 380px;
  margin: auto;
  padding: 25px;
}

.photo-frame {
  width: min(100%, 300px);
  height: 370px;
  margin: auto;
  padding: 9px;
  border: 2px solid var(--gold);
  border-radius: 150px 150px 12px 12px;
  overflow: hidden;
  background: #eadcc6;
}

.photo-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
}

.photo-placeholder {
  width: 100%;
  height: 100%;
  display: none;
  align-items: center;
  justify-content: center;
  color: var(--dark-gold);
  font-size: 22px;
}

.person-card h3 {
  color: var(--maroon);
  font-family: 'Great Vibes', cursive;
  font-size: 42px;
  margin: 22px;
}

.person-card p {
  font-size: 19px;
  line-height: 1.6;
}

/* STORY */

.story {
  background: var(--maroon);
  color: var(--ivory);
}

.story h2 {
  color: var(--gold);
}

.story-text {
  max-width: 650px;
  margin: auto;
  font-size: 22px;
  line-height: 1.9;
}

/* ENVELOPE */

.date-section {
  background: #f5ead8;
}

.envelope {
  position: relative;
  width: 220px;
  height: 140px;
  background: #d6b77d;
  margin: 60px auto 30px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 25px #0002;
}

.envelope-flap {
  position: absolute;
  top: 0;
  width: 0;
  height: 0;
  border-left: 110px solid transparent;
  border-right: 110px solid transparent;
  border-top: 85px solid #b18a45;
  transform-origin: top;
  transition: transform .8s;
}

.envelope.open .envelope-flap {
  transform: rotateX(180deg);
}

.envelope-text {
  z-index: 1;
  color: #4d301d;
  font-size: 21px;
}

#dateReveal {
  display: none;
  margin: 30px;
  animation: appear 1s ease;
}

#dateReveal h2 {
  font-size: 34px;
}

.gold-btn {
  display: inline-block;
  padding: 13px 25px;
  margin: 15px;
  background: var(--maroon);
  color: white;
  text-decoration: none;
  border: 1px solid var(--gold);
  cursor: pointer;
  font-family: inherit;
  font-size: 18px;
}

/* COUNTDOWN */

.countdown-section {
  background: var(--maroon);
  color: white;
}

.countdown-section h2 {
  color: var(--gold);
}

.timer {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 15px;
  margin: 35px 0;
}

.timer div {
  background: #fffaf0;
  color: var(--maroon);
  padding: 20px;
  min-width: 85px;
  border-radius: 8px;
}

.timer strong {
  display: block;
  font-size: 32px;
}

.timer span {
  font-size: 16px;
}

/* VENUE */

.venue-card {
  max-width: 550px;
  margin: auto;
  padding: 20px;
  border: 1px solid var(--gold);
}

.venue-card img {
  width: 100%;
  max-height: 300px;
  object-fit: cover;
}

.venue-card h3 {
  font-size: 27px;
  margin: 20px;
}

/* GALLERY */

.gallery {
  max-width: 1000px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.gallery img {
  width: 100%;
  height: 280px;
  object-fit: cover;
  border: 5px solid white;
  box-shadow: 0 5px 20px #0002;
  background: #eadcc6;
}

.gallery-note {
  margin: 25px;
  color: var(--dark-gold);
}

/* EVENTS */

.events-section {
  background: #f5ead8;
}

.event-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  max-width: 1000px;
  margin: auto;
}

.event-card {
  background: var(--ivory);
  padding: 30px 15px;
  border: 1px solid var(--gold);
  box-shadow: 0 5px 15px #0001;
}

.event-card h3 {
  color: var(--maroon);
  font-size: 27px;
  margin: 15px;
}

.event-card p {
  font-size: 18px;
  line-height: 1.6;
}

/* TIMELINE */

.timeline {
  max-width: 650px;
  margin: auto;
  text-align: left;
  border-left: 2px solid var(--gold);
}

.timeline-item {
  padding: 10px 25px 30px;
  position: relative;
}

.timeline-item::before {
  content: "✦";
  position: absolute;
  left: -11px;
  top: 10px;
  color: var(--gold);
  background: var(--ivory);
}

.timeline-item h3 {
  color: var(--maroon);
  font-size: 25px;
}

/* WISHES */

.wishes-section {
  background: #f5ead8;
}

#wishesForm {
  max-width: 500px;
  margin: auto;
}

input, textarea {
  display: block;
  width: 100%;
  padding: 15px;
  margin: 15px 0;
  border: 1px solid var(--gold);
  background: white;
  font-family: inherit;
  font-size: 18px;
}

textarea {
  height: 120px;
  resize: vertical;
}

#formMessage {
  margin: 15px;
}

/* FOOTER */

footer {
  background: var(--maroon);
  color: var(--ivory);
  padding: 70px 20px;
}

footer h1 {
  color: var(--gold);
  margin: 25px;
  font-size: clamp(28px, 6vw, 48px);
}

footer h2 {
  color: var(--ivory);
  font-family: 'Great Vibes', cursive;
  font-size: 40px;
}

.ornament {
  color: var(--gold);
  font-size: 35px;
  margin: 20px;
}

.music-btn {
  position: fixed;
  bottom: 20px;
  right: 15px;
  z-index: 100;
  background: var(--maroon);
  color: white;
  border: 1px solid var(--gold);
  padding: 10px 15px;
  cursor: pointer;
}

@keyframes appear {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media(max-width: 600px) {
  section {
    padding: 60px 15px;
  }

  .photo-frame {
    height: 320px;
  }

  .timer {
    gap: 8px;
  }

  .timer div {
    min-width: 68px;
    padding: 12px 8px;
  }

  .timer strong {
    font-size: 25px;
  }
}
