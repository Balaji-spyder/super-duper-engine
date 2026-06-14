/**
 * OBSESSION: The Red Thread — Complete Narrative Story Data
 * Branching narrative with 4 distinct endings.
 */

window.STORY_DATA = {
  startScene: 'prologue',
  endings: ['ending_liberation', 'ending_consumed', 'ending_truth', 'ending_loop'],
  scenes: {
    // ─── PROLOGUE ─────────────────────────────────────────────
    'prologue': {
      id: 'prologue',
      chapter: 'PROLOGUE',
      chapterTitle: 'The Invitation',
      background: 'title_screen.png',
      backgroundCSS: null,
      mood: 'mysterious',
      glitch: false,
      obsessionDelta: 0,
      text: [
        "The red envelope sat on the dark mahogany desk like a fresh wound. It had no postage stamps, no return address, and your name was written in a elegant, looping hand that felt disturbingly familiar.",
        "Inside was a single card of heavy, textured cotton. The Velvet Archive, it read, inviting you to an exclusive private collection showing tonight. You’ve curated art in this city for a decade, yet you've never heard of the Velvet Archive. No address was printed—only a set of coordinates, and a line embossed in gold foil at the bottom:",
        "\"Some threads, once pulled, cannot be released.\"",
        "A sudden draft made the windows rattle, chilling the room. An inexplicable urge took hold. You grabbed your coat. You didn't know why, but you knew you couldn't stay."
      ],
      choices: [
        {
          text: "Follow the coordinates into the night",
          target: 'gallery_arrival',
          obsessionDelta: 10
        }
      ]
    },

    // ─── ACT I: THE GALLERY ────────────────────────────────────
    'gallery_arrival': {
      id: 'gallery_arrival',
      chapter: 'ACT I',
      chapterTitle: 'The Velvet Archive',
      background: 'gallery_scene.png',
      backgroundCSS: null,
      mood: 'mysterious',
      glitch: false,
      obsessionDelta: 5,
      text: [
        "The coordinates led to an unmarked iron door in a forgotten alley behind the old theater district. Pushing it open, the cold dampness of the street vanished, replaced by a warm, heavy atmosphere smelling of jasmine, old oil paints, and a metallic tang.",
        "The Velvet Archive was breathtaking. Deep crimson walls rose into vaulted ceilings, illuminated by spotlights that seemed to pool on the floor like liquid gold. The abstract paintings on display didn't just hang—they felt alive, their textures shifting slightly when viewed from the corner of your eye.",
        "As you walk deeper, you realize you are not alone. Two figures draw your focus, standing out from the sparse, murmuring crowd. Near a canvas in the far corner, a woman with paint-flecked hands works with feverish intensity. Near the central archway, a tall man in a tailored dark coat watches you, his eyes reflecting the crimson glow."
      ],
      choices: [
        {
          text: "Approach the artist painting in the corner",
          target: 'meet_artist',
          obsessionDelta: 5
        },
        {
          text: "Follow the stranger watching you from the shadows",
          target: 'meet_stranger',
          obsessionDelta: 15
        }
      ]
    },

    // ─── ARTIST PATH: MEET MAREN ────────────────────────────────
    'meet_artist': {
      id: 'meet_artist',
      chapter: 'ACT I',
      chapterTitle: 'The Portrait',
      background: 'encounter_scene.png',
      backgroundCSS: null,
      mood: 'intimate',
      glitch: false,
      obsessionDelta: 5,
      text: [
        "She doesn't look up as you approach. Her brush strokes are violent yet precise, layering thick crimson paint onto a canvas. Up close, the image makes your breath catch. It's a silhouette standing before a red envelope. It is a painting of your evening.",
        "\"You came,\" she says quietly, her voice a low, raspy melody. She turns to face you, her dark eyes intensely focused. \"I'm Maren. I've been trying to capture this moment. The transition. The exact second before curiosity hardens into obsession.\"",
        "She steps closer, smelling of turpentine and rain. \"I have more to show you. My true work is downstairs. It's not for the general public, but you... you are different. You are the reason I paint. Do you want to see?\""
      ],
      choices: [
        {
          text: "Trust Maren and descend into the private studio",
          target: 'artist_trust',
          obsessionDelta: 20
        },
        {
          text: "Slip away while she's distracted to investigate the studio",
          target: 'artist_investigate',
          obsessionDelta: -5
        }
      ]
    },

    // ─── ARTIST PATH: TRUST (SURRENDER) ──────────────────────────
    'artist_trust': {
      id: 'artist_trust',
      chapter: 'ACT II',
      chapterTitle: 'Surrender',
      background: 'descent_scene.png',
      backgroundCSS: null,
      mood: 'intimate',
      glitch: false,
      obsessionDelta: 15,
      text: [
        "You follow Maren down a narrow, winding wooden staircase. The walls here are lined with mirrors, refracting your reflections into infinite, shadowed paths. The air grows warmer, carrying the steady, rhythmic sound of a heartbeat.",
        "At the bottom, she unlocks a heavy oak door. The room inside is lit by a single crimson spotlight. Standing on dozens of easels are paintings—dozens of them. Every single one is a portrait of you.",
        "You sleeping. You working at your desk. You walking in the rain. Some of these portraits date back months, others years. \"It isn't stalking,\" Maren whispers, her hand gently touching your arm. Her fingers are cold. \"It's devotion. I paint what I cannot stop seeing. What binds me to this world. Tell me you feel it too.\"",
        "The shear scale of the surveillance should terrify you. Yet, looking at the detail, the warmth, the sheer adoration in every brush stroke, you feel a strange, intoxicating comfort. You have never been so completely, deeply seen."
      ],
      choices: [
        {
          text: "Accept this connection. Let go of your fear.",
          target: 'ending_liberation',
          obsessionDelta: 25
        },
        {
          text: "This is madness. Cling to your reality and escape.",
          target: 'ending_consumed',
          obsessionDelta: -10
        }
      ]
    },

    // ─── ARTIST PATH: INVESTIGATE (REVELATION) ───────────────────
    'artist_investigate': {
      id: 'artist_investigate',
      chapter: 'ACT II',
      chapterTitle: 'The Surveillance',
      background: 'gallery_scene.png',
      backgroundCSS: null,
      mood: 'tense',
      glitch: true,
      obsessionDelta: 5,
      text: [
        "You decline Maren's invitation with a tight nod, backing away as she turns back to her canvas. When her back is fully turned, you slip past a heavy velvet curtain on the side of the room, entering her private office.",
        "It is not an artist's studio. It is an investigation room. Pinboard walls are covered in photographs of you, your colleagues, your apartment. Red threads stretch across the map, linking your life events to the Velvet Archive.",
        "But among the maps, you find a diary open on the desk. The handwriting is rushed, panicked. *'Dorian is watching them,'* it reads. *'He's pulling the threads tighter. I am painting the portraits to warn them. If they trust the gallery, Dorian will trap them in the loop. I have to make them see.'*",
        "A floorboard creaks behind you. You spin around, your heart hammering against your ribs. The shadow of a figure stands outside the curtain. Time is running out."
      ],
      choices: [
        {
          text: "Trust Maren't warning. Let go of the fear and find her.",
          target: 'ending_liberation',
          obsessionDelta: 10
        },
        {
          text: "Trust no one. Hold onto your sanity and run.",
          target: 'ending_consumed',
          obsessionDelta: -15
        }
      ]
    },

    // ─── STRANGER PATH: MEET DORIAN ──────────────────────────────
    'meet_stranger': {
      id: 'meet_stranger',
      chapter: 'ACT I',
      chapterTitle: 'The Shadows',
      background: 'stranger_scene.png',
      backgroundCSS: null,
      mood: 'dark',
      obsessionDelta: 10,
      text: [
        "You walk toward the archway. The stranger steps out of the shadows, his presence commanding and magnetic. He holds two glasses of dark, blood-red wine. He offers one to you.",
        "\"I was wondering if you would find the door, Alex,\" he says, his voice smooth and resonant like smoke. He knows your name. \"I am Dorian. I have curated the Velvet Archive for a very long time. We only invite those whose minds are... receptive. Receptive to the patterns of obsession.\"",
        "He points toward a hidden door set flush into the crimson wall. It has no handle, only a keyhole wrapped in a tangled pattern of metal thread. \"Behind this door lies the true nature of the Archive. The source of the thread. Shall we walk?\""
      ],
      choices: [
        {
          text: "Take the wine and follow Dorian through the door",
          target: 'stranger_follow',
          obsessionDelta: 20
        },
        {
          text: "Refuse the wine and try to flee the gallery",
          target: 'stranger_flee',
          obsessionDelta: -5
        }
      ]
    },

    // ─── STRANGER PATH: FOLLOW (THE DESCENT) ──────────────────────
    'stranger_follow': {
      id: 'stranger_follow',
      chapter: 'ACT II',
      chapterTitle: 'The Descent',
      background: 'descent_scene.png',
      backgroundCSS: null,
      mood: 'dark',
      glitch: true,
      obsessionDelta: 15,
      text: [
        "The hidden door swings open silently. You step into a vast, vertical shaft. A stone spiral staircase descends into a pitch-black abyss, lit only by flickering red lamps that cast long, distorted shadows.",
        "As you walk down, you notice the walls are carved with thousands of names. You stop, cold horror washing over you as you find your own name, carved deeply into the stone, dated with tonight's date.",
        "\"The Archive feeds on the energy of obsession,\" Dorian explains from behind you, his hand resting on your shoulder. It feels heavy, freezing. \"Every name here is someone who couldn't turn back. But you have a choice, Alex. You can descend to the bottom and confront the source of the thread, or you can try to slip away, to become nothing but a ghost in the system.\""
      ],
      choices: [
        {
          text: "Confront whatever waits at the bottom of the abyss",
          target: 'ending_truth',
          obsessionDelta: 15
        },
        {
          text: "Try to vanish into the shadows, slipping the threads",
          target: 'ending_loop',
          obsessionDelta: -15
        }
      ]
    },

    // ─── STRANGER PATH: FLEE (ESCAPE ATTEMPT) ─────────────────────
    'stranger_flee': {
      id: 'stranger_flee',
      chapter: 'ACT II',
      chapterTitle: 'The Maze',
      background: 'gallery_scene.png',
      backgroundCSS: null,
      mood: 'panic',
      glitch: true,
      obsessionDelta: 10,
      text: [
        "You turn on your heel and sprint back toward the entrance. But the unmarked iron door is gone. In its place is a seamless crimson wall. The gallery has changed. The hallways loop back on themselves in impossible geometry.",
        "The other guests are frozen in place, glass cups halfway to their mouths, wearing static, painted smiles. The art pieces on the walls now show your face, screaming, running, panicked.",
        "Dorian's voice echoes from the walls, whispering from every direction at once. \"No one leaves the Archive. The thread is already tied. You must complete the loop.\" Ahead of you, a glowing white light shines behind a tearing canvas, while to your left, a dark, silent corridor beckons."
      ],
      choices: [
        {
          text: "Tear the canvas and confront the light",
          target: 'ending_truth',
          obsessionDelta: 10
        },
        {
          text: "Run blindly into the dark corridor",
          target: 'ending_loop',
          obsessionDelta: -10
        }
      ]
    },

    // ─── ENDINGS ──────────────────────────────────────────────
    
    // 🔴 ENDING: LIBERATION
    'ending_liberation': {
      id: 'ending_liberation',
      chapter: 'ENDING',
      chapterTitle: 'Liberation',
      background: 'liberation_ending.png',
      backgroundCSS: null,
      mood: 'calm',
      glitch: false,
      text: [
        "You choose to stop running. You choose to accept the connection, to trust Maren and the terrifying beauty of being fully known. The suffocating weight in your chest lifts, replaced by a profound, peaceful stillness.",
        "As your fingers touch hers, the crimson walls of the Velvet Archive begin to crack and flake away like dry paint. The mirrors shatter, not with violence, but with a soft sound like melting ice. The red thread between you doesn't bind; it anchors.",
        "Warm, golden dawn light pierces the shadows, dissolving the gallery into mist. You stand on the wet pavement of the city street, the morning sun warming your skin. Beside you, Maren smiles, her fingers laced in yours.",
        "You reach into your pocket and pull out the red envelope. The card is blank. The obsession has faded, leaving only a genuine, unburdened truth. You are free."
      ]
    },

    // ⚫ ENDING: CONSUMED
    'ending_consumed': {
      id: 'ending_consumed',
      chapter: 'ENDING',
      chapterTitle: 'Consumed',
      background: null,
      backgroundCSS: 'radial-gradient(ellipse at center, #1a0000 0%, #050505 70%)',
      mood: 'dark',
      glitch: true,
      text: [
        "You try to hold onto your identity, to resist the pull, but you cannot escape your own mind. The suspicion and fear curdle, turning the fascination into a suffocating, blinding prison.",
        "The crimson walls of the gallery begin to close in. The red threads mapping your life fly off the walls, wrapping around your wrists, your chest, your throat. They tighten, growing warm, sinking into your skin until they are indistinguishable from veins.",
        "Your voice is trapped in your throat. Your muscles freeze. You look out into the gallery, and realize your perspective has changed. You are looking through glass.",
        "On the wall of the Velvet Archive, a new portrait hangs. A beautiful, haunting oil painting of a curator, their face frozen in a permanent, silent scream of terror. Maren stands before it, brush in hand, smiling at her masterpiece."
      ]
    },

    // 🟡 ENDING: TRUTH
    'ending_truth': {
      id: 'ending_truth',
      chapter: 'ENDING',
      chapterTitle: 'The Mirror of Truth',
      background: null,
      backgroundCSS: 'radial-gradient(ellipse at center, #1a1500 0%, #050505 70%)',
      mood: 'revelation',
      glitch: false,
      text: [
        "You walk into the light, steeling yourself for whatever monster curates this labyrinth. You step through the frame and find yourself in a small, empty room. In the center stands a single, full-length mirror.",
        "You look at the glass. But the reflection staring back is not you. It is Dorian. Then it shifts, becoming Maren. Then it shifts again, showing you, but with eyes hollowed by shadows.",
        "\"The Archive has no curator, Alex,\" the reflection speaks in your own voice. \"We are all the threads you spun to escape your own loneliness. The art, the artist, the stranger—they are only the mirrors of your desire.\"",
        "The realization hits you like a physical blow. You reach out, touching the cold glass. It shatters. You wake up at your desk, gasping for air. The red envelope lies before you, empty. But you remember. And you know who wrote the letter."
      ]
    },

    // 🔵 ENDING: THE LOOP
    'ending_loop': {
      id: 'ending_loop',
      chapter: 'ENDING',
      chapterTitle: 'The Infinite Loop',
      background: null,
      backgroundCSS: 'radial-gradient(ellipse at center, #000a1a 0%, #050505 70%)',
      mood: 'mysterious',
      glitch: true,
      text: [
        "You run into the darkness, choosing to hide, to become invisible, to slip between the threads of reality. The sounds of the gallery fade. The lights disappear. You float in a cold, blue void of absolute silence.",
        "You have escaped the trap. But in escaping, you have unraveled your own connections. You have no past. You have no name. You are a ghost wandering the margins of a story that has forgotten you.",
        "Time stretches and folds. You open your eyes. You are sitting at your desk. The air is cold. A sudden draft makes the windows rattle, chilling the room.",
        "On the dark mahogany desk sits a blood-red envelope, addressed to you in a familiar, elegant, looping hand. You reach out your hand. You cannot stop yourself. The thread begins again."
      ]
    }
  }
};
