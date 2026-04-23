import { useEffect, useState } from "react";

/**
 * Additive "spotlight" glow that follows the mouse on pointer devices.
 * - Skipped entirely on touch devices (no cursor to follow).
 * - Hidden until the first mousemove so there's no flash in the top-left on load.
 * - Does NOT hide the system cursor. If you want it to replace the cursor,
 *   add `body { cursor: none; }` in your global CSS (ideally scoped to
 *   `@media (pointer: fine)` so mobile is unaffected).
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  // Only enable on fine-pointer devices (mouse / trackpad).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  // Track the mouse, flip `visible` true on first move.
  useEffect(() => {
    if (!enabled) return;
    const moveHandler = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    window.addEventListener("mousemove", moveHandler);
    return () => window.removeEventListener("mousemove", moveHandler);
  }, [enabled]);

  if (!enabled || !visible) return null;

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[9999]"
      style={{
        // -40px centers the 80px (w-20 h-20 = 5rem) circle on the cursor.
        transform: `translate(${position.x - 40}px, ${position.y - 40}px)`,
        transition: "transform 0.05s linear",
        willChange: "transform",
      }}
    >
      <div
        className="w-20 h-20 rounded-full
                   bg-gradient-to-r from-pink-500 to-blue-500
                   blur-2xl opacity-70"
      />
    </div>
  );
}