(function () {
  "use strict";

  var FREQUENCIES = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
  var BEAT = 60000 / 170;
  var audioContext = null;
  var playing = false;

  function audio() {
    if (!audioContext) {
      var AudioContext = window.AudioContext || window.webkitAudioContext;
      audioContext = new AudioContext();
    }
    if (audioContext.state === "suspended") audioContext.resume();
    return audioContext;
  }

  function strike(frequency) {
    var context = audio();
    var startTime = context.currentTime;
    var output = context.createGain();
    output.gain.setValueAtTime(0.5, startTime);
    output.connect(context.destination);

    [[1, 1, 0.9], [3, 0.35, 0.35], [6.3, 0.12, 0.12]].forEach(function (partial) {
      var oscillator = context.createOscillator();
      var gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency * partial[0], startTime);
      gain.gain.setValueAtTime(partial[1], startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + partial[2]);
      oscillator.connect(gain);
      gain.connect(output);
      oscillator.start(startTime);
      oscillator.stop(startTime + partial[2] + 0.05);
    });

    var bufferLength = context.sampleRate * 0.02;
    var buffer = context.createBuffer(1, bufferLength, context.sampleRate);
    var data = buffer.getChannelData(0);
    for (var index = 0; index < bufferLength; index += 1) {
      data[index] = (Math.random() * 2 - 1) * (1 - index / bufferLength);
    }
    var noise = context.createBufferSource();
    var noiseGain = context.createGain();
    var highPass = context.createBiquadFilter();
    highPass.type = "highpass";
    highPass.frequency.value = 2000;
    noiseGain.gain.setValueAtTime(0.25, startTime);
    noise.buffer = buffer;
    noise.connect(highPass);
    highPass.connect(noiseGain);
    noiseGain.connect(output);
    noise.start(startTime);
  }

  function frequencyForChip(chip) {
    var configuredFrequency = Number(chip.getAttribute("data-frequency"));
    if (configuredFrequency > 0) return configuredFrequency;

    for (var index = 0; index < FREQUENCIES.length; index += 1) {
      if (chip.classList.contains("c" + (index + 1))) return FREQUENCIES[index];
    }
    return null;
  }

  function repeatCount(row) {
    var configuredRepeat = Number(row.getAttribute("data-repeat"));
    if (configuredRepeat > 0) return configuredRepeat;

    var repeatLabel = row.querySelector(".rep");
    var match = repeatLabel && repeatLabel.textContent.match(/\d+/);
    return match ? Number(match[0]) : 1;
  }

  function buildSequence(sheet) {
    var sequence = [];
    sheet.querySelectorAll(".row").forEach(function (row) {
      var rowSequence = [];
      Array.prototype.forEach.call(row.children, function (element) {
        if (element.classList.contains("chip")) rowSequence.push(element);
        if (element.classList.contains("gap")) rowSequence.push(null);
      });
      for (var count = 0; count < repeatCount(row); count += 1) {
        sequence = sequence.concat(rowSequence);
        sequence.push(null);
      }
    });
    return sequence;
  }

  document.querySelectorAll(".listen-song").forEach(function (button) {
    var sheetSelector = button.getAttribute("data-sheet-target");
    var sheet = sheetSelector
      ? document.querySelector(sheetSelector)
      : document.querySelector(".note-card.sheet");
    if (!sheet) return;

    var sequence = buildSequence(sheet);
    if (!sequence.length) return;
    var idleLabel = button.getAttribute("data-idle-label") || button.textContent;
    var playingLabel = button.getAttribute("data-playing-label") || idleLabel;

    button.addEventListener("click", function () {
      if (playing) return;
      playing = true;
      button.disabled = true;
      button.textContent = playingLabel;
      audio();

      sequence.forEach(function (chip, index) {
        window.setTimeout(function () {
          if (chip) {
            var frequency = frequencyForChip(chip);
            if (frequency) strike(frequency);
            chip.classList.add("glow");
            window.setTimeout(function () {
              chip.classList.remove("glow");
            }, BEAT * 0.72);
          }
          if (index === sequence.length - 1) {
            window.setTimeout(function () {
              playing = false;
              button.disabled = false;
              button.textContent = idleLabel;
            }, BEAT);
          }
        }, index * BEAT);
      });
    });
  });
})();

