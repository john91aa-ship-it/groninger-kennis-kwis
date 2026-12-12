(() => {
  "use strict";

  const PROFILE_KEY = "groninger-kwis-profile-v1";
  const quizzes = window.GRONINGER_QUIZZES;
  const geoRoutes = [
    "niekerk", "hoogkerk", "groningen", "eeldepaterswolde", "holwierde", "appingedam",
    "delfzijl", "martenshoek", "hoogezand", "winsum", "bedum", "zuidhorn", "leek",
    "veendam", "stadskanaal", "warffum", "uithuizen",
  ];
  const themeLabels = {
    geschiedenis: "Geschiedenis",
    erfgoed: "Erfgoed & gebouwen",
    landschap: "Kaart & landschap",
    cultuur: "Taal & cultuur",
  };

  const badgeDefinitions = [
    { id: "eerste", icon: "★", title: "Eerste ronde", copy: "Voltooi je eerste kennisroute.", test: (p) => p.rounds >= 1 },
    { id: "wierden", icon: "▲", title: "Wierdenkenner", copy: "Voltooi Holwierde, Winsum, Bedum en Warffum.", test: (p) => ["holwierde", "winsum", "bedum", "warffum"].every((key) => p.completedRoutes.includes(key)) },
    { id: "borgen", icon: "♜", title: "Borgenbaas", copy: "Voltooi de routes Leek en Uithuizen.", test: (p) => ["leek", "uithuizen"].every((key) => p.completedRoutes.includes(key)) },
    { id: "dialect", icon: "MOI", title: "Dialectheld", copy: "Slaag voor de route Grunneger toal.", test: (p) => p.passedRoutes.includes("dialect") },
    { id: "foutloos", icon: "10", title: "Foutloos", copy: "Behaal een perfecte score.", test: (p) => p.perfectRounds >= 1 },
    { id: "duel", icon: "VS", title: "Duelist", copy: "Voltooi een dorpsduel.", test: (p) => p.duelRounds >= 1 },
    { id: "reiziger", icon: "5", title: "Provinciespeurder", copy: "Bezoek vijf verschillende plaatsen.", test: (p) => geoRoutes.filter((key) => p.completedRoutes.includes(key)).length >= 5 },
    { id: "provincie", icon: "10", title: "Provinciekenner", copy: "Bezoek tien verschillende plaatsen.", test: (p) => geoRoutes.filter((key) => p.completedRoutes.includes(key)).length >= 10 },
    { id: "zonderhint", icon: "!", title: "Zonder zijwieltjes", copy: "Slaag zonder een hint te gebruiken.", test: (p) => p.noHintPasses >= 1 },
    { id: "kwartet", icon: "4", title: "Kwartetkampioen", copy: "Win het Groninger kwartet van de computer.", test: (p) => p.quartetWins >= 1 },
    { id: "memory", icon: "2", title: "Memorymeester", copy: "Vind alle paren in het Groninger memoryspel.", test: (p) => p.memoryWins >= 1 },
  ];

  function emptyProfile() {
    return {
      rounds: 0,
      completedRoutes: [],
      passedRoutes: [],
      perfectRounds: 0,
      duelRounds: 0,
      noHintPasses: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      themes: Object.fromEntries(Object.keys(themeLabels).map((key) => [key, { answered: 0, correct: 0 }])),
      badges: [],
      quartetGames: 0,
      quartetWins: 0,
      memoryGames: 0,
      memoryWins: 0,
    };
  }

  function loadProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
      const profile = { ...emptyProfile(), ...(saved || {}) };
      profile.themes = { ...emptyProfile().themes, ...(saved?.themes || {}) };
      return profile;
    } catch { return emptyProfile(); }
  }

  function saveProfile(profile) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); }
    catch { /* De app blijft zonder lokale opslag speelbaar. */ }
  }

  function notify(message) {
    const toast = document.querySelector("[data-app-toast]");
    toast.textContent = message;
    toast.classList.add("is-visible");
    setTimeout(() => toast.classList.remove("is-visible"), 3500);
  }

  function awardBadges(profile, announce = true) {
    const unlocked = badgeDefinitions.filter((badge) => badge.test(profile) && !profile.badges.includes(badge.id));
    unlocked.forEach((badge) => profile.badges.push(badge.id));
    if (announce && unlocked.length) notify(`Nieuwe badge: ${unlocked.map((badge) => badge.title).join(", ")}!`);
    return unlocked;
  }

  window.addEventListener("groninger:answer", (event) => {
    const profile = loadProfile();
    const theme = event.detail.theme;
    profile.totalAnswered += 1;
    if (event.detail.correct) profile.totalCorrect += 1;
    if (profile.themes[theme]) {
      profile.themes[theme].answered += 1;
      if (event.detail.correct) profile.themes[theme].correct += 1;
    }
    saveProfile(profile);
  });

  window.addEventListener("groninger:quiz-complete", (event) => {
    const detail = event.detail;
    const profile = loadProfile();
    profile.rounds += 1;
    if (!profile.completedRoutes.includes(detail.routeKey)) profile.completedRoutes.push(detail.routeKey);
    if (detail.passed && !profile.passedRoutes.includes(detail.routeKey)) profile.passedRoutes.push(detail.routeKey);
    if (detail.scores.some((score) => score === detail.total)) profile.perfectRounds += 1;
    if (detail.mode === "duel") profile.duelRounds += 1;
    if (detail.passed && detail.hintsUsed === 0) profile.noHintPasses += 1;
    awardBadges(profile);
    saveProfile(profile);
  });

  window.addEventListener("groninger:memory-win", () => {
    const profile = loadProfile();
    profile.memoryGames += 1;
    profile.memoryWins += 1;
    awardBadges(profile);
    saveProfile(profile);
  });

  const badgesDialog = document.querySelector("[data-badges-dialog]");
  const journeyDialog = document.querySelector("[data-journey-dialog]");
  const statsDialog = document.querySelector("[data-stats-dialog]");
  const quartetDialog = document.querySelector("[data-quartet-dialog]");

  function renderBadges() {
    const profile = loadProfile();
    awardBadges(profile, false);
    saveProfile(profile);
    const grid = document.querySelector("[data-badges-grid]");
    grid.replaceChildren(...badgeDefinitions.map((badge) => {
      const unlocked = profile.badges.includes(badge.id);
      const card = document.createElement("article");
      card.className = `badge-card ${unlocked ? "is-unlocked" : "is-locked"}`;
      const icon = document.createElement("span");
      icon.textContent = badge.icon;
      const copy = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = badge.title;
      const text = document.createElement("p");
      text.textContent = unlocked ? `Vrijgespeeld · ${badge.copy}` : badge.copy;
      copy.append(title, text);
      card.append(icon, copy);
      return card;
    }));
  }

  function selectJourneyRoute(key) {
    const radio = document.querySelector(`input[name="place"][value="${key}"]`);
    if (!radio) return;
    radio.checked = true;
    radio.dispatchEvent(new Event("change", { bubbles: true }));
    journeyDialog.close();
    radio.closest(".place-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
    radio.focus();
  }

  function renderJourney() {
    const profile = loadProfile();
    const completed = geoRoutes.filter((key) => profile.completedRoutes.includes(key));
    document.querySelector("[data-journey-count]").textContent = `${completed.length} van ${geoRoutes.length} plaatsen bezocht`;
    document.querySelector("[data-journey-progress]").style.width = `${(completed.length / geoRoutes.length) * 100}%`;
    const route = document.querySelector("[data-journey-route]");
    route.replaceChildren(...geoRoutes.map((key, index) => {
      const done = completed.includes(key);
      const button = document.createElement("button");
      button.type = "button";
      button.className = `journey-stop ${done ? "is-complete" : ""}`;
      button.innerHTML = `<span>${done ? "✓" : index + 1}</span><b></b><small>${done ? "Bezocht" : "Nog te spelen"}</small>`;
      button.querySelector("b").textContent = quizzes[key].label;
      button.addEventListener("click", () => selectJourneyRoute(key));
      return button;
    }));
  }

  function renderStats() {
    const profile = loadProfile();
    const accuracy = profile.totalAnswered ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100) : 0;
    const visited = geoRoutes.filter((key) => profile.completedRoutes.includes(key)).length;
    const cards = [
      [String(profile.rounds), "Rondes gespeeld"],
      [`${accuracy}%`, "Antwoorden goed"],
      [`${visited}/${geoRoutes.length}`, "Plaatsen bezocht"],
      [String(profile.badges.length), "Badges verdiend"],
      [String(profile.quartetWins), "Kwartetten gewonnen"],
      [String(profile.memoryWins), "Memoryspellen voltooid"],
    ];
    const cardWrap = document.querySelector("[data-stat-cards]");
    cardWrap.replaceChildren(...cards.map(([value, label]) => {
      const card = document.createElement("article");
      const strong = document.createElement("strong");
      strong.textContent = value;
      const span = document.createElement("span");
      span.textContent = label;
      card.append(strong, span);
      return card;
    }));
    const themes = document.querySelector("[data-theme-stats]");
    themes.replaceChildren(...Object.entries(themeLabels).map(([key, label]) => {
      const value = profile.themes[key] || { answered: 0, correct: 0 };
      const percentage = value.answered ? Math.round((value.correct / value.answered) * 100) : 0;
      const row = document.createElement("div");
      row.className = "theme-stat";
      row.innerHTML = `<div><b></b><span></span></div><div class="theme-track"><i></i></div>`;
      row.querySelector("b").textContent = label;
      row.querySelector("span").textContent = `${value.correct}/${value.answered} goed`;
      row.querySelector("i").style.width = `${percentage}%`;
      return row;
    }));
  }

  document.querySelector("[data-open-badges]").addEventListener("click", () => { renderBadges(); badgesDialog.showModal(); });
  document.querySelector("[data-close-badges]").addEventListener("click", () => badgesDialog.close());
  document.querySelector("[data-open-journey]").addEventListener("click", () => { renderJourney(); journeyDialog.showModal(); });
  document.querySelector("[data-close-journey]").addEventListener("click", () => journeyDialog.close());
  document.querySelector("[data-open-stats]").addEventListener("click", () => { renderStats(); statsDialog.showModal(); });
  document.querySelector("[data-close-stats]").addEventListener("click", () => statsDialog.close());
  document.querySelector("[data-open-quartet]").addEventListener("click", () => quartetDialog.showModal());
  document.querySelector("[data-close-quartet]").addEventListener("click", () => quartetDialog.close());

  [badgesDialog, journeyDialog, statsDialog, quartetDialog].forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  const quartetSets = [
    { id: "stad", title: "Stadse iconen", color: "#b6533c", cards: ["Martinitoren", "Forum Groningen", "Peerd van Ome Loeks", "Groninger Museum"] },
    { id: "borgen", title: "Borgen", color: "#7b567e", cards: ["Menkemaborg", "Nienoord", "Fraeylemaborg", "Verhildersum"] },
    { id: "wierden", title: "Wierden", color: "#557a4d", cards: ["Winsum", "Bedum", "Warffum", "Holwierde"] },
    { id: "water", title: "Water & havens", color: "#267c83", cards: ["Delfzijl", "Appingedam", "Stadskanaal", "Martenshoek"] },
  ];
  let quartetState = null;

  function shuffled(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }

  function makeDeck() {
    return shuffled(quartetSets.flatMap((set) => set.cards.map((name, index) => ({ id: `${set.id}-${index}`, setId: set.id, setTitle: set.title, color: set.color, name }))));
  }

  function collectComplete(hand, owner) {
    quartetSets.forEach((set) => {
      const cards = hand.filter((card) => card.setId === set.id);
      if (cards.length === 4 && !quartetState[`${owner}Sets`].includes(set.id)) {
        quartetState[`${owner}Sets`].push(set.id);
        quartetState[`${owner}Hand`] = quartetState[`${owner}Hand`].filter((card) => card.setId !== set.id);
      }
    });
  }

  function draw(owner) {
    const card = quartetState.stock.pop();
    if (card) quartetState[`${owner}Hand`].push(card);
    return card;
  }

  function transferSet(from, to, setId) {
    const cards = quartetState[`${from}Hand`].filter((card) => card.setId === setId);
    quartetState[`${from}Hand`] = quartetState[`${from}Hand`].filter((card) => card.setId !== setId);
    quartetState[`${to}Hand`].push(...cards);
    return cards.length;
  }

  function quartetFinished() {
    return quartetState.playerSets.length + quartetState.computerSets.length === quartetSets.length;
  }

  function finishQuartet() {
    quartetState.locked = true;
    const playerWon = quartetState.playerSets.length > quartetState.computerSets.length;
    const tied = quartetState.playerSets.length === quartetState.computerSets.length;
    document.querySelector("[data-quartet-status]").textContent = tied
      ? "Gelijkspel! Jullie kennen Groningen allebei goed."
      : playerWon ? "Gewonnen! Jij bent de Groninger kwartetkampioen." : "De computer wint deze keer. Nog een potje?";
    const profile = loadProfile();
    profile.quartetGames += 1;
    if (playerWon) profile.quartetWins += 1;
    awardBadges(profile);
    saveProfile(profile);
    renderQuartet();
  }

  function renderQuartet() {
    if (!quartetState) return;
    document.querySelector("[data-quartet-player-score]").textContent = String(quartetState.playerSets.length);
    document.querySelector("[data-quartet-computer-score]").textContent = String(quartetState.computerSets.length);
    document.querySelector("[data-quartet-stock]").textContent = String(quartetState.stock.length);
    const collected = document.querySelector("[data-quartet-collected]");
    collected.replaceChildren(...quartetSets.map((set) => {
      const owner = quartetState.playerSets.includes(set.id) ? "Jij" : quartetState.computerSets.includes(set.id) ? "Computer" : "Open";
      const chip = document.createElement("span");
      chip.style.setProperty("--set-color", set.color);
      chip.textContent = `${set.title}: ${owner}`;
      return chip;
    }));
    const hand = document.querySelector("[data-quartet-hand]");
    const families = [...new Set(quartetState.playerHand.map((card) => card.setId))];
    hand.replaceChildren(...families.map((setId) => {
      const set = quartetSets.find((item) => item.id === setId);
      const owned = quartetState.playerHand.filter((card) => card.setId === setId);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quartet-family";
      button.style.setProperty("--set-color", set.color);
      button.disabled = quartetState.locked;
      const title = document.createElement("strong");
      title.textContent = set.title;
      const names = document.createElement("span");
      names.textContent = owned.map((card) => card.name).join(" · ");
      const count = document.createElement("b");
      count.textContent = `${owned.length}/4`;
      button.append(title, names, count);
      button.addEventListener("click", () => playerAsk(setId));
      return button;
    }));
  }

  function computerTurn() {
    if (quartetFinished()) return finishQuartet();
    if (!quartetState.computerHand.length) draw("computer");
    const choices = [...new Set(quartetState.computerHand.map((card) => card.setId))];
    const setId = choices[Math.floor(Math.random() * choices.length)];
    const set = quartetSets.find((item) => item.id === setId);
    const received = transferSet("player", "computer", setId);
    if (!received) draw("computer");
    collectComplete(quartetState.computerHand, "computer");
    if (!quartetState.playerHand.length && quartetState.stock.length) draw("player");
    document.querySelector("[data-quartet-status]").textContent = received
      ? `De computer vroeg om ${set.title} en kreeg ${received} kaart${received === 1 ? "" : "en"}. Jij bent weer aan de beurt.`
      : `De computer vroeg om ${set.title}, maar moest een kaart pakken. Jij bent aan de beurt.`;
    quartetState.locked = false;
    renderQuartet();
    if (quartetFinished()) finishQuartet();
  }

  function playerAsk(setId) {
    if (!quartetState || quartetState.locked) return;
    quartetState.locked = true;
    const set = quartetSets.find((item) => item.id === setId);
    const received = transferSet("computer", "player", setId);
    const drawn = received ? null : draw("player");
    collectComplete(quartetState.playerHand, "player");
    document.querySelector("[data-quartet-status]").textContent = received
      ? `Goed gevraagd: je kreeg ${received} kaart${received === 1 ? "" : "en"} van ${set.title}.`
      : `Geen kaart gekregen. Je pakte ${drawn ? drawn.name : "niets"} van de stapel.`;
    renderQuartet();
    if (quartetFinished()) return finishQuartet();
    setTimeout(computerTurn, 700);
  }

  function newQuartetGame() {
    const deck = makeDeck();
    quartetState = {
      playerHand: deck.splice(0, 6),
      computerHand: deck.splice(0, 6),
      stock: deck,
      playerSets: [],
      computerSets: [],
      locked: false,
    };
    collectComplete(quartetState.playerHand, "player");
    collectComplete(quartetState.computerHand, "computer");
    document.querySelector("[data-quartet-status]").textContent = "Jij begint. Kies een kwartet uit je hand.";
    renderQuartet();
  }

  document.querySelector("[data-quartet-new]").addEventListener("click", newQuartetGame);
})();
