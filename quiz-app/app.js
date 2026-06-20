/* ============ STORAGE HELPERS ============ */
const LS_KEY = "dcq_progress_v1";
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
  catch (e) { return {}; }
}
function saveProgress(p) { localStorage.setItem(LS_KEY, JSON.stringify(p)); }
let progress = loadProgress();
progress.flashKnown = progress.flashKnown || {}; // key: front text -> true/false

/* ============ NAV ============ */
const views = ["flash", "quiz", "drills", "diagrams"];
document.querySelectorAll("nav button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    views.forEach(v => document.getElementById("view-" + v).classList.remove("active"));
    document.getElementById("view-" + btn.dataset.view).classList.add("active");
  });
});

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ============ FLASHCARDS ============ */
let flashDeckFiltered = FLASHCARDS.slice();
let flashIndex = 0;
let flashFlipped = false;

function flashKey(card) { return card.topic + "::" + card.front; }

function renderFlashcard() {
  const card = flashDeckFiltered[flashIndex];
  const el = document.getElementById("flashcard");
  const content = document.getElementById("flashContent");
  const tag = document.getElementById("flashTag");
  const face = document.getElementById("flashFace");
  if (!card) {
    content.textContent = "No cards in this deck.";
    tag.textContent = "";
    return;
  }
  tag.textContent = card.deck + " · " + card.topic;
  if (flashFlipped) {
    content.textContent = card.back;
    face.textContent = "BACK — click to flip";
    el.classList.add("flipped");
  } else {
    content.textContent = card.front;
    face.textContent = "FRONT — click to flip";
    el.classList.remove("flipped");
  }
  document.getElementById("flashCount").textContent =
    (flashIndex + 1) + " / " + flashDeckFiltered.length;
  const knownCount = flashDeckFiltered.filter(c => progress.flashKnown[flashKey(c)]).length;
  document.getElementById("flashProgress").textContent =
    "Marked known: " + knownCount + " / " + flashDeckFiltered.length +
    " — keep clicking 'Got it' until this hits 100%.";
}

document.getElementById("flashcard").addEventListener("click", () => {
  flashFlipped = !flashFlipped;
  renderFlashcard();
});

document.getElementById("flashNext").addEventListener("click", () => {
  flashIndex = (flashIndex + 1) % flashDeckFiltered.length;
  flashFlipped = false;
  renderFlashcard();
});
document.getElementById("flashPrev").addEventListener("click", () => {
  flashIndex = (flashIndex - 1 + flashDeckFiltered.length) % flashDeckFiltered.length;
  flashFlipped = false;
  renderFlashcard();
});
document.getElementById("flashKnown").addEventListener("click", () => {
  const card = flashDeckFiltered[flashIndex];
  if (card) { progress.flashKnown[flashKey(card)] = true; saveProgress(progress); }
  flashIndex = (flashIndex + 1) % flashDeckFiltered.length;
  flashFlipped = false;
  renderFlashcard();
});
document.getElementById("flashUnknown").addEventListener("click", () => {
  const card = flashDeckFiltered[flashIndex];
  if (card) { progress.flashKnown[flashKey(card)] = false; saveProgress(progress); }
  flashIndex = (flashIndex + 1) % flashDeckFiltered.length;
  flashFlipped = false;
  renderFlashcard();
});
document.getElementById("flashShuffle").addEventListener("click", () => {
  flashDeckFiltered = shuffle(flashDeckFiltered);
  flashIndex = 0;
  flashFlipped = false;
  renderFlashcard();
});
document.getElementById("flashReset").addEventListener("click", () => {
  if (confirm("Reset all flashcard known/unknown progress?")) {
    progress.flashKnown = {};
    saveProgress(progress);
    renderFlashcard();
  }
});
document.getElementById("flashDeck").addEventListener("change", (e) => {
  const v = e.target.value;
  flashDeckFiltered = v === "all" ? FLASHCARDS.slice() : FLASHCARDS.filter(c => c.deck === v);
  flashIndex = 0;
  flashFlipped = false;
  renderFlashcard();
});

renderFlashcard();

/* ============ QUIZ ============ */
let quizSet = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizWrong = [];

function startQuiz() {
  const deck = document.getElementById("quizDeck").value;
  const pool = deck === "all" ? QUIZ : QUIZ.filter(q => q.deck === deck);
  quizSet = shuffle(pool);
  quizIndex = 0;
  quizScore = 0;
  quizWrong = [];
  document.getElementById("quizScore").innerHTML = "";
  renderQuiz();
}

function renderQuiz() {
  const area = document.getElementById("quizArea");
  document.getElementById("quizProgressStat").textContent =
    quizSet.length ? ("Question " + (quizIndex + 1) + " / " + quizSet.length + "  ·  Score: " + quizScore) : "";

  if (quizIndex >= quizSet.length) {
    area.innerHTML = "";
    const pct = quizSet.length ? Math.round((quizScore / quizSet.length) * 100) : 0;
    let wrongHtml = "";
    if (quizWrong.length) {
      wrongHtml = "<div class='q-box'><strong>Review missed questions:</strong><ul>" +
        quizWrong.map(w => "<li><strong>" + w.q + "</strong><br>Correct: " + w.options[w.a] + "<br><span class='stat'>" + w.why + "</span></li>").join("") +
        "</ul></div>";
    }
    document.getElementById("quizScore").innerHTML =
      "<div class='score-banner'>Final score: " + quizScore + " / " + quizSet.length + " (" + pct + "%)</div>" + wrongHtml;
    return;
  }

  const item = quizSet[quizIndex];
  quizAnswered = false;
  const optsHtml = item.options.map((opt, i) =>
    "<button class='opt' data-i='" + i + "'>" + opt + "</button>"
  ).join("");
  area.innerHTML =
    "<div class='q-box'>" +
    "<span class='tag'>" + item.deck + " · " + item.topic + "</span>" +
    "<h3>" + item.q + "</h3>" +
    optsHtml +
    "<div class='why' id='quizWhy' style='display:none;'></div>" +
    "</div>" +
    "<button class='btn primary' id='quizNextBtn' style='display:none;'>Next →</button>";

  area.querySelectorAll(".opt").forEach(btn => {
    btn.addEventListener("click", () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const i = parseInt(btn.dataset.i, 10);
      const correct = i === item.a;
      area.querySelectorAll(".opt").forEach((b2, j) => {
        b2.classList.add("disabled");
        if (j === item.a) b2.classList.add("correct");
        else if (j === i && !correct) b2.classList.add("incorrect");
      });
      if (correct) quizScore++;
      else quizWrong.push(item);
      const why = document.getElementById("quizWhy");
      why.style.display = "block";
      why.textContent = item.why;
      document.getElementById("quizNextBtn").style.display = "inline-block";
      document.getElementById("quizProgressStat").textContent =
        "Question " + (quizIndex + 1) + " / " + quizSet.length + "  ·  Score: " + quizScore;
    });
  });

  const nextBtn = document.getElementById("quizNextBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      quizIndex++;
      renderQuiz();
    });
  }
}

document.getElementById("quizStart").addEventListener("click", startQuiz);
startQuiz();

/* ============ CALCULATION DRILLS ============ */
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[randInt(0, arr.length - 1)]; }

function toBin(n) { return n.toString(2); }
function toOct(n) { return n.toString(8); }
function toHex(n) { return n.toString(16).toUpperCase(); }

let currentDrill = null;

function genDrill(type) {
  let prompt = "", answer = "", unit = "";
  switch (type) {
    case "freqperiod": {
      if (Math.random() < 0.5) {
        const T_ms = pick([2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 200, 250, 500]);
        const f = 1 / (T_ms / 1000);
        prompt = "A signal has a period of <code>" + T_ms + " ms</code>. What is its frequency in Hz?";
        answer = f;
      } else {
        const f = pick([2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 200, 250, 500, 1000]);
        const T_ms = (1 / f) * 1000;
        prompt = "A signal has a frequency of <code>" + f + " Hz</code>. What is its period in milliseconds (ms)?";
        answer = T_ms;
      }
      unit = "(numeric answer, decimals OK)";
      break;
    }
    case "wavelength": {
      const f_MHz = pick([50, 75, 88, 100, 120, 150, 200, 250, 300, 600, 900, 1200]);
      const lambda = 3e8 / (f_MHz * 1e6);
      prompt = "A signal is broadcast at <code>" + f_MHz + " MHz</code>. Using c = 3×10⁸ m/s, what is its wavelength in meters? (round to 2 decimals)";
      answer = Math.round(lambda * 100) / 100;
      unit = "meters";
      break;
    }
    case "bandwidth": {
      const mode = pick(["findB", "findFh", "findFl"]);
      const fl = randInt(10, 200);
      const B = randInt(20, 300);
      const fh = fl + B;
      if (mode === "findB") {
        prompt = "A composite signal has its lowest frequency at <code>" + fl + " Hz</code> and highest at <code>" + fh + " Hz</code>. What is its bandwidth (Hz)?";
        answer = B;
      } else if (mode === "findFh") {
        prompt = "A periodic signal has bandwidth <code>" + B + " Hz</code> and lowest frequency <code>" + fl + " Hz</code>. What is the highest frequency (Hz)?";
        answer = fh;
      } else {
        prompt = "A periodic signal has bandwidth <code>" + B + " Hz</code> and highest frequency <code>" + fh + " Hz</code>. What is the lowest frequency (Hz)?";
        answer = fl;
      }
      unit = "Hz";
      break;
    }
    case "bitsperlevel": {
      if (Math.random() < 0.5) {
        const bits = randInt(1, 8);
        const L = Math.pow(2, bits);
        prompt = "A digital signal has <code>" + L + "</code> levels. How many bits are needed per level?";
        answer = bits;
      } else {
        const bits = randInt(1, 8);
        const L = Math.pow(2, bits);
        prompt = "A digital signal needs <code>" + bits + "</code> bits per level. How many levels does it have?";
        answer = L;
      }
      unit = "(integer)";
      break;
    }
    case "bin2dec": {
      const n = randInt(2, 255);
      prompt = "Convert <code>" + toBin(n) + "₂</code> to decimal.";
      answer = n;
      break;
    }
    case "dec2bin": {
      const n = randInt(2, 255);
      prompt = "Convert <code>" + n + "₁₀</code> to binary.";
      answer = toBin(n);
      break;
    }
    case "hex2dec": {
      const n = randInt(16, 4095);
      prompt = "Convert <code>" + toHex(n) + "₁₆</code> to decimal.";
      answer = n;
      break;
    }
    case "dec2hex": {
      const n = randInt(16, 4095);
      prompt = "Convert <code>" + n + "₁₀</code> to hexadecimal.";
      answer = toHex(n);
      break;
    }
    case "oct2dec": {
      const n = randInt(8, 511);
      prompt = "Convert <code>" + toOct(n) + "₈</code> to decimal.";
      answer = n;
      break;
    }
    case "dec2oct": {
      const n = randInt(8, 511);
      prompt = "Convert <code>" + n + "₁₀</code> to octal.";
      answer = toOct(n);
      break;
    }
    case "bin2hex": {
      const n = randInt(16, 4095);
      prompt = "Convert <code>" + toBin(n) + "₂</code> to hexadecimal.";
      answer = toHex(n);
      break;
    }
    case "hex2bin": {
      const n = randInt(16, 4095);
      prompt = "Convert <code>" + toHex(n) + "₁₆</code> to binary.";
      answer = toBin(n);
      break;
    }
    case "bin2oct": {
      const n = randInt(8, 511);
      prompt = "Convert <code>" + toBin(n) + "₂</code> to octal.";
      answer = toOct(n);
      break;
    }
    case "oct2bin": {
      const n = randInt(8, 511);
      prompt = "Convert <code>" + toOct(n) + "₈</code> to binary.";
      answer = toBin(n);
      break;
    }
  }
  return { type, prompt, answer, unit };
}

function renderDrill() {
  const type = document.getElementById("drillType").value;
  currentDrill = genDrill(type);
  document.getElementById("drillPrompt").innerHTML = currentDrill.prompt +
    (currentDrill.unit ? " <span class='stat'>" + currentDrill.unit + "</span>" : "");
  document.getElementById("drillInput").value = "";
  document.getElementById("drillFeedback").textContent = "";
  document.getElementById("drillFeedback").className = "feedback";
  document.getElementById("drillInput").focus();
}

function normalizeAnswer(val) {
  return String(val).trim().toUpperCase().replace(/^0+(?=[0-9A-F])/, "");
}

function checkDrill() {
  const raw = document.getElementById("drillInput").value.trim();
  const fb = document.getElementById("drillFeedback");
  if (!raw) { fb.textContent = "Type an answer first."; fb.className = "feedback bad"; return; }

  let correct = false;
  const expected = currentDrill.answer;
  if (typeof expected === "number") {
    const given = parseFloat(raw);
    if (!isNaN(given)) {
      const tolerance = Math.max(0.02 * Math.abs(expected), 0.05);
      correct = Math.abs(given - expected) <= tolerance;
    }
  } else {
    correct = normalizeAnswer(raw) === normalizeAnswer(expected);
  }

  progress.drillStats = progress.drillStats || { correct: 0, total: 0 };
  progress.drillStats.total++;
  if (correct) progress.drillStats.correct++;
  saveProgress(progress);
  document.getElementById("drillStat").textContent =
    "Session accuracy: " + progress.drillStats.correct + " / " + progress.drillStats.total;

  if (correct) {
    fb.textContent = "✓ Correct! Answer: " + expected;
    fb.className = "feedback good";
  } else {
    fb.textContent = "✕ Not quite. Correct answer: " + expected;
    fb.className = "feedback bad";
  }
}

document.getElementById("drillNew").addEventListener("click", renderDrill);
document.getElementById("drillType").addEventListener("change", renderDrill);
document.getElementById("drillCheck").addEventListener("click", checkDrill);
document.getElementById("drillInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkDrill();
});

renderDrill();

/* ============ DIAGRAMS ============ */
const DIAGRAMS = [
  { file: "01_telecom_history_timeline.png", cap: "Telecom history timeline (Telegraph 1837 → Telephone 1876 → Exchange 1878 → FM 1935)" },
  { file: "02_building_blocks_telecom_system.png", cap: "Building blocks of a telecommunication system" },
  { file: "03_data_communication_circuit.png", cap: "Data communication circuit (Source → Transmitter → Medium → Receiver → Destination)" },
  { file: "04_antenna_types_grid.png", cap: "6 categories of antenna types" },
  { file: "05_antenna_radiation_patterns.png", cap: "Isotropic vs. Omnidirectional vs. Directional radiation patterns" },
  { file: "06_network_topologies.png", cap: "Star, Bus, Ring, Mesh, Hybrid network topologies" },
  { file: "07_sine_wave_anatomy.png", cap: "Sine wave anatomy: amplitude, period, and phase comparison" },
  { file: "08_time_vs_frequency_domain.png", cap: "Time domain vs. frequency domain plot of a sine wave" },
  { file: "09_bandwidth_spectrum.png", cap: "Bandwidth spectrum example (5 spikes, B = 800 Hz)" },
  { file: "10_number_systems_conversion_chart.png", cap: "Number system conversion chart (Decimal/Binary/Octal/Hex)" },
  { file: "11_multimedia_elements.png", cap: "The 5 basic elements of multimedia" },
];

const grid = document.getElementById("diagramGrid");
grid.innerHTML = DIAGRAMS.map(d =>
  "<div class='diagram-card'>" +
  "<a href='../visuals/" + d.file + "' target='_blank'><img src='../visuals/" + d.file + "' alt='" + d.cap + "'></a>" +
  "<div class='cap'>" + d.cap + "</div>" +
  "</div>"
).join("");

/* ============ GLOBAL STAT ============ */
document.getElementById("globalStat").textContent =
  FLASHCARDS.length + " flashcards · " + QUIZ.length + " quiz questions · 11 diagrams";
