// ---------- LOADING OVERLAY ----------
window.addEventListener("load", () => {
  setTimeout(() => {
    const overlay = document.getElementById("loadingOverlay");
    if (overlay) overlay.style.display = "none";
  }, 900);
});

// ---------- SMOOTH SCROLL HELPER ----------
function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ---------- TYPEWRITER ----------
const typewriterEl = document.getElementById("typewriter");
const typewriterText =
  "A modern love-letter, built with code, for the two people who built my world.";
let typeIndex = 0;

function typeWriter() {
  if (!typewriterEl) return;
  if (typeIndex <= typewriterText.length) {
    typewriterEl.textContent = typewriterText.slice(0, typeIndex);
    typeIndex++;
    setTimeout(typeWriter, 45);
  } else {
    typewriterEl.style.borderRightColor = "transparent";
  }
}
typeWriter();

// ---------- REVEAL ON SCROLL ----------
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);
revealEls.forEach((el) => observer.observe(el));

// ---------- BACKGROUND MUSIC (ONLY AFTER USER INTERACTION) ----------
let musicStarted = false;

function startMusicOnce() {
  if (musicStarted) return;
  const audio = document.getElementById("bgMusic");
  if (audio) {
    audio.play().catch(() => {});
  }
  musicStarted = true;
  window.removeEventListener("click", startMusicOnce);
  window.removeEventListener("scroll", startMusicOnce);
  window.removeEventListener("touchstart", startMusicOnce);
}

window.addEventListener("click", startMusicOnce);
window.addEventListener("scroll", startMusicOnce);
window.addEventListener("touchstart", startMusicOnce);

function toggleMusic() {
  const audio = document.getElementById("bgMusic");
  if (!audio) return;
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
}

// ---------- FLOATING HEARTS / ROSES ----------
function spawnFloatingSymbol() {
  const layer = document.getElementById("floatingLayer");
  if (!layer) return;

  const el = document.createElement("div");
  el.className = "floating-symbol";
  const symbols = ["💖", "🌹", "✨"];
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.bottom = "-5vh";
  el.style.animationDuration = 6 + Math.random() * 5 + "s";

  layer.appendChild(el);
  setTimeout(() => layer.removeChild(el), 12000);
}
setInterval(spawnFloatingSymbol, 2200);

// ---------- MARRIAGE DAY COUNTER ----------
function updateMarriageCounter() {
  const el = document.getElementById("marriageCounter");
  if (!el) return;
  const start = new Date(2001, 10, 26); // 26 Nov 2001
  const now = new Date();
  const diffMs = now - start;
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  el.textContent = `You have been together for approximately ${days.toLocaleString()} days of love.`;
}
updateMarriageCounter();

// ---------- WISH FROM URL (?wish=...) ----------
function getQueryParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function handleWishFromUrl() {
  const wish = getQueryParam("wish");
  if (!wish) return;
  const info = document.getElementById("linkWishInfo");
  const decoded = decodeURIComponent(wish);
  if (info) {
    info.textContent = `Special wish embedded in this link: "${decoded}"`;
  }
  speakText(`A special wish for you: ${decoded}`, "en-IN");
  launchConfetti();
}
handleWishFromUrl();

// ---------- SLIDESHOW ----------
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((s, i) => {
    s.classList.toggle("active", i === currentSlide);
  });
}

function changeSlide(delta) {
  showSlide(currentSlide + delta);
}

// Auto slide
if (slides.length > 1) {
  setInterval(() => {
    showSlide(currentSlide + 1);
  }, 8000);
}

// ---------- JOURNEY STORY ----------
function playJourneyStory() {
  toggleMusic();
  let steps = slides.length * 2;
  let i = 0;
  const interval = setInterval(() => {
    changeSlide(1);
    i++;
    if (i >= steps) clearInterval(interval);
  }, 3000);
  speakText("Here is a small journey through your memories together.", "en-IN");
}

// ---------- CONFETTI ----------
function launchConfetti() {
  for (let i = 0; i < 80; i++) {
    const conf = document.createElement("div");
    conf.className = "confetti";
    conf.style.left = Math.random() * 100 + "vw";
    conf.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 60%)`;
    conf.style.animationDuration = 2.5 + Math.random() * 1.5 + "s";
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 4000);
  }
}

// ---------- SPEECH ----------
function speakText(text, lang) {
  if (!("speechSynthesis" in window)) {
    alert("Speech is not supported in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang || "en-IN";
  utter.rate = 1;
  utter.pitch = 1;
  window.speechSynthesis.speak(utter);
}

function readLetter() {
  const el = document.getElementById("letterText");
  if (!el) return;
  const text = el.textContent;
  speakText(text, "en-IN");
}

// ---------- SURPRISE MODE ----------
function surpriseMode() {
  launchConfetti();
  toggleMusic();
  const msg = "Amma, Nanna, I love you so much. Happy 24th wedding anniversary!";
  speakText(msg, "en-IN");
  alert("Amma, Nanna… I love you so much. ❤️");
}

// ---------- BLESSINGS + AI LOGIC ----------
const BLESSING_KEY = "ammaNannaBlessingsV2";
let blessings = [];
let lastBlessing = null;
let activeMoodFilter = "all";
const moods = ["all", "love", "funny", "blessing", "inspire"];

function loadBlessings() {
  const stored = localStorage.getItem(BLESSING_KEY);
  if (stored) {
    try {
      blessings = JSON.parse(stored);
    } catch {
      blessings = [];
    }
  } else {
    blessings = [];
  }
  renderBlessings();
}

function saveBlessings() {
  localStorage.setItem(BLESSING_KEY, JSON.stringify(blessings));
}

function categorizeMood(text) {
  const t = text.toLowerCase();
  if (t.match(/love|heart|dear|precious|romantic|care/)) return "love";
  if (t.match(/laugh|funny|smile|jokes|crazy/)) return "funny";
  if (t.match(/bless|god|pray|health|peace/)) return "blessing";
  if (t.match(/inspire|strength|respect|proud|role model/)) return "inspire";
  return "love";
}

function formatTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return "";
  return d.toLocaleString();
}

function renderMoodChips() {
  const container = document.getElementById("moodFilterChips");
  if (!container) return;
  container.innerHTML = "";
  moods.forEach((m) => {
    const span = document.createElement("span");
    span.className = "badge-chip" + (m === activeMoodFilter ? " active" : "");
    span.textContent =
      m === "all"
        ? "All"
        : m === "love"
        ? "Love"
        : m === "funny"
        ? "Funny"
        : m === "blessing"
        ? "Blessings"
        : "Inspiring";
    span.onclick = () => {
      activeMoodFilter = m;
      renderMoodChips();
      renderBlessings();
    };
    container.appendChild(span);
  });
}

function renderKeywordCloud() {
  const cloud = document.getElementById("keywordCloud");
  if (!cloud) return;
  cloud.innerHTML = "";
  const freq = {};
  blessings.forEach((b) => {
    const words = b.message
      .toLowerCase()
      .replace(/[^a-z\s]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 3);
    words.forEach((w) => {
      freq[w] = (freq[w] || 0) + 1;
    });
  });
  const entries = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 12);
  entries.forEach(([word, count]) => {
    const span = document.createElement("span");
    span.textContent = word;
    span.style.fontSize = 0.75 + count * 0.06 + "rem";
    cloud.appendChild(span);
  });
}

function renderBlessings() {
  const list = document.getElementById("blessingList");
  const searchInput = document.getElementById("blessingSearch");
  if (!list) return;
  list.innerHTML = "";

  const search = (searchInput?.value || "").toLowerCase();

  blessings
    .filter((b) => {
      if (activeMoodFilter !== "all" && b.mood !== activeMoodFilter) return false;
      if (!search) return true;
      return (
        b.name.toLowerCase().includes(search) ||
        b.message.toLowerCase().includes(search)
      );
    })
    .forEach((b) => {
      const li = document.createElement("li");
      const header = document.createElement("div");
      header.className = "blessing-header";

      const nameSpan = document.createElement("span");
      nameSpan.className = "blessing-name";
      nameSpan.textContent = b.name + ":";

      const tagSpan = document.createElement("span");
      tagSpan.className =
        "blessing-tag " +
        (b.mood === "love"
          ? "blessing-mood-love"
          : b.mood === "funny"
          ? "blessing-mood-funny"
          : b.mood === "blessing"
          ? "blessing-mood-blessing"
          : "blessing-mood-inspire");
      tagSpan.textContent =
        b.mood === "love"
          ? "Love"
          : b.mood === "funny"
          ? "Funny"
          : b.mood === "blessing"
          ? "Blessing"
          : "Inspiring";

      header.appendChild(nameSpan);
      header.appendChild(tagSpan);

      const textP = document.createElement("div");
      textP.className = "blessing-text";
      textP.textContent = b.message;

      const timeP = document.createElement("div");
      timeP.className = "blessing-time";
      timeP.textContent = formatTime(b.time);

      li.appendChild(header);
      li.appendChild(textP);
      li.appendChild(timeP);
      list.appendChild(li);
    });

  renderKeywordCloud();
}

function saveBlessing(name, message, mood) {
  const entry = {
    name,
    message,
    mood,
    time: new Date().toISOString(),
  };
  blessings.push(entry);
  lastBlessing = entry;
  saveBlessings();
  renderBlessings();
}

function addBlessing() {
  const nameInput = document.getElementById("wallName");
  const msgInput = document.getElementById("wallMessage");
  if (!nameInput || !msgInput) return;

  const name = (nameInput.value || "Anonymous").trim();
  const msg = msgInput.value.trim();
  if (!msg) return;

  const mood = categorizeMood(msg);
  saveBlessing(name, msg, mood);
  msgInput.value = "";
}

function clearBlessings() {
  if (!confirm("This will remove blessings stored on this device only. Continue?")) return;
  blessings = [];
  saveBlessings();
  renderBlessings();
}

function downloadBlessings() {
  if (!blessings.length) {
    alert("No blessings to download yet.");
    return;
  }
  let content = "Blessings for Amma & Nanna\n---------------------------\n\n";
  blessings.forEach((b, i) => {
    content += `${i + 1}. ${b.name} (${b.mood}, ${formatTime(b.time)}):\n${b.message}\n\n`;
  });

  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "amma-nana-blessings.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function summarizeBlessings() {
  const out = document.getElementById("summaryOutput");
  if (!out) return;
  if (!blessings.length) {
    out.textContent = "No blessings yet – once people start adding, a summary will appear here.";
    return;
  }
  const counts = { love: 0, funny: 0, blessing: 0, inspire: 0 };
  blessings.forEach((b) => {
    counts[b.mood] = (counts[b.mood] || 0) + 1;
  });
  const total = blessings.length;
  const summary = `So far, there are ${total} blessings – ${counts.love || 0} filled with love, ${counts.blessing || 0} full of prayers, ${counts.inspire || 0} inspiring messages, and ${counts.funny || 0} that made you smile. Together, they all say one thing: you are deeply loved and appreciated.`;
  out.textContent = summary;
}

function speakLastBlessing() {
  if (!lastBlessing) {
    if (blessings.length) lastBlessing = blessings[blessings.length - 1];
    else return;
  }
  speakText(`${lastBlessing.name} says: ${lastBlessing.message}`, "en-IN");
}

// ---------- AI-style wish expander ----------
function generateBlessing() {
  const name = document.getElementById("aiName").value.trim() || "Someone who loves you";
  const shortWish = document.getElementById("aiBaseWish").value.trim() || "Happy anniversary";
  const output = document.getElementById("aiOutput");

  const templates = [
    `${name} says: "${shortWish}! Wishing you both a lifetime of laughter, gentle conversations and quiet moments that feel like home."`,
    `${name} sends this wish: "${shortWish} to the most inspiring couple I know. May every year ahead feel even more peaceful, joyful and full of love than the last."`,
    `${name} writes: "${shortWish}. Thank you for showing all of us what real partnership looks like – kind, patient and unshakable."`,
    `${name} shares: "${shortWish}! May your journey ahead be filled with good health, silly memories, warm evenings and all the happiness your hearts can hold."`,
  ];

  const random = templates[Math.floor(Math.random() * templates.length)];
  output.textContent = random;
}

function speakGeneratedBlessing() {
  const text = document.getElementById("aiOutput").textContent.trim();
  if (!text) return;
  speakText(text, "en-IN");
}

// ---------- Wish link generator ----------
function generateWishLink() {
  const msgInput = document.getElementById("linkWishMessage");
  const out = document.getElementById("linkWishOutput");
  if (!msgInput || !out) return;
  const msg = msgInput.value.trim();
  if (!msg) {
    out.textContent = "Type a wish first, then generate a link.";
    return;
  }
  const base = window.location.origin + window.location.pathname;
  const url = `${base}?wish=${encodeURIComponent(msg)}`;
  out.innerHTML = `Share this link:<br><a href="${url}">${url}</a>`;
}

// ---------- Share on WhatsApp ----------
function shareWhatsApp() {
  const text = encodeURIComponent(
    "Check out this anniversary website we made for Amma & Nana: " + window.location.href
  );
  const url = "https://wa.me/?text=" + text;
  window.open(url, "_blank");
}

// ---------- Random quote on load ----------
const quotes = [
  {
    q: "Real love is built in everyday moments, not just celebrations.",
    s: "Thank you for choosing each other, again and again, for 24 beautiful years.",
  },
  {
    q: "A strong marriage doesn’t mean no storms – it means standing together in every storm.",
    s: "Your journey has taught me what commitment and courage look like.",
  },
  {
    q: "The greatest gift parents can give their child is loving each other well.",
    s: "Because of your love, I grew up feeling safe, supported and seen.",
  },
  {
    q: "Home is not a place – it’s the people who wait for you.",
    s: "Thank you for being my constant home, no matter where I go.",
  },
];

function setRandomQuote() {
  const { q, s } = quotes[Math.floor(Math.random() * quotes.length)];
  const qt = document.getElementById("quoteText");
  const qs = document.getElementById("quoteSub");
  if (qt) qt.textContent = `"${q}"`;
  if (qs) qs.textContent = s;
}
setRandomQuote();

// Init blessings + mood chips on first load
renderMoodChips();
loadBlessings();
