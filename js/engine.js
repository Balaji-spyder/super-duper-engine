/**
 * OBSESSION: The Red Thread — Core Narrative Engine
 * Manages game state, scene rendering, typewriter text, and transitions
 */

class NarrativeEngine {
  constructor() {
    // DOM References
    this.dom = {
      gameContainer: document.getElementById('game-container'),
      titleScreen: document.getElementById('title-screen'),
      startBtn: document.getElementById('start-btn'),
      sceneBackground: document.getElementById('scene-background'),
      narrativePanel: document.getElementById('narrative-panel'),
      narrativeText: document.getElementById('narrative-text'),
      choicesContainer: document.getElementById('choices-container'),
      obsessionFill: document.getElementById('obsession-fill'),
      chapterOverlay: document.getElementById('chapter-overlay'),
      chapterTitle: document.getElementById('chapter-title-text'),
      endingScreen: document.getElementById('ending-screen'),
      endingTitle: document.getElementById('ending-title'),
      endingText: document.getElementById('ending-text'),
      replayBtn: document.getElementById('replay-btn'),
      screenOverlay: document.getElementById('screen-overlay'),
      particleCanvas: document.getElementById('particle-canvas'),
      vignetteOverlay: document.getElementById('vignette-overlay'),
      redThreadSvg: document.getElementById('red-thread-svg'),
      loadingScreen: document.getElementById('loading-screen')
    };

    // Game State
    this.state = {
      currentScene: null,
      obsession: 0,
      choicesMade: [],
      path: [], // scene history
      isTransitioning: false,
      currentChapter: null,
      typingInProgress: false,
      currentTextIndex: 0
    };

    // Effects
    const { ParticleSystem, GlitchEffect, VignetteController, RedThread, HeartbeatEffect, ScreenTransition } = window.ObsessionEffects;
    this.particles = new ParticleSystem(this.dom.particleCanvas);
    this.glitch = new GlitchEffect(this.dom.gameContainer);
    this.vignette = new VignetteController(this.dom.vignetteOverlay);
    this.redThread = new RedThread(this.dom.redThreadSvg);
    this.heartbeat = new HeartbeatEffect(this.dom.gameContainer);
    this.transition = new ScreenTransition(this.dom.screenOverlay);

    // Typewriter
    this.typewriterTimers = [];

    // Bind events
    this.dom.startBtn.addEventListener('click', () => this.startGame());
    this.dom.replayBtn.addEventListener('click', () => this.restartGame());

    // Keyboard support
    document.addEventListener('keydown', (e) => this.handleKeypress(e));
  }

  // ─── INITIALIZATION ─────────────────────────────────────────

  async init() {
    // Preload images
    const storyData = window.STORY_DATA;
    const imagePromises = [];

    for (const scene of Object.values(storyData.scenes)) {
      if (scene.background) {
        const img = new Image();
        img.src = `assets/${scene.background}`;
        imagePromises.push(new Promise(resolve => {
          img.onload = resolve;
          img.onerror = resolve; // Don't block on missing images
        }));
      }
    }

    await Promise.all(imagePromises);

    // Start particles
    this.particles.init(50);
    this.vignette.setIntensity(0.5);

    // Hide loading, show title
    if (this.dom.loadingScreen) {
      this.dom.loadingScreen.style.opacity = '0';
      setTimeout(() => {
        this.dom.loadingScreen.style.display = 'none';
      }, 500);
    }
  }

  // ─── GAME FLOW ──────────────────────────────────────────────

  async startGame() {
    // Initialize audio context on first user click
    if (window.ObsessionAudio) {
      window.ObsessionAudio.init();
    }

    this.dom.titleScreen.style.opacity = '0';
    this.dom.titleScreen.style.pointerEvents = 'none';

    setTimeout(() => {
      this.dom.titleScreen.style.display = 'none';
    }, 1000);

    this.heartbeat.setBPM('mysterious');

    await new Promise(r => setTimeout(r, 500));
    this.loadScene(window.STORY_DATA.startScene);
  }

  async restartGame() {
    // Reset state
    this.state = {
      currentScene: null,
      obsession: 0,
      choicesMade: [],
      path: [],
      isTransitioning: false,
      currentChapter: null,
      typingInProgress: false,
      currentTextIndex: 0
    };

    // Fade out audio on restart
    if (window.ObsessionAudio) {
      window.ObsessionAudio.playAmbient(null, 0, 1.0);
    }

    // Reset UI
    this.redThread.reset();
    this.updateObsessionMeter();
    this.dom.endingScreen.classList.remove('visible');
    this.dom.endingScreen.removeAttribute('data-ending');

    await this.transition.fadeToBlack(600);

    // Show title screen again
    this.dom.titleScreen.style.display = 'flex';
    this.dom.titleScreen.style.pointerEvents = 'all';

    await this.transition.fadeFromBlack(600);

    this.dom.titleScreen.style.opacity = '1';
    this.heartbeat.stop();
  }

  // ─── SCENE MANAGEMENT ──────────────────────────────────────

  async loadScene(sceneId) {
    if (this.state.isTransitioning) return;
    this.state.isTransitioning = true;

    const storyData = window.STORY_DATA;
    const scene = storyData.scenes[sceneId];

    if (!scene) {
      console.error(`Scene not found: ${sceneId}`);
      this.state.isTransitioning = false;
      return;
    }

    // Check if this is an ending
    if (storyData.endings.includes(sceneId)) {
      await this.showEnding(scene);
      this.state.isTransitioning = false;
      return;
    }

    // Store in path
    this.state.path.push(sceneId);
    this.state.currentScene = scene;

    // Update obsession
    if (scene.obsessionDelta) {
      this.state.obsession = Math.max(0, Math.min(100, this.state.obsession + scene.obsessionDelta));
      this.updateObsessionMeter();
      this.redThread.grow(scene.obsessionDelta);
    }

    // Hide narrative panel during transition
    this.dom.narrativePanel.classList.remove('visible');
    this.clearTypewriter();
    this.dom.choicesContainer.innerHTML = '';

    // Chapter change check
    const showChapter = scene.chapterTitle && scene.chapter !== this.state.currentChapter;

    if (showChapter) {
      this.state.currentChapter = scene.chapter;
    }

    // Determine transition type
    const useGlitch = scene.glitch;

    if (useGlitch) {
      this.glitch.trigger(500);
      await new Promise(r => setTimeout(r, 200));
    }

    // Transition
    await this.transition.crossfade(() => {
      this.setBackground(scene);
      this.vignette.setByMood(scene.mood);
      this.heartbeat.setBPM(scene.mood);

      // Dynamic Ambient Audio updates (background music/loops start immediately)
      if (window.ObsessionAudio) {
        window.ObsessionAudio.updateAmbientMood(scene.mood);
      }
    }, useGlitch ? 400 : 800);

    // Show chapter title if needed
    if (showChapter) {
      await this.showChapterTitle(scene.chapterTitle);
    }

    // Wait a beat then show narrative
    await new Promise(r => setTimeout(r, 400));

    // Show narrative panel
    this.dom.narrativePanel.classList.add('visible');
    this.state.currentTextIndex = 0;

    // Start typewriter for first paragraph
    await this.typewriteSceneText(scene);

    this.state.isTransitioning = false;
  }

  setBackground(scene) {
    if (scene.backgroundCSS) {
      this.dom.sceneBackground.style.backgroundImage = 'none';
      this.dom.sceneBackground.style.background = scene.backgroundCSS;
    } else if (scene.background) {
      this.dom.sceneBackground.style.background = 'none';
      this.dom.sceneBackground.style.backgroundImage = `url('assets/${scene.background}')`;
    } else {
      this.dom.sceneBackground.style.backgroundImage = 'none';
      this.dom.sceneBackground.style.background = 'var(--bg-void)';
    }
  }

  // ─── CHAPTER TITLE ─────────────────────────────────────────

  async showChapterTitle(title) {
    this.dom.chapterTitle.textContent = title;
    this.dom.chapterOverlay.classList.add('visible');

    await new Promise(r => setTimeout(r, 2500));

    this.dom.chapterOverlay.classList.remove('visible');

    await new Promise(r => setTimeout(r, 500));
  }

  // ─── TYPEWRITER ────────────────────────────────────────────

  async typewriteSceneText(scene) {
    const texts = scene.text;
    this.dom.narrativeText.innerHTML = '';

    for (let i = 0; i < texts.length; i++) {
      if (i > 0) {
        // Add spacing between paragraphs
        const br = document.createElement('div');
        br.style.height = '1em';
        this.dom.narrativeText.appendChild(br);
      }

      const p = document.createElement('p');
      p.className = 'narrative-paragraph';
      this.dom.narrativeText.appendChild(p);

      await this.typewriteText(p, texts[i]);

      // Brief pause between paragraphs
      if (i < texts.length - 1) {
        await new Promise(r => setTimeout(r, 400));
      }
    }

    // Show choices after all text is displayed
    if (scene.choices && scene.choices.length > 0) {
      await new Promise(r => setTimeout(r, 600));
      this.showChoices(scene.choices);
    }
  }

  typewriteText(element, text) {
    return new Promise(resolve => {
      this.state.typingInProgress = true;
      let charIndex = 0;
      const speed = 28; // ms per character

      // Add cursor
      const cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      cursor.textContent = '|';

      const type = () => {
        if (charIndex < text.length) {
          // Remove cursor temporarily
          if (cursor.parentNode) cursor.remove();

          // Handle character
          const char = text[charIndex];
          element.insertAdjacentText('beforeend', char);
          element.appendChild(cursor);

          charIndex++;

          // Variable speed: slower at punctuation
          let nextSpeed = speed;
          if (['.', '!', '?'].includes(char)) nextSpeed = speed * 6;
          else if ([',', ';', ':'].includes(char)) nextSpeed = speed * 3;
          else if (char === '—') nextSpeed = speed * 4;
          else if (char === '"') nextSpeed = speed * 2;

          const timerId = setTimeout(type, nextSpeed);
          this.typewriterTimers.push(timerId);
        } else {
          // Typing complete — remove cursor after a moment
          setTimeout(() => {
            if (cursor.parentNode) cursor.remove();
          }, 1500);
          this.state.typingInProgress = false;
          resolve();
        }
      };

      type();

      // Store skip function
      this._skipCurrentTypewriter = () => {
        this.clearTypewriter();
        if (cursor.parentNode) cursor.remove();
        element.textContent = text;
        this.state.typingInProgress = false;
        resolve();
      };
    });
  }

  clearTypewriter() {
    for (const id of this.typewriterTimers) {
      clearTimeout(id);
    }
    this.typewriterTimers = [];
    this._skipCurrentTypewriter = null;
  }

  // ─── CHOICES ───────────────────────────────────────────────

  showChoices(choices) {
    this.dom.choicesContainer.innerHTML = '';

    choices.forEach((choice, index) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = choice.text;
      btn.style.animationDelay = `${index * 0.15}s`;

      btn.addEventListener('click', () => {
        if (this.state.isTransitioning) return;
        this.makeChoice(choice, index);
      });

      // Hover effect enhancement
      btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateX(8px)';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateX(0)';
      });

      this.dom.choicesContainer.appendChild(btn);
    });
  }

  async makeChoice(choice, index) {
    // Record choice
    this.state.choicesMade.push({
      scene: this.state.currentScene.id,
      choiceIndex: index,
      choiceText: choice.text
    });

    // Apply choice-specific obsession delta
    if (choice.obsessionDelta) {
      this.state.obsession = Math.max(0, Math.min(100, this.state.obsession + choice.obsessionDelta));
      this.updateObsessionMeter();
      this.redThread.grow(choice.obsessionDelta);
    }

    // Disable all choice buttons
    const buttons = this.dom.choicesContainer.querySelectorAll('.choice-btn');
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === index) {
        btn.classList.add('selected');
      } else {
        btn.style.opacity = '0.3';
        btn.style.transform = 'translateX(-20px)';
      }
    });

    // Brief pause for dramatic effect
    await new Promise(r => setTimeout(r, 800));

    // Navigate to next scene
    this.loadScene(choice.target);
  }

  // ─── OBSESSION METER ───────────────────────────────────────

  updateObsessionMeter() {
    const pct = Math.max(0, Math.min(100, this.state.obsession));
    this.dom.obsessionFill.style.width = `${pct}%`;

    // Intensify glow at high obsession
    if (pct > 70) {
      this.dom.obsessionFill.style.boxShadow = `0 0 15px rgba(220, 20, 60, 0.6), 0 0 30px rgba(220, 20, 60, 0.3)`;
    } else if (pct > 40) {
      this.dom.obsessionFill.style.boxShadow = `0 0 10px rgba(220, 20, 60, 0.4)`;
    }
  }

  // ─── ENDINGS ───────────────────────────────────────────────

  async showEnding(scene) {
    this.heartbeat.stop();

    // Determine ending type from scene id
    const endingType = scene.id.replace('ending_', '');

    // Glitch on dark endings
    if (scene.glitch) {
      this.glitch.trigger(800);
      await new Promise(r => setTimeout(r, 300));
    }

    // Fade out narrative panel
    this.dom.narrativePanel.classList.remove('visible');

    // Transition to ending
    await this.transition.crossfade(() => {
      this.setBackground(scene);
      this.vignette.setByMood(scene.mood);

      // Stop background loops immediately during transition
      if (window.ObsessionAudio) {
        window.ObsessionAudio.playAmbient(null, 0, 1.5);
      }
    }, 1200);

    // Show chapter title
    await this.showChapterTitle(scene.chapterTitle);

    // Set ending content
    this.dom.endingTitle.textContent = scene.chapterTitle;
    this.dom.endingScreen.setAttribute('data-ending', endingType);

    // Set ending color
    const colors = {
      'liberation': '#e8c547',
      'consumed': '#DC143C',
      'truth': '#C9A96E',
      'loop': '#4a6cf7'
    };
    this.dom.endingTitle.style.color = colors[endingType] || 'var(--gold)';
    this.dom.endingTitle.style.textShadow = `0 0 40px ${colors[endingType]}44`;

    // Build ending text with typewriter
    this.dom.endingText.innerHTML = '';
    this.dom.endingScreen.classList.add('visible');

    await new Promise(r => setTimeout(r, 800));

    // Type the ending text
    const texts = scene.text;
    for (let i = 0; i < texts.length; i++) {
      if (i > 0) {
        const br = document.createElement('div');
        br.style.height = '0.8em';
        this.dom.endingText.appendChild(br);
      }
      const p = document.createElement('p');
      this.dom.endingText.appendChild(p);
      await this.typewriteText(p, texts[i]);
      await new Promise(r => setTimeout(r, 300));
    }

    // Play ending stinger & special SFX after text completes
    // Play ending stinger after text completes
    if (window.ObsessionAudio) {
      if (endingType === 'truth') {
        window.ObsessionAudio.playSFX('stingerTruth', 0.85, 10.0); // limit 2.5m violin hit to 10s
      } else if (endingType === 'liberation') {
        window.ObsessionAudio.playSFX('stingerLiberation', 0.8, 12.0); // limit to 12s
      } else if (endingType === 'consumed') {
        window.ObsessionAudio.playSFX('stingerConsumed', 0.8, 8.0); // limit to 8s
      } else if (endingType === 'loop') {
        window.ObsessionAudio.playSFX('stingerLoop', 0.75, 8.0); // limit to 8s
      }
    }

    // Show replay button
    await new Promise(r => setTimeout(r, 1000));
    this.dom.replayBtn.style.opacity = '1';
    this.dom.replayBtn.style.transform = 'translateY(0)';

    // Save completion
    this.saveEnding(endingType);
  }

  // ─── SAVE / LOAD ──────────────────────────────────────────

  saveEnding(endingType) {
    try {
      const saved = JSON.parse(localStorage.getItem('obsession_endings') || '[]');
      if (!saved.includes(endingType)) {
        saved.push(endingType);
        localStorage.setItem('obsession_endings', JSON.stringify(saved));
      }
    } catch (e) {
      // Silent fail — localStorage might not be available
    }
  }

  getUnlockedEndings() {
    try {
      return JSON.parse(localStorage.getItem('obsession_endings') || '[]');
    } catch (e) {
      return [];
    }
  }

  // ─── KEYBOARD ──────────────────────────────────────────────

  handleKeypress(e) {
    // Space/Enter to skip typewriter
    if ((e.key === ' ' || e.key === 'Enter') && this.state.typingInProgress && this._skipCurrentTypewriter) {
      e.preventDefault();
      this._skipCurrentTypewriter();
    }

    // Number keys to select choices
    if (['1', '2', '3'].includes(e.key)) {
      const index = parseInt(e.key) - 1;
      const buttons = this.dom.choicesContainer.querySelectorAll('.choice-btn:not(:disabled)');
      if (buttons[index]) {
        buttons[index].click();
      }
    }
  }
}


// ─── BOOT ─────────────────────────────────────────────────────

window.addEventListener('DOMContentLoaded', async () => {
  const engine = new NarrativeEngine();
  await engine.init();
  window.gameEngine = engine; // Expose for debugging
});
