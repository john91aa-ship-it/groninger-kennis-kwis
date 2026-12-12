(() => {
  "use strict";

  const BEST_KEY = "groninger-memory-best-v1";
  const levels = {
    easy: { label: "Makkelijk", pairs: 6, columns: 4 },
    normal: { label: "Normaal", pairs: 8, columns: 4 },
    expert: { label: "Expert", pairs: 12, columns: 6 },
  };
  const icons = [
    { id: "martini", symbol: "♜", label: "Martinitoren", color: "#b94d3b" },
    { id: "borg", symbol: "◆", label: "Menkemaborg", color: "#795780" },
    { id: "boog", symbol: "⌒", label: "De Boog", color: "#267c83" },
    { id: "molen", symbol: "✣", label: "Molen", color: "#d37d2f" },
    { id: "wierde", symbol: "▲", label: "Wierde", color: "#587a4a" },
    { id: "haven", symbol: "⚓", label: "Haven", color: "#2e6f99" },
    { id: "peerd", symbol: "♞", label: "Peerd van Ome Loeks", color: "#9b5b3e" },
    { id: "forum", symbol: "▦", label: "Forum Groningen", color: "#51657b" },
    { id: "nienoord", symbol: "◉", label: "Nienoord", color: "#8d6a32" },
    { id: "keukens", symbol: "⌂", label: "Hangende keukens", color: "#9a5266" },
    { id: "delfzijl", symbol: "▰", label: "Delfzijl", color: "#377d8c" },
    { id: "moi", symbol: "MOI", label: "Grunneger toal", color: "#a44436" },
  ];

  const dialog = document.querySelector("[data-memory-dialog]");
  const board = document.querySelector("[data-memory-board]");
  const levelInputs = [...document.querySelectorAll("[data-memory-level-option]")];
  const soundToggle = document.querySelector("[data-memory-sound]");
  const result = document.querySelector("[data-memory-result]");
  const nameInput = document.querySelector("#player-name");
  const nameError = document.querySelector("[data-name-error]");
  let state = null;
  let timerId = null;
  let audioContext = null;
  let roundToken = 0;

  function shuffled(items) {
    const resultItems = [...items];
    for (let index = resultItems.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [resultItems[index], resultItems[swap]] = [resultItems[swap], resultItems[index]];
    }
    return resultItems;
  }

  function loadBest() {
    try { return JSON.parse(localStorage.getItem(BEST_KEY) || "{}"); }
    catch { return {}; }
  }

  function saveBest(best) {
    try { localStorage.setItem(BEST_KEY, JSON.stringify(best)); }
    catch { /* Het spel blijft werken als lokale opslag uitstaat. */ }
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const rest = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${rest}`;
  }

  function elapsedSeconds() {
    return state?.startedAt ? Math.floor((Date.now() - state.startedAt) / 1000) : 0;
  }

  function updateHud() {
    const config = levels[state.level];
    document.querySelector("[data-memory-moves]").textContent = String(state.moves);
    document.querySelector("[data-memory-matches]").textContent = String(state.matches);
    document.querySelector("[data-memory-total]").textContent = String(config.pairs);
    document.querySelector("[data-memory-time]").textContent = formatTime(elapsedSeconds());
    const best = loadBest()[state.level];
    document.querySelector("[data-memory-best]").textContent = best ? `${best.moves} zetten · ${formatTime(best.seconds)}` : "Nog geen record";
    const progress = (state.matches / config.pairs) * 100;
    document.querySelector("[data-memory-progress]").style.width = `${progress}%`;
    const progressWrap = document.querySelector("[data-memory-progress-wrap]");
    progressWrap.setAttribute("aria-valuemax", String(config.pairs));
    progressWrap.setAttribute("aria-valuenow", String(state.matches));
  }

  function startTimer() {
    if (state.startedAt) return;
    state.startedAt = Date.now();
    timerId = window.setInterval(updateHud, 500);
  }

  function stopTimer() {
    if (timerId) window.clearInterval(timerId);
    timerId = null;
  }

  function tone(frequency, duration = 0.1, delay = 0) {
    if (!soundToggle.checked) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + delay;
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.02);
    } catch { /* Geluid is een extraatje. */ }
  }

  function setCardOpen(index, open) {
    const cardState = state.deck[index];
    cardState.open = open;
    const card = board.querySelector(`[data-memory-index="${index}"]`);
    card.classList.toggle("is-open", open || cardState.matched);
    card.setAttribute("aria-label", open || cardState.matched ? `${cardState.item.label}, open` : `Gesloten kaart ${index + 1}`);
  }

  function markMatched(first, second) {
    [first, second].forEach((index) => {
      state.deck[index].matched = true;
      const card = board.querySelector(`[data-memory-index="${index}"]`);
      card.classList.add("is-matched");
      card.disabled = true;
    });
  }

  function isBetterScore(score, previous) {
    return !previous || score.moves < previous.moves || (score.moves === previous.moves && score.seconds < previous.seconds);
  }

  function finishGame() {
    stopTimer();
    state.locked = true;
    const seconds = elapsedSeconds();
    const score = { moves: state.moves, seconds };
    const bestScores = loadBest();
    const isRecord = isBetterScore(score, bestScores[state.level]);
    if (isRecord) {
      bestScores[state.level] = score;
      saveBest(bestScores);
    }
    updateHud();
    document.querySelector("[data-memory-result-title]").textContent = `Geweldig gespeeld, ${state.player}!`;
    document.querySelector("[data-memory-result-moves]").textContent = String(state.moves);
    document.querySelector("[data-memory-result-time]").textContent = formatTime(seconds);
    document.querySelector("[data-memory-record]").textContent = isRecord
      ? `Nieuw record op niveau ${levels[state.level].label}!`
      : "Alle Groningse iconen zitten weer op hun plek.";
    result.hidden = false;
    tone(523, 0.14);
    tone(659, 0.14, 0.13);
    tone(784, 0.22, 0.26);
    window.dispatchEvent(new CustomEvent("groninger:memory-win", {
      detail: { level: state.level, moves: state.moves, seconds, pairs: levels[state.level].pairs },
    }));
  }

  function flipCard(index) {
    if (!state || state.locked) return;
    const card = state.deck[index];
    if (card.open || card.matched) return;
    startTimer();
    setCardOpen(index, true);
    tone(330, 0.07);

    if (state.first === null) {
      state.first = index;
      document.querySelector("[data-memory-status]").textContent = "Kies nu de tweede kaart.";
      return;
    }

    const first = state.first;
    state.first = null;
    state.moves += 1;
    state.locked = true;
    updateHud();
    const token = roundToken;

    if (state.deck[first].item.id === card.item.id) {
      state.matches += 1;
      markMatched(first, index);
      document.querySelector("[data-memory-status]").textContent = `Paar gevonden: ${card.item.label}!`;
      tone(523, 0.09);
      tone(659, 0.13, 0.08);
      updateHud();
      window.setTimeout(() => {
        if (token !== roundToken) return;
        state.locked = false;
        if (state.matches === levels[state.level].pairs) finishGame();
      }, 320);
      return;
    }

    document.querySelector("[data-memory-status]").textContent = "Geen paar. Kijk goed waar ze liggen.";
    tone(196, 0.16);
    window.setTimeout(() => {
      if (token !== roundToken) return;
      setCardOpen(first, false);
      setCardOpen(index, false);
      state.locked = false;
      document.querySelector("[data-memory-status]").textContent = "Probeer een nieuw paar.";
    }, 850);
  }

  function createCard(cardState, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "memory-card";
    button.dataset.memoryIndex = String(index);
    button.dataset.pair = cardState.item.id;
    button.style.setProperty("--card-color", cardState.item.color);
    button.setAttribute("aria-label", `Gesloten kaart ${index + 1}`);

    const back = document.createElement("span");
    back.className = "memory-card-back";
    back.innerHTML = "<b>GK</b><small>GRONINGEN</small>";
    const face = document.createElement("span");
    face.className = "memory-card-face";
    const symbol = document.createElement("b");
    symbol.className = "memory-symbol";
    symbol.textContent = cardState.item.symbol;
    const label = document.createElement("span");
    label.textContent = cardState.item.label;
    face.append(symbol, label);
    button.append(back, face);
    button.addEventListener("click", () => flipCard(index));
    return button;
  }

  function newGame() {
    stopTimer();
    roundToken += 1;
    const level = levelInputs.find((input) => input.checked)?.value || "normal";
    const config = levels[level];
    const selected = icons.slice(0, config.pairs);
    const deck = shuffled(selected.flatMap((item) => [
      { item, open: false, matched: false },
      { item, open: false, matched: false },
    ]));
    state = {
      level,
      deck,
      first: null,
      moves: 0,
      matches: 0,
      locked: false,
      startedAt: null,
      player: nameInput.value.trim(),
    };
    result.hidden = true;
    document.querySelector("[data-memory-player]").textContent = state.player;
    document.querySelector("[data-memory-status]").textContent = "Draai twee kaarten om en zoek de paren.";
    board.className = `memory-board level-${level}`;
    board.style.setProperty("--memory-cols", String(config.columns));
    board.replaceChildren(...deck.map(createCard));
    updateHud();
  }

  function openGame() {
    const player = nameInput.value.trim();
    if (!player) {
      nameError.textContent = "Vul eerst je naam in om Groninger memory te spelen.";
      nameInput.setAttribute("aria-invalid", "true");
      nameInput.scrollIntoView({ behavior: "smooth", block: "center" });
      nameInput.focus();
      return;
    }
    nameError.textContent = "";
    nameInput.removeAttribute("aria-invalid");
    dialog.showModal();
    newGame();
  }

  function closeGame() {
    stopTimer();
    roundToken += 1;
    dialog.close();
  }

  document.querySelector("[data-open-memory]").addEventListener("click", openGame);
  document.querySelector("[data-close-memory]").addEventListener("click", closeGame);
  document.querySelector("[data-memory-new]").addEventListener("click", newGame);
  document.querySelector("[data-memory-again]").addEventListener("click", newGame);
  document.querySelector("[data-memory-finish]").addEventListener("click", closeGame);
  levelInputs.forEach((input) => input.addEventListener("change", newGame));
  dialog.addEventListener("cancel", () => {
    stopTimer();
    roundToken += 1;
  });
})();
