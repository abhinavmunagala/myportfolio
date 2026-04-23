import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const experiences = [
  {
    role: "AI/ML Engineer",
    company: "TriNet",
    duration: "Feb 2026 – Present",
    location: "Austin, TX, USA",
    description: [
      "Designing production-grade GenAI solutions on AWS Bedrock, Amazon OpenSearch AOSS, DynamoDB, and S3",
      "Building LLM Agent systems with Model Context Protocol (MCP) for enterprise automation workflows",
      "Developing RAG pipelines using AWS Bedrock + Cohere embeddings with OpenSearch vector indexes for intelligent document summarization",
      "Architecting scalable FastAPI backend services integrated with a React frontend for AI-powered enterprise applications",
    ],
    technologies: ["AWS Bedrock", "OpenSearch", "DynamoDB", "S3", "FastAPI", "React"],
    project: "Agent Summarization App",
  },
  {
    role: "ML Engineer",
    company: "Centene Corporation",
    duration: "Jan 2025 – Feb 2026",
    location: "Remote, USA",
    description: [
      "Led AI/ML platform design on GCP Vertex AI integrating LLaMA-2 and Mistral for enterprise document retrieval",
      "Automated CI/CD pipelines via Tekton and Terraform, reducing deployment cycles by 25%",
      "Prototyped multi-agent RAG workflows combining Pinecone, Elasticsearch, and GPT-4 for real-time Q&A",
      "Fine-tuned LLaMA-2 / Mistral for Dense Passage Retrieval, improving precision via MRR",
      "Optimized A100 GPU inference latency through hyperparameter tuning and data augmentation",
    ],
    technologies: ["GCP Vertex AI", "LLaMA-2", "Mistral", "Pinecone", "Elasticsearch", "GPT-4"],
    project: "Multi-Agent RAG (15% retrieval accuracy improvement · 30% manual effort reduction)",
  },
  {
    role: "AI Teaching Assistant",
    company: "Yeshiva University",
    duration: "Sep 2024 – Dec 2024",
    location: "New York, USA",
    description: [
      "Mentored students in Reinforcement Learning and multi-agent systems for healthcare AI applications",
      "Guided edge-AI deployment via TensorRT and NVIDIA Jetson; disease classification F1: 82.35% on Vertex AI",
      "Advised a substation extraction model (DeepLabV3+ + Mask R-CNN): IoU 0.858, kappa 0.915",
    ],
    technologies: ["Reinforcement Learning", "TensorRT", "NVIDIA Jetson", "Vertex AI", "DeepLabV3+", "Mask R-CNN"],
  },
  {
    role: "Machine Learning Engineer",
    company: "Amazon Development Center",
    duration: "Jul 2021 – Aug 2023",
    location: "Chennai, India",
    description: [
      "BERT-based sentiment pipeline: response time ↓20%, satisfaction ↑15%",
      "Hybrid recommendation system (collaborative filtering + neural embeddings): engagement +25%, conversions +10%",
      "RL dynamic pricing model: seller profit +18%, price mismatch ↓10%",
      "XGBoost demand forecasting: overstocking costs ↓12%, accuracy +20%",
    ],
    technologies: ["BERT", "XGBoost", "Reinforcement Learning", "Neural Embeddings"],
  },
  {
    role: "Machine Learning Engineer",
    company: "Decathlon Sports India",
    duration: "Jun 2019 – Jul 2021",
    location: "Hyderabad, India",
    description: [
      "Time-series forecasting (LSTMs, SARIMA, Prophet): prediction error 30.79% → 7.94%",
      "GRU4Rec + Transformer recommender: CTR +15%, engagement +20%",
      "MediaPipe / OpenPose pose estimation for sports performance: injuries ↓30%",
    ],
    technologies: ["LSTMs", "SARIMA", "Prophet", "GRU4Rec", "Transformer", "MediaPipe"],
  },
  {
    role: "Data Scientist",
    company: "Eleve Media",
    duration: "Apr 2017 – Jun 2019",
    location: "Haryana, India",
    description: [
      "BERT/GPT NLP sentiment tools; BrandGuard Monitor: negative sentiment ↓25%",
      "AI influencer ROI prediction model: brand ROI +20% for Meesho, Nykaa",
      "Refactored monolith to microservices via Kafka; MongoDB query optimization: latency ↓40%",
    ],
    technologies: ["BERT", "GPT", "NLP", "Kafka", "MongoDB", "Microservices"],
  },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return reduced;
}

function ExperienceCard({ exp, side, isAlternating }) {
  // side: "left" | "right" | "full"
  //  - "full": mobile + reduced-motion desktop (card takes full column)
  //  - "left" / "right": alternating desktop layout
  const headingId = `exp-${exp.company}-${exp.role}`.replace(/\s+/g, "-").toLowerCase();

  return (
    <motion.article
      aria-labelledby={headingId}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`bg-gray-900/80 backdrop-blur border border-gray-700/70 rounded-xl p-6 shadow-lg
        ${side === "full" ? "w-full" : "w-full md:w-[calc(50%-2rem)]"}
        ${isAlternating && side === "right" ? "md:ml-auto" : ""}
      `}
    >
      <h3 id={headingId} className="text-xl font-semibold">{exp.role}</h3>
      <p className="text-base text-gray-400 mb-1">
        {exp.company} · {exp.duration}
      </p>
      <p className="text-sm text-cyan-300 mb-3">{exp.location}</p>

      <ul className="text-sm text-gray-300 mb-3 space-y-1">
        {exp.description.map((item) => (
          <li key={item} className="flex items-start">
            <span className="text-cyan-400 mr-2" aria-hidden="true">▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {exp.project && (
        <p className="text-sm text-yellow-300 mb-3 font-medium">
          <span aria-hidden="true">▸ </span>
          Flagship: {exp.project}
        </p>
      )}

      <ul
        className="flex flex-wrap gap-2 pt-3 mt-3 border-t border-gray-700/70"
        aria-label="Technologies"
      >
        {exp.technologies.map((tech) => (
          <li
            key={tech}
            className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300"
          >
            {tech}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Experience() {
  const sceneRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start end", "end start"],
  });

  // Progress the vertical spine alongside the visible cards.
  const spineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={sceneRef}
      className="relative bg-black text-white px-6 py-20"
      aria-labelledby="experience-heading"
    >
      <h2
        id="experience-heading"
        className="text-4xl sm:text-5xl font-semibold text-center mb-16"
      >
        Experience
      </h2>

      <div className="relative max-w-5xl mx-auto">
        {/* Timeline spine — left-aligned on mobile, centered on md+ */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-[3px] bg-white/10
                     left-4 md:left-1/2 md:-translate-x-1/2"
        >
          {!prefersReducedMotion && (
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-cyan-400 via-cyan-300 to-cyan-400 rounded"
              style={{ height: spineHeight }}
            />
          )}
        </div>

        <ol className="relative space-y-12 md:space-y-16">
          {experiences.map((exp, idx) => {
            const side = idx % 2 === 0 ? "left" : "right";
            return (
              <li
                key={`${exp.company}-${exp.role}`}
                className="relative pl-12 md:pl-0"
              >
                {/* Marker dot on the spine */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-6 w-4 h-4 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20
                             left-[9px] -translate-x-1/2
                             md:left-1/2 md:-translate-x-1/2"
                />

                {/* Card */}
                <div className="md:flex md:items-start">
                  <ExperienceCard
                    exp={exp}
                    side={prefersReducedMotion ? "full" : side}
                    isAlternating={!prefersReducedMotion}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}