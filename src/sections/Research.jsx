import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

// Publications with a `status` field:
//  - "peer-reviewed" → published in a venue
//  - "preprint"      → uploaded as preprint / tech report (incl. self-assigned ResearchGate DOIs)
//
// NOTE: ResearchGate DOIs of the form 10.13140/RG.x.x.x.x are auto-generated
// per upload. They're fine to link, but they don't imply peer review.
//
// TODO: Verify each `link` resolves to the actual paper you wrote, not
// someone else's. arXiv: open the link in a private window and confirm.
// ResearchGate: replace the two profile-fallback links below with the
// real publication URLs once you know the publication IDs.
const publications = [
  {
    title:
      "Zero-Shot and Supervised Bird Image Segmentation Using Foundation Models: A Dual-Pipeline Approach with Grounding DINO 1.5, YOLOv11, and SAM 2.1",
    authors: "A Munagala",
    year: "2026",
    link: "https://arxiv.org/abs/2603.00184", // TODO: verify this URL loads YOUR paper
    status: "preprint",
  },
  {
    title:
      "Composing Malice: How Emergent Tool Composition Creates Privilege Escalation in MCP-Enabled LLM Systems",
    authors: "A Munagala",
    year: "2026",
    // Was a bare DOI string — browser treated it as a relative path and 404'd.
    link: "https://doi.org/10.13140/RG.2.2.31576.25601",
    status: "preprint",
  },
  {
    title: "Birds Image Segmentation",
    authors: "A Munagala",
    year: "2024",
    link:
      "https://www.researchgate.net/publication/382939412_Birds_Image_Segmentation",
    status: "preprint",
  },
  {
    title: "Deep Neural Models for Image Captioning: An Empirical Comparison",
    authors: "A Munagala",
    year: "2023",
    // TODO: replace with real ResearchGate publication URL. The previous
    // value had a literal … (ellipsis), which 404'd. Falling back to profile.
    link: "https://www.researchgate.net/profile/Abhinav-Munagala-2",
    status: "peer-reviewed",
  },
  {
    title: "Image Captioning: A Comparative Evaluation of Neural Network Models",
    authors: "O Kunte, S Kumar Kalisetty, S Reddy, A Munagala", // 4th of 4 authors
    year: "2023",
    // TODO: replace with real ResearchGate publication URL (same issue as above).
    link: "https://www.researchgate.net/profile/Abhinav-Munagala-2",
    status: "peer-reviewed",
  },
];

// Highlight your name bolded in a co-authored list so readers can see where
// you sit in the author order.
function renderAuthors(authors, you = "A Munagala") {
  const parts = authors.split(", ");
  return parts.map((a, i) => (
    <span key={a}>
      {a === you ? <strong className="text-white">{a}</strong> : a}
      {i < parts.length - 1 ? ", " : ""}
    </span>
  ));
}

const statusLabel = {
  "peer-reviewed": "Peer-reviewed",
  preprint: "Preprint",
};

export default function Research() {
  return (
    <section
      id="research"
      className="relative min-h-screen flex items-center justify-center px-6 py-20"
      aria-labelledby="research-heading"
    >
      {/* ParticlesBackground removed — rendered once at the App level */}
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Demoted h1 → h2 so the page only has one h1 (in Home). */}
          <h2
            id="research-heading"
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Research
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            My work spans two threads: how modern foundation models can segment
            rare or fine-grained objects with minimal training, and how LLM tool
            use creates new attack surfaces we haven&rsquo;t fully mapped yet.
          </p>
        </motion.div>

        <div className="flex flex-col gap-8">
          {publications.map((pub, index) => {
            const headingId = `pub-${index}`;
            return (
              <motion.article
                key={pub.title}
                aria-labelledby={headingId}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.4) }}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h3
                      id={headingId}
                      className="text-xl font-bold text-white mb-3 leading-tight"
                    >
                      {pub.title}
                    </h3>
                    <p className="text-cyan-300 font-medium mb-3">
                      {renderAuthors(pub.authors)}
                    </p>
                    <ul
                      aria-label="Publication metadata"
                      className="flex flex-wrap items-center gap-2 text-sm text-slate-300 list-none"
                    >
                      <li className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">
                        {pub.year}
                      </li>
                      <li
                        className={`px-3 py-1 rounded-full ${
                          pub.status === "peer-reviewed"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-amber-500/20 text-amber-300"
                        }`}
                      >
                        {statusLabel[pub.status]}
                      </li>
                    </ul>
                  </div>
                  <div className="flex-shrink-0">
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                    >
                      View Paper
                      <FiExternalLink aria-hidden="true" className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}