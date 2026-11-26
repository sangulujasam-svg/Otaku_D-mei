// =========================================================
// 1. CONFIGURATION & UNIVERS OTAKU DÔMEI (100% EN LIGNE)
// =========================================================
const SITE_CONFIG = {
  nomPlateforme: "OTAKU DŌMEI",
  rappel: "RAPPEL : Greed Dōmei est ouvert en ligne ! Niveaux et quêtes à l'infini.",
  mode: "🌐 100 % En ligne",
  horaire: "Session en cours",
  inscription: "Événement en ligne",
  contact: "+243 000 000 000",
  pointsParBonneReponse: 100,
  xpParNiveau: 500, // Niveau infini : chaque tranche de 500 XP = +1 niveau

  histoireTitre: "📖 Histoire — GREED DŌMEI : L'Île des Cinq Voies",
  histoire:
    "Au cœur d'Otaku Dōmei s'ouvre Greed Dōmei, une arène virtuelle sans limite inspirée de Greed Island (Hunter x Hunter), Naruto, Demon Slayer et Jujutsu Kaisen. Épreuves stratégiques, nuit des quiz, domaines piégés et quêtes s'enchaînent à l'infini pour forger les plus grands joueurs.",

  regles: [
    "Joue avec un pseudo unique et respecte les autres participants.",
    "Ton niveau grimpe à l'infini selon ton XP total (aucun plafond maximum).",
    "Chaque événement en ligne propose ses propres défis tout en conservant ta progression.",
    "Toute triche entraîne l'annulation des points obtenus durant l'épreuve."
  ]
};

// =========================================================
// 2. TES QUESTIONS DE QUIZ
// =========================================================
const QUIZ_QUESTIONS = [
  {
    category: "Hunter x Hunter",
    q: "Quel type de jeu est Greed Island dans l'univers de Hunter x Hunter ?",
    options: ["Un jeu vidéo sur console", "Un jeu réel créé avec le Nen", "Un tournoi d'arène céleste", "Une épreuve d'examen final"],
    answer: 1
  },
  {
    category: "Naruto",
    q: "Quel est le nom du démon à neuf queues scellé en Naruto ?",
    options: ["Shukaku", "Gyuki", "Kurama", "Matatabi"],
    answer: 2
  },
  {
    category: "Demon Slayer",
    q: "Quelle respiration maîtrise Zenitsu Agatsuma ?",
    options: ["Respiration de l'Eau", "Respiration de la Foudre", "Respiration de la Flamme", "Respiration du Son"],
    answer: 1
  },
  {
    category: "Jujutsu Kaisen",
    q: "Quel est l'extension du territoire de Satoru Gojo ?",
    options: ["Autel Démoniaque", "Sphère de l'Espace Infini", "Jardin des Ombres", "Cercueil de la Montagne"],
    answer: 1
  }
];

// =========================================================
// 3. TES QUÊTES
// =========================================================
const QUESTS = [
  { title: "🔥 Aspirant de Greed Dōmei", desc: "Atteins 100 XP au quiz.", requiredXp: 100 },
  { title: "⚡ Voie du Shinobi & Pourfendeur", desc: "Atteins 300 XP au quiz.", requiredXp: 300 },
  { title: "♾️ Ascension Infinie", desc: "Atteins 500 XP pour passer Niveau 2.", requiredXp: 500 }
];

// =========================================================
// 4. LES 4 CLASSEMENTS
// =========================================================
const LEADERBOARD_META = {
  general: {
    desc: "Classement Général (∞) : XP cumulé et niveau infini depuis le début.",
    entries: [
      { nom: "Shadow_Dōmei", xp: 2450 },
      { nom: "Kuro_Shinobi", xp: 1600 },
      { nom: "Rengoku_Flame", xp: 950 }
    ]
  },
  evenement: {
    desc: "Classement Événement : performance sur la session en ligne active.",
    entries: [
      { nom: "Kuro_Shinobi", xp: 400 },
      { nom: "Rengoku_Flame", xp: 300 },
      { nom: "Aoi_Exorciste", xp: 200 }
    ]
  },
  quiz: {
    desc: "Classement Quiz : précision et score obtenu dans les épreuves de quiz.",
    entries: [
      { nom: "Rengoku_Flame", xp: 400 },
      { nom: "Shadow_Dōmei", xp: 300 },
      { nom: "Aoi_Exorciste", xp: 200 }
    ]
  },
  quetes: {
    desc: "Classement Quêtes : progression sur les missions et défis spéciaux.",
    entries: [
      { nom: "Shadow_Dōmei", xp: 500 },
      { nom: "Kuro_Shinobi", xp: 300 },
      { nom: "Aoi_Exorciste", xp: 100 }
    ]
  }
};

// =========================================================
// 5. LOGIQUE & CALCUL DU NIVEAU INFINI
// =========================================================
let currentQuestion = 0;
let xp = parseInt(localStorage.getItem("otaku_domei_xp")) || 0;
let playerName = localStorage.getItem("otaku_domei_name") || "Chasseur_Dōmei";
let currentLeaderboardType = "general";
let answered = false;

function getInfiniteLevelInfo(totalXp) {
  const safeXp = Math.max(0, Number(totalXp) || 0);
  const perLevel = SITE_CONFIG.xpParNiveau;
  const level = Math.floor(safeXp / perLevel) + 1;
  const currentLevelXp = safeXp % perLevel;
  const xpRemaining = perLevel - currentLevelXp;
  const progressPercent = Math.round((currentLevelXp / perLevel) * 100);

  let titre = "Aspirant de l'Île";
  if (level >= 50) titre = "Souverain Infini d'Otaku Dōmei";
  else if (level >= 35) titre = "Maître de Greed Dōmei";
  else if (level >= 20) titre = "Exorciste de Grade Supérieur";
  else if (level >= 10) titre = "Shinobi & Pourfendeur";
  else if (level >= 5) titre = "Chasseur Novice";

  return { level, titre, xpRemaining, progressPercent };
}

function updateLevelUI() {
  const info = getInfiniteLevelInfo(xp);
  document.getElementById("user-xp").textContent = xp;
  document.getElementById("player-rank-sub").textContent = `Niv. ${info.level} • ${info.titre}`;
  document.getElementById("level-label").textContent = `Niveau ${info.level} (∞)`;
  document.getElementById("title-label").textContent = info.titre;
  document.getElementById("xp-progress-bar").style.width = `${info.progressPercent}%`;
  document.getElementById("xp-next-info").textContent =
    `Encore ${info.xpRemaining} XP avant le Niveau ${info.level + 1} • Progression infinie active`;
}

function initSite() {
  document.getElementById("event-banner").textContent = SITE_CONFIG.rappel;
  document.getElementById("event-mode").textContent = SITE_CONFIG.mode;
  document.getElementById("event-time").textContent = "🕒 " + SITE_CONFIG.horaire;
  document.getElementById("event-fee").textContent = "🎟️ " + SITE_CONFIG.inscription;
  document.getElementById("story-title").textContent = SITE_CONFIG.histoireTitre;
  document.getElementById("story-text").textContent = SITE_CONFIG.histoire;
  document.getElementById("footer-brand").textContent = SITE_CONFIG.nomPlateforme;
  document.getElementById("footer-contact").textContent = "💬 " + SITE_CONFIG.contact;
  document.getElementById("quiz-count-info").textContent = `${QUIZ_QUESTIONS.length} questions`;
  document.getElementById("quest-count-info").textContent = `${QUESTS.length} disponibles`;
  document.getElementById("player-name-input").value = playerName;

  document.getElementById("rules-list").innerHTML = SITE_CONFIG.regles
    .map(rule => `<li>${rule}</li>`)
    .join("");

  updateLevelUI();
  loadQuestion();
  renderQuests();
  renderLeaderboard();
}

function showTab(tabId, btn) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
  if (btn) btn.classList.add("active");

  if (tabId === "classement") renderLeaderboard();
  if (tabId === "quetes") renderQuests();
}

function loadQuestion() {
  answered = false;
  const qBox = document.getElementById("question-text");
  const countBox = document.getElementById("question-count");
  const catBox = document.getElementById("question-category");
  const optionsBox = document.getElementById("options-container");
  const feedback = document.getElementById("feedback");
  const restartBtn = document.getElementById("restart-btn");

  feedback.textContent = "";
  optionsBox.innerHTML = "";

  if (currentQuestion >= QUIZ_QUESTIONS.length) {
    const info = getInfiniteLevelInfo(xp);
    countBox.textContent = "Session terminée !";
    catBox.textContent = `Niv. ${info.level}`;
    qBox.textContent = `Bravo ${playerName} ! Tu as ${xp} XP (Niveau ${info.level}).`;
    restartBtn.classList.remove("hidden");
    return;
  }

  restartBtn.classList.add("hidden");
  const item = QUIZ_QUESTIONS[currentQuestion];
  countBox.textContent = `Question ${currentQuestion + 1} / ${QUIZ_QUESTIONS.length}`;
  catBox.textContent = item.category;
  qBox.textContent = item.q;

  item.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(index);
    optionsBox.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (answered) return;
  answered = true;

  const feedback = document.getElementById("feedback");
  if (selected === QUIZ_QUESTIONS[currentQuestion].answer) {
    xp += SITE_CONFIG.pointsParBonneReponse;
    localStorage.setItem("otaku_domei_xp", xp);
    updateLevelUI();
    feedback.style.color = "#4cd964";
    feedback.textContent = `✅ Bonne réponse ! +${SITE_CONFIG.pointsParBonneReponse} XP`;
  } else {
    feedback.style.color = "#ff5e5e";
    feedback.textContent = "❌ Mauvaise réponse !";
  }

  setTimeout(() => {
    currentQuestion++;
    loadQuestion();
  }, 1000);
}

function restartQuiz() {
  currentQuestion = 0;
  loadQuestion();
}

function renderQuests() {
  const container = document.getElementById("quests-container");
  container.innerHTML = QUESTS.map(q => {
    const done = xp >= q.requiredXp;
    return `
      <div class="quiz-box">
        <h3>${q.title}</h3>
        <p style="color:#9bb0b3; font-size:0.85rem; margin:6px 0;">${q.desc}</p>
        <strong style="color:${done ? '#4cd964' : '#e6b84c'};">
          ${done ? '✅ Complétée' : '⏳ En cours'}
        </strong>
      </div>
    `;
  }).join("");
}

function selectLeaderboard(type, btn) {
  currentLeaderboardType = type;
  document.querySelectorAll(".lb-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderLeaderboard();
}

function renderLeaderboard() {
  const meta = LEADERBOARD_META[currentLeaderboardType] || LEADERBOARD_META.general;
  document.getElementById("lb-description").textContent = meta.desc;

  const listData = [
    ...meta.entries,
    { nom: `${playerName} (Toi)`, xp: xp }
  ].sort((a, b) => b.xp - a.xp);

  document.getElementById("leaderboard-list").innerHTML = listData
    .map((p, i) => {
      const lvl = getInfiniteLevelInfo(p.xp).level;
      return `
        <li>
          <span>#${i + 1} <strong>${p.nom}</strong> <small style="color:#9bb0b3;">(Niv.${lvl})</small></span>
          <strong style="color:#e6b84c;">${p.xp} XP</strong>
        </li>
      `;
    })
    .join("");
}

function savePlayerSettings() {
  const input = document.getElementById("player-name-input").value.trim();
  if (input) {
    playerName = input;
    localStorage.setItem("otaku_domei_name", playerName);
    document.getElementById("settings-msg").textContent = "✅ Pseudo enregistré !";
    renderLeaderboard();
  }
}

function resetProgress() {
  xp = 0;
  currentQuestion = 0;
  localStorage.setItem("otaku_domei_xp", 0);
  updateLevelUI();
  renderQuests();
  renderLeaderboard();
  loadQuestion();
  document.getElementById("settings-msg").textContent = "🔄 Score remis à zéro.";
}

initSite();

  
