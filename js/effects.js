/**
 * OBSESSION: The Red Thread — Visual Effects Engine
 * Handles particles, glitch, vignette, and red thread effects
 */

class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.animFrameId = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init(count = 60) {
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push(this.createParticle());
    }
    this.animate();
  }

  createParticle() {
    return {
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.2 - 0.15,
      opacity: Math.random() * 0.4 + 0.1,
      flickerSpeed: Math.random() * 0.02 + 0.005,
      flickerPhase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.85 
        ? `rgba(220, 20, 60, OPACITY)` 
        : `rgba(200, 190, 170, OPACITY)`
    };
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (const p of this.particles) {
      p.x += p.speedX;
      p.y += p.speedY;
      p.flickerPhase += p.flickerSpeed;

      const flicker = Math.sin(p.flickerPhase) * 0.2 + 0.8;
      const currentOpacity = p.opacity * flicker;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color.replace('OPACITY', currentOpacity.toFixed(3));
      this.ctx.fill();

      // Wrap around
      if (p.x < -10) p.x = this.canvas.width + 10;
      if (p.x > this.canvas.width + 10) p.x = -10;
      if (p.y < -10) {
        p.y = this.canvas.height + 10;
        p.x = Math.random() * this.canvas.width;
      }
      if (p.y > this.canvas.height + 10) {
        p.y = -10;
        p.x = Math.random() * this.canvas.width;
      }
    }

    this.animFrameId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
  }
}


class GlitchEffect {
  constructor(container) {
    this.container = container;
  }

  trigger(duration = 600) {
    this.container.classList.add('glitch-active');

    // Create scan lines overlay
    const scanlines = document.createElement('div');
    scanlines.className = 'scanlines-overlay';
    scanlines.style.cssText = `
      position: fixed; inset: 0; z-index: 200; pointer-events: none;
      background: repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(0, 0, 0, 0.15) 2px,
        rgba(0, 0, 0, 0.15) 4px
      );
      animation: scanline-scroll ${duration}ms linear;
    `;
    this.container.appendChild(scanlines);

    // RGB split flash
    const rgbFlash = document.createElement('div');
    rgbFlash.style.cssText = `
      position: fixed; inset: 0; z-index: 199; pointer-events: none;
      background: linear-gradient(
        90deg,
        rgba(255, 0, 0, 0.06) 0%,
        transparent 33%,
        rgba(0, 255, 0, 0.04) 33%,
        transparent 66%,
        rgba(0, 0, 255, 0.06) 66%,
        transparent 100%
      );
      animation: rgb-shift ${duration}ms ease-out;
    `;
    this.container.appendChild(rgbFlash);

    setTimeout(() => {
      this.container.classList.remove('glitch-active');
      scanlines.remove();
      rgbFlash.remove();
    }, duration);
  }
}


class VignetteController {
  constructor(element) {
    this.element = element;
    this.currentIntensity = 0.6;
    this.targetIntensity = 0.6;
  }

  setIntensity(value) {
    this.targetIntensity = Math.max(0.3, Math.min(1, value));
    this.smoothUpdate();
  }

  setByMood(mood) {
    const intensities = {
      'calm': 0.4,
      'mysterious': 0.55,
      'intimate': 0.6,
      'tense': 0.7,
      'dark': 0.8,
      'panic': 0.9,
      'revelation': 0.5
    };
    this.setIntensity(intensities[mood] || 0.6);
  }

  smoothUpdate() {
    const step = () => {
      const diff = this.targetIntensity - this.currentIntensity;
      if (Math.abs(diff) < 0.01) {
        this.currentIntensity = this.targetIntensity;
        this.applyStyle();
        return;
      }
      this.currentIntensity += diff * 0.05;
      this.applyStyle();
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  applyStyle() {
    const i = this.currentIntensity;
    this.element.style.background = `radial-gradient(
      ellipse at center,
      transparent 20%,
      rgba(0, 0, 0, ${(i * 0.3).toFixed(2)}) 50%,
      rgba(0, 0, 0, ${(i * 0.7).toFixed(2)}) 75%,
      rgba(0, 0, 0, ${i.toFixed(2)}) 100%
    )`;
  }
}


class RedThread {
  constructor(svgElement) {
    this.svg = svgElement;
    this.paths = [];
    this.currentLength = 0;
  }

  grow(amount = 10) {
    this.currentLength = Math.min(100, this.currentLength + amount);
    this.render();
  }

  reset() {
    this.currentLength = 0;
    this.svg.innerHTML = '';
    this.paths = [];
  }

  render() {
    this.svg.innerHTML = '';
    if (this.currentLength <= 0) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const progress = this.currentLength / 100;

    // Main thread — curves across the top of the screen
    const mainPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const endX = w * progress;
    const cp1x = endX * 0.3;
    const cp1y = 20 + Math.sin(progress * Math.PI) * 40;
    const cp2x = endX * 0.7;
    const cp2y = 10 + Math.cos(progress * Math.PI) * 30;

    mainPath.setAttribute('d', `M 0,5 C ${cp1x},${cp1y} ${cp2x},${cp2y} ${endX},8`);
    mainPath.setAttribute('stroke', '#DC143C');
    mainPath.setAttribute('stroke-width', '1.5');
    mainPath.setAttribute('fill', 'none');
    mainPath.setAttribute('opacity', (0.3 + progress * 0.5).toFixed(2));
    mainPath.style.filter = `drop-shadow(0 0 ${4 + progress * 8}px rgba(220, 20, 60, ${(0.3 + progress * 0.4).toFixed(2)}))`;

    // Animate dash
    const pathLength = endX * 1.5;
    mainPath.setAttribute('stroke-dasharray', pathLength);
    mainPath.setAttribute('stroke-dashoffset', '0');
    mainPath.style.transition = 'all 1.5s ease-out';

    this.svg.appendChild(mainPath);

    // Add smaller fraying threads at high obsession
    if (progress > 0.5) {
      for (let i = 0; i < 3; i++) {
        const fray = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const frayX = endX * (0.6 + i * 0.15);
        const frayY = 5 + (i + 1) * 12 * (progress - 0.5);
        fray.setAttribute('d', `M ${frayX},8 Q ${frayX + 20},${frayY} ${frayX + 40},${frayY + 5}`);
        fray.setAttribute('stroke', '#DC143C');
        fray.setAttribute('stroke-width', '0.8');
        fray.setAttribute('fill', 'none');
        fray.setAttribute('opacity', ((progress - 0.5) * 0.6).toFixed(2));
        fray.style.filter = 'drop-shadow(0 0 4px rgba(220, 20, 60, 0.3))';
        this.svg.appendChild(fray);
      }
    }
  }
}


class HeartbeatEffect {
  constructor(container) {
    this.container = container;
    this.intervalId = null;
    this.isActive = false;
  }

  start(bpm = 72) {
    if (this.isActive) return;
    this.isActive = true;
    const interval = (60 / bpm) * 1000;

    this.intervalId = setInterval(() => {
      this.pulse();
    }, interval);
  }

  pulse() {
    const overlay = document.getElementById('screen-overlay');
    if (!overlay) return;

    overlay.style.transition = 'opacity 0.1s ease-in';
    overlay.style.opacity = '0.06';

    setTimeout(() => {
      overlay.style.transition = 'opacity 0.3s ease-out';
      overlay.style.opacity = '0';
    }, 100);

    // Double beat
    setTimeout(() => {
      overlay.style.transition = 'opacity 0.08s ease-in';
      overlay.style.opacity = '0.04';
      setTimeout(() => {
        overlay.style.transition = 'opacity 0.5s ease-out';
        overlay.style.opacity = '0';
      }, 80);
    }, 200);
  }

  stop() {
    this.isActive = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  setBPM(mood) {
    this.stop();
    const bpms = {
      'calm': 60,
      'mysterious': 72,
      'intimate': 80,
      'tense': 95,
      'dark': 85,
      'panic': 120,
      'revelation': 70
    };
    this.start(bpms[mood] || 72);
  }
}


// Screen fade transitions
class ScreenTransition {
  constructor(overlay) {
    this.overlay = overlay;
  }

  async fadeToBlack(duration = 800) {
    return new Promise(resolve => {
      this.overlay.style.transition = `opacity ${duration}ms ease-in`;
      this.overlay.style.opacity = '1';
      this.overlay.style.pointerEvents = 'all';
      setTimeout(resolve, duration);
    });
  }

  async fadeFromBlack(duration = 800) {
    return new Promise(resolve => {
      this.overlay.style.transition = `opacity ${duration}ms ease-out`;
      this.overlay.style.opacity = '0';
      this.overlay.style.pointerEvents = 'none';
      setTimeout(resolve, duration);
    });
  }

  async crossfade(callback, fadeDuration = 800) {
    await this.fadeToBlack(fadeDuration);
    if (callback) callback();
    await new Promise(r => setTimeout(r, 200));
    await this.fadeFromBlack(fadeDuration);
  }
}


// Export all effects globally
window.ObsessionEffects = {
  ParticleSystem,
  GlitchEffect,
  VignetteController,
  RedThread,
  HeartbeatEffect,
  ScreenTransition
};
