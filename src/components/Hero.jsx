import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaArrowDown } from "react-icons/fa6";

import { styles } from "../styles";
import { profile } from "../constants";

const ComputersCanvas = lazy(() => import("./canvas/Computers"));

const Hero = () => {
  return (
    <section className="relative w-full h-screen min-h-[640px] mx-auto overflow-hidden">
      <div
        className={`relative z-10 pt-[110px] sm:pt-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 pointer-events-none`}
      >
        <div className="flex flex-col justify-center items-center mt-4">
          <div className="w-4 h-4 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-72 h-40 violet-gradient" />
        </div>

        <div className="pointer-events-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[#915EFF]/15 text-[#c4b5fd] border border-[#915EFF]/30 mb-3">
            Software Engineer · B.Tech CSE @ {profile.institution}
          </span>

          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I&apos;m <span className="text-[#915EFF]">Sandipan</span>
          </h1>

          <p className={`${styles.heroSubText} mt-3 text-white-100 max-w-2xl`}>
            Engineering scalable full-stack systems, AI/LLM agent workflows, and
            end-to-end machine learning pipelines.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-xl bg-[#915EFF] hover:bg-[#7c45f3] text-white text-sm font-semibold transition-colors shadow-lg shadow-[#915EFF]/25"
            >
              Explore Projects
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-tertiary/90 hover:bg-tertiary border border-white/15 text-white text-sm font-semibold transition-colors"
            >
              <FaGithub size={16} />
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 top-[140px] sm:top-[110px] z-0">
        <Suspense fallback={null}>
          <ComputersCanvas />
        </Suspense>
      </div>

      <div className="absolute xs:bottom-8 bottom-10 w-full flex justify-center items-center z-10">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="w-[34px] h-[58px] rounded-3xl border-2 border-secondary/70 flex justify-center items-start p-2 hover:border-white transition-colors"
        >
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop",
            }}
            className="text-secondary text-xs mt-0.5"
          >
            <FaArrowDown size={12} />
          </motion.div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
