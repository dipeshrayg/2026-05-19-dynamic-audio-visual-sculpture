# Dynamic Audio-Visual Sculpture

## Overview
Dynamic Audio-Visual Sculpture is an immersive generative art project that blends real-time audio synthesis with dynamic visual patterns. This experience is designed for users who enjoy exploring the intersection of sound and visuals, offering an interactive canvas where every adjustment creates a unique audio-visual harmony.

The project deeply integrates sound frequencies and amplitudes with evolving visual designs, creating a cohesive and responsive environment. Through intuitive controls, users can manipulate parameters, experience unpredictable feedback, and reset the canvas to start fresh.

## Features
- **Interactive Audio-Visual Feedback**: Every adjustment to audio parameters (frequency and amplitude) is mirrored in real-time within the visual patterns.
- **Generative Art Canvas**: Vibrant visuals evolve based on sound inputs, ensuring that each frame is unique.
- **User-Friendly Controls**: Simple sliders and buttons allow intuitive manipulation of audio and visuals.
- **Parameter Reset**: Return to default values anytime to begin a new exploration.

## How to Use
### Controls
#### Frequency Slider
- **Element**: `<input type='range' id='frequency'>`
- **Function**: Adjust the frequency of the sound waveform.
- **Range**: 20 Hz to 2000 Hz.
- **Impact**:
  - Higher frequency tightens visual wave oscillations.
  - Lower frequency spreads the oscillations apart.

#### Amplitude Slider
- **Element**: `<input type='range' id='amplitude'>`
- **Function**: Modify the amplitude (volume) of the sound waveform.
- **Range**: 0 to 1 (incremental by 0.01).
- **Impact**:
  - Increased amplitude enlarges pattern heights.
  - Decreased amplitude shrinks pattern heights.

#### Play Button
- **Element**: `<button id='play'>`
- **Function**: Toggle audio playback.
- **Behavior**:
  - Start audio and visuals: Button changes to "Pause," and the canvas begins animating.
  - Stop playback: Button changes back to "Play," and the visuals freeze.

#### Reset Button
- **Element**: `<button id='reset'>`
- **Function**: Reset parameters to default values.
- **Behavior**:
  - Restores frequency to 440 Hz and amplitude to 0.5.
  - Resets the visual patterns to their initial state.

### Interaction
1. Open the project in your browser.
2. Use the sliders to adjust frequency and amplitude.
3. Press the **Play** button to start audio playback and observe the corresponding visuals.
4. Experiment with parameter changes to see dynamic responses.
5. Press the **Reset** button at any time to start fresh.

## Technical Details
### Architecture
The system comprises:
1. **Audio Synthesis Engine**: Generates real-time sound waves based on user inputs.
2. **Visual Rendering Module**: Maps audio parameters to dynamic shapes, colors, and patterns on an HTML canvas.
3. **User Interface**: Provides sliders and buttons for intuitive parameter adjustment.

### Core Algorithm
- **Audio Synthesis**: Uses Web Audio API to generate sound using an oscillator and gain node.
- **Visual Mapping**:
  - Maps frequency to the wavelength of sinusoidal patterns.
  - Maps amplitude to the height of the visual oscillations.
  - Generates color gradients that evolve based on user interactions.
- **Real-Time Feedback Loop**: Synchronizes audio changes with visual updates via animation frames.

## Installation and Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/dynamic-audio-visual-sculpture.git
   ```
2. Open the `index.html` file in any modern web browser such as Chrome, Firefox, or Edge.

### Live Demo
<a href="https://github-container-url">Run in Codespaces</a>

## Requirements
- Modern web browser with Web Audio API support (e.g., Chrome, Firefox).
- JavaScript enabled.

## Contributing
This project is open-source. Contributions are welcome to enhance features, optimize performance, or improve user experience.

1. Fork the repository.
2. Create a new branch for your changes.
3. Submit a pull request with a detailed description of your updates.

## License
This project is licensed under the Apache License 2.0. See the [LICENSE](LICENSE) file for details.

## Credits
- **Developer**: Your Name (@your-github-handle)
- **Technology Stack**: HTML, CSS, JavaScript, Web Audio API
- **Inspired by**: Generative art enthusiasts and audiovisual experimentation.

---

Explore, interact, and immerse yourself in the dynamic world of audio-visual synthesis!