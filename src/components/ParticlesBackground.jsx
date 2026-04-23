import { useEffect, useRef } from "react";

// Rename matches the filename so imports and component name line up.
export default function ParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let particles = [];
    let cssW = 0;
    let cssH = 0;

    // Scale particle count with screen area so it feels right on everything
    // from a phone to an ultrawide. Clamp to a sane range.
    const countForSize = (w, h) => {
      const raw = Math.round((w * h) / 30000);
      return Math.max(20, Math.min(raw, 120));
    };

    class Particle {
      constructor(w, h) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.radius = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
      }

      update(w, h) {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0) this.x = w;
        else if (this.x > w) this.x = 0;
        if (this.y < 0) this.y = h;
        else if (this.y > h) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      cssW = window.innerWidth;
      cssH = window.innerHeight;
      // Internal buffer at device resolution for crisp particles on retina.
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Shadow and fill styles only need to be set once per resize.
      ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(255, 255, 255, 0.7)";

      // Keep existing particles; just clamp them into the new bounds and
      // top up (or trim) to match the new target count.
      const targetCount = countForSize(cssW, cssH);
      particles.forEach((p) => {
        if (p.x > cssW) p.x = cssW;
        if (p.y > cssH) p.y = cssH;
      });
      while (particles.length < targetCount) particles.push(new Particle(cssW, cssH));
      if (particles.length > targetCount) particles.length = targetCount;
    };

    // Initial sizing + first particle population.
    resizeCanvas();
    if (particles.length === 0) {
      const count = countForSize(cssW, cssH);
      for (let i = 0; i < count; i++) particles.push(new Particle(cssW, cssH));
    }

    // Debounced resize so rapid drags don't thrash.
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 100);
    };
    window.addEventListener("resize", handleResize);

    // Reduced-motion: draw a single static frame and bail.
    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, cssW, cssH);
      particles.forEach((p) => p.draw());
      return () => {
        window.removeEventListener("resize", handleResize);
        clearTimeout(resizeTimer);
      };
    }

    // Pause the animation while the canvas is off-screen.
    let onScreen = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        const wasOnScreen = onScreen;
        onScreen = entry.isIntersecting;
        if (!wasOnScreen && onScreen) loop();
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    let animationId;
    const loop = () => {
      if (!onScreen) return;
      ctx.clearRect(0, 0, cssW, cssH);
      for (const p of particles) {
        p.update(cssW, cssH);
        p.draw();
      }
      animationId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      // absolute → fills the nearest positioned ancestor (App.jsx's wrapper).
      // Switch to `fixed` if you want it pinned to the viewport instead.
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
}