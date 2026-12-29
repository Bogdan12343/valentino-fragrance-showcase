import '../styles/main.css';
import { FRAGRANCES } from '../data/fragrances.js';
import { createUI } from './ui.js';
import { initMotion } from './motion.js';

const motion = initMotion();

const ui = createUI({
  initialFragranceId: FRAGRANCES[0].id,
  initialVolume: 50,
  onCrossfade: motion.crossfadeElements,
  onDrawerToggle: motion.setScrollLocked,
});

function updateDebug() {
  window.__VALENTINO_DEBUG__ = {
    ...ui.getState(),
    canvasCount: document.querySelectorAll('canvas').length,
  };
}

updateDebug();

document.addEventListener('click', () => {
  requestAnimationFrame(updateDebug);
});
