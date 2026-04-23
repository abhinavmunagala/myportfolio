import { motion } from "framer-motion";
import { FaXTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa6";
import { SiResearchgate, SiGooglescholar } from "react-icons/si";

const socials = [
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/in/abhinav-munagala/" },
  { Icon: SiGooglescholar, label: "Google Scholar", href: "https://scholar.google.com/citations?user=CLCMYw0AAAAJ&hl=en" },
  { Icon: SiResearchgate, label: "ResearchGate", href: "https://www.researchgate.net/profile/Abhinav-Munagala-2" },
  { Icon: FaXTwitter, label: "X", href: "https://x.com/mvsakrishna" },
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/abhinavmunagala" },
];

const glowVariants = {
  initial: { scale: 1, y: 0, filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" },
  hover: {
    scale: 1.2,
    y: -3,
    filter:
      "drop-shadow(0 0 8px rgba(13,88,204,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8))",
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },
  tap: { scale: 0.95, y: 0, transition: { duration: 0.08 } },
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black">
      {/* Decorative neon washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_70%_35%,rgba(13,88,204,0.35),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_30%_70%,rgba(16,185,129,0.30),transparent_70%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-10 py-16 md:py-20 flex flex-col items-center text-center space-y-6"
      >
        {/* Decorative branding — NOT a document heading. */}
        <p
          className="font-bangers font-semibold tracking-wide leading-none text-white select-none break-words"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 14rem)",
          }}
        >
          Abhinav Munagala
        </p>

        {/* Accent underline */}
        <div
          aria-hidden="true"
          className="h-[3px] w-24 md:w-32 rounded-full bg-gradient-to-r from-[#0D58CC] via-cyan-300 to-emerald-400"
        />

        {/* Social links */}
        <ul
          aria-label="Social links"
          className="flex gap-5 text-2xl md:text-3xl list-none"
        >
          {socials.map(({ Icon, label, href }) => (
            <li key={label}>
              <motion.a
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                variants={glowVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                className="inline-flex items-center justify-center text-gray-300 transition-colors duration-200 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <Icon />
              </motion.a>
            </li>
          ))}
        </ul>

        {/* Tagline (attributed) */}
        <figure className="max-w-xl">
          <blockquote className="text-gray-300 italic">
            &ldquo;Success is when preparation meets opportunity.&rdquo;
          </blockquote>
          <figcaption className="text-xs text-gray-500 mt-1">
            — Seneca
          </figcaption>
        </figure>

        {/* Copyright */}
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Abhinav Munagala. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}