import React from "react";
import { FaLinkedinIn, FaGithub, FaXTwitter } from "react-icons/fa6";
import {
  SiResearchgate,
  SiMedium,
  SiHuggingface,
  SiGooglescholar,
} from "react-icons/si";

const links = [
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
    Icon: SiResearchgate,
    label: "ResearchGate",
    href: "https://www.researchgate.net/profile/Abhinav-Munagala-2",
  },
  {
    Icon: FaXTwitter,
    label: "Twitter/X",
    href: "https://x.com/mvsakrishna",
  },
  {
    Icon: SiMedium,
    label: "Medium",
    href: "https://medium.com/@abhinavmunagala",
  },
  {
    Icon: SiHuggingface,
    label: "Hugging Face",
    href: "https://huggingface.co/mvsakrishna",
  },
  {
    Icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/abhinavmunagala",
  },
];

export default function SocialLinks() {
  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-6 py-5 shadow-xl shadow-slate-950/20 backdrop-blur-md">
      <div className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
        Connect with me
      </div>

      <ul className="space-y-2 text-sm text-slate-200">
        {links.map(({ Icon, label, href }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Icon className="w-4 h-4" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}