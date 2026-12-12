(() => {
  "use strict";

  const quizzes = window.GRONINGER_QUIZZES;
  const PUBLIC_CONTACT_EMAIL = "john91aa@gmail.com";
  const ROUTE_COUNT = Object.keys(quizzes).length;
  const GEO_ROUTES = [
    "niekerk", "hoogkerk", "groningen", "eeldepaterswolde", "holwierde", "appingedam",
    "delfzijl", "martenshoek", "hoogezand", "winsum", "bedum", "zuidhorn", "leek",
    "veendam", "stadskanaal", "warffum", "uithuizen",
  ];
  const MIX_EXCLUSIONS = new Set(["provincie", "foto", "dialect", "dorpen"]);

  const screens = Object.fromEntries([...document.querySelectorAll("[data-screen]")].map((screen) => [screen.dataset.screen, screen]));
  const startForm = document.querySelector("[data-start-form]");
  const playerInput = document.querySelector("#player-name");
  const playerTwoInput = document.querySelector("#player-two-name");
  const playerTwoWrap = document.querySelector("[data-player-two-wrap]");
  const nameError = document.querySelector("[data-name-error]");
  const placeError = document.querySelector("[data-place-error]");
  const answers = document.querySelector("[data-answers]");
  const feedback = document.querySelector("[data-feedback]");
  const factIdle = document.querySelector(".fact-idle");
  const factPanel = document.querySelector("[data-fact-panel]");
  const nextButton = document.querySelector("[data-next]");
  const appToast = document.querySelector("[data-app-toast]");
  const diplomaDialog = document.querySelector("[data-diploma-dialog]");
  const factsDialog = document.querySelector("[data-facts-dialog]");
  const installDialog = document.querySelector("[data-install-dialog]");
  const termsDialog = document.querySelector("[data-terms-dialog]");
  const mapDialog = document.querySelector("[data-map-dialog]");
  const dailyDialog = document.querySelector("[data-daily-dialog]");
  const scoreboardDialog = document.querySelector("[data-scoreboard-dialog]");
  const submitDialog = document.querySelector("[data-submit-dialog]");
  const visualPanel = document.querySelector("[data-question-visual]");
  const timerWrap = document.querySelector("[data-timer-wrap]");
  const timerText = document.querySelector("[data-timer]");
  const turnText = document.querySelector("[data-turn]");
  const speakButton = document.querySelector("[data-speak-question]");
  const hintButton = document.querySelector("[data-use-hint]");
  const hintsLeftText = document.querySelector("[data-hints-left]");
  const installButton = document.querySelector("[data-install-app]");

  let selectedPlace = "niekerk";
  let activeQuiz = quizzes.niekerk;
  let quizQuestions = [];
  let players = [""];
  let playerScores = [0, 0];
  let current = 0;
  let locked = false;
  let settings = { mode: "solo", difficulty: "normal", category: "all", child: false, timed: false, sound: true };
  let hintsRemaining = 2;
  let hintsUsed = 0;
  let timerRemaining = 0;
  let timerHandle = null;
  let deferredInstallPrompt = null;
  let toastTimer = null;
  let certificatePlayer = "";
  let certificateScore = 0;
  let certificateTotal = 10;

  const LANDMARK_ART = {
    martini: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#8ac6c1"/><circle cx="510" cy="65" r="34" fill="#ffd166"/><path d="M0 245h640v55H0z" fill="#23594f"/><path d="M260 245V105h120v140z" fill="#f0c98b"/><path d="M285 105V56h70v49zM303 56V24h34v32z" fill="#c7794d"/><path d="M320 7l12 18h-24z" fill="#173f37"/><g fill="#173f37"><rect x="285" y="137" width="20" height="33"/><rect x="335" y="137" width="20" height="33"/><rect x="308" y="196" width="24" height="49"/></g></svg>',
    boog: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#a8d7d2"/><rect y="205" width="640" height="95" fill="#267c83"/><path d="M70 210h500" stroke="#efe8d5" stroke-width="18"/><path d="M180 210c25-135 255-135 280 0" fill="none" stroke="#fff8e9" stroke-width="24"/><path d="M220 210c20-80 180-80 200 0" fill="none" stroke="#cfd8d0" stroke-width="8"/><path d="M0 230l150-35 70 35M640 230l-150-35-70 35" fill="#557a4d"/></svg>',
    menkema: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#b9d8d1"/><rect y="235" width="640" height="65" fill="#3a8b86"/><rect x="170" y="105" width="300" height="130" rx="4" fill="#b95d3f"/><path d="M145 112l175-80 175 80z" fill="#5b302c"/><rect x="278" y="155" width="84" height="80" fill="#f2d394"/><g fill="#f7ead0"><rect x="195" y="135" width="40" height="55"/><rect x="405" y="135" width="40" height="55"/></g><path d="M0 248c160-30 230-18 320 0 90-18 160-30 320 0" fill="none" stroke="#f2c14e" stroke-width="8"/></svg>',
    bourtange: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#8fc8c0"/><path d="M320 25l52 74 90-18-38 83 63 65-91 8-24 42-52-28-52 28-24-42-91-8 63-65-38-83 90 18z" fill="#477d4b"/><path d="M320 62l35 66 73-10-47 55 42 46-68-8-35 25-35-25-68 8 42-46-47-55 73 10z" fill="#d5b46e"/><circle cx="320" cy="171" r="42" fill="#9b523a"/></svg>',
    peerd: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#9fd1cc"/><rect y="245" width="640" height="55" fill="#436b58"/><rect x="250" y="205" width="140" height="40" fill="#d4c6a5"/><path d="M245 200c28-45 26-95 72-112 34-13 70 12 78 39 5 17-2 30-22 35l-25-18-38 12-10 44z" fill="#f0f0e5"/><path d="M328 92l-4-42 30 34zM245 198l-45 18M380 165l45 34" stroke="#f0f0e5" stroke-width="12" stroke-linecap="round"/></svg>',
    rijtuig: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#f0d7a8"/><rect y="235" width="640" height="65" fill="#4d7351"/><circle cx="220" cy="225" r="45" fill="#303b38"/><circle cx="220" cy="225" r="17" fill="#d7b46a"/><circle cx="425" cy="225" r="45" fill="#303b38"/><circle cx="425" cy="225" r="17" fill="#d7b46a"/><path d="M190 185h260l-25-95H230z" fill="#9e4f35"/><path d="M260 105h130v58H260z" fill="#9fd1cc"/><path d="M450 180h75l30-35" fill="none" stroke="#303b38" stroke-width="10"/></svg>',
    walfridus: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#a8d5cf"/><rect y="245" width="640" height="55" fill="#46744d"/><g transform="translate(32 0) rotate(7 320 245)"><path d="M275 245V95h90v150z" fill="#d7c09a"/><path d="M265 95h110l-55-72z" fill="#5d4b42"/><rect x="305" y="165" width="30" height="80" fill="#584b42"/><circle cx="320" cy="120" r="17" fill="#6d8b83"/></g></svg>',
    haven: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#8fc8d0"/><rect y="190" width="640" height="110" fill="#246c7b"/><path d="M110 215h330l-50 55H170z" fill="#cf5d42"/><rect x="210" y="145" width="145" height="70" fill="#f3e5c4"/><path d="M270 145V80l85 65z" fill="#e4c15c"/><path d="M520 225V92h28v133z" fill="#f3e5c4"/><path d="M512 92h44l-22-45z" fill="#ca4e3c"/><path d="M0 280c100-22 180 22 280 0s180 22 360 0" fill="none" stroke="#b6e3de" stroke-width="8"/></svg>',
    molen: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#a5d1c8"/><rect y="245" width="640" height="55" fill="#55794e"/><path d="M270 245l25-140h50l25 140z" fill="#9a5d3d"/><path d="M280 105h80l-40-45z" fill="#4a3d38"/><circle cx="320" cy="120" r="12" fill="#f2d68c"/><g stroke="#f5ebd4" stroke-width="12"><path d="M320 120L180 35M320 120l140 85M320 120L205 235M320 120l120-95"/></g></svg>',
    forum: '<svg viewBox="0 0 640 300" role="img"><rect width="640" height="300" fill="#a8d2cf"/><rect y="250" width="640" height="50" fill="#4d6f58"/><path d="M220 250l-18-185 62-30 175 28-22 187z" fill="#d2c8a9"/><path d="M248 88l145 18M244 127l145 18M240 166l145 18M236 205l145 18" stroke="#485b58" stroke-width="13"/><path d="M205 72l230 0" stroke="#f4d45c" stroke-width="8"/></svg>',
  };

  function showToast(message) {
    appToast.textContent = message;
    appToast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => appToast.classList.remove("is-visible"), 3200);
  }

  function stopTimer() {
    clearInterval(timerHandle);
    timerHandle = null;
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, screen]) => screen.classList.toggle("is-active", key === name));
    if (name !== "quiz") stopTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function shuffled(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapWith = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapWith]] = [copy[swapWith], copy[index]];
    }
    return copy;
  }

  function questionTheme(item) {
    const text = `${item.category} ${item.question} ${item.fact}`.toLocaleLowerCase("nl-NL");
    if (/taal|woord|dialect|grunnegs|groet|beteken|muziek|festival|eten|koek|kunst|theater|volkslied/.test(text)) return "cultuur";
    if (/kerk|toren|borg|museum|gebouw|molen|brug|orgel|architect|monument|vesting/.test(text)) return "erfgoed";
    if (/gemeente|provincie|water|diep|kanaal|wierd|landschap|dijk|park|zandrug|veen|route|haven/.test(text)) return "landschap";
    return "geschiedenis";
  }

  function allQuestions() {
    return Object.entries(quizzes)
      .filter(([key, route]) => !MIX_EXCLUSIONS.has(key) && route.questions.length)
      .flatMap(([key, route]) => route.questions.map((question) => ({ ...question, routeLabel: route.label, routeKey: key })));
  }

  function questionPool(place) {
    const provincePool = allQuestions();
    const localPool = place === "provincie"
      ? provincePool
      : quizzes[place].questions.map((question) => ({ ...question, routeLabel: quizzes[place].label, routeKey: place }));
    if (settings.category === "all") return shuffled(localPool).slice(0, 10);
    const preferred = shuffled(localPool.filter((item) => questionTheme(item) === settings.category));
    const additions = shuffled(provincePool.filter((item) => questionTheme(item) === settings.category));
    const seen = new Set();
    return [...preferred, ...additions].filter((item) => {
      if (seen.has(item.question)) return false;
      seen.add(item.question);
      return true;
    }).slice(0, 10);
  }

  function prepareQuestions() {
    const base = questionPool(selectedPlace).map((question, index) => ({
      ...question,
      difficulty: question.difficulty || ((index % 3) + 1),
    }));
    if (settings.difficulty === "beginner" || settings.child) {
      base.sort((a, b) => a.difficulty - b.difficulty);
    } else if (settings.difficulty === "expert") {
      base.sort((a, b) => b.difficulty - a.difficulty);
    }
    if (settings.mode === "duel") {
      quizQuestions = base.flatMap((question) => [{ ...question }, { ...question }]);
    } else {
      quizQuestions = base;
    }
  }

  function optionsFor(item) {
    const all = shuffled(item.options);
    if (settings.child || settings.difficulty === "beginner") {
      const correct = item.answer;
      return shuffled([correct, ...all.filter((option) => option !== correct).slice(0, 2)]);
    }
    return all;
  }

  function currentPlayerIndex() {
    return settings.mode === "duel" ? current % 2 : 0;
  }

  function totalPerPlayer() {
    return settings.mode === "duel" ? quizQuestions.length / 2 : quizQuestions.length;
  }

  function playTone(kind) {
    if (!settings.sound) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = kind === "good" ? "sine" : "triangle";
      oscillator.frequency.setValueAtTime(kind === "good" ? 540 : 190, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(kind === "good" ? 880 : 130, context.currentTime + 0.18);
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.16, context.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.24);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.25);
      oscillator.addEventListener("ended", () => context.close());
    } catch { /* Geluid is een extraatje. */ }
  }

  function setVisual(item) {
    visualPanel.replaceChildren();
    visualPanel.hidden = !item.visual;
    if (!item.visual) return;
    const figure = document.createElement("figure");
    figure.className = "question-visual-card";
    figure.setAttribute("aria-label", item.visualAlt || "Groningse illustratie");
    figure.innerHTML = LANDMARK_ART[item.visual] || "";
    visualPanel.append(figure);
  }

  function renderQuestion() {
    locked = false;
    const item = quizQuestions[current];
    const playerIndex = currentPlayerIndex();
    document.querySelector("[data-question-number]").textContent = String(current + 1);
    document.querySelector("[data-total-questions]").textContent = String(quizQuestions.length);
    document.querySelector("[data-score]").textContent = settings.mode === "duel"
      ? `${playerScores[0]}–${playerScores[1]}`
      : String(playerScores[0]);
    document.querySelector("[data-progress]").style.width = `${((current + 1) / quizQuestions.length) * 100}%`;
    document.querySelector("[data-category]").textContent = item.routeLabel ? `${item.routeLabel} · ${item.category}` : item.category;
    document.querySelector("[data-question]").textContent = item.question;
    document.querySelector("[data-route-name]").textContent = activeQuiz.label.toLocaleUpperCase("nl-NL");
    document.querySelector("[data-top-place]").textContent = activeQuiz.short;
    turnText.hidden = settings.mode !== "duel";
    turnText.textContent = settings.mode === "duel" ? `${players[playerIndex]} is aan de beurt` : "";
    speakButton.hidden = !item.speak;
    speakButton.dataset.speak = item.speak || "";
    hintButton.hidden = hintsRemaining <= 0;
    hintButton.disabled = false;
    hintsLeftText.textContent = String(hintsRemaining);
    setVisual(item);
    answers.replaceChildren();
    factPanel.classList.remove("is-correct", "is-wrong");
    factIdle.hidden = false;
    feedback.hidden = true;

    optionsFor(item).forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-button";
      button.dataset.answer = option;
      const letter = document.createElement("span");
      letter.className = "answer-letter";
      letter.textContent = String.fromCharCode(65 + index);
      const label = document.createElement("span");
      label.textContent = option;
      button.append(letter, label);
      button.addEventListener("click", () => answerQuestion(button, option));
      answers.append(button);
    });
  }

  function answerQuestion(selectedButton, selectedAnswer) {
    if (locked) return;
    locked = true;
    const item = quizQuestions[current];
    const playerIndex = currentPlayerIndex();
    const correct = selectedAnswer === item.answer;
    if (correct) playerScores[playerIndex] += 1;
    window.dispatchEvent(new CustomEvent("groninger:answer", { detail: { correct, theme: questionTheme(item) } }));
    playTone(correct ? "good" : "wrong");
    document.querySelector("[data-score]").textContent = settings.mode === "duel"
      ? `${playerScores[0]}–${playerScores[1]}`
      : String(playerScores[0]);
    answers.querySelectorAll("button").forEach((button) => {
      button.disabled = true;
      if (button.dataset.answer === item.answer) button.classList.add("is-correct");
    });
    if (!correct) selectedButton.classList.add("is-wrong");
    factIdle.hidden = true;
    feedback.hidden = false;
    factPanel.classList.add(correct ? "is-correct" : "is-wrong");
    document.querySelector("[data-feedback-label]").textContent = correct ? (settings.child ? "TOPPER!" : "GOED!") : "NET NAAST!";
    document.querySelector("[data-feedback-title]").textContent = correct ? "Dat zit wel snor." : `Het was: ${item.answer}.`;
    document.querySelector("[data-feedback-copy]").textContent = item.fact;
    nextButton.textContent = current === quizQuestions.length - 1 ? "Bekijk de uitslag" : "Volgende vraag";
    nextButton.focus();
  }

  function startTimer() {
    stopTimer();
    timerWrap.hidden = !settings.timed;
    if (!settings.timed) return;
    timerRemaining = settings.mode === "duel" ? 180 : (settings.child ? 150 : 90);
    timerText.textContent = `${timerRemaining}s`;
    timerHandle = setInterval(() => {
      timerRemaining -= 1;
      timerText.textContent = `${timerRemaining}s`;
      timerWrap.classList.toggle("is-urgent", timerRemaining <= 15);
      if (timerRemaining <= 0) {
        stopTimer();
        showToast("De tijd is om — hier is je uitslag.");
        renderResult();
      }
    }, 1000);
  }

  function getRank(result, total) {
    const ratio = total ? result / total : 0;
    if (ratio === 1) return [`${activeQuiz.label}-legende`, "Een foutloze ronde. Jij bent een wandelende lokale encyclopedie."];
    if (ratio >= 0.8) return [`${activeQuiz.label}-expert`, "Een uitstekende score. Jouw diploma is meer dan verdiend."];
    if (ratio >= (settings.child ? 0.6 : 0.7)) return [`${activeQuiz.label}-kenner`, "Geslaagd! Je lokale kennis mag gezien worden."];
    if (ratio >= 0.4) return ["nieuwsgierige Groninger", "Je bent goed op weg. Nog een ronde en dat diploma komt binnen bereik."];
    return ["lokale verkenner", "Nog geen diploma, maar wel een hoofd vol nieuwe verhalen. Probeer het gerust opnieuw."];
  }

  function passScore(total) {
    return Math.ceil(total * (settings.child ? 0.6 : 0.7));
  }

  function certificateId(name) {
    const compact = name.toLocaleUpperCase("nl-NL").replace(/[^A-Z0-9]/g, "").slice(0, 4).padEnd(4, "X");
    const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    return `${activeQuiz.short}-${date}-${certificateScore}${compact}`;
  }

  function fillDiploma() {
    document.querySelector("[data-diploma-name]").textContent = certificatePlayer;
    document.querySelector("[data-diploma-route]").textContent = activeQuiz.label;
    document.querySelector("[data-diploma-score]").textContent = String(certificateScore);
    document.querySelector("[data-diploma-total]").textContent = String(certificateTotal);
    document.querySelector("[data-diploma-date]").textContent = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
    document.querySelector("[data-diploma-id]").textContent = certificateId(certificatePlayer);
  }

  function loadScores() {
    try { return JSON.parse(localStorage.getItem("groninger-kwis-scoreboard") || "[]"); }
    catch { return []; }
  }

  function saveScore(name, value, total) {
    try {
      const scores = loadScores();
      scores.push({ name, score: value, total, route: activeQuiz.label, mode: settings.mode, difficulty: settings.difficulty, date: new Date().toISOString() });
      scores.sort((a, b) => (b.score / b.total) - (a.score / a.total) || b.score - a.score);
      localStorage.setItem("groninger-kwis-scoreboard", JSON.stringify(scores.slice(0, 50)));
    } catch { /* Privémodus kan lokale opslag blokkeren. */ }
  }

  function renderResult() {
    stopTimer();
    const total = totalPerPlayer();
    const duel = settings.mode === "duel";
    let resultName = players[0];
    let resultScore = playerScores[0];
    const duelResult = document.querySelector("[data-duel-result]");
    duelResult.hidden = !duel;

    if (duel) {
      const winner = playerScores[0] === playerScores[1] ? -1 : (playerScores[0] > playerScores[1] ? 0 : 1);
      resultName = winner === -1 ? `${players[0]} & ${players[1]}` : players[winner];
      resultScore = winner === -1 ? playerScores[0] : playerScores[winner];
      duelResult.textContent = winner === -1
        ? `Gelijkspel: ${players[0]} en ${players[1]} scoorden allebei ${playerScores[0]}/${total}.`
        : `${players[winner]} wint met ${playerScores[winner]}/${total} tegen ${playerScores[1 - winner]}/${total}.`;
      saveScore(players[0], playerScores[0], total);
      saveScore(players[1], playerScores[1], total);
    } else {
      saveScore(players[0], playerScores[0], total);
    }

    certificatePlayer = resultName;
    certificateScore = resultScore;
    certificateTotal = total;
    const [rank, message] = getRank(resultScore, total);
    const passed = resultScore >= passScore(total);
    document.querySelector("[data-final-score]").textContent = String(resultScore);
    document.querySelector("[data-final-total]").textContent = String(total);
    document.querySelector("[data-result-name]").textContent = resultName;
    document.querySelector("[data-result-route]").textContent = activeQuiz.label.toLocaleUpperCase("nl-NL");
    document.querySelector("[data-rank]").textContent = rank;
    document.querySelector("[data-result-message]").textContent = message;
    document.querySelector("[data-score-medal]").style.setProperty("--score-angle", `${(resultScore / total) * 360}deg`);
    document.querySelector("[data-open-diploma]").hidden = !passed;
    document.querySelector("[data-diploma-callout]").hidden = !passed;
    const factList = document.querySelector("[data-result-facts]");
    factList.replaceChildren(...activeQuiz.highlights.map((fact) => {
      const item = document.createElement("li");
      item.textContent = fact;
      return item;
    }));

    const routeScores = loadScores().filter((entry) => entry.route === activeQuiz.label);
    const best = routeScores.length ? routeScores[0] : { score: resultScore, total };
    document.querySelector("[data-high-score]").textContent = `Beste lokale score voor ${activeQuiz.label}: ${best.score}/${best.total}.`;
    if (passed) fillDiploma();
    window.dispatchEvent(new CustomEvent("groninger:quiz-complete", {
      detail: {
        routeKey: selectedPlace,
        routeLabel: activeQuiz.label,
        scores: settings.mode === "duel" ? [...playerScores] : [playerScores[0]],
        total,
        mode: settings.mode,
        category: settings.category,
        hintsUsed,
        passed,
      },
    }));
    showScreen("result");
  }

  function readSettings() {
    settings = {
      mode: startForm.querySelector('input[name="game-mode"]:checked')?.value || "solo",
      difficulty: document.querySelector("#difficulty").value,
      category: document.querySelector("#category-filter").value,
      child: document.querySelector("#child-mode").checked,
      timed: document.querySelector("#timed-mode").checked,
      sound: document.querySelector("#sound-mode").checked,
    };
  }

  function validateStart() {
    readSettings();
    const first = playerInput.value.trim().replace(/\s+/g, " ").slice(0, 40);
    const second = playerTwoInput.value.trim().replace(/\s+/g, " ").slice(0, 40);
    const placeChoice = startForm.querySelector('input[name="place"]:checked');
    nameError.textContent = "";
    placeError.textContent = "";
    playerInput.removeAttribute("aria-invalid");
    playerTwoInput.removeAttribute("aria-invalid");
    if (!first) {
      nameError.textContent = "Vul eerst je naam in.";
      playerInput.setAttribute("aria-invalid", "true");
      playerInput.focus();
      return false;
    }
    if (settings.mode === "duel" && !second) {
      nameError.textContent = "Vul ook de naam van speler 2 in.";
      playerTwoInput.setAttribute("aria-invalid", "true");
      playerTwoInput.focus();
      return false;
    }
    if (!placeChoice) {
      placeError.textContent = "Kies eerst een plaats of speciale route.";
      startForm.querySelector('input[name="place"]').focus();
      return false;
    }
    players = settings.mode === "duel" ? [first, second] : [first];
    selectedPlace = placeChoice.value;
    return true;
  }

  function startQuiz() {
    current = 0;
    playerScores = [0, 0];
    hintsRemaining = settings.difficulty === "expert" ? 1 : 2;
    hintsUsed = 0;
    activeQuiz = quizzes[selectedPlace];
    prepareQuestions();
    document.body.dataset.route = selectedPlace;
    showScreen("quiz");
    renderQuestion();
    startTimer();
  }

  function renderScoreboard() {
    const body = document.querySelector("[data-scoreboard-body]");
    body.replaceChildren();
    const scores = loadScores().slice(0, 20);
    if (!scores.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "Nog geen scores. Speel een route en zet de eerste neer!";
      body.append(empty);
      return;
    }
    const table = document.createElement("table");
    table.innerHTML = "<thead><tr><th>#</th><th>Speler</th><th>Route</th><th>Score</th></tr></thead>";
    const tbody = document.createElement("tbody");
    scores.forEach((entry, index) => {
      const row = document.createElement("tr");
      [String(index + 1), entry.name, entry.route, `${entry.score}/${entry.total}`].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      tbody.append(row);
    });
    table.append(tbody);
    body.append(table);
  }

  function dailyQuestion() {
    const pool = Object.entries(quizzes)
      .filter(([key, route]) => !["provincie", "foto"].includes(key) && route.questions.length)
      .flatMap(([key, route]) => route.questions.map((question) => ({ ...question, routeLabel: route.label, routeKey: key })));
    const day = new Date().toISOString().slice(0, 10);
    const seed = [...day].reduce((sum, character) => sum + character.charCodeAt(0), 0);
    return pool[seed % pool.length];
  }

  function renderDaily() {
    const item = dailyQuestion();
    const body = document.querySelector("[data-daily-body]");
    body.replaceChildren();
    const route = document.createElement("p");
    route.className = "eyebrow";
    route.textContent = `VRAAG VAN VANDAAG · ${item.routeLabel}`;
    const title = document.createElement("h3");
    title.textContent = item.question;
    const options = document.createElement("div");
    options.className = "daily-options";
    const status = document.createElement("p");
    status.className = "daily-status";
    shuffled(item.options).forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option;
      button.addEventListener("click", () => {
        options.querySelectorAll("button").forEach((itemButton) => { itemButton.disabled = true; });
        const correct = option === item.answer;
        button.classList.add(correct ? "is-correct" : "is-wrong");
        status.textContent = `${correct ? "Goed!" : `Het antwoord is ${item.answer}.`} ${item.fact}`;
        playTone(correct ? "good" : "wrong");
      }, { once: true });
      options.append(button);
    });
    body.append(route, title, options, status);
  }

  function diplomaCanvas() {
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 1100;
    const context = canvas.getContext("2d");
    context.fillStyle = "#f8f2df";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "#143d35";
    context.lineWidth = 24;
    context.strokeRect(45, 45, 1510, 1010);
    context.strokeStyle = "#d89b3c";
    context.lineWidth = 6;
    context.strokeRect(78, 78, 1444, 944);
    context.textAlign = "center";
    context.fillStyle = "#143d35";
    context.font = "700 42px Arial";
    context.fillText("DE GRONINGER KENNIS KWIS", 800, 170);
    context.fillStyle = "#b6533c";
    context.font = "italic 110px Georgia";
    context.fillText("Diploma", 800, 310);
    context.fillStyle = "#49655e";
    context.font = "32px Arial";
    context.fillText("met lokale trots uitgereikt aan", 800, 395);
    context.fillStyle = "#143d35";
    context.font = "700 76px Georgia";
    context.fillText(certificatePlayer, 800, 500);
    context.font = "34px Arial";
    context.fillText(`voor het succesvol voltooien van de ${activeQuiz.label} Kennis Kwis`, 800, 600);
    context.fillStyle = "#b6533c";
    context.font = "700 70px Arial";
    context.fillText(`${certificateScore} van de ${certificateTotal} vragen goed`, 800, 720);
    context.fillStyle = "#49655e";
    context.font = "28px Arial";
    context.fillText(new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" }).format(new Date()), 800, 845);
    context.fillText(`Diplomanummer: ${certificateId(certificatePlayer)}`, 800, 900);
    context.fillText(`© 2026 · ${PUBLIC_CONTACT_EMAIL}`, 800, 970);
    return canvas;
  }

  function diplomaBlob() {
    return new Promise((resolve) => diplomaCanvas().toBlob(resolve, "image/png"));
  }

  async function downloadDiploma() {
    const blob = await diplomaBlob();
    if (!blob) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `groninger-kennisdiploma-${certificatePlayer.toLocaleLowerCase("nl-NL").replace(/[^a-z0-9]+/g, "-")}.png`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  async function shareDiploma() {
    const blob = await diplomaBlob();
    if (!blob) return;
    const file = new File([blob], "groninger-kennisdiploma.png", { type: "image/png" });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ title: "Mijn Groninger kennisdiploma", text: `${certificatePlayer} behaalde een diploma!`, files: [file] });
      } else {
        await downloadDiploma();
        showToast("Het diploma is als afbeelding gedownload.");
      }
    } catch (error) {
      if (error?.name !== "AbortError") showToast("Delen lukte niet; download de afbeelding.");
    }
  }

  startForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validateStart()) startQuiz();
  });

  startForm.querySelectorAll('input[name="game-mode"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const duel = radio.value === "duel" && radio.checked;
      if (duel || radio.value === "solo") playerTwoWrap.hidden = !duel;
    });
  });
  startForm.querySelectorAll('input[name="place"]').forEach((radio) => radio.addEventListener("change", () => { placeError.textContent = ""; }));
  [playerInput, playerTwoInput].forEach((input) => input.addEventListener("input", () => { nameError.textContent = ""; input.removeAttribute("aria-invalid"); }));

  nextButton.addEventListener("click", () => {
    current += 1;
    if (current >= quizQuestions.length) renderResult();
    else renderQuestion();
  });

  document.querySelector("[data-restart]").addEventListener("click", startQuiz);
  document.querySelector("[data-choose-route]").addEventListener("click", () => {
    document.querySelector("[data-top-place]").textContent = `${ROUTE_COUNT} ROUTES`;
    showScreen("start");
  });
  document.querySelector("[data-home]").addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector("[data-top-place]").textContent = `${ROUTE_COUNT} ROUTES`;
    showScreen("start");
  });

  speakButton.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return showToast("Uitspraak is in deze browser niet beschikbaar.");
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speakButton.dataset.speak);
    utterance.lang = "nl-NL";
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
  });

  hintButton.addEventListener("click", () => {
    if (locked || hintsRemaining <= 0) return;
    const item = quizQuestions[current];
    const wrongButtons = shuffled([...answers.querySelectorAll("button")].filter((button) => button.dataset.answer !== item.answer && !button.hidden));
    wrongButtons.slice(0, 2).forEach((button) => {
      button.hidden = true;
      button.disabled = true;
    });
    hintsRemaining -= 1;
    hintsUsed += 1;
    hintsLeftText.textContent = String(hintsRemaining);
    hintButton.hidden = hintsRemaining <= 0;
    showToast("Twee foute antwoorden zijn weggestreept.");
  });

  document.querySelectorAll("[data-map-place]").forEach((pin) => pin.addEventListener("click", () => {
    const radio = startForm.querySelector(`input[name="place"][value="${pin.dataset.mapPlace}"]`);
    if (radio) {
      radio.checked = true;
      radio.dispatchEvent(new Event("change", { bubbles: true }));
      mapDialog.close();
      radio.closest(".place-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast(`${quizzes[pin.dataset.mapPlace].label} is gekozen.`);
    }
  }));

  const dialogBindings = [
    ["[data-open-facts]", factsDialog, "[data-close-facts]"],
    ["[data-open-map]", mapDialog, "[data-close-map]"],
    ["[data-open-daily]", dailyDialog, "[data-close-daily]", renderDaily],
    ["[data-open-scoreboard]", scoreboardDialog, "[data-close-scoreboard]", renderScoreboard],
    ["[data-open-submit]", submitDialog, "[data-close-submit]"],
    ["[data-open-terms]", termsDialog, "[data-close-terms]"],
  ];
  dialogBindings.forEach(([openSelector, dialog, closeSelector, beforeOpen]) => {
    document.querySelector(openSelector).addEventListener("click", () => { beforeOpen?.(); dialog.showModal(); });
    document.querySelector(closeSelector).addEventListener("click", () => dialog.close());
  });
  document.querySelector("[data-open-diploma]").addEventListener("click", () => diplomaDialog.showModal());
  document.querySelector("[data-close-diploma]").addEventListener("click", () => diplomaDialog.close());
  document.querySelector("[data-print-diploma]").addEventListener("click", () => window.print());
  document.querySelector("[data-download-diploma]").addEventListener("click", downloadDiploma);
  document.querySelector("[data-share-diploma]").addEventListener("click", shareDiploma);
  document.querySelector("[data-close-install]").addEventListener("click", () => installDialog.close());

  [factsDialog, diplomaDialog, installDialog, termsDialog, mapDialog, dailyDialog, scoreboardDialog, submitDialog].forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  document.querySelector("[data-submit-mail]").href = `mailto:${PUBLIC_CONTACT_EMAIL}?subject=${encodeURIComponent("Vraag voor de Groninger Kennis Kwis")}&body=${encodeURIComponent("Mijn naam:\nPlaats of onderwerp:\nMijn vraag:\nAntwoord:\nBron:\n")}`;

  document.querySelector("[data-share]").addEventListener("click", async () => {
    const status = document.querySelector("[data-share-status]");
    const text = `${certificatePlayer} scoorde ${certificateScore}/${certificateTotal} in de ${activeQuiz.label} Kennis Kwis. Welke route kies jij?`;
    try {
      if (navigator.share) await navigator.share({ title: "De Groninger Kennis Kwis", text, url: window.location.href });
      else await navigator.clipboard.writeText(`${text} ${window.location.href}`);
      status.textContent = "Je uitslag en de link zijn klaar om te delen.";
    } catch (error) {
      if (error?.name !== "AbortError") status.textContent = "Delen lukte niet. Kopieer de link uit de adresbalk.";
    }
  });

  document.querySelector("[data-share-app]").addEventListener("click", async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    const text = `Speel de Groninger Kennis Kwis: kies uit ${ROUTE_COUNT} routes, speel een duel en verdien een diploma.`;
    try {
      if (navigator.share) await navigator.share({ title: "De Groninger Kennis Kwis", text, url });
      else { await navigator.clipboard.writeText(url); showToast("De openbare link staat op je klembord."); }
    } catch (error) {
      if (error?.name !== "AbortError") showToast("Delen lukte niet. Kopieer de link uit de adresbalk.");
    }
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButton.classList.add("is-ready");
  });
  installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return installDialog.showModal();
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.classList.remove("is-ready");
    if (choice.outcome === "accepted") showToast("De app wordt op je apparaat geïnstalleerd.");
  });
  window.addEventListener("appinstalled", () => { installButton.hidden = true; showToast("De app staat op je beginscherm."); });
  if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) installButton.hidden = true;

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => showToast("Offline gebruik is op dit apparaat niet beschikbaar.")));
  }

  document.querySelector("[data-top-place]").textContent = `${ROUTE_COUNT} ROUTES`;
})();
