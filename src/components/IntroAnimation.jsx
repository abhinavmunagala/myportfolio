import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Declared outside the component so the reference is stable across renders.
const GREETINGS = [
  "Hello", "नमस्ते", "Hola", "Bonjour",
  "Ciao", "Olá", "Здравствуйте",
  "Merhaba", "Γειά", "Hej", "Hallo", "Salam",
];

export default function IntroAnimation({ onFinish }) {
  const [index, setIndex] = useState(0);
  const overlayRef = useRef(null);
  const greetingRef = useRef(null);

  // Stash onFinish in a ref so new function identities from the parent
  // don't tear down and restart the effect.
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  // Respect prefers-reduced-motion: skip the animation entirely.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) onFinishRef.current?.();
  }, []);

  // Allow Esc to skip.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onFinishRef.current?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    let greetingTimer;
    let tl; // capture the GSAP timeline so we can kill it in cleanup

    if (index < GREETINGS.length - 1) {
      gsap.fromTo(
        greetingRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.12 }
      );
      greetingTimer = setTimeout(() => setIndex((i) => i + 1), 180);
    } else {
      gsap.fromTo(
        greetingRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.12 }
      );

      greetingTimer = setTimeout(() => {
        tl = gsap.timeline({
          onComplete: () => onFinishRef.current?.(),
        });
        tl.to([overlayRef.current, greetingRef.current], {
          duration: 1.8,
          y: "-100vh",
          ease: "power4.inOut",
        });
      }, 300);
    }

    return () => {
      clearTimeout(greetingTimer);
      tl?.kill();
    };
  }, [index]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white overflow-hidden"
      role="presentation"
      aria-hidden="true"
    >
      {/* Decorative, not document structure — so not an <h1>. */}
      <div
        ref={greetingRef}
        className="text-5xl md:text-7xl lg:text-8xl font-bold absolute z-20"
      >
        {GREETINGS[index]}
      </div>

      {/* Skip button — reachable by keyboard, hidden from the decorative aria tree above. */}
      <button
        onClick={() => onFinishRef.current?.()}
        aria-label="Skip intro"
        className="pointer-events-auto absolute bottom-6 right-6 z-30 text-xs uppercase tracking-[0.24em] text-white/70 hover:text-white transition-colors"
      >
        Skip
      </button>
    </div>
  );
}