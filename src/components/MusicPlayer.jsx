import { useRef, useState, useEffect } from "react";
import { FaPlay, FaPause } from "react-icons/fa";

// Hoisted so the reference is stable across renders.
const PLAYLIST = [
  "/randall-wahren.mp3",
];

// Skip keyboard shortcuts when the user is typing somewhere.
const isFormElement = (target) =>
  !!target?.matches?.("input, textarea, select, [contenteditable='true']");

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [infoText, setInfoText] = useState("Wanna play music while scrolling?");

  const audioRef = useRef(null);
  const clickTimeout = useRef(null);
  const isPlayingRef = useRef(false);
  // Track the outstanding canplay listener so rapid shuffles don't stack them.
  const pendingCanPlayRef = useRef(null);

  // Mirror isPlaying into a ref for use in callbacks/listeners.
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // One-time audio element setup.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.6;
    audio.muted = false;

    const onError = () => {
      console.warn("Audio error:", audio.error);
    };
    audio.addEventListener("error", onError);
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const audioEl = audioRef.current;
      if (audioEl) {
        audioEl.removeEventListener("error", onError);
      }
    };
  }, []);

  // Clean up timers / listeners on unmount.
  useEffect(() => {
    return () => {
      if (clickTimeout.current) clearTimeout(clickTimeout.current);
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const audio = audioRef.current;
      if (audio && pendingCanPlayRef.current) {
        audio.removeEventListener("canplay", pendingCanPlayRef.current);
      }
    };
  }, []);

  // Swap src and optionally play. Guards against stacked canplay listeners
  // when the user shuffles rapidly before the previous load finishes.
  const setSourceAndMaybePlay = (src, shouldPlay) => {
    const audio = audioRef.current;
    if (!audio) return;

    // Remove any previous pending canplay listener.
    if (pendingCanPlayRef.current) {
      audio.removeEventListener("canplay", pendingCanPlayRef.current);
      pendingCanPlayRef.current = null;
    }

    audio.src = src;
    audio.load();
    audio.muted = false;
    if (audio.volume === 0) audio.volume = 0.5;

    if (!shouldPlay) return;

    const onCanPlay = () => {
      audio.removeEventListener("canplay", onCanPlay);
      if (pendingCanPlayRef.current === onCanPlay) {
        pendingCanPlayRef.current = null;
      }
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          // Browser blocked autoplay.
          setIsPlaying(false);
          setInfoText("Tap the button to enable audio");
        });
      }
    };
    pendingCanPlayRef.current = onCanPlay;
    audio.addEventListener("canplay", onCanPlay);
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlayingRef.current) {
      audio.pause();
      setIsPlaying(false);
      setInfoText("Wanna play music while scrolling?");
    } else {
      setSourceAndMaybePlay(PLAYLIST[currentTrackIndex], true);
      setIsPlaying(true);
      setInfoText("Double-click for a new track");
    }
  };

  const shuffleNextTrack = () => {
    const audio = audioRef.current;
    if (!audio) return;

    const wasPlaying = isPlayingRef.current;
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * PLAYLIST.length);
    } while (nextIndex === currentTrackIndex && PLAYLIST.length > 1);

    setCurrentTrackIndex(nextIndex);
    setSourceAndMaybePlay(PLAYLIST[nextIndex], wasPlaying);
  };

  // Volume keys — ignored while user is typing/selecting in a form.
  useEffect(() => {
    const handleVolumeKeys = (e) => {
      if (isFormElement(e.target)) return;
      const audio = audioRef.current;
      if (!audio) return;
      if (e.key === "ArrowUp") {
        e.preventDefault();
        audio.volume = Math.min(1, Math.round((audio.volume + 0.05) * 100) / 100);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        audio.volume = Math.max(0, Math.round((audio.volume - 0.05) * 100) / 100);
      }
    };
    window.addEventListener("keydown", handleVolumeKeys);
    return () => window.removeEventListener("keydown", handleVolumeKeys);
  }, []);

  // Single click = toggle, double click = shuffle.
  // onClick alone works for both touch and mouse on modern browsers
  // (the 300ms tap delay goes away when viewport meta is set).
  const handleClick = () => {
    if (clickTimeout.current) {
      clearTimeout(clickTimeout.current);
      clickTimeout.current = null;
      shuffleNextTrack();
    } else {
      clickTimeout.current = setTimeout(() => {
        togglePlay();
        clickTimeout.current = null;
      }, 220);
    }
  };

  return (
    <section
      aria-label="Music player"
      className="fixed bottom-6 right-6 z-50 flex flex-col items-center space-y-2"
    >
      <p className="text-xs text-gray-300 italic">{infoText}</p>

      <audio
        ref={audioRef}
        src={PLAYLIST[currentTrackIndex]}
        onEnded={shuffleNextTrack}
        preload="metadata"
      />

      <button
        onClick={handleClick}
        className="p-4 rounded-full shadow-lg transition transform hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #00f0ff, #00ff80)",
          boxShadow: "0 0 15px #00f0ff, 0 0 25px #00ff80",
          color: "white",
        }}
        aria-label={isPlaying ? "Pause music (double-click for a new track)" : "Play music"}
      >
        {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
      </button>
    </section>
  );
}