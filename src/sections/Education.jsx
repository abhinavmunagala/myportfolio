import { motion } from "framer-motion";

const education = [
  {
    degree: "Master of Science in Artificial Intelligence",
    institution: "Yeshiva University",
    location: "New York, USA",
    duration: "Aug 2023 – Dec 2024",
    gpa: "GPA: 3.8",
    details:
      "Advanced studies in AI/ML with focus on deep learning, computer vision, and reinforcement learning.",
  },
  {
    degree: "Bachelor of Technology in Mechanical Engineering",
    institution: "JNTUH College of Engineering",
    location: "Hyderabad, India",
    duration: "Aug 2013 – Jul 2017",
    details:
      "Foundation in engineering math and computational methods — the quantitative toolkit I now apply to ML systems.",
  },
];

const certifications = [
  {
    title: "Advanced Certificate in Data Science",
    issuer: "IIIT Bangalore",
    duration: "Dec 2022 – Jul 2023",
    details:
      "Comprehensive program covering machine learning, statistics, and data analysis techniques.",
    // credentialUrl: "https://...", // add a real URL to make the card a link
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    duration: "Jan 2024",
    details: "Certified proficiency in Python programming fundamentals.",
  },
  {
    title: "Software Engineer Intern",
    issuer: "HackerRank",
    duration: "Jul 2024",
    details: "Internship-level software engineering skills assessment and certification.",
  },
];

const staggerDelay = (i) => Math.min(i * 0.1, 0.4);

export default function Education() {
  return (
    <section
      id="education"
      className="relative min-h-screen flex items-center justify-center px-6 py-20"
      aria-labelledby="education-heading"
    >
      {/* ParticlesBackground removed — rendered once at the App level */}
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Demoted from h1 → h2 so the page has a single h1 (in Home). */}
          <h2
            id="education-heading"
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Education & Certifications
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            My academic journey and professional certifications in AI/ML and software engineering.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-8">Education</h3>
            {education.map((edu, index) => {
              const headingId = `edu-${index}`;
              return (
                <motion.article
                  key={edu.degree}
                  aria-labelledby={headingId}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: staggerDelay(index) }}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h4 id={headingId} className="text-xl font-bold text-white mb-2">
                        {edu.degree}
                      </h4>
                      <p className="text-cyan-300 font-medium mb-1">
                        {edu.institution}
                      </p>
                      <p className="text-sm text-slate-300 mb-2">
                        {edu.location} · {edu.duration}
                      </p>
                      {edu.gpa && (
                        <p className="text-yellow-300 font-medium mb-3">
                          {edu.gpa}
                        </p>
                      )}
                      <p className="text-sm text-gray-300">{edu.details}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-8">Certifications</h3>
            {certifications.map((cert, index) => {
              const headingId = `cert-${index}`;
              // If you populate cert.credentialUrl, the pill becomes a real link.
              const PillTag = cert.credentialUrl ? "a" : "span";
              const pillProps = cert.credentialUrl
                ? {
                    href: cert.credentialUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": `View ${cert.title} credential`,
                  }
                : { "aria-hidden": "true" };

              return (
                <motion.article
                  key={cert.title}
                  aria-labelledby={headingId}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: staggerDelay(index) }}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h4 id={headingId} className="text-xl font-bold text-white mb-2">
                        {cert.title}
                      </h4>
                      <p className="text-cyan-300 font-medium mb-1">
                        {cert.issuer}
                      </p>
                      <p className="text-sm text-slate-300 mb-3">
                        {cert.duration}
                      </p>
                      <p className="text-sm text-gray-300">{cert.details}</p>
                    </div>
                    <div className="flex-shrink-0">
                      <PillTag
                        {...pillProps}
                        className="inline-block bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm"
                      >
                        {cert.credentialUrl ? "View Credential" : "Certified"}
                      </PillTag>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}