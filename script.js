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

  // Set canvas dimensions once — never resize inside the draw loop
  function resizeCanvas() {
    const w = canvas.parentElement.clientWidth || 800;
    const h = Math.round(w * 0.6);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }
  resizeCanvas();
  window.addEventListener("resize", () => { resizeCanvas(); renderVisuals(); });

  // Initialize Audio — always creates a fresh oscillator+gain pair
  function initAudio() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume suspended context (browser autoplay policy)
    if (audioContext.state === "suspended") {
      audioContext.resume();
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
      // Always create a fresh oscillator — stopped nodes cannot be restarted
      initAudio();
      oscillator.start();
      isPlaying = true;
      playButton.textContent = "Pause";
      startVisualLoop();
    } else {
      oscillator.stop();
      oscillator = null;
      gainNode = null;
      isPlaying = false;
      playButton.textContent = "Play";
      cancelAnimationFrame(animationFrameId);
    }
  }

  // Reset Parameters
  function resetParameters() {
    // Stop audio if playing
    if (isPlaying) {
      oscillator.stop();
      oscillator = null;
      gainNode = null;
      isPlaying = false;
      playButton.textContent = "Play";
      cancelAnimationFrame(animationFrameId);
    }

    state.frequency = 440;
    state.amplitude = 0.5;
    state.colorHue = 0;

    frequencyInput.value = state.frequency;
    amplitudeInput.value = state.amplitude;

    renderVisuals();
  }

  function updateAudioParameters() {
    if (oscillator && audioContext) {
      oscillator.frequency.setValueAtTime(state.frequency, audioContext.currentTime);
    }
    if (gainNode && audioContext) {
      gainNode.gain.setValueAtTime(state.amplitude, audioContext.currentTime);
    }
  }

  // Render Visuals — never touches canvas.width/height
  function renderVisuals() {
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    state.colorHue = (state.colorHue + 1) % 360;
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, `hsl(${state.colorHue}, 100%, 50%)`);
    gradient.addColorStop(1, `hsl(${(state.colorHue + 120) % 360}, 100%, 50%)`);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    const amplitudeFactor = state.amplitude * h / 2;
    const frequencyFactor = (w / state.frequency) * 10;

    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const y = h / 2 + Math.sin(x / frequencyFactor) * amplitudeFactor;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `hsl(${(state.colorHue + 240) % 360}, 100%, 50%)`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Animation Loop
  function startVisualLoop() {
    cancelAnimationFrame(animationFrameId);
    function loop() {
      renderVisuals();
      animationFrameId = requestAnimationFrame(loop);
    }
    loop();
  }

  // Event Listeners
  playButton.addEventListener("click", togglePlayback);
  resetButton.addEventListener("click", resetParameters);

  frequencyInput.addEventListener("input", (e) => {
    state.frequency = parseFloat(e.target.value);
    updateAudioParameters();
    if (!isPlaying) renderVisuals();
  });

  amplitudeInput.addEventListener("input", (e) => {
    state.amplitude = parseFloat(e.target.value);
    updateAudioParameters();
    if (!isPlaying) renderVisuals();
  });

  // Initial Rendering — draw immediately on load
  renderVisuals();
});
