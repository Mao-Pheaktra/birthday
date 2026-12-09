const $ = (selector) => document.querySelector(selector);
const popup = $("#popup");
const popupTitle = $("#popupTitle");
const popupMessage = $("#popupMessage");
const popupIcon = $("#popupIcon");
const confettiLayer = $("#confettiLayer");

const surprises = [
  ["🎉", "YOU'RE THE LEGEND!", "May your snacks be unlimited and your problems be on airplane mode."],
  ["🦄", "RARE HUMAN DETECTED", "Only 1% of people are this iconic. The other 99% are probably still buffering."],
  ["💸", "BIRTHDAY BLESSING", "May money find you faster than your friends find free food."],
  ["👑", "ROYAL STATUS: CONFIRMED", "Today you are not dramatic. You are the entire theatre."],
  ["🚀", "LEVEL UP!", "New age unlocked. Same chaotic personality. Better snacks."]
];
const roasts = [
  "You're not getting older. You're just becoming a limited edition with more bugs.",
  "Your childhood called. It wants its energy levels and knees back.",
  "You're at that age where your back goes out more than you do.",
  "Don't count the candles. Just enjoy the cake before the fire department arrives.",
  "You're not old. You're vintage. Like a classic meme, but with more responsibilities.",
  "Congratulations! Your warranty has officially expired. 😂"
];
const memeSets = [
  [
    ["😎","BORN TO SLAY","Me entering another year like I own the place.","MOOD: MAIN CHARACTER"],
    ["🫠","AGE: LOADING...","Another year older. Still no idea what is going on.","MOOD: SYSTEM ERROR"],
    ["🐸","IT'S MY DAY","Everyone be nice to me. I am fragile and expensive.","MOOD: VIP ONLY"],
    ["😭","THE DRAMA","When someone says “act your age” on my birthday.","MOOD: ABSOLUTELY NOT"]
  ],
  [
    ["🐱","TOO FABULOUS","Woke up. Got older. Still iconic. Big deal.","MOOD: PURR-FECTION"],
    ["🤡","ADULTING? NO.","Me pretending I have my life together.","MOOD: CLOWNERY"],
    ["🦆","NO THOUGHTS","Just birthday vibes and absolutely zero plans.","MOOD: BRAIN OFF"],
    ["🧌","PROTECT THE CAKE","Touch my cake and we're throwing hands.","MOOD: GUARD MODE"]
  ],
  [
    ["👽","ALIEN LEVEL","Even aliens heard it's your birthday. You're famous.","MOOD: OUT OF THIS WORLD"],
    ["💀","THE REALITY","One more year older. Still laughing at the same memes.","MOOD: UNCHANGED"],
    ["🐸","CEO OF NAPPING","Big plans today: cake, snacks, nap, repeat.","MOOD: PRODUCTIVE-ish"],
    ["🔥","TOO HOT","The candles are jealous of your glow.","MOOD: ON FIRE"]
  ]
];
let musicOn = false;
let audioContext = null;
let musicTimer = null;
let memeIndex = 0;

function confetti(amount = 110) {
  const colors = ["#ff4fa3", "#ffe45e", "#62f5e7", "#8d5bff", "#ffffff", "#ff9b55"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2.2 + Math.random() * 3) + "s";
    piece.style.animationDelay = Math.random() * .7 + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 6000);
  }
}
function showPopup(item) {
  popupIcon.textContent = item[0];
  popupTitle.textContent = item[1];
  popupMessage.textContent = item[2];
  popup.classList.add("show");
  confetti(75);
}
function closePopup() { popup.classList.remove("show"); }

$("#surpriseBtn").addEventListener("click", () => {
  confetti(180);
  showPopup(surprises[Math.floor(Math.random() * surprises.length)]);
});
$("#finalBtn").addEventListener("click", () => {
  showPopup(["💌", "A MESSAGE JUST FOR YOU", "You're one of a kind, Best Friend. Thanks for making life funnier, louder, and a whole lot better. Have the BEST birthday ever! 💗"]);
  confetti(220);
});
$("#closePopup").addEventListener("click", closePopup);
$("#popupOkay").addEventListener("click", closePopup);
popup.addEventListener("click", (event) => { if (event.target === popup) closePopup(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closePopup(); });

const candles = [...document.querySelectorAll(".candle")];
let fireTriggered = false;

function fireBurst() {
  const cake = document.querySelector(".cake-wrap");
  if (!cake) return;

  const burst = document.createElement("div");
  burst.className = "fire-burst";

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("span");
    particle.className = "fire-particle";
    particle.textContent = i % 4 === 0 ? "✨" : "🔥";

    const angle = (Math.PI * 2 * i) / 30;
    const distance = 80 + Math.random() * 130;

    particle.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
    particle.style.animationDelay = `${Math.random() * 0.15}s`;

    burst.appendChild(particle);
  }

  cake.appendChild(burst);

  setTimeout(() => burst.remove(), 1600);
}

function updateCandles() {
  const remaining = candles.filter(
    candle => !candle.classList.contains("out")
  ).length;

  $("#cakeHint").textContent = remaining
    ? `🕯️ ${remaining} candle${remaining === 1 ? "" : "s"} left! Tap them all!`
    : "🌬️ WISH SENT! May all your dreams come true! 🎉";

  if (remaining === 0 && !fireTriggered) {
    fireTriggered = true;

    fireBurst();
    confetti(180);

    setTimeout(() => {
      showPopup([
        "🔥",
        "WISH ACTIVATED!",
        "The birthday universe has received your wish. Good things are coming!"
      ]);
    }, 1400);
  }
}

candles.forEach(candle => {
  candle.addEventListener("click", () => {
    if (candle.classList.contains("out")) return;

    candle.classList.add("out");
    updateCandles();
  });
});

$("#relightBtn").addEventListener("click", () => {
  candles.forEach(candle => candle.classList.remove("out"));

  fireTriggered = false;

  $("#cakeHint").textContent =
    "🕯️ 5 candles. 1 legendary human. Tap away!";
});

$("#roastBtn").addEventListener("click", () => {
  const current = $("#roastText").textContent;
  let next = roasts[Math.floor(Math.random() * roasts.length)];
  while (next === current) next = roasts[Math.floor(Math.random() * roasts.length)];
  $("#roastText").textContent = next;
  $("#roastText").animate([{transform:"scale(.8)",opacity:.2},{transform:"scale(1)",opacity:1}],{duration:300});
});

function renderMemes() {
  const cards = [...document.querySelectorAll(".meme-card")];
  const set = memeSets[memeIndex % memeSets.length];
  cards.forEach((card, index) => {
    const [emoji, title, caption, mood] = set[index];
    card.querySelector(".meme-visual span").textContent = emoji;
    card.querySelector(".meme-visual b").textContent = title;
    card.querySelector("p").textContent = caption;
    card.querySelector("small").textContent = mood;
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
  });
  memeIndex++;
  confetti(35);
}
$("#memeBtn").addEventListener("click", renderMemes);

// A tiny synthesized party loop: no external audio file required.
function playNote(frequency, duration = .16, volume = .045) {
  if (!audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}
function startMusic() {
  const notes = [523,659,784,659,587,698,880,698,523,659,784,1046];
  let i = 0;
  musicTimer = setInterval(() => {
    if (!musicOn) return;
    playNote(notes[i % notes.length], .19);
    if (i % 4 === 0) playNote(notes[(i + 2) % notes.length] / 2, .25, .025);
    i++;
  }, 230);
}
$("#musicToggle").addEventListener("click", async () => {
  if (!audioContext) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      $("#musicToggle").innerHTML = "♫ <span>Audio unavailable</span>";
      return;
    }
    audioContext = new AudioCtx();
  }
  if (audioContext.state === "suspended") await audioContext.resume();
  musicOn = !musicOn;
  $("#musicToggle").innerHTML = musicOn ? "♫ <span>Music: ON</span>" : "♫ <span>Music: OFF</span>";
  if (musicOn && !musicTimer) startMusic();
});

document.addEventListener("pointermove", (event) => {
  const glow = $("#cursorGlow");
  glow.style.left = event.clientX + "px";
  glow.style.top = event.clientY + "px";
});
document.querySelectorAll(".meme-card").forEach(card => {
  card.addEventListener("click", () => card.classList.toggle("shake"));
});

// Small celebration when the page first appears.
window.addEventListener("load", () => setTimeout(() => confetti(45), 500));

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      musicToggle.innerHTML = "♫ <span>Music: ON</span>";
    } catch (error) {
      console.log("Unable to play music:", error);
    }
  } else {
    bgMusic.pause();
    musicToggle.innerHTML = "♫ <span>Music: OFF</span>";
  }
});