import { useState, useEffect, useRef } from "react";
import OverlayMenu from "./OverlayMenu";
import { FiMenu } from "react-icons/fi";
import Logo from "../assets/Logo.svg";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);

  // Refs instead of state so the scroll effect can stay mount-once
  // and not re-attach every time these flip.
  const forceVisibleRef = useRef(false);
  const menuOpenRef = useRef(false);
  const lastScrollY = useRef(0);
  const timerId = useRef(null);

  // Keep menuOpenRef in sync with state, and force the nav visible
  // whenever the menu opens so it doesn't sit hidden behind the overlay.
  useEffect(() => {
    menuOpenRef.current = menuOpen;
    if (menuOpen) setVisible(true);
  }, [menuOpen]);

  // Track when #home is on screen so the navbar stays pinned there.
  useEffect(() => {
    const homeSection = document.querySelector("#home");
    if (!homeSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        forceVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(homeSection);
    return () => observer.disconnect();
  }, []);

  // Scroll: rAF-throttled, avoids redundant setState calls.
  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;

      // Always-visible cases.
      if (forceVisibleRef.current || menuOpenRef.current) {
        setVisible((v) => (v ? v : true));
        return;
      }

      const currentScrollY = window.scrollY;
      const goingDown = currentScrollY > lastScrollY.current;
      lastScrollY.current = currentScrollY;

      if (goingDown) {
        setVisible((v) => (v ? false : v));
      } else {
        setVisible((v) => (v ? v : true));
        // Re-hide after idle — remove this block if you'd rather keep
        // the nav visible until the next scroll-down.
        if (timerId.current) clearTimeout(timerId.current);
        timerId.current = setTimeout(() => setVisible(false), 3000);
      }
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerId.current) clearTimeout(timerId.current);
    };
  }, []);

  return (
    <>
      <nav
        aria-label="Primary"
        className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Logo is now a link back to #home */}
        <a
          href="#home"
          aria-label="Home"
          className="flex items-center space-x-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <img src={Logo} alt="" className="w-8 h-8" />
          <span className="text-2xl font-bold text-white hidden sm:block">
            Abhi
          </span>
        </a>

        {/* Menu Button */}
        <div className="block lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
          <button
            onClick={() => setMenuOpen(true)}
            className="text-white text-3xl rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="overlay-menu"
          >
            <FiMenu />
          </button>
        </div>

        {/* Contact Button (desktop only) */}
        <div className="hidden lg:block">
          <a
            href="#contact"
            className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-lg hover:opacity-90 transition-opacity duration-300"
          >
            Reach Out
          </a>
        </div>
      </nav>

      <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}