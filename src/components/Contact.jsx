import { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhone } from "react-icons/fa6";

import { styles } from "../styles";
import { profile } from "../constants";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import LazyMount from "./LazyMount";

const EarthCanvas = lazy(() => import("./canvas/Earth"));

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setLoading(false);
      setStatus({
        type: "error",
        text: `Email service is not configured yet. Reach me directly at ${profile.email}.`,
      });
      return;
    }

    emailjs
      .send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          to_email: profile.email,
          message: form.message,
        },
        publicKey
      )
      .then(
        () => {
          setLoading(false);
          setStatus({
            type: "success",
            text: "Thank you! Your message has been sent. I will get back to you soon.",
          });
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          setStatus({
            type: "error",
            text: `Something went wrong sending the form. Please email ${profile.email} directly.`,
          });
        }
      );
  };

  return (
    <div className="xl:mt-8 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.1, 0.7)}
        className="flex-[0.75] bg-black-100 border border-white/10 p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <div className="mt-4 flex flex-wrap gap-4 text-xs text-secondary">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <FaEnvelope className="text-[#915EFF]" />
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <FaPhone className="text-[#00cea8]" />
            {profile.phone}
          </a>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
          <label className="flex flex-col">
            <span className="text-white font-medium mb-2 text-sm">
              Your Name
            </span>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className="bg-tertiary py-3.5 px-5 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-[#915EFF] font-medium text-sm transition-colors"
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-2 text-sm">
              Your Email
            </span>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="bg-tertiary py-3.5 px-5 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-[#915EFF] font-medium text-sm transition-colors"
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-2 text-sm">
              Your Message
            </span>
            <textarea
              rows={5}
              name="message"
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project or opportunity..."
              className="bg-tertiary py-3.5 px-5 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-[#915EFF] font-medium text-sm transition-colors"
            />
          </label>

          {status && (
            <p
              className={`text-sm px-4 py-3 rounded-lg border ${
                status.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-300"
              }`}
            >
              {status.text}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-[#915EFF] hover:bg-[#7c45f3] disabled:opacity-60 py-3 px-8 rounded-xl outline-none w-fit text-white font-bold text-sm shadow-md shadow-[#915EFF]/25 cursor-pointer transition-colors"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.1, 0.7)}
        className="xl:flex-1 xl:h-auto md:h-[520px] h-[340px]"
      >
        <LazyMount rootMargin="350px">
          <Suspense fallback={null}>
            <EarthCanvas />
          </Suspense>
        </LazyMount>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
