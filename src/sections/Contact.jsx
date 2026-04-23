import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import Astra from "../assets/Astra.png";
import SocialLinks from "../components/SocialLinks";

// EmailJS credentials from .env.local — values are public by design (they
// run in the browser), but you MUST lock the service to your domain in the
// EmailJS dashboard: Account → Security → "Only allow POST from these domains".
const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: "",
  email: "",
  service: "",
  budget: "",
  idea: "",
  website: "", // honeypot — bots fill every field, humans don't see this one
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(""); // "", "sending", "success", "error"

  const envMissing = !SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY;
  if (envMissing && typeof window !== "undefined") {
    // eslint-disable-next-line no-console
    console.error("EmailJS env vars missing. Did you set .env.local?");
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Budget: strip non-digits instead of silently rejecting the keystroke,
    // so pasting "$10,000" yields "10000" instead of being dropped.
    const next = name === "budget" ? value.replace(/\D/g, "") : value;
    setFormData((p) => ({ ...p, [name]: next }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name";

    if (!formData.email.trim()) newErrors.email = "Please enter your email";
    else if (!EMAIL_REGEX.test(formData.email))
      newErrors.email = "That email doesn't look right";

    if (!formData.service) newErrors.service = "Pick one";

    if (formData.service && formData.service !== "other" && !formData.budget.trim())
      newErrors.budget = "Ballpark is fine";

    if (!formData.idea.trim())
      newErrors.idea = "Tell me a bit about what you're thinking";

    setErrors(newErrors);
    return !Object.keys(newErrors).length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot: bot filled the hidden field.
    if (formData.website) return;
    // Prevent double-submit race.
    if (status === "sending") return;
    if (envMissing) {
      setStatus("error");
      return;
    }
    if (!validateForm()) return;

    setStatus("sending");
    try {
      // Don't send the honeypot to EmailJS.
      // eslint-disable-next-line no-unused-vars
      const { website, ...payload } = formData;
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { ...payload, from_name: payload.name, reply_to: payload.email },
        PUBLIC_KEY
      );
      setStatus("success");
      setFormData(INITIAL_FORM);
      setTimeout(() => setStatus(""), 4000);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("EmailJS Error:", err);
      setStatus("error");
    }
  };

  const fieldClasses = (hasError) =>
    `p-3 rounded-md bg-white/10 border ${
      hasError ? "border-red-500" : "border-gray-500"
    } text-white focus:outline-none focus:border-blue-500`;

  return (
    <section
      id="contact"
      className="w-full min-h-screen relative bg-black overflow-hidden text-white py-20 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10"
    >
      {/* ParticlesBackground removed — rendered once at the App level */}

      <div className="relative z-10 w-full flex flex-col md:flex-row items-center gap-10">
        {/* Left Animated Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <motion.img
            src={Astra}
            alt="" /* decorative */
            aria-hidden="true"
            className="w-72 md:w-[36rem] rounded-2xl shadow-lg object-cover"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 bg-white/5 p-8 rounded-2xl shadow-lg border border-white/10"
        >
          <h2 className="text-3xl font-bold mb-6">Let&rsquo;s Work Together</h2>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
            {/* Honeypot — hidden from real users, visible to bots */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={formData.website}
              onChange={handleChange}
              className="absolute left-[-9999px] w-0 h-0 opacity-0"
            />

            {/* Name */}
            <div className="flex flex-col">
              <label htmlFor="contact-name" className="mb-1">
                Name <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className={fieldClasses(errors.name)}
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "err-name" : undefined}
              />
              {errors.name && (
                <p id="err-name" className="text-red-500 text-xs mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label htmlFor="contact-email" className="mb-1">
                Email <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className={fieldClasses(errors.email)}
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "err-email" : undefined}
              />
              {errors.email && (
                <p id="err-email" className="text-red-500 text-xs mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Service */}
            <div className="flex flex-col">
              <label htmlFor="contact-service" className="mb-1">
                Service Needed <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={fieldClasses(errors.service)}
                aria-required="true"
                aria-invalid={!!errors.service}
                aria-describedby={errors.service ? "err-service" : undefined}
              >
                <option value="" disabled>What can I help with?</option>
                <option value="AI/ML Development" className="text-black">AI/ML Development</option>
                <option value="Data Science Consulting" className="text-black">Data Science Consulting</option>
                <option value="Research Collaboration" className="text-black">Research Collaboration</option>
                <option value="other" className="text-black">Something else</option>
              </select>
              {errors.service && (
                <p id="err-service" className="text-red-500 text-xs mt-1">
                  {errors.service}
                </p>
              )}
            </div>

            {/* Budget */}
            {formData.service && formData.service !== "other" && (
              <div className="flex flex-col">
                <label htmlFor="contact-budget" className="mb-1">
                  Budget (USD) <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-budget"
                  type="text"
                  name="budget"
                  inputMode="numeric"
                  pattern="\d*"
                  placeholder="e.g. 5000"
                  value={formData.budget}
                  onChange={handleChange}
                  className={fieldClasses(errors.budget)}
                  aria-required="true"
                  aria-invalid={!!errors.budget}
                  aria-describedby={errors.budget ? "err-budget" : undefined}
                />
                {errors.budget && (
                  <p id="err-budget" className="text-red-500 text-xs mt-1">
                    {errors.budget}
                  </p>
                )}
              </div>
            )}

            {/* Idea */}
            <div className="flex flex-col">
              <label htmlFor="contact-idea" className="mb-1">
                Idea <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-idea"
                name="idea"
                rows={5}
                placeholder="What are you trying to build?"
                value={formData.idea}
                onChange={handleChange}
                className={fieldClasses(errors.idea)}
                aria-required="true"
                aria-invalid={!!errors.idea}
                aria-describedby={errors.idea ? "err-idea" : undefined}
              />
              {errors.idea && (
                <p id="err-idea" className="text-red-500 text-xs mt-1">
                  {errors.idea}
                </p>
              )}
            </div>

            {/* Status — announced to assistive tech */}
            <p
              role="status"
              aria-live="polite"
              className={`text-sm min-h-[1.25rem] ${
                status === "success"
                  ? "text-green-400"
                  : status === "error"
                  ? "text-red-400"
                  : "text-yellow-400"
              }`}
            >
              {status === "sending" && "Sending..."}
              {status === "success" && "Message sent successfully ✅"}
              {status === "error" && "Something went wrong ❌"}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={status === "sending"}
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3 rounded-md font-semibold transition"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </motion.button>
          </form>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </motion.div>
      </div>
    </section>
  );
}