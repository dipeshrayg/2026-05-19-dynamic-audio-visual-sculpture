document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("visualCanvas");
  const ctx = canvas.getContext("2d");

  const frequencyInput = document.getElementById("frequency");
  const amplitudeInput = document.getElementById("amplitude");
  const playButton = document.getElementById("play");
  const resetButton = document.getElementById("reset");

  let audioContext = null;
  let oscillator = null;
  let gainNode = null;
  let isPlaying = false;
  let animationFrameId;

  const state = {
    frequency: parseFloat(frequencyInput.value),
    amplitude: parseFloat(amplitudeInput.value),
    colorHue: 0
  };

  // Initialize Audio
  function initAudio() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    oscillator = audioContext.createOscillator();
    gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(state.frequency, audioContext.currentTime);
    gainNode.gain.setValueAtTime(state.amplitude, audioContext.currentTime);

    oscillator.connect(gainNode).connect(audioContext.destination);
  }

  // Start/Stop Audio
  function togglePlayback() {
    if (!isPlaying) {
      if (!audioContext) {
        initAudio();
      }
      oscillator.start();
      isPlaying = true;
      playButton.textContent = "Pause";
      startVisualLoop();
    } else {
      oscillator.stop();
      oscillator = null;
      isPlaying = false;
      playButton.textContent = "Play";
      cancelAnimationFrame(animationFrameId);
    }
  }

  // Reset Parameters
  function resetParameters() {
    state.frequency = 440;
    state.amplitude = 0.5;
    state.colorHue = 0;

    frequencyInput.value = state.frequency;
    amplitudeInput.value = state.amplitude;

    updateAudioParameters();
    renderVisuals(); // Trigger a visual update on reset
  }

  function updateAudioParameters() {
    if (oscillator) {
      oscillator.frequency.setValueAtTime(state.frequency, audioContext.currentTime);
    }
    if (gainNode) {
      gainNode.gain.setValueAtTime(state.amplitude, audioContext.currentTime);
    }
  }

  // Render Visuals
  function renderVisuals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ensure canvas dimensions are set
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    state.colorHue = (state.colorHue + 1) % 360;
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, `hsl(${state.colorHue}, 100%, 50%)`);
    gradient.addColorStop(1, `hsl(${(state.colorHue + 120) % 360}, 100%, 50%)`);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const amplitudeFactor = state.amplitude * canvas.height / 2;
    const frequencyFactor = (canvas.width / state.frequency) * 10;

    ctx.beginPath();
    for (let x = 0; x < canvas.width; x++) {
      const y = canvas.height / 2 + Math.sin(x / frequencyFactor) * amplitudeFactor;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `hsl(${(state.colorHue + 240) % 360}, 100%, 50%)`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Animation Loop
  function startVisualLoop() {
    function loop() {
      renderVisuals();
      animationFrameId = requestAnimationFrame(loop);
    }
    loop();
  }

  // Event Listeners
  playButton.addEventListener("click", togglePlayback);

  resetButton.addEventListener("click", () => {
    resetParameters();
    renderVisuals();
  });

  frequencyInput.addEventListener("input", (e) => {
    state.frequency = parseFloat(e.target.value);
    updateAudioParameters();
    renderVisuals(); // Trigger visual update on frequency change
  });

  amplitudeInput.addEventListener("input", (e) => {
    state.amplitude = parseFloat(e.target.value);
    updateAudioParameters();
    renderVisuals(); // Trigger visual update on amplitude change
  });

  // Initial Rendering
  renderVisuals();
});