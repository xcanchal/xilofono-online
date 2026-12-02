(function () {
  "use strict";

  var NOTES = [
    { sol: "Do", eng: "C5", f: 523.25, col: "var(--c1)", key: "A", h: 1.00 },
    { sol: "Re", eng: "D5", f: 587.33, col: "var(--c2)", key: "S", h: 0.955 },
    { sol: "Mi", eng: "E5", f: 659.25, col: "var(--c3)", key: "D", h: 0.91 },
    { sol: "Fa", eng: "F5", f: 698.46, col: "var(--c4)", key: "F", h: 0.865 },
    { sol: "Sol", eng: "G5", f: 783.99, col: "var(--c5)", key: "G", h: 0.82 },
    { sol: "La", eng: "A5", f: 880.00, col: "var(--c6)", key: "H", h: 0.775 },
    { sol: "Si", eng: "B5", f: 987.77, col: "var(--c7)", key: "J", h: 0.735 },
    { sol: "Do'", eng: "C6", f: 1046.50, col: "var(--c8)", key: "K", h: 0.70 }
  ];

  var byName = {};
  NOTES.forEach(function (note, index) { byName[note.sol] = index; });

  var barsEl = document.getElementById("bars");
  if (!barsEl) return;

  var ctx = null;
  var active = [];
  var playToken = 0;
  var visualTimer = null;
  var useEnglish = false;
  var showKeys = false;

  function audio() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function strike(freq, when) {
    var ac = audio();
    var t = typeof when === "number" ? when : ac.currentTime;
    var out = ac.createGain();
    out.gain.setValueAtTime(0.5, t);
    out.connect(ac.destination);
    active.push(out);

    [[1, 1.0, 0.9], [3, 0.35, 0.35], [6.3, 0.12, 0.12]].forEach(function (partial) {
      var oscillator = ac.createOscillator();
      var gain = ac.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(freq * partial[0], t);
      gain.gain.setValueAtTime(partial[1], t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + partial[2]);
      oscillator.connect(gain);
      gain.connect(out);
      oscillator.start(t);
      oscillator.stop(t + partial[2] + 0.05);
      active.push(oscillator);
    });

    var len = Math.floor(ac.sampleRate * 0.02);
    var buffer = ac.createBuffer(1, len, ac.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);

    var noise = ac.createBufferSource();
    var noiseGain = ac.createGain();
    var filter = ac.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 2000;
    noiseGain.gain.setValueAtTime(0.25, t);
    noise.buffer = buffer;
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(out);
    noise.start(t);
    active.push(noise);
  }

  function silence() {
    if (!ctx) return;
    var now = ctx.currentTime;
    active.forEach(function (node) {
      try {
        if (node.gain && node.gain.cancelScheduledValues) {
          node.gain.cancelScheduledValues(now);
          node.gain.setValueAtTime(Math.max(node.gain.value, 0.0001), now);
          node.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        }
        if (node.stop) node.stop(now + 0.05);
      } catch (error) {
        /* A node can already be finished. */
      }
    });
    active = [];
  }

  var barEls = [];
  NOTES.forEach(function (note, index) {
    var bar = document.createElement("button");
    bar.type = "button";
    bar.className = "bar";
    bar.style.setProperty("--col", note.col);
    bar.style.setProperty("--scale", note.h);
    bar.setAttribute("aria-label", "Nota " + note.sol + " (" + note.eng + ")");
    bar.innerHTML = '<span class="name"></span><span class="key"></span>';
    bar.addEventListener("pointerdown", function (event) {
      event.preventDefault();
      play(index);
    });
    bar.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      play(index);
    });
    barsEl.appendChild(bar);
    barEls.push(bar);
  });

  function labels() {
    NOTES.forEach(function (note, index) {
      barEls[index].querySelector(".name").textContent = useEnglish ? note.eng : note.sol;
      barEls[index].querySelector(".key").textContent = showKeys ? note.key : "";
    });
  }
  labels();

  function play(index) {
    strike(NOTES[index].f);
    var bar = barEls[index];
    bar.classList.remove("hit");
    void bar.offsetWidth;
    bar.classList.add("hit");
    window.setTimeout(function () { bar.classList.remove("hit"); }, 130);
  }

  var keymap = {};
  NOTES.forEach(function (note, index) { keymap[note.key.toLowerCase()] = index; });
  document.addEventListener("keydown", function (event) {
    if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
    var el = document.activeElement;
    var tag = el && el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (el && el.isContentEditable)) return;
    // Enter and Space belong to the focused control. Bars play themselves on those keys.
    if (event.key === "Enter" || event.key === " ") return;
    var index = keymap[event.key.toLowerCase()];
    if (index === undefined) return;
    event.preventDefault();
    play(index);
  });

  var toggleNames = document.getElementById("toggleNames");
  if (toggleNames) {
    toggleNames.addEventListener("click", function () {
      useEnglish = !useEnglish;
      toggleNames.setAttribute("aria-pressed", String(useEnglish));
      toggleNames.textContent = useEnglish ? "Notación: C D E" : "Notación: Do Re Mi";
      labels();
    });
  }

  var toggleKeys = document.getElementById("toggleKeys");
  function paintKeysButton() {
    if (!toggleKeys) return;
    toggleKeys.setAttribute("aria-pressed", String(showKeys));
    toggleKeys.textContent = showKeys ? "Ocultar teclas" : "Mostrar teclas";
  }
  if (toggleKeys) {
    paintKeysButton();
    toggleKeys.addEventListener("click", function () {
      showKeys = !showKeys;
      paintKeysButton();
      labels();
    });
  }

  var toggleNumbers = document.getElementById("toggleNumbers");
  if (toggleNumbers) {
    document.body.classList.remove("numbers-off");
    toggleNumbers.addEventListener("click", function () {
      var hidden = document.body.classList.toggle("numbers-off");
      toggleNumbers.setAttribute("aria-pressed", String(!hidden));
      toggleNumbers.textContent = hidden ? "Mostrar números" : "Ocultar números";
    });
  }

  function clearGlows() {
    barEls.forEach(function (bar) { bar.classList.remove("glow"); });
    document.querySelectorAll(".sheet [data-i].glow").forEach(function (chip) {
      chip.classList.remove("glow");
    });
  }

  function glowEvent(event) {
    clearGlows();
    if (!event || !event.n) return;
    var index = byName[event.n];
    if (index === undefined) return;
    var bar = barEls[index];
    bar.classList.remove("glow");
    void bar.offsetWidth;
    bar.classList.add("glow");
    if (event.i === undefined || event.i === null) return;
    var chip = document.querySelector('.sheet [data-i="' + event.i + '"]');
    if (!chip) return;
    chip.classList.add("glow");
  }

  var playSongBtn = document.getElementById("playSong");
  var stopSongBtn = document.getElementById("stopSong");

  function setSongUi(playing) {
    if (playSongBtn) {
      playSongBtn.disabled = playing;
      playSongBtn.setAttribute("aria-pressed", String(playing));
    }
    if (stopSongBtn) stopSongBtn.disabled = !playing;
  }

  function stopPlayback() {
    playToken += 1;
    if (visualTimer) {
      window.clearInterval(visualTimer);
      visualTimer = null;
    }
    silence();
    clearGlows();
    setSongUi(false);
    resetHomeButtons();
  }

  var homePlayingButton = null;

  function rememberHomeLabel(button) {
    if (!button.dataset.label) button.dataset.label = button.textContent;
  }

  function resetHomeButtons() {
    homePlayingButton = null;
    document.querySelectorAll("#songs .play").forEach(function (button) {
      button.disabled = false;
      button.setAttribute("aria-pressed", "false");
      if (button.dataset.label) button.textContent = button.dataset.label;
    });
  }

  function playEvents(events, bpm, hooks) {
    hooks = hooks || {};
    stopPlayback();
    if (!events.length) return;

    var token = playToken;
    setSongUi(true);
    if (hooks.onStart) hooks.onStart();

    var ac = audio();
    var start = ac.currentTime + 0.12;
    var beat = 60 / bpm;
    var cursor = 0;
    var items = events.map(function (event) {
      var at = start + cursor;
      cursor += beat * event.d;
      return { event: event, at: at };
    });

    items.forEach(function (item) {
      if (!item.event.n) return;
      var index = byName[item.event.n];
      if (index === undefined) return;
      strike(NOTES[index].f, item.at);
    });

    var shown = -2;
    var last = items[items.length - 1];
    var endAt = last.at + beat * last.event.d;
    visualTimer = window.setInterval(function () {
      if (token !== playToken) return;
      var now = audio().currentTime;
      var current = -1;
      for (var i = 0; i < items.length; i++) {
        if (now + 0.03 >= items[i].at) current = i;
        else break;
      }
      if (current !== shown && current >= 0) {
        shown = current;
        glowEvent(items[current].event);
      }
      if (now >= endAt) {
        window.clearInterval(visualTimer);
        visualTimer = null;
        clearGlows();
        setSongUi(false);
        if (hooks.onEnd) hooks.onEnd();
      }
    }, 40);
  }

  if (playSongBtn) {
    var stage = document.getElementById("tocar");
    var songEvents = [];
    var songBpm = 100;
    try {
      songEvents = JSON.parse(stage.getAttribute("data-events") || "[]");
      songBpm = Number(stage.getAttribute("data-bpm")) || 100;
    } catch (error) {
      songEvents = [];
    }

    playSongBtn.addEventListener("click", function () {
      playEvents(songEvents, songBpm);
    });
  }

  if (stopSongBtn) {
    stopSongBtn.addEventListener("click", stopPlayback);
  }

  var homeData = document.getElementById("home-songs");
  if (homeData) {
    var homeSongs = [];
    try { homeSongs = JSON.parse(homeData.textContent); } catch (error) { homeSongs = []; }

    document.querySelectorAll("#songs .song").forEach(function (card) {
      var song = homeSongs[Number(card.getAttribute("data-song-index"))];
      var button = card.querySelector(".play");
      if (!song || !button) return;
      rememberHomeLabel(button);
      button.addEventListener("click", function () {
        if (homePlayingButton === button) {
          stopPlayback();
          return;
        }
        if (button.disabled) return;
        playEvents(song.events, song.bpm, {
          onStart: function () {
            document.querySelectorAll("#songs .play").forEach(function (play) {
              rememberHomeLabel(play);
              play.disabled = play !== button;
              play.setAttribute("aria-pressed", play === button ? "true" : "false");
            });
            button.textContent = "Parar";
            homePlayingButton = button;
          },
          onEnd: resetHomeButtons
        });
      });
    });
  }
})();
