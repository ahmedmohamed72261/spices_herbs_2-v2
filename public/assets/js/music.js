document.addEventListener("DOMContentLoaded", () => {
  // Reuse existing element if present (e.g., on index.html), otherwise create hidden audio
  let music = document.getElementById("bg-music");
  if (!music) {
    music = document.createElement("audio");
    music.id = "bg-music";
    music.src = "assets/music/background.mp3"; // path relative to all pages
    music.preload = "auto";
    music.loop = true;
    music.setAttribute("hidden", "hidden");
    // Ensure fully hidden and non-interactive
    music.style.display = "none";
    music.controls = false;
    document.body.appendChild(music);
  }

  // Restore last known volume or set a reasonable default
  const savedVolume = localStorage.getItem("bg-music-volume");
  if (savedVolume !== null) {
    const v = parseFloat(savedVolume);
    if (!Number.isNaN(v)) music.volume = Math.min(1, Math.max(0, v));
  } else {
    music.volume = 0.4;
  }

  // Restore playback time and paused state
  const lastTime = localStorage.getItem("bg-music-time");
  const lastPaused = localStorage.getItem("bg-music-paused");

  if (lastTime) {
    const t = parseFloat(lastTime);
    if (!Number.isNaN(t)) music.currentTime = Math.max(0, t);
  }

  const tryPlay = () =>
    music.play().catch(() => {
      // Some browsers block autoplay until a user gesture
      const unlock = () => {
        music.play().finally(() => {
          window.removeEventListener("click", unlock, true);
          window.removeEventListener("touchstart", unlock, true);
          window.removeEventListener("keydown", unlock, true);
        });
      };
      window.addEventListener("click", unlock, { once: true, capture: true });
      window.addEventListener("touchstart", unlock, { once: true, capture: true });
      window.addEventListener("keydown", unlock, { once: true, capture: true });
    });

  if (lastPaused === "true") {
    music.pause();
  } else {
    tryPlay();
  }

  // Persist playback time, paused state, and volume
  const persist = () => {
    try {
      localStorage.setItem("bg-music-time", String(music.currentTime));
      localStorage.setItem("bg-music-paused", String(music.paused));
      localStorage.setItem("bg-music-volume", String(music.volume));
    } catch {}
  };

  const intervalId = setInterval(persist, 1000);
  window.addEventListener("beforeunload", persist);
  window.addEventListener("pagehide", persist);
  window.addEventListener(
    "unload",
    () => {
      clearInterval(intervalId);
    },
    { once: true }
  );
});