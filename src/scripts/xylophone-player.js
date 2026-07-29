(function () {
  'use strict';

  const configElement = document.getElementById('xylophone-config');
  if (!configElement) return;

  const config = JSON.parse(configElement.textContent || '{}');
  const notes = [
    { solfege: 'Do', letter: 'C', pitch: 'C5', frequency: 523.25, color: 'var(--c1)', key: 'A', height: 1 },
    { solfege: 'Re', letter: 'D', pitch: 'D5', frequency: 587.33, color: 'var(--c2)', key: 'S', height: 0.94 },
    { solfege: 'Mi', letter: 'E', pitch: 'E5', frequency: 659.25, color: 'var(--c3)', key: 'D', height: 0.88 },
    { solfege: 'Fa', letter: 'F', pitch: 'F5', frequency: 698.46, color: 'var(--c4)', key: 'F', height: 0.82 },
    { solfege: 'Sol', letter: 'G', pitch: 'G5', frequency: 783.99, color: 'var(--c5)', key: 'G', height: 0.76 },
    { solfege: 'La', letter: 'A', pitch: 'A5', frequency: 880, color: 'var(--c6)', key: 'H', height: 0.7 },
    { solfege: 'Si', letter: 'B', pitch: 'B5', frequency: 987.77, color: 'var(--c7)', key: 'J', height: 0.64 },
    { solfege: "Do'", letter: 'C', pitch: 'C6', frequency: 1046.5, color: 'var(--c8)', key: 'K', height: 0.58 },
  ];
  const songs = [
    { sequence: [1, 1, 5, 5, 6, 6, 5, null, 4, 4, 3, 3, 2, 2, 1, null], bpm: 170 },
    { sequence: [1, 2, 3, 1, null, 1, 2, 3, 1, null, 3, 4, 5, null, 3, 4, 5, null], bpm: 190 },
    { sequence: [3, 3, 4, 5, null, 5, 4, 3, 2, null, 1, 1, 2, 3, null, 3, 2, 2, null], bpm: 200 },
  ];

  let audioContext;
  function getAudioContext() {
    if (!audioContext) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioContext = new AudioContext();
    }
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  }

  function strike(frequency) {
    const context = getAudioContext();
    const startTime = context.currentTime;
    const output = context.createGain();
    output.gain.setValueAtTime(0.5, startTime);
    output.connect(context.destination);

    [[1, 1, 0.9], [3, 0.35, 0.35], [6.3, 0.12, 0.12]].forEach((partial) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency * partial[0], startTime);
      gain.gain.setValueAtTime(partial[1], startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + partial[2]);
      oscillator.connect(gain);
      gain.connect(output);
      oscillator.start(startTime);
      oscillator.stop(startTime + partial[2] + 0.05);
    });

    const bufferLength = context.sampleRate * 0.02;
    const buffer = context.createBuffer(1, bufferLength, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < bufferLength; index += 1) {
      data[index] = (Math.random() * 2 - 1) * (1 - index / bufferLength);
    }
    const noise = context.createBufferSource();
    const noiseGain = context.createGain();
    const highPass = context.createBiquadFilter();
    highPass.type = 'highpass';
    highPass.frequency.value = 2000;
    noiseGain.gain.setValueAtTime(0.25, startTime);
    noise.buffer = buffer;
    noise.connect(highPass);
    highPass.connect(noiseGain);
    noiseGain.connect(output);
    noise.start(startTime);
  }

  const barsElement = document.getElementById('bars');
  const notationButton = document.getElementById('toggleNames');
  const keysButton = document.getElementById('toggleKeys');
  if (!barsElement || !notationButton || !keysButton) return;

  const barElements = [];
  let useLetters = config.defaultNotation === 'letters';
  let showKeys = true;

  function noteAriaLabel(note) {
    return config.noteAriaLabel
      .replace('{solfege}', note.solfege)
      .replace('{letter}', note.letter)
      .replace('{pitch}', note.pitch);
  }

  notes.forEach((note, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bar';
    button.style.setProperty('--col', note.color);
    button.style.setProperty('--scale', note.height);
    button.setAttribute('aria-label', noteAriaLabel(note));
    button.innerHTML = '<span class="name"></span><span class="key"></span>';
    button.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      play(index);
    });
    barsElement.appendChild(button);
    barElements.push(button);
  });

  function updateLabels() {
    notes.forEach((note, index) => {
      barElements[index].querySelector('.name').textContent = useLetters ? note.letter : note.solfege;
      barElements[index].querySelector('.key').textContent = showKeys ? note.key : '';
    });
    notationButton.textContent = useLetters ? config.notationLetters : config.notationSolfege;
    notationButton.setAttribute('aria-pressed', String(useLetters));
    keysButton.textContent = showKeys ? config.keysVisible : config.keysHidden;
    keysButton.setAttribute('aria-pressed', String(showKeys));
  }

  function play(index) {
    strike(notes[index].frequency);
    const bar = barElements[index];
    bar.classList.remove('hit');
    void bar.offsetWidth;
    bar.classList.add('hit');
    window.setTimeout(() => bar.classList.remove('hit'), 130);
  }

  updateLabels();

  const keymap = {};
  notes.forEach((note, index) => {
    keymap[note.key.toLowerCase()] = index;
  });
  document.addEventListener('keydown', (event) => {
    if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
    const tagName = document.activeElement?.tagName;
    if (tagName === 'INPUT' || tagName === 'TEXTAREA') return;
    const index = keymap[event.key.toLowerCase()];
    if (index !== undefined) play(index);
  });

  notationButton.addEventListener('click', () => {
    useLetters = !useLetters;
    updateLabels();
  });
  keysButton.addEventListener('click', () => {
    showKeys = !showKeys;
    updateLabels();
  });

  let playing = false;
  document.querySelectorAll('#song-player .song').forEach((card) => {
    const song = songs[Number(card.getAttribute('data-song-index'))];
    const button = card.querySelector('.play');
    if (!song || !button) return;
    button.addEventListener('click', () => {
      if (playing) return;
      playing = true;
      document.querySelectorAll('.play').forEach((playButton) => {
        playButton.disabled = true;
      });
      getAudioContext();
      const beat = 60000 / song.bpm;
      song.sequence.forEach((degree, sequenceIndex) => {
        window.setTimeout(() => {
          if (degree) {
            const noteIndex = degree - 1;
            play(noteIndex);
            barElements[noteIndex].classList.add('glow');
            window.setTimeout(() => barElements[noteIndex].classList.remove('glow'), beat * 0.8);
          }
          if (sequenceIndex === song.sequence.length - 1) {
            window.setTimeout(() => {
              playing = false;
              document.querySelectorAll('.play').forEach((playButton) => {
                playButton.disabled = false;
              });
            }, beat);
          }
        }, sequenceIndex * beat);
      });
    });
  });
})();
