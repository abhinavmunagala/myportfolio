import { useEffect, useRef, useState } from "react";
/* eslint-disable-next-line no-unused-vars */
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";

const SECTIONS = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Research",
  "Experience",
  "Education",
  "Contact",
];

export default function OverlayMenu({ isOpen, onClose }) {
  const closeButtonRef = useRef(null);

  // Origin is reactive — recalculated on resize so rotation / breakpoint
  // changes don't leave the clip-path pointing at the wrong corner.
  const [origin, setOrigin] = useState(() => {
    if (typeof window === "undefined") return "50% 8%";
    return window.innerWidth < 1024 ? "95% 8%" : "50% 8%";
  });

  useEffect(() => {
    const update = () =>
      setOrigin(window.innerWidth < 1024 ? "95% 8%" : "50% 8%");
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Esc closes the menu.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Lock body scroll while the menu is open.
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // When the menu opens, move focus to the close button so keyboard
  // users land inside the overlay instead of behind it.
  useEffect(() => {
    if (isOpen) {
      // Wait a tick so the element is actually in the DOM.
      const id = requestAnimationFrame(() => closeButtonRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="overlay-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className="fixed inset-0 flex items-center justify-center z-50"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ backgroundColor: "rgba(0,0,0,0.95)" }}
        >
          {/* Close Button */}
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="absolute top-6 right-6 text-white text-3xl rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            aria-label="Close menu"
          >
            <FiX />
          </button>

          {/* Menu Links */}
          <ul className="space-y-6 text-center">
            {SECTIONS.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                // Cap the stagger so the last link isn't a full second behind.
                transition={{ delay: 0.25 + index * 0.05 }}
              >
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={onClose}
                  className="text-4xl text-white font-semibold hover:text-pink-400 transition-colors duration-300 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {item}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}