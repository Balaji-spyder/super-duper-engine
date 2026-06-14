# 🎭 OBSESSION — An Interactive Narrative Web Experience

A dark, psychological thriller web game inspired by the movie *Obsession*. The player navigates a branching narrative of desire, secrets, and dangerous choices — each decision pulling them deeper into an inescapable web of obsession.

## Concept & Vision

### 🎬 Theme
The website channels the suffocating, seductive atmosphere of *Obsession* — a world where every choice feels loaded, every glance hides a secret, and the line between desire and destruction blurs. The visual language draws from neo-noir cinema: deep shadows, crimson accents, flickering lights, and whispered text that appears like intrusive thoughts.

### 🎮 Game Concept: **"The Red Thread"**
> *"Some connections can't be broken. Some shouldn't have been made."*

The player takes on the role of **Alex**, a successful art curator who receives a mysterious invitation to an exclusive gallery showing. What begins as an ordinary evening spirals into a night of obsessive encounters, hidden motives, and irreversible choices.

**Genre**: Interactive psychological thriller / visual novel
**Playtime**: ~15-20 minutes per playthrough
**Replayability**: 4 distinct endings based on choices

### 🌳 Narrative Structure (Branching Paths)

```mermaid
graph TD
    A["🎭 PROLOGUE<br/>The Invitation"] --> B["ACT I<br/>The Gallery"]
    B --> C{"First Choice<br/>Who do you approach?"}
    C -->|"The Artist"| D["Path of Fascination"]
    C -->|"The Stranger"| E["Path of Shadows"]
    D --> F{"Deeper Choice<br/>Trust or Investigate?"}
    E --> G{"Deeper Choice<br/>Follow or Flee?"}
    F -->|"Trust"| H["ACT II: Surrender"]
    F -->|"Investigate"| I["ACT II: Revelation"]
    G -->|"Follow"| J["ACT II: The Descent"]
    G -->|"Flee"| K["ACT II: Escape Attempt"]
    H --> L{"Final Choice"}
    I --> L
    J --> M{"Final Choice"}
    K --> M
    L -->|"Let Go"| N["🔴 ENDING: Liberation"]
    L -->|"Hold On"| O["⚫ ENDING: Consumed"]
    M -->|"Confront"| P["🟡 ENDING: Truth"]
    M -->|"Vanish"| Q["🔵 ENDING: The Loop"]
```

---

## Proposed Technical Architecture

### Technology Stack
| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Structure | HTML5 | Semantic, accessible |
| Styling | Vanilla CSS | Full control over cinematic animations |
| Logic | Vanilla JavaScript | No framework overhead, full control over narrative engine |
| Fonts | Google Fonts (Playfair Display, Inter) | Elegant, thriller-appropriate typography |
| Assets | AI-generated imagery | Atmospheric scene backgrounds |

### File Structure

```
c:\Users\balaj\OneDrive\Desktop\New folder\
├── index.html          # Main entry point & game container
├── css/
│   └── style.css       # Complete design system & animations
├── js/
│   ├── engine.js       # Core narrative engine (scene management, transitions, state)
│   ├── story.js        # All story data (scenes, choices, dialogue)
│   └── effects.js      # Visual effects (glitch, typewriter, particles, ambiance)
└── assets/
    └── (AI-generated scene images)
```

---

## Proposed Changes

### Core Design System

#### [NEW] [style.css](file:///c:/Users/balaj/OneDrive/Desktop/New%20folder/css/style.css)
- **Color Palette**: Deep blacks (`#0a0a0a`), blood crimson (`#8B0000` → `#DC143C`), smoke grey (`#1a1a1a`), gold accents (`#C9A96E`)
- **Typography**: Playfair Display for narrative text (serif, dramatic), Inter for UI/choices (clean, modern)
- **Animations**:
  - `typewriter` — text appears letter by letter like whispered thoughts
  - `pulse-glow` — crimson pulsing on key elements
  - `fade-slide` — cinematic scene transitions with parallax depth
  - `glitch` — screen distortion during intense moments
  - `floating-particles` — ambient dust/light particles
- **Layout**: Full-viewport immersive design, centered narrative panel with glassmorphism
- **Responsive**: Adapts from mobile to ultrawide

---

### Narrative Engine

#### [NEW] [engine.js](file:///c:/Users/balaj/OneDrive/Desktop/New%20folder/js/engine.js)
The core game engine handling:
- **Scene Management**: Load scenes with text, choices, backgrounds, and effects
- **State Tracking**: Track player choices, relationship scores, and path taken
- **Transition System**: Cinematic fades, glitch cuts, and slow dissolves between scenes
- **Save/Resume**: LocalStorage-based progress saving
- **Typewriter Renderer**: Character-by-character text reveal with variable speed (slow for tension, fast for panic)
- **Audio Ambiance Controller**: Ambient sound cues via Web Audio API (heartbeat, whispers, static)
- **Ending Calculator**: Determines which of the 4 endings the player reaches based on accumulated choices

#### [NEW] [story.js](file:///c:/Users/balaj/OneDrive/Desktop/New%20folder/js/story.js)
The complete story data in structured format:
- **~25 scenes** across Prologue, Act I, Act II, and Endings
- Each scene contains: narrative text, character dialogue, background image reference, ambient mood, available choices
- Choice consequences tracked via hidden "obsession meter" and "clarity meter"
- 4 distinct endings with unique epilogue text and visual treatment

#### [NEW] [effects.js](file:///c:/Users/balaj/OneDrive/Desktop/New%20folder/js/effects.js)
Cinematic visual effects:
- **Particle System**: Floating dust motes, ember-like particles
- **Screen Glitch**: RGB split, scan lines, static noise during tense moments
- **Vignette**: Dynamic darkening of screen edges based on narrative tension
- **Red Thread**: Animated SVG lines that connect between choices, visualizing the "thread of obsession"
- **Heartbeat Effect**: Screen subtly pulses like a heartbeat during climactic scenes

---

### Main Page

#### [NEW] [index.html](file:///c:/Users/balaj/OneDrive/Desktop/New%20folder/index.html)
- **Title Screen**: Cinematic opening with the title "OBSESSION" rendered in large Playfair Display, with a subtle glitch animation and the tagline fading in
- **Game Container**: Full-screen immersive viewport
  - Scene background (full bleed, with parallax)
  - Narrative text panel (glassmorphism card, centered)
  - Choice buttons (appear with staggered animation)
  - Obsession meter (subtle red thread growing at the top)
- **Ending Screen**: Unique visual treatment per ending
- **Credits/Replay**: Option to restart and explore different paths

---

## Key Visual Features

### 🎨 Atmosphere & Mood
| Element | Implementation |
|---------|---------------|
| **Dark Cinematic UI** | Near-black backgrounds with strategic crimson lighting |
| **Glassmorphism Panels** | Frosted glass narrative containers with subtle backdrop blur |
| **Typewriter Text** | Narrative text appears character by character |
| **Glitch Transitions** | Screen tears and RGB splits between intense scenes |
| **Particle Ambiance** | Floating dust/ember particles throughout |
| **Pulsing Red Thread** | Visual metaphor for obsession growing, appears at screen edges |
| **Dynamic Vignette** | Screen edges darken as tension increases |
| **Choice Hover Effects** | Buttons glow crimson on hover with a pulse animation |

### 🖼️ Scene Imagery
AI-generated atmospheric images for key scenes:
- The Gallery (dark, luxurious art gallery with crimson lighting)
- The Encounter (two silhouettes in dramatic lighting)  
- The Descent (spiraling staircase, noir shadows)
- Each ending gets a unique final image




