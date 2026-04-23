import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";

import img1 from "../assets/img1.JPG";

// TODO: Replace img/link/description per project. Right now every project
// uses the same screenshot and links to your GitHub profile root — that
// signals "unfinished" to recruiters. Priorities, in order:
//   1. Distinct image per project (screenshot, diagram, or Figma mock).
//   2. Distinct link per project (live demo, specific repo, or writeup).
//   3. If no public artifact exists, drop the project or label it as "Private".
//
// Also consider: "Healthcare AI Disease Classification" is already
// described as a bullet under the Yeshiva TA role in Experience.jsx.
// Listing it as a standalone project double-dips.
const PROJECTS = [
  {
    title: "Agent Summarization App",
    link: "https://github.com/abhinavmunagala", // TODO: deep link
    bgColor: "#1CD8D2",
    image: img1, // TODO: real screenshot
    imageAlt:
      "Screenshot placeholder for Agent Summarization App", // TODO
    description:
      "Production-grade GenAI solution on AWS Bedrock with OpenSearch AOSS, DynamoDB, and S3. LLM agents orchestrated via Model Context Protocol (MCP) handle enterprise automation workflows and intelligent document summarization.",
    technologies: ["AWS Bedrock", "OpenSearch", "DynamoDB", "S3", "FastAPI", "React"],
  },
  {
    title: "Multi-Agent RAG Platform",
    link: "https://github.com/abhinavmunagala",
    bgColor: "#00bf8f",
    image: img1,
    imageAlt: "Screenshot placeholder for Multi-Agent RAG Platform",
    description:
      "Advanced RAG system on GCP Vertex AI integrating LLaMA-2 and Mistral for enterprise document retrieval. Multi-agent workflows with Pinecone, Elasticsearch, and GPT-4 for real-time Q&A, delivering 15% retrieval accuracy gains.",
    technologies: ["GCP Vertex AI", "LLaMA-2", "Mistral", "Pinecone", "Elasticsearch", "GPT-4"],
  },
  {
    title: "E-commerce ML Pipeline",
    link: "https://github.com/abhinavmunagala",
    bgColor: "#ff6b6b",
    image: img1,
    imageAlt: "Screenshot placeholder for E-commerce ML Pipeline",
    description:
      "BERT-based sentiment analysis pipeline reducing response time by 20% and lifting satisfaction by 15%. Hybrid recommender (collaborative filtering + neural embeddings) improved engagement by 25%.",
    technologies: ["BERT", "XGBoost", "Neural Embeddings", "Reinforcement Learning"],
  },
  {
    title: "Sports Performance Analytics",
    link: "https://github.com/abhinavmunagala",
    bgColor: "#4ecdc4",
    image: img1,
    imageAlt: "Screenshot placeholder for Sports Performance Analytics",
    description:
      "Time-series forecasting system cutting prediction error from 30.79% to 7.94% using LSTMs, SARIMA, and Prophet. GRU4Rec + Transformer recommender lifted CTR by 15% and engagement by 20%.",
    technologies: ["LSTMs", "SARIMA", "Prophet", "GRU4Rec", "Transformer", "MediaPipe"],
  },
];

// Per-project scroll budget. 0.8 = 80vh per project, so 4 projects = 320vh
// instead of 400vh. Feels snappier without losing the scroll-choreography.
const SCROLL_VH_PER_PROJECT = 80;

export default function Projects() {
  const sceneRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  const thresholds = useMemo(
    () => PROJECTS.map((_, i) => (i + 1) / PROJECTS.length),
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // v11+: .on("change", ...) replaces the old .onChange().
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const idx = thresholds.findIndex((t) => v <= t);
      setActiveIndex(idx === -1 ? thresholds.length - 1 : idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress, thresholds]);

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="projects"
      ref={sceneRef}
      className="relative text-white"
      aria-labelledby="projects-heading"
      style={{
        height: `${SCROLL_VH_PER_PROJECT * PROJECTS.length}vh`,
        backgroundColor: activeProject.bgColor,
        transition: "background-color 400ms ease",
      }}
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-start pt-10 pb-24">
        {/* One heading for the section, not one per project. */}
        <h2
          id="projects-heading"
          className="text-3xl sm:text-4xl font-semibold text-center mb-6"
        >
          Projects
        </h2>

        {/* Active project card */}
        <div className="relative w-full flex-1 flex items-center justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              aria-labelledby={`proj-title-${activeIndex}`}
              className="w-full max-w-5xl grid md:grid-cols-[1fr_1.2fr] gap-6 md:gap-10 items-center"
            >
              {/* Text column */}
              <div className="order-2 md:order-1 text-center md:text-left">
                <h3
                  id={`proj-title-${activeIndex}`}
                  className="italic font-semibold text-[clamp(1.75rem,4vw,3rem)] mb-4"
                >
                  {activeProject.title}
                </h3>
                <p className="text-sm sm:text-base text-white/90 mb-4 leading-relaxed">
                  {activeProject.description}
                </p>
                <ul
                  aria-label="Technologies"
                  className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start list-none"
                >
                  {activeProject.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="text-xs px-2 py-1 rounded bg-white/15 border border-white/20"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 font-semibold rounded-lg bg-white text-black hover:bg-gray-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  View Project
                </a>
              </div>

              {/* Image column */}
              <div
                className="order-1 md:order-2 relative w-full overflow-hidden rounded-xl shadow-2xl bg-black/20 h-[40vh] sm:h-[55vh]"
              >
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Subtle top gradient for visual depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 40%)",
                  }}
                />
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Scroll progress indicator — dots */}
        <ol
          aria-label="Project progress"
          className="flex gap-2 mt-2 list-none"
        >
          {PROJECTS.map((p, i) => (
            <li key={p.title}>
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex ? "w-8 bg-white" : "w-2 bg-white/40"
                }`}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}