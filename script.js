/* ==========================================================================
   CONFIG AREA — EDIT ALL PERSONAL CONTENT RIGHT HERE
   No need to touch the rest of the file unless you want to tweak behavior.
   ========================================================================== */

const CONFIG = {
  // Names
  HER_NAME: "Felecia",
  MY_NAME: "Ian",

  // Date you two met (YYYY-MM-DD) — used for the "Days since we met" counter in Section 5
  MET_DATE: "2026-05-09",

  // Hero greeting (typed out after she taps "Tap to open 💌")
  HERO_GREETING: "Happy Birthday\nFelecia",

  // Exact letter text — each string in the array is one paragraph
  LETTER_PARAGRAPHS: [
    "Happy birthday, Felecia! 🥳",
    "Today marks the day you made your mark on this planet. You were embraced with open arms, and you brought joy to many. You went on to become a very down-to-earth person with a bubbly personality who makes everyone close to you feel happy and loved.",
    "To me, you are a sweet, kindhearted, smart, well-mannered, beautiful girl who was once a stranger to me, and now my world revolves around you.",
    "I love the way you take care of yourself, how much you love your family, your silly little habits 😂, your voice, how much you value your friendships, Milo, and how you always find the right words to get me back on my feet when I feel down. I appreciate you for that.",
    "I am proud of how far you've come and what you have achieved. Some days were dark and grey, and others were full of joy. Nevertheless, you made it through. I am excited to see what comes next in your life, and I hope I'll be there through all the achievements to come.",
    "I love you soooooooo muuuuuuuuch sweetiee. I wish i could be with you on this special day. I am happy however for this chance to do something for you. May you live to blow more candles",
    "I want you to know you are really loved and appreciated. I wish you a happy birthday and a wonderful day.",
    "Love, Ian",
  ],

  // Music map: section ID -> { src, title }
  // Drop matching MP3 files into /assets/music/ (missing files fail silently)
  MUSIC: {
    letter: { src: "./assets/music/fireworks.mp3", title: "Fireworks" },
    memories: { src: "./assets/music/cinderella.mp3", title: "Cinderella" },
    quiz: { src: "./assets/music/stay-ready.mp3", title: "Stay Ready" },
    extras: { src: "./assets/music/pink-white.mp3", title: "Pink + White" },
    closing: { src: "./assets/music/love-hate-thing.mp3", title: "Love Hate Thing" },
  },

  // Music fade & volume settings
  MUSIC_MAX_VOLUME: 0.55, // 0.0 to 1.0
  MUSIC_FADE_MS: 1000,    // fade-out / fade-in duration (~1 second)

  // Section 3: First photo & video
  FIRST_PHOTO: {
    src: "./assets/photos/first-photo-nails.jpg",
    alt: "The first picture I ever took of Felecia, showing her nails",
    caption: "The first picture I ever took of you 🤍",
  },

  WALK_VIDEO: {
    src: "./assets/video/walk-from-school.mp4",
    poster: "", // optional thumbnail image path
    caption: "Walking home from school",
  },

  // Section 3: Photo Album arrays — add or remove items freely!
  // Put images in /assets/photos/ and videos in /assets/video/
  // Set type: "video" for MP4 videos (or auto-detected from .mp4/.webm/.mov)
  OOTD_PHOTOS: [
    { file: "ootd-1.jpg", type: "image", caption: "Always looking effortlessly pretty ✨" },
    { file: "ootd-video-1.mp4", type: "video", caption: "That fit check though 💃" },
    { file: "ootd-2.jpg", type: "image", caption: "This fit? 10/10 no notes 💖" },
    { file: "ootd-video-2.mp4", type: "video", caption: "My favourite model in motion ✨" },
  ],

  SELFIE_PHOTOS: [
    { file: "selfie-1.jpg", caption: "How are you always this pretty? 🤍" },
    { file: "selfie-2.jpg", caption: "That smile gets me every time" },
    { file: "selfie-3.jpg", caption: "Too cute for my own good" },
    { file: "selfie-4.jpg", caption: "Forever my wallpaper material" },
  ],

  // Section 4: "How well do you know us?" — answer is the 0-based index of the right option
  QUESTIONS: [
    {
      q: "Where did we first meet?",
      options: ["School", "A party", "Online", "Through a friend"],
      answer: 0,
    },
    {
      q: "What was the first picture I ever took of you?",
      options: ["Your nails", "A selfie", "Your outfit", "Your smile"],
      answer: 0,
    },
    {
      q: "What's my favourite thing about you?",
      options: ["Your voice", "Your personality", "Your smile", "All of it"],
      answer: 3,
    },
    {
      q: "Who is Milo?",
      options: ["Our cat", "Your cat", "Your furry friend", "Your baby girl"],
      answer: 1,
    },
    {
      q: "What do I say when you're feeling down?",
      options: [
        "Just sleep it off",
        "Don't think about it",
        "I'm here for you",
        "You'll be fine",
      ],
      answer: 2,
    },
    {
      q: "Which colour do I think looks best on you?",
      options: ["Blue", "Black", "Pink", "Red"],
      answer: 2,
    },
    {
      q: "Which of your silly habits do I love most?",
      options: [
        "Talking to yourself",
        "Your accidental moans",
        "Forgetting where you put things",
        "Zone-out staring",
      ],
      answer: 1,
    },
    {
      q: "What would our perfect day look like?",
      options: ["Movie night", "Beach day", "Food trip", "All of them"],
      answer: 3,
    },
    {
      q: "What do I call you that nobody else does?",
      options: ["Sweetie", "Pookie", "Babygirl", "Toto"],
      answer: 3,
    },
    {
      q: "How much do I love you?",
      options: ["A lot", "So much", "More than words", "All of the above"],
      answer: 3,
    },
  ],

  // Section 4: Loving score messages (no bad outcomes!)
  QUIZ_MESSAGES: {
    high: "Soulmate level!! 🥰 You really know every little detail about us, Felecia. My heart is SO full.",
    good: "So good, pretty girl!! 💕 You know us so well — and honestly, every day with you is my favourite part.",
    sweet: "Aww, you're too cute!! 🤍 Good thing we have a whole lifetime ahead to make even more memories together.",
    love: "Still a 10/10 in my heart, always!! 💗 No quiz could ever measure how much I love you, Felecia.",
  },

  // Section 5: "Reasons I love you" flip cards (10)
  REASONS: [
    "Your laugh makes my whole day better.",
    "The way you love your family.",
    "You always know the right words when I'm down.",
    "Your bubbly personality lights up every room.",
    "Your silly little habits (never change them 😂).",
    "How well you take care of yourself.",
    "Your voice is my favourite sound.",
    "You're so down-to-earth and kind to everyone.",
    "How loyal you are to your friends.",
    "You make me want to be a better person.",
  ],

  // Section 5: "Pick a gift" coupon pool
  GIFTS: [
    "Free date night 🎬",
    "One movie of your choice 🍿",
    "A cuddle session on demand 🤗",
    "An hour of undivided attention 💕",
  ],

  // Section 5: Secret hidden-heart message
  HIDDEN_HEART_MESSAGE:
    "You found my secret heart! 💗 Just a little reminder that out of everyone in this world, I'm so lucky it's you, Felecia. I love you more than you'll ever know. — Ian",
};

/* ==========================================================================
   HELPERS
   ========================================================================== */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function fireSoftConfetti(options = {}) {
  if (typeof window.confetti !== "function" || prefersReducedMotion) return;
  try {
    window.confetti({
      particleCount: 55,
      spread: 75,
      startVelocity: 32,
      gravity: 0.78,
      ticks: 220,
      origin: { y: 0.62 },
      colors: ["#f6c2d0", "#e68aa2", "#c7637d", "#fcf6ec", "#e5cb94", "#d1aa5e"],
      ...options,
    });
  } catch {
    // Fail silently if confetti fails
  }
}

/* Sync editable names from CONFIG into any [data-her-name] / [data-my-name] elements */
function applyConfigNames() {
  document.title = `Happy Birthday, ${CONFIG.HER_NAME} 💌`;
  document.querySelectorAll("[data-her-name]").forEach((el) => {
    el.textContent = CONFIG.HER_NAME;
  });
  document.querySelectorAll("[data-my-name]").forEach((el) => {
    el.textContent = CONFIG.MY_NAME;
  });
}

/* ==========================================================================
   SHARED MUSIC SYSTEM
   - Single <audio> instance, never plays two tracks at once
   - Silent until letter opens (respects browser autoplay policy)
   - Crossfades (~1s) when a mapped section is > 50% in view
   - Floating play/mute toggle across all tracks
   - Hooks for fading out while walking-home video plays
   - Missing audio files fail silently with zero console/UI errors
   ========================================================================== */
const MusicSystem = (() => {
  const audio = document.getElementById("bg-music");
  const controlWrap = document.getElementById("music-control");
  const toggleBtn = document.getElementById("music-toggle-btn");
  const toastEl = document.getElementById("music-track-toast");

  let unlocked = false;      // becomes true when the letter opens
  let userMuted = false;     // controlled by floating mute button
  let videoDucking = false;  // true while any video is playing
  const playingVideos = new Set();
  let currentSection = null; // e.g. "letter", "memories", etc.
  let pendingSection = null; // remembers the latest visible section before unlock
  let fadeRaf = null;
  let toastTimer = null;
  let switchToken = 0;
  const missingTracks = new Set();

  // Silence audio errors cleanly (e.g., before user drops MP3 files into /assets/music/)
  audio.addEventListener("error", () => {
    const failedSrc = audio.getAttribute("src");
    if (failedSrc) {
      missingTracks.add(failedSrc);
    }
  });

  function cancelFade() {
    if (fadeRaf !== null) {
      cancelAnimationFrame(fadeRaf);
      fadeRaf = null;
    }
  }

  function fadeVolumeTo(target, duration = CONFIG.MUSIC_FADE_MS) {
    cancelFade();
    return new Promise((resolve) => {
      const startVol = audio.volume;
      const clampedTarget = Math.max(0, Math.min(1, target));
      if (Math.abs(clampedTarget - startVol) < 0.005 || duration <= 0) {
        audio.volume = clampedTarget;
        resolve();
        return;
      }

      const startTime = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        // Smooth ease-in-out
        const eased = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        audio.volume = Math.max(0, Math.min(1, startVol + (clampedTarget - startVol) * eased));
        if (progress < 1) {
          fadeRaf = requestAnimationFrame(step);
        } else {
          fadeRaf = null;
          resolve();
        }
      }
      fadeRaf = requestAnimationFrame(step);
    });
  }

  function showTrackToast(title) {
    if (!toastEl || !title) return;
    clearTimeout(toastTimer);
    toastEl.textContent = `♪ ${title}`;
    toastEl.classList.add("visible");
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 3200);
  }

  function updateButtonUI() {
    if (!toggleBtn) return;
    const isMutedOrPaused = userMuted;
    toggleBtn.classList.toggle("is-muted", isMutedOrPaused);
    toggleBtn.setAttribute("aria-pressed", String(isMutedOrPaused));
    toggleBtn.setAttribute("aria-label", isMutedOrPaused ? "Play music" : "Pause music");
  }

  async function playSectionTrack(sectionKey, { isUserGesture = false } = {}) {
    const track = CONFIG.MUSIC[sectionKey];
    if (!track) return;

    const myToken = ++switchToken;
    const isSameTrack = currentSection === sectionKey;
    currentSection = sectionKey;

    if (missingTracks.has(track.src)) return;

    // If user muted or video is playing, remember the section without starting playback
    if (userMuted || videoDucking) {
      if (!isSameTrack && !missingTracks.has(track.src)) {
        audio.src = track.src;
        audio.load();
      }
      return;
    }

    // Fade out whatever is currently playing (~1s) before swapping src
    if (!isSameTrack && !audio.paused) {
      await fadeVolumeTo(0, CONFIG.MUSIC_FADE_MS);
      if (myToken !== switchToken) return;
      audio.pause();
    }

    if (!isSameTrack || !audio.getAttribute("src")) {
      audio.src = track.src;
      audio.volume = 0;
    }

    try {
      await audio.play();
      if (myToken !== switchToken) return;
      if (!isSameTrack || isUserGesture) {
        showTrackToast(track.title);
      }
      await fadeVolumeTo(CONFIG.MUSIC_MAX_VOLUME, CONFIG.MUSIC_FADE_MS);
    } catch {
      // Missing file or blocked autoplay — fail silently with no errors
      if (audio.error) {
        missingTracks.add(track.src);
      }
    }
  }

  function startFromLetter() {
    if (!controlWrap.hidden) {
      // Already unlocked — if somehow paused on letter and not muted, resume smoothly
      if (currentSection === "letter" && !userMuted && !videoDucking && audio.paused) {
        playSectionTrack("letter", { isUserGesture: true });
      }
      return;
    }

    unlocked = true;
    controlWrap.hidden = false;
    updateButtonUI();
    playSectionTrack("letter", { isUserGesture: true });
  }

  async function toggleMute() {
    if (!unlocked) return;
    userMuted = !userMuted;
    updateButtonUI();

    if (userMuted) {
      await fadeVolumeTo(0, 450);
      if (userMuted) audio.pause();
    } else if (!videoDucking && currentSection) {
      const track = CONFIG.MUSIC[currentSection];
      if (!track || missingTracks.has(track.src)) return;
      if (!audio.getAttribute("src")) {
        audio.src = track.src;
      }
      audio.volume = 0;
      try {
        await audio.play();
        await fadeVolumeTo(CONFIG.MUSIC_MAX_VOLUME, 600);
      } catch {
        // Silent failure if file missing
      }
    }
  }

  // Call this for any video element (walking-home video & OOTD videos in lightbox)
  function attachVideo(videoEl) {
    if (!videoEl) return;
    videoEl.addEventListener("play", async () => {
      playingVideos.add(videoEl);
      videoDucking = true;
      if (!audio.paused) {
        await fadeVolumeTo(0, 650);
        if (videoDucking) audio.pause();
      }
    });

    const restoreAfterVideo = async () => {
      playingVideos.delete(videoEl);
      if (playingVideos.size > 0) return;
      videoDucking = false;
      if (!unlocked || userMuted || !currentSection) return;
      const track = CONFIG.MUSIC[currentSection];
      if (!track || missingTracks.has(track.src)) return;
      audio.volume = 0;
      try {
        await audio.play();
        await fadeVolumeTo(CONFIG.MUSIC_MAX_VOLUME, 850);
      } catch {
        // Silent failure if file missing
      }
    };

    videoEl.addEventListener("pause", restoreAfterVideo);
    videoEl.addEventListener("ended", restoreAfterVideo);
    videoEl.addEventListener("abort", restoreAfterVideo);
    videoEl.addEventListener("emptied", restoreAfterVideo);
  }

  function observeSections() {
    if (!("IntersectionObserver" in window)) return;

    const sectionEls = Object.keys(CONFIG.MUSIC)
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sectionEls.length) return;

    const sectionStats = new Map();

    const pickActiveSection = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight || 1;
      let bestKey = null;
      let bestScore = 0;

      sectionStats.forEach(({ visibleHeight, ratio }, key) => {
        const viewportShare = visibleHeight / vh;
        // Counts as active if > 50% of the section OR > 50% of the viewport is covered
        if (ratio > 0.5 || viewportShare > 0.5) {
          const score = Math.max(ratio, viewportShare);
          if (score > bestScore) {
            bestScore = score;
            bestKey = key;
          }
        }
      });

      if (bestKey) {
        pendingSection = bestKey;
        if (unlocked && bestKey !== currentSection) {
          playSectionTrack(bestKey);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const key = entry.target.dataset.musicSection || entry.target.id;
          sectionStats.set(key, {
            visibleHeight: entry.intersectionRect.height,
            ratio: entry.intersectionRatio,
          });
        });
        pickActiveSection();
      },
      { threshold: [0, 0.15, 0.3, 0.51, 0.7, 0.9] }
    );

    sectionEls.forEach((el) => observer.observe(el));
  }

  function init() {
    if (toggleBtn) {
      toggleBtn.addEventListener("click", toggleMute);
    }
    observeSections();
  }

  return {
    init,
    startFromLetter,
    toggleMute,
    attachVideo,
    playSectionTrack,
    getCurrentSection: () => currentSection || pendingSection,
  };
})();

/* ==========================================================================
   SECTION 1: INTRO / HERO
   - Silent until the letter opens
   - "Tap to open 💌" unlocks the greeting reveal
   - Types in "Happy Birthday Felecia" with glowing script font
   - Spawns floating pink & red hearts + gentle confetti burst
   ========================================================================== */
function initHero() {
  const gate = document.getElementById("hero-gate");
  const openBtn = document.getElementById("tap-to-open-btn");
  const reveal = document.getElementById("hero-reveal");
  const typedEl = document.getElementById("typed-greeting");
  const cursorEl = document.getElementById("typing-cursor");
  const scrollCue = document.getElementById("scroll-down-cue");
  const heartsLayer = document.getElementById("hearts-layer");

  if (!openBtn || !gate || !reveal) return;

  const HEART_COLORS = [
    "#f4a7bc", // soft blush pink
    "#e97f9c", // rose pink
    "#dc6281", // romantic pink
    "#c94a6a", // deep rose
    "#e05263", // sweet red
    "#f7bfd0", // petal pink
    "#d4495c", // classic love red
  ];

  function createFloatingHeart() {
    if (!heartsLayer || prefersReducedMotion) return;
    const heart = document.createElement("span");
    heart.className = "floating-heart";

    const size = Math.round(14 + Math.random() * 26); // 14px - 40px
    const leftPct = Math.random() * 96 + 2;
    const duration = (4.2 + Math.random() * 4.4).toFixed(2);
    const delay = (Math.random() * 0.45).toFixed(2);
    const sway = `${Math.round((Math.random() * 2 - 1) * 58)}px`;
    const rot = `${Math.round((Math.random() * 2 - 1) * 28)}deg`;
    const alpha = (0.62 + Math.random() * 0.34).toFixed(2);
    const color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];

    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${leftPct}%`;
    heart.style.color = color;
    heart.style.setProperty("--dur", `${duration}s`);
    heart.style.setProperty("--delay", `${delay}s`);
    heart.style.setProperty("--sway", sway);
    heart.style.setProperty("--rot", rot);
    heart.style.setProperty("--alpha", alpha);

    heart.innerHTML =
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';

    heartsLayer.appendChild(heart);

    const totalMs = (parseFloat(duration) + parseFloat(delay)) * 1000 + 200;
    setTimeout(() => {
      heart.remove();
    }, totalMs);
  }

  function launchHeartBurst() {
    if (prefersReducedMotion) return;
    // Initial celebratory wave
    for (let i = 0; i < 24; i++) {
      setTimeout(createFloatingHeart, i * 115);
    }
    // Second gentle wave
    for (let i = 0; i < 14; i++) {
      setTimeout(createFloatingHeart, 2900 + i * 240);
    }
  }

  function typeGreeting(text) {
    if (prefersReducedMotion) {
      typedEl.textContent = text;
      cursorEl.classList.add("is-done");
      return;
    }

    let i = 0;
    const speed = 78;
    function typeNext() {
      if (i < text.length) {
        typedEl.textContent += text.charAt(i);
        i++;
        setTimeout(typeNext, text.charAt(i - 1) === "\n" ? 260 : speed);
      } else {
        setTimeout(() => {
          cursorEl.classList.add("is-done");
        }, 700);
      }
    }
    typeNext();
  }

  openBtn.addEventListener("click", () => {
    openBtn.disabled = true;
    gate.classList.add("is-exiting");

    // Gentle confetti burst right as the celebration opens
    fireSoftConfetti({
      particleCount: 48,
      spread: 80,
      origin: { y: 0.56 },
    });
    setTimeout(() => {
      fireSoftConfetti({
        particleCount: 28,
        angle: 60,
        spread: 55,
        origin: { x: 0.08, y: 0.68 },
      });
      fireSoftConfetti({
        particleCount: 28,
        angle: 120,
        spread: 55,
        origin: { x: 0.92, y: 0.68 },
      });
    }, 320);

    // Floating hearts from the bottom
    launchHeartBurst();

    // Transition gate out, greeting in
    setTimeout(() => {
      gate.hidden = true;
      reveal.hidden = false;
      requestAnimationFrame(() => {
        reveal.classList.add("is-shown");
        typeGreeting(CONFIG.HERO_GREETING);
      });
    }, 480);

    // Show subtle scroll-down cue after the greeting lands
    setTimeout(() => {
      if (scrollCue) scrollCue.hidden = false;
    }, 2400);
  });
}

/* ==========================================================================
   SECTION 2: THE LETTER (Animated envelope + cream letter card + music start)
   ========================================================================== */
function initLetter() {
  const envelopeBtn = document.getElementById("envelope-btn");
  const envelopeCta = document.getElementById("envelope-cta");
  const envelopeSubhint = document.getElementById("envelope-subhint");
  const modal = document.getElementById("letter-modal");
  const letterBody = document.getElementById("letter-body");
  const closeBtn = document.getElementById("letter-close-btn");

  if (!envelopeBtn || !modal || !letterBody) return;

  // Render exact paragraphs from CONFIG.LETTER_PARAGRAPHS
  CONFIG.LETTER_PARAGRAPHS.forEach((text, index) => {
    const p = document.createElement("p");
    p.textContent = text;
    if (index === CONFIG.LETTER_PARAGRAPHS.length - 1) {
      p.className = "letter-signoff";
    }
    letterBody.appendChild(p);
  });

  let isAnimating = false;
  let isClosing = false;
  let hasOpenedOnce = false;

  function openLetterModal() {
    modal.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      modal.classList.add("is-visible");
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  }

  function closeLetterModal() {
    if (modal.hidden || isClosing) return;
    isClosing = true;
    modal.classList.remove("is-visible");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      modal.hidden = true;
      envelopeBtn.setAttribute("aria-expanded", "false");
      envelopeBtn.classList.remove("is-opening");
      envelopeBtn.classList.add("is-opened");
      if (envelopeCta) envelopeCta.textContent = "Read again 💌";
      if (envelopeSubhint) envelopeSubhint.textContent = "Your letter is always here whenever you want to reread it";
      envelopeBtn.focus({ preventScroll: true });
      isAnimating = false;
      isClosing = false;
    }, 380);
  }

  envelopeBtn.addEventListener("click", () => {
    if (isAnimating) return;
    isAnimating = true;

    // Start fireworks.mp3 on first envelope open (user gesture!)
    MusicSystem.startFromLetter();

    if (!hasOpenedOnce) {
      hasOpenedOnce = true;
      fireSoftConfetti({
        particleCount: 36,
        spread: 62,
        startVelocity: 24,
        origin: { y: 0.58 },
      });
    }

    envelopeBtn.setAttribute("aria-expanded", "true");
    envelopeBtn.classList.add("is-opening");

    // Flap opens + letter slides up, then expands into readable modal card
    const revealDelay = prefersReducedMotion ? 100 : 780;
    setTimeout(() => {
      openLetterModal();
      isAnimating = false;
    }, revealDelay);
  });

  // Close buttons & backdrop click
  modal.querySelectorAll("[data-close-letter]").forEach((el) => {
    el.addEventListener("click", closeLetterModal);
  });

  // Escape key closes modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeLetterModal();
    }
  });
}

/* ==========================================================================
   SECTION 3: OUR STORY / MEMORIES
   - 3A: Featured first photo (polaroid + lightbox)
   - 3B: Walking home from school video (connected to MusicSystem ducking)
   - 3C: Tabbed polaroid gallery (OOTD & Selfies) + full-screen swipe lightbox
   ========================================================================== */
function initMemories() {
  const PHOTO_BASE = "./assets/photos/";
  const VIDEO_BASE = "./assets/video/";
  const POLAROID_TILTS = [-2.4, 1.8, -1.2, 2.2, -1.9, 1.3];

  const isVideoEntry = (entry) =>
    entry.type === "video" || /\.(mp4|webm|mov)$/i.test(entry.file || "");

  const CAMERA_ICON_SVG =
    '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>' +
    '<circle cx="12" cy="13" r="4"></circle>';
  const VIDEO_ICON_SVG =
    '<rect x="2" y="4" width="20" height="16" rx="3" ry="3"></rect>' +
    '<polygon points="10 9 15 12 10 15 10 9"></polygon>';

  // --- Lightbox Controller ---
  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxMedia = document.getElementById("lightbox-media");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxVideo = document.getElementById("lightbox-video");
  const lightboxPlaceholderIcon = document.getElementById("lightbox-placeholder-icon");
  const lightboxPlaceholderTitle = document.getElementById("lightbox-placeholder-title");
  const lightboxPlaceholderFile = document.getElementById("lightbox-placeholder-file");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxPrev = document.getElementById("lightbox-prev-btn");
  const lightboxNext = document.getElementById("lightbox-next-btn");
  const lightboxClose = document.getElementById("lightbox-close-btn");

  if (lightboxVideo) {
    MusicSystem.attachVideo(lightboxVideo);
  }

  let activeItems = [];
  let activeIndex = 0;
  let lastTriggerEl = null;

  function stopLightboxVideo() {
    if (!lightboxVideo) return;
    lightboxVideo.onerror = null;
    lightboxVideo.onloadedmetadata = null;
    if (!lightboxVideo.paused) {
      lightboxVideo.pause();
    }
    lightboxVideo.removeAttribute("src");
    lightboxVideo.load();
    lightboxVideo.hidden = true;
  }

  function renderLightboxSlide() {
    if (!activeItems.length) return;
    const item = activeItems[activeIndex];
    const isVideo = item.type === "video";

    stopLightboxVideo();
    lightboxMedia.classList.remove("is-missing");

    if (lightboxPlaceholderIcon) {
      lightboxPlaceholderIcon.innerHTML = isVideo ? VIDEO_ICON_SVG : CAMERA_ICON_SVG;
    }
    if (lightboxPlaceholderTitle) {
      lightboxPlaceholderTitle.textContent = isVideo ? "Video placeholder" : "Photo placeholder";
    }
    if (lightboxPlaceholderFile) {
      lightboxPlaceholderFile.textContent = item.fileLabel || item.src;
    }

    if (isVideo && lightboxVideo) {
      lightboxImg.hidden = true;
      lightboxVideo.hidden = false;
      lightboxVideo.onerror = () => {
        lightboxMedia.classList.add("is-missing");
      };
      lightboxVideo.onloadedmetadata = () => {
        lightboxMedia.classList.remove("is-missing");
      };
      lightboxVideo.setAttribute("aria-label", item.alt || item.caption || "Video of Felecia");
      lightboxVideo.src = item.src;
      lightboxVideo.load();
    } else {
      lightboxImg.hidden = false;
      lightboxImg.alt = item.alt || item.caption || "Photo of Felecia";
      lightboxImg.onerror = () => {
        lightboxMedia.classList.add("is-missing");
      };
      lightboxImg.onload = () => {
        lightboxMedia.classList.remove("is-missing");
      };
      lightboxImg.src = item.src;
    }

    if (lightboxCaption) lightboxCaption.textContent = item.caption || "";
    if (lightboxCounter) {
      lightboxCounter.textContent =
        activeItems.length > 1 ? `${activeIndex + 1} / ${activeItems.length}` : "";
    }

    const showNav = activeItems.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !showNav;
    if (lightboxNext) lightboxNext.hidden = !showNav;
  }

  function openLightbox(items, startIndex = 0, triggerEl = null) {
    if (!lightbox || !items.length) return;
    activeItems = items;
    activeIndex = startIndex;
    lastTriggerEl = triggerEl;

    renderLightboxSlide();
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      lightbox.classList.add("is-visible");
      if (lightboxClose) lightboxClose.focus({ preventScroll: true });
    });
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    stopLightboxVideo();
    lightbox.classList.remove("is-visible");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      lightbox.hidden = true;
      if (lastTriggerEl) lastTriggerEl.focus({ preventScroll: true });
    }, 300);
  }

  function stepLightbox(delta) {
    if (activeItems.length <= 1) return;
    activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
    renderLightboxSlide();
  }

  if (lightbox) {
    lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));

    // Touch swipe left / right on phones
    let touchStartX = 0;
    let touchStartY = 0;
    if (lightboxStage) {
      lightboxStage.addEventListener(
        "touchstart",
        (e) => {
          if (!e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        },
        { passive: true }
      );

      lightboxStage.addEventListener(
        "touchend",
        (e) => {
          if (!e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            stepLightbox(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  // --- 3A: Where it all started (First photo) ---
  const firstBtn = document.getElementById("first-photo-btn");
  const firstMedia = document.getElementById("first-photo-media");
  const firstImg = document.getElementById("first-photo-img");
  const firstCaption = document.getElementById("first-photo-caption");

  if (firstImg && firstMedia) {
    firstImg.addEventListener("error", () => firstMedia.classList.add("is-missing"));
    firstImg.addEventListener("load", () => firstMedia.classList.remove("is-missing"));
    firstImg.src = CONFIG.FIRST_PHOTO.src;
    firstImg.alt = CONFIG.FIRST_PHOTO.alt;
    if (firstImg.complete && firstImg.naturalWidth === 0) {
      firstMedia.classList.add("is-missing");
    }
  }
  if (firstCaption) {
    firstCaption.textContent = CONFIG.FIRST_PHOTO.caption;
  }
  if (firstBtn) {
    firstBtn.addEventListener("click", () => {
      openLightbox(
        [
          {
            type: "image",
            src: CONFIG.FIRST_PHOTO.src,
            fileLabel: "/assets/photos/first-photo-nails.jpg",
            alt: CONFIG.FIRST_PHOTO.alt,
            caption: CONFIG.FIRST_PHOTO.caption,
          },
        ],
        0,
        firstBtn
      );
    });
  }

  // --- 3B: Walking home from school (Video) ---
  const walkVideo = document.getElementById("walk-video");
  const walkSource = document.getElementById("walk-video-source");
  const walkPlaceholder = document.getElementById("walk-video-placeholder");
  const walkCaption = document.getElementById("walk-video-caption");

  if (walkCaption && CONFIG.WALK_VIDEO.caption) {
    walkCaption.textContent = `${CONFIG.WALK_VIDEO.caption} 💕`;
  }

  if (walkVideo) {
    // Duck background music while video plays, restore on pause/ended
    MusicSystem.attachVideo(walkVideo);

    const showVideoPlaceholder = () => {
      walkVideo.hidden = true;
      if (walkPlaceholder) walkPlaceholder.hidden = false;
    };

    if (CONFIG.WALK_VIDEO.poster) {
      walkVideo.poster = CONFIG.WALK_VIDEO.poster;
    }

    if (walkSource) {
      walkSource.addEventListener("error", showVideoPlaceholder);
      // #t=0.001 prompts mobile Safari/Chrome to show the first video frame thumbnail
      walkSource.src = CONFIG.WALK_VIDEO.poster
        ? CONFIG.WALK_VIDEO.src
        : `${CONFIG.WALK_VIDEO.src}#t=0.001`;
      walkVideo.load();
    }
    walkVideo.addEventListener("error", showVideoPlaceholder);
  }

  // --- 3C: Polaroid Grid Builder (supports mixed photos & videos) ---
  function renderPolaroidGrid(containerId, items) {
    const grid = document.getElementById(containerId);
    if (!grid) return;

    const normalized = items.map((entry) => {
      const video = isVideoEntry(entry);
      const base = video ? VIDEO_BASE : PHOTO_BASE;
      const folderLabel = video ? "/assets/video/" : "/assets/photos/";
      return {
        type: video ? "video" : "image",
        src: `${base}${entry.file}`,
        fileLabel: `${folderLabel}${entry.file}`,
        caption: entry.caption || "",
        alt: entry.caption || `${video ? "Video" : "Photo"} of ${CONFIG.HER_NAME}`,
      };
    });

    const fragment = document.createDocumentFragment();

    normalized.forEach((item, index) => {
      const isVideo = item.type === "video";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "polaroid";
      btn.style.setProperty("--tilt", `${POLAROID_TILTS[index % POLAROID_TILTS.length]}deg`);
      btn.setAttribute(
        "aria-label",
        `View ${isVideo ? "video" : "photo"}: ${item.caption || item.alt}`
      );

      const media = document.createElement("span");
      media.className = "polaroid-media";

      if (isVideo) {
        const videoEl = document.createElement("video");
        videoEl.muted = true;
        videoEl.playsInline = true;
        videoEl.preload = "metadata";
        videoEl.addEventListener("error", () => media.classList.add("is-missing"));
        videoEl.addEventListener("loadeddata", () => media.classList.remove("is-missing"));
        // #t=0.001 prompts mobile browsers to paint the first frame as a preview
        videoEl.src = `${item.src}#t=0.001`;
        media.appendChild(videoEl);

        const pill = document.createElement("span");
        pill.className = "video-pill";
        pill.setAttribute("aria-hidden", "true");
        pill.textContent = "Video";
        media.appendChild(pill);

        const badge = document.createElement("span");
        badge.className = "video-badge";
        badge.setAttribute("aria-hidden", "true");
        badge.innerHTML =
          '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
        media.appendChild(badge);
      } else {
        const img = document.createElement("img");
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = item.alt;
        img.addEventListener("error", () => media.classList.add("is-missing"));
        img.addEventListener("load", () => media.classList.remove("is-missing"));
        img.src = item.src;
        media.appendChild(img);
      }

      const placeholder = document.createElement("span");
      placeholder.className = "media-placeholder";
      placeholder.setAttribute("aria-hidden", "true");
      placeholder.innerHTML =
        `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${
          isVideo ? VIDEO_ICON_SVG : CAMERA_ICON_SVG
        }</svg>` +
        `<span class="placeholder-title">${isVideo ? "Video here" : "Photo here"}</span>`;
      const fileSpan = document.createElement("span");
      fileSpan.className = "placeholder-file";
      fileSpan.textContent = item.fileLabel;
      placeholder.appendChild(fileSpan);

      media.appendChild(placeholder);

      const caption = document.createElement("span");
      caption.className = "polaroid-caption";
      caption.textContent = item.caption;

      btn.appendChild(media);
      btn.appendChild(caption);

      btn.addEventListener("click", () => {
        openLightbox(normalized, index, btn);
      });

      fragment.appendChild(btn);
    });

    grid.appendChild(fragment);
  }

  renderPolaroidGrid("grid-ootd", CONFIG.OOTD_PHOTOS);
  renderPolaroidGrid("grid-selfies", CONFIG.SELFIE_PHOTOS);

  // --- Album Tabs ---
  const tabs = Array.from(document.querySelectorAll("[data-album-tab]"));
  const panels = {
    ootd: document.getElementById("panel-ootd"),
    selfies: document.getElementById("panel-selfies"),
  };

  function activateTab(tabKey) {
    tabs.forEach((tab) => {
      const isSelected = tab.dataset.albumTab === tabKey;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    Object.entries(panels).forEach(([key, panel]) => {
      if (!panel) return;
      if (key === tabKey) {
        panel.hidden = false;
        panel.classList.remove("is-active");
        void panel.offsetWidth; // restart panelFadeIn transition cleanly
        panel.classList.add("is-active");
      } else {
        panel.hidden = true;
        panel.classList.remove("is-active");
      }
    });
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.albumTab));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        activateTab(tabs[nextIdx].dataset.albumTab);
      }
    });
  });
}

/* ==========================================================================
   SECTION 4: FUN Q&A ("How well do you know us?")
   - 10 multiple-choice questions from CONFIG.QUESTIONS
   - Progress bar + live hearts counter + mini hearts burst
   - Cute "aww, try again" on wrong picks (keeps retrying until right)
   - Final first-try score with a loving message for every score
   ========================================================================== */
function initQuiz() {
  const questions = CONFIG.QUESTIONS;
  if (!questions || !questions.length) return;

  const playView = document.getElementById("quiz-play-view");
  const resultView = document.getElementById("quiz-result-view");
  const stage = document.getElementById("quiz-question-stage");
  const stepLabel = document.getElementById("quiz-step-label");
  const heartsCountWrap = document.getElementById("quiz-hearts-count");
  const heartsNumEl = document.getElementById("quiz-hearts-num");
  const progressbar = document.getElementById("quiz-progressbar");
  const progressFill = document.getElementById("quiz-progress-fill");
  const questionText = document.getElementById("quiz-question-text");
  const optionsWrap = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("quiz-next-btn");
  const heartsBurst = document.getElementById("quiz-hearts-burst");

  const finalScoreEl = document.getElementById("quiz-final-score");
  const finalTotalEl = document.getElementById("quiz-final-total");
  const scoreHeartsRow = document.getElementById("quiz-score-hearts");
  const resultMessageEl = document.getElementById("quiz-result-message");
  const replayBtn = document.getElementById("quiz-replay-btn");

  if (!questionText || !optionsWrap || !playView || !resultView) return;

  const LETTERS = ["A", "B", "C", "D", "E", "F"];
  const RIGHT_PRAISES = [
    "Yes!! You got it right 💗",
    "Heart earned, pretty girl! 💕",
    "Aww, you really know us! 🥰",
    "Spot on, sweetie! 💖",
    "10/10 answer right there! ✨",
  ];
  const TRY_AGAIN_LINES = [
    "Aww, try again 💗",
    "So close! Try another one 💕",
    "Hehe not quite — try again, love! 🥰",
  ];

  let currentIdx = 0;
  let score = 0;
  let heartsEarned = 0;
  let missedCurrent = false;
  let answeredCurrent = false;
  let isTransitioning = false;

  function burstMiniHearts() {
    if (!heartsBurst || prefersReducedMotion) return;
    const emojis = ["💗", "💕", "💖", "♥"];
    for (let i = 0; i < 8; i++) {
      const span = document.createElement("span");
      span.className = "quiz-mini-heart";
      span.textContent = emojis[i % emojis.length];
      span.style.left = `${18 + Math.random() * 64}%`;
      span.style.color = i % 2 === 0 ? "#dc6281" : "#f099b0";
      span.style.setProperty("--qx", `${Math.round((Math.random() * 2 - 1) * 58)}px`);
      span.style.setProperty("--qr", `${Math.round((Math.random() * 2 - 1) * 26)}deg`);
      heartsBurst.appendChild(span);
      setTimeout(() => span.remove(), 1150);
    }
  }

  function updateProgress() {
    const total = questions.length;
    const currentNum = currentIdx + 1;
    const ratio = currentNum / total;
    if (stepLabel) stepLabel.textContent = `Question ${currentNum} of ${total}`;
    if (progressbar) {
      progressbar.setAttribute("aria-valuemax", String(total));
      progressbar.setAttribute("aria-valuenow", String(currentNum));
    }
    if (progressFill) {
      progressFill.style.transform = `scaleX(${ratio})`;
    }
  }

  function bumpHearts() {
    if (heartsNumEl) heartsNumEl.textContent = String(heartsEarned);
    if (heartsCountWrap) {
      heartsCountWrap.classList.remove("is-bump");
      void heartsCountWrap.offsetWidth;
      heartsCountWrap.classList.add("is-bump");
    }
  }

  function renderQuestion() {
    const item = questions[currentIdx];
    if (!item) return;
    missedCurrent = false;
    answeredCurrent = false;
    nextBtn.disabled = false;

    updateProgress();
    questionText.textContent = item.q;
    optionsWrap.innerHTML = "";
    feedbackEl.textContent = "";
    feedbackEl.className = "quiz-feedback";
    nextBtn.hidden = true;

    item.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.setAttribute("aria-hidden", "true");
      letter.textContent = LETTERS[optIdx] || String(optIdx + 1);

      const label = document.createElement("span");
      label.className = "option-text";
      label.textContent = optText;

      const mark = document.createElement("span");
      mark.className = "option-mark";
      mark.setAttribute("aria-hidden", "true");

      btn.appendChild(letter);
      btn.appendChild(label);
      btn.appendChild(mark);

      btn.addEventListener("click", () => handlePick(btn, optIdx, mark));
      optionsWrap.appendChild(btn);
    });
  }

  function handlePick(btn, optIdx, mark) {
    if (answeredCurrent || btn.disabled) return;
    const item = questions[currentIdx];

    if (optIdx === item.answer) {
      answeredCurrent = true;
      btn.classList.add("is-correct");
      mark.textContent = "💗";

      // Disable remaining options
      optionsWrap.querySelectorAll(".quiz-option").forEach((b) => {
        b.disabled = true;
      });

      if (!missedCurrent) {
        score++;
      }
      heartsEarned++;
      bumpHearts();
      burstMiniHearts();

      const praise = RIGHT_PRAISES[currentIdx % RIGHT_PRAISES.length];
      feedbackEl.textContent = missedCurrent ? "Yay, you got it!! 💗" : praise;
      feedbackEl.className = "quiz-feedback is-correct";

      fireSoftConfetti({
        particleCount: 18,
        spread: 52,
        startVelocity: 22,
        origin: { y: 0.68 },
      });

      nextBtn.textContent =
        currentIdx === questions.length - 1 ? "See my score 💌" : "Next question →";
      nextBtn.hidden = false;
    } else {
      missedCurrent = true;
      btn.classList.add("is-wrong");
      btn.disabled = true;
      mark.textContent = "🙈";

      const line = TRY_AGAIN_LINES[Math.floor(Math.random() * TRY_AGAIN_LINES.length)];
      feedbackEl.textContent = line;
      feedbackEl.className = "quiz-feedback is-wrong";
    }
  }

  function showResults() {
    const total = questions.length;
    playView.hidden = true;
    resultView.hidden = false;

    if (finalScoreEl) finalScoreEl.textContent = String(score);
    if (finalTotalEl) finalTotalEl.textContent = String(total);

    if (scoreHeartsRow) {
      scoreHeartsRow.innerHTML = "";
      for (let i = 0; i < total; i++) {
        const h = document.createElement("span");
        h.className = i < score ? "r-heart" : "r-heart is-empty";
        h.textContent = "♥";
        scoreHeartsRow.appendChild(h);
      }
    }

    const msgs = CONFIG.QUIZ_MESSAGES;
    const pct = score / total;
    let msg = msgs.love;
    if (pct >= 0.9) msg = msgs.high;
    else if (pct >= 0.7) msg = msgs.good;
    else if (pct >= 0.4) msg = msgs.sweet;
    if (resultMessageEl) resultMessageEl.textContent = msg;

    fireSoftConfetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.6 },
    });
  }

  nextBtn.addEventListener("click", () => {
    if (isTransitioning) return;
    if (currentIdx >= questions.length - 1) {
      showResults();
      return;
    }
    isTransitioning = true;
    nextBtn.disabled = true;
    stage.classList.add("is-switching");
    setTimeout(() => {
      currentIdx++;
      renderQuestion();
      stage.classList.remove("is-switching");
      isTransitioning = false;
    }, 220);
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      currentIdx = 0;
      score = 0;
      heartsEarned = 0;
      if (heartsNumEl) heartsNumEl.textContent = "0";
      resultView.hidden = true;
      playView.hidden = false;
      renderQuestion();
    });
  }

  renderQuestion();
}

/* ==========================================================================
   SECTION 5: EXTRA FUN FEATURES
   1. "Make a wish" interactive birthday cake + confetti & fireworks
   2. "Reasons I love you" 10 flip cards (from CONFIG.REASONS)
   3. "Days since we met" live counter (from CONFIG.MET_DATE)
   4. Heart trail on tap / cursor move
   5. "Pick a gift" 3 gift boxes revealing unique random coupons (CONFIG.GIFTS)
   6. Secret hidden heart triggering a special modal (CONFIG.HIDDEN_HEART_MESSAGE)
   ========================================================================== */
function launchFireworks() {
  if (typeof window.confetti !== "function" || prefersReducedMotion) return;
  const colors = ["#f4a7bc", "#e67394", "#c7637d", "#fcf6ec", "#e5cb94", "#ffd57e"];
  const duration = 2600;
  const end = Date.now() + duration;

  // Big initial wish burst
  fireSoftConfetti({
    particleCount: 80,
    spread: 100,
    startVelocity: 40,
    origin: { x: 0.5, y: 0.55 },
    colors,
  });

  // Multi-point fireworks bursts
  const interval = setInterval(() => {
    const timeLeft = end - Date.now();
    if (timeLeft <= 0) {
      clearInterval(interval);
      return;
    }
    const count = Math.round(32 * (timeLeft / duration) + 14);
    try {
      window.confetti({
        particleCount: count,
        spread: 360,
        startVelocity: 28,
        ticks: 90,
        gravity: 0.72,
        origin: {
          x: 0.16 + Math.random() * 0.68,
          y: 0.18 + Math.random() * 0.36,
        },
        colors,
      });
    } catch {
      clearInterval(interval);
    }
  }, 360);
}

function initExtras() {
  // --- 5.1: Interactive Birthday Cake ---
  const cakeStage = document.getElementById("cake-stage");
  const cakeStatus = document.getElementById("cake-status");
  const blowAllBtn = document.getElementById("blow-all-btn");
  const relightBtn = document.getElementById("relight-btn");
  const candles = Array.from(document.querySelectorAll("[data-candle]"));

  let wishCelebrated = false;
  let blowTimeouts = [];

  function clearBlowTimeouts() {
    blowTimeouts.forEach((id) => clearTimeout(id));
    blowTimeouts = [];
  }

  function updateCakeStatus() {
    const remaining = candles.filter((c) => !c.classList.contains("is-out")).length;
    if (remaining === 0) {
      if (cakeStatus) {
        cakeStatus.textContent = `Happy Birthday, ${CONFIG.HER_NAME}! May every wish come true 🎂✨`;
      }
      if (blowAllBtn) {
        blowAllBtn.hidden = true;
        blowAllBtn.disabled = false;
      }
      if (relightBtn) relightBtn.hidden = false;
      if (cakeStage) cakeStage.classList.add("is-celebrating");

      if (!wishCelebrated) {
        wishCelebrated = true;
        launchFireworks();
      }
    } else {
      if (cakeStatus) {
        cakeStatus.textContent =
          remaining === candles.length
            ? "Tap each candle to blow it out!"
            : `${remaining} candle${remaining === 1 ? "" : "s"} left — keep wishing ✨`;
      }
      if (blowAllBtn) blowAllBtn.hidden = false;
      if (relightBtn) relightBtn.hidden = true;
      if (cakeStage) cakeStage.classList.remove("is-celebrating");
    }
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", () => {
      if (candle.classList.contains("is-out")) return;
      candle.classList.add("is-out");
      candle.setAttribute("aria-pressed", "true");
      updateCakeStatus();
    });
  });

  if (blowAllBtn) {
    blowAllBtn.addEventListener("click", () => {
      clearBlowTimeouts();
      blowAllBtn.disabled = true;
      candles.forEach((c, idx) => {
        const id = setTimeout(() => {
          c.classList.add("is-out");
          c.setAttribute("aria-pressed", "true");
          updateCakeStatus();
        }, idx * 95);
        blowTimeouts.push(id);
      });
    });
  }

  if (relightBtn) {
    relightBtn.addEventListener("click", () => {
      clearBlowTimeouts();
      wishCelebrated = false;
      if (blowAllBtn) blowAllBtn.disabled = false;
      candles.forEach((c) => {
        c.classList.remove("is-out");
        c.setAttribute("aria-pressed", "false");
      });
      updateCakeStatus();
    });
  }

  // --- 5.2: "Reasons I Love You" Flip Cards ---
  const reasonsGrid = document.getElementById("reasons-grid");
  const reasonsProgress = document.getElementById("reasons-progress");
  const flippedSet = new Set();

  if (reasonsGrid && CONFIG.REASONS.length) {
    const fragment = document.createDocumentFragment();
    CONFIG.REASONS.forEach((reason, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      const card = document.createElement("button");
      card.type = "button";
      card.className = "flip-card";
      card.setAttribute("aria-pressed", "false");
      card.setAttribute("aria-label", `Reason ${idx + 1}, tap to flip`);

      card.innerHTML =
        '<span class="flip-card-inner">' +
        `<span class="flip-face flip-front">` +
        `<span class="flip-num">${num}</span>` +
        `<span class="flip-heart" aria-hidden="true">♥</span>` +
        `<span class="flip-cue">Tap to flip</span>` +
        `</span>` +
        `<span class="flip-face flip-back">` +
        `<span class="flip-reason-text"></span>` +
        `</span>` +
        "</span>";

      card.querySelector(".flip-reason-text").textContent = reason;

      card.addEventListener("click", () => {
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(flipped));
        flippedSet.add(idx);
        if (reasonsProgress) {
          reasonsProgress.textContent = `${flippedSet.size} / ${CONFIG.REASONS.length}`;
        }
      });

      fragment.appendChild(card);
    });
    reasonsGrid.appendChild(fragment);
  }

  // --- 5.3: "Days Since We Met" Live Counter ---
  const metDateLabel = document.getElementById("met-date-label");
  const daysEl = document.getElementById("counter-days");
  const hoursEl = document.getElementById("counter-hours");
  const minutesEl = document.getElementById("counter-minutes");
  const secondsEl = document.getElementById("counter-seconds");

  if (daysEl && CONFIG.MET_DATE) {
    // Parse YYYY-MM-DD in local time to avoid UTC off-by-one shifts
    const parts = CONFIG.MET_DATE.split("-").map(Number);
    const metDate =
      parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2], 0, 0, 0) : new Date(CONFIG.MET_DATE);

    if (!Number.isNaN(metDate.getTime())) {
      const formatted = metDate.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      if (metDateLabel) {
        metDateLabel.textContent =
          metDate > new Date()
            ? `Counting down to ${formatted} 🤍`
            : `Every second since ${formatted} 🤍`;
      }

      const tick = () => {
        const now = new Date();
        const diffMs = Math.abs(now.getTime() - metDate.getTime());
        const totalSec = Math.floor(diffMs / 1000);
        const days = Math.floor(totalSec / 86400);
        const hours = Math.floor((totalSec % 86400) / 3600);
        const minutes = Math.floor((totalSec % 3600) / 60);
        const seconds = totalSec % 60;

        daysEl.textContent = days.toLocaleString();
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
      };

      tick();
      setInterval(tick, 1000);
    }
  }

  // --- 5.4: Heart Trail (tap & cursor move) ---
  const trailLayer = document.getElementById("heart-trail-layer");
  if (trailLayer && !prefersReducedMotion) {
    const TRAIL_COLORS = ["#f095ae", "#dc6281", "#e5cb94", "#f5b8c8", "#c94a6a"];
    let lastTrailAt = 0;
    let activeTrailCount = 0;
    const MAX_TRAIL_HEARTS = 22;

    const spawnTrailHeart = (x, y, force = false) => {
      const now = performance.now();
      if (!force && now - lastTrailAt < 75) return;
      if (activeTrailCount >= MAX_TRAIL_HEARTS) return;
      lastTrailAt = now;
      activeTrailCount++;

      const span = document.createElement("span");
      span.className = "trail-heart";
      span.textContent = Math.random() > 0.35 ? "♥" : "💗";
      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      span.style.fontSize = `${Math.round(12 + Math.random() * 10)}px`;
      span.style.color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
      span.style.setProperty("--tx", `${Math.round((Math.random() * 2 - 1) * 28)}px`);
      span.style.setProperty("--tr", `${Math.round((Math.random() * 2 - 1) * 24)}deg`);

      trailLayer.appendChild(span);
      setTimeout(() => {
        span.remove();
        activeTrailCount = Math.max(0, activeTrailCount - 1);
      }, 1080);
    };

    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "mouse") {
          spawnTrailHeart(e.clientX, e.clientY, false);
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerdown",
      (e) => {
        spawnTrailHeart(e.clientX, e.clientY, true);
      },
      { passive: true }
    );
  }

  // --- 5.5: "Pick a Gift" (3 boxes -> random unique coupons) ---
  const giftCards = Array.from(document.querySelectorAll("[data-gift-index]"));
  const shuffleGiftsBtn = document.getElementById("shuffle-gifts-btn");

  function shuffledCopy(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  let giftDeck = shuffledCopy(CONFIG.GIFTS);
  let openedGifts = 0;

  function resetGifts() {
    giftDeck = shuffledCopy(CONFIG.GIFTS);
    openedGifts = 0;
    if (shuffleGiftsBtn) shuffleGiftsBtn.hidden = true;
    giftCards.forEach((card, idx) => {
      card.classList.remove("is-opened");
      card.setAttribute("aria-expanded", "false");
      card.disabled = false;
      const couponEl = card.querySelector(".gift-coupon");
      if (couponEl) {
        couponEl.hidden = true;
        couponEl.textContent = "";
      }
      const label = card.querySelector(".gift-label");
      if (label) label.textContent = `Gift #${idx + 1}`;
    });
  }

  giftCards.forEach((card, idx) => {
    card.addEventListener("click", () => {
      if (card.classList.contains("is-opened")) return;
      card.classList.add("is-opened");
      card.setAttribute("aria-expanded", "true");
      card.disabled = true;

      const couponText = giftDeck[idx % giftDeck.length] || "A million hugs 🤗";
      const couponEl = card.querySelector(".gift-coupon");
      if (couponEl) {
        couponEl.textContent = couponText;
        couponEl.hidden = false;
      }

      openedGifts++;
      fireSoftConfetti({
        particleCount: 28,
        spread: 60,
        startVelocity: 24,
        origin: { y: 0.66 },
      });

      if (openedGifts >= giftCards.length && shuffleGiftsBtn) {
        shuffleGiftsBtn.hidden = false;
      }
    });
  });

  if (shuffleGiftsBtn) {
    shuffleGiftsBtn.addEventListener("click", resetGifts);
  }

  // --- 5.6: Secret Hidden Heart Modal ---
  const secretBtn = document.getElementById("secret-heart-btn");
  const secretModal = document.getElementById("secret-modal");
  const secretCloseBtn = document.getElementById("secret-close-btn");
  const secretMsgEl = document.getElementById("secret-message-text");

  if (secretMsgEl) {
    secretMsgEl.textContent = CONFIG.HIDDEN_HEART_MESSAGE;
  }

  function openSecretModal() {
    if (!secretModal) return;
    fireSoftConfetti({
      particleCount: 44,
      spread: 76,
      origin: { y: 0.56 },
    });
    secretModal.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      secretModal.classList.add("is-visible");
      if (secretCloseBtn) secretCloseBtn.focus({ preventScroll: true });
    });
  }

  function closeSecretModal() {
    if (!secretModal || secretModal.hidden) return;
    secretModal.classList.remove("is-visible");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      secretModal.hidden = true;
      if (secretBtn) secretBtn.focus({ preventScroll: true });
    }, 320);
  }

  if (secretBtn) {
    secretBtn.addEventListener("click", openSecretModal);
  }
  if (secretModal) {
    secretModal.querySelectorAll("[data-close-secret]").forEach((el) => {
      el.addEventListener("click", closeSecretModal);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !secretModal.hidden) closeSecretModal();
    });
  }
}

/* ==========================================================================
   FINAL SECTION: CLOSING (Replay button + gentle confetti)
   ========================================================================== */
function initClosing() {
  const replayBtn = document.getElementById("replay-top-btn");
  if (!replayBtn) return;

  replayBtn.addEventListener("click", () => {
    fireSoftConfetti({
      particleCount: 42,
      spread: 76,
      origin: { y: 0.65 },
    });
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS (CSS transforms + opacity only)
   ========================================================================== */
function initScrollReveals() {
  const els = document.querySelectorAll(".reveal-on-scroll");
  if (!els.length) return;

  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    els.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   BOOT
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyConfigNames();
  MusicSystem.init();
  initHero();
  initLetter();
  initMemories();
  initQuiz();
  initExtras();
  initClosing();
  initScrollReveals();
});
