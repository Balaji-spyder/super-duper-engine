/**
 * OBSESSION: The Red Thread — Simplified Audio Controller
 * Uses simple HTML5 Audio elements to play WAV and MP3 files.
 * No Web Audio API oscillators, synths, or filters.
 */

class SimpleAudioEngine {
  constructor() {
    this.isMuted = false;
    this.currentAmbient = null;
    this.currentAmbientKey = null;
    this.currentAmbientTargetVolume = 0.4;
    this.isInitialized = false;

    // Asset mapping
    this.assets = {
      // Ambient Loops
      rain: 'assets/rain-and-thunder.wav',
      whispers: 'assets/Whispers.mp3',
      clockTicking: 'assets/Clock Ticking.wav',

      // Sound Effects
      doorCreak: 'assets/Door Creak.wav',
      breath: 'assets/Breath.wav',
      glassShatter: 'assets/Glass Shatter.mp3',

      // Ending Stingers
      stingerLiberation: 'assets/Gentle piano notes rising, release.wav',
      stingerConsumed: 'assets/deep-bass-wave.mp3',
      stingerTruth: 'assets/violin hit.wav',
      stingerLoop: 'assets/reversed.mp3'
    };

    // Pool of active one-shot sound effects
    this.activeSFX = [];
  }

  init() {
    if (this.isInitialized) return;
    this.isInitialized = true;
    this.createMuteUI();
  }

  // ─── PLAYBACK CONTROLS ──────────────────────────────────────

  // Play a one-shot SFX asset
  playSFX(key, volume = 0.5, duration = null) {
    if (this.isMuted) return;
    const path = this.assets[key];
    if (!path) return;

    try {
      const audio = new Audio(path);
      audio.volume = volume;
      audio.muted = this.isMuted;
      
      this.activeSFX.push(audio);
      audio.play().catch(e => console.warn(`SFX play failed: ${key}`, e));

      // Cleanup when done playing
      audio.addEventListener('ended', () => {
        this.removeSFX(audio);
      });

      // Duration cap if specified
      if (duration !== null && duration > 0) {
        setTimeout(() => {
          this.fadeOutAndStop(audio, 800);
        }, duration * 1000 - 800);
      }
    } catch (err) {
      console.error(`Error playing SFX ${key}:`, err);
    }
  }

  // Play/Transition background loops (rain, whispers, clock)
  playAmbient(key, volume = 0.4, fadeTime = 1500) {
    if (this.currentAmbientKey === key) return;

    // Fade out current loop
    if (this.currentAmbient) {
      this.fadeOutAndStop(this.currentAmbient, fadeTime);
    }

    if (!key) {
      this.currentAmbient = null;
      this.currentAmbientKey = null;
      return;
    }

    const path = this.assets[key];
    if (!path) return;

    try {
      const audio = new Audio(path);
      audio.loop = true;
      audio.volume = this.isMuted ? 0 : volume;
      audio.muted = this.isMuted;

      audio.play().catch(e => console.warn(`Ambient play failed: ${key}`, e));

      this.currentAmbient = audio;
      this.currentAmbientKey = key;
      this.currentAmbientTargetVolume = volume;
    } catch (err) {
      console.error(`Error playing ambient ${key}:`, err);
    }
  }

  // Trigger ambient track by scene mood
  updateAmbientMood(mood) {
    if (mood === 'mysterious') {
      this.playAmbient('rain', 0.25);
    } else if (mood === 'dark' || mood === 'panic') {
      this.playAmbient('whispers', 0.35);
    } else if (mood === 'tense') {
      this.playAmbient('clockTicking', 0.4);
    } else if (mood === 'calm') {
      this.playAmbient(null, 0, 2500);
    }
  }

  // ─── UTILITIES ──────────────────────────────────────────────

  fadeOutAndStop(audio, fadeTimeMs = 1000) {
    if (!audio) return;
    const startVolume = audio.volume;
    if (startVolume <= 0) {
      audio.pause();
      this.removeSFX(audio);
      return;
    }

    const interval = 50;
    const steps = Math.max(1, fadeTimeMs / interval);
    const stepVolume = startVolume / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (audio.volume > stepVolume) {
        audio.volume -= stepVolume;
      } else {
        audio.volume = 0;
      }

      if (currentStep >= steps || audio.volume <= 0) {
        clearInterval(timer);
        try {
          audio.pause();
          audio.currentTime = 0;
          this.removeSFX(audio);
        } catch (e) {}
      }
    }, interval);
  }

  removeSFX(audio) {
    const index = this.activeSFX.indexOf(audio);
    if (index > -1) {
      this.activeSFX.splice(index, 1);
    }
  }

  // ─── MUTING ─────────────────────────────────────────────────

  toggleMute() {
    this.isMuted = !this.isMuted;

    // Apply to ambient loop
    if (this.currentAmbient) {
      this.currentAmbient.muted = this.isMuted;
      this.currentAmbient.volume = this.isMuted ? 0 : this.currentAmbientTargetVolume;
    }

    // Apply to active one-shot SFX
    this.activeSFX.forEach(audio => {
      audio.muted = this.isMuted;
    });

    this.updateMuteIcon();
  }

  // ─── MUTE CONTROLS UI ───────────────────────────────────────

  createMuteUI() {
    if (document.getElementById('mute-toggle')) return;

    const btn = document.createElement('button');
    btn.id = 'mute-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Toggle Sound');
    btn.style.cssText = `
      position: fixed;
      bottom: 25px;
      right: 25px;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--glass-bg);
      backdrop-filter: blur(10px);
      border: 1px solid var(--glass-border);
      color: var(--text-secondary);
      font-size: 1.2rem;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 150;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    `;

    btn.innerHTML = `
      <svg id="sound-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      </svg>
    `;

    btn.addEventListener('click', () => this.toggleMute());
    
    // Hover styling
    btn.addEventListener('mouseenter', () => {
      btn.style.color = 'var(--text-primary)';
      btn.style.borderColor = 'var(--crimson)';
      btn.style.boxShadow = '0 0 15px var(--crimson-glow)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.color = 'var(--text-secondary)';
      btn.style.borderColor = 'var(--glass-border)';
      btn.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
    });

    document.getElementById('game-container').appendChild(btn);
  }

  updateMuteIcon() {
    const icon = document.getElementById('sound-icon');
    if (!icon) return;

    if (this.isMuted) {
      icon.innerHTML = `
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <line x1="23" y1="9" x2="17" y2="15"></line>
        <line x1="17" y1="9" x2="23" y2="15"></line>
      `;
      icon.style.color = 'var(--text-dim)';
    } else {
      icon.innerHTML = `
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      `;
      icon.style.color = 'var(--text-secondary)';
    }
  }
}

window.ObsessionAudio = new SimpleAudioEngine();
