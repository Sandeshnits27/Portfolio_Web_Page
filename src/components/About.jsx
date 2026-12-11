import { motion } from "framer-motion";
import { FaLaptopCode, FaServer, FaBrain, FaChartLine } from "react-icons/fa6";

import { styles } from "../styles";
import { engineeringPillars } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const PILLAR_ICONS = {
  fullstack: FaLaptopCode,
  backend: FaServer,
  ai: FaBrain,
  ml: FaChartLine,
};

const PillarCard = ({ index, title, subtitle, accent, iconKey }) => {
  const Icon = PILLAR_ICONS[iconKey] || FaLaptopCode;

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.12, 0.55)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card card-hover"
    >
      <div className="bg-tertiary rounded-[20px] p-6 min-h-[240px] flex flex-col justify-between">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center text-white shadow-md`}
        >
          <Icon size={22} />
        </div>

        <div className="mt-5">
          <h3 className="text-white text-[19px] font-bold leading-snug">
            {title}
          </h3>
          <p className="mt-2 text-secondary text-[13px] leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const About = () => {
  return (
    <>
      <motion.div variants={textVariant(0)}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 0.6)}
        className="mt-4 text-secondary text-[16px] sm:text-[17px] max-w-3xl leading-[29px]"
      >
        I&apos;m <span className="text-white font-semibold">Sandipan Biswas</span>, a
        Computer Science &amp; Engineering undergraduate at{" "}
        <span className="text-white font-medium">NIT Silchar</span> (2023–2027) and a
        software engineer focused on building fast, reliable systems. From full-stack
        React &amp; Node.js applications and Java Spring Boot backends to multi-step
        LangGraph AI agents and Scikit-learn/XGBoost ML pipelines, I engineer
        production-minded solutions backed by strong DSA fundamentals (300+ LeetCode
        problems solved).
      </motion.p>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {engineeringPillars.map((pillar, index) => (
          <PillarCard key={pillar.title} index={index} {...pillar} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
