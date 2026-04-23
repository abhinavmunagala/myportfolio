import { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import avatar from "../assets/avator.png";

import { FaXTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa6";
import { SiHuggingface, SiMedium, SiGooglescholar} from "react-icons/si";

const ROLES = [
  "AI/ML Engineer",
  "AI Research Practitioner",
  "Gen AI Developer",
];

const socials = [
  {
    Icon: FaLinkedinIn,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abhinav-munagala/",
  },
  {
      Icon: SiGooglescholar,
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=CLCMYw0AAAAJ&hl=en",
    },
  {
    Icon: FaXTwitter,
    label: "X",
    href: "https://x.com/mvsakrishna",
  },
  {
    Icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/abhinavmunagala",
  },
  {
    Icon: SiHuggingface,
    label: "Hugging Face",
    href: "https://huggingface.co/mvsakrishna",
  },
  {
    Icon: SiMedium,
    label: "Medium",
    href: "https://medium.com/@abhinavmunagala",
  },
];

export default function Home() {
  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(
    reducedMotion ? ROLES[0].length : 0
  );
  const [deleting, setDeleting] = useState(false);

  const pauseTimerRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    const current = ROLES[index];

    const timeout = setTimeout(() => {
      if (!deleting && subIndex < current.length) {
        setSubIndex((v) => v + 1);
      } else if (!deleting && subIndex === current.length) {
        pauseTimerRef.current = setTimeout(() => {
          setDeleting(true);
        }, 1200);
      } else if (deleting && subIndex > 0) {
        setSubIndex((v) => v - 1);
      } else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((p) => (p + 1) % ROLES.length);
      }
    }, deleting ? 40 : 60);

    return () => {
      clearTimeout(timeout);
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, [subIndex, deleting, index, reducedMotion]);

  const displayedRole = ROLES[index].substring(0, subIndex);

  return (
    <section
      id="home"
      className="h-screen w-full relative overflow-hidden bg-black"
    >
      {/* background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[60vw] h-[60vw] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1CD8D2] opacity-20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[60vw] h-[60vw] rounded-full bg-gradient-to-r from-[#1CD8D2] via-[#00bf8f] to-[#302b63] opacity-30 blur-[120px] animate-pulse delay-500" />
      </div>

      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT */}
        <motion.div
          className="flex flex-col justify-center text-center lg:text-left"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Role */}
          <div className="text-2xl sm:text-3xl font-semibold text-white min-h-[2rem]">
            <span>{displayedRole}</span>
            {!reducedMotion && (
              <span className="ml-1 inline-block w-[2px] h-[1em] bg-white animate-pulse" />
            )}
          </div>

          {/* Name */}
          <h1 className="mt-4 text-5xl sm:text-6xl font-bold text-white">
            Abhinav Munagala
          </h1>

          {/* Description */}
          <p className="mt-6 text-gray-300 max-w-xl mx-auto lg:mx-0">
            AI/ML Engineer building production grade Gen AI and ML systems.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full text-white bg-cyan-500 hover:scale-105 transition"
            >
              View Work
            </a>

            <a
              href="/Resume.pdf"
              download
              className="px-6 py-3 rounded-full bg-white text-black hover:scale-105 transition"
            >
              Resume
            </a>
          </div>

          {/* Socials */}
          <div className="mt-8 flex gap-5 justify-center lg:justify-start text-2xl">
            {socials.map(({ Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-gray-300 hover:text-white transition"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          className="hidden lg:flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src={avatar}
            alt="Abhinav Munagala"
            className="w-[420px] object-contain"
            draggable={false}
          />
        </motion.div>
      </div>
    </section>
  );
}