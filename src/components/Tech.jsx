import { motion } from "framer-motion";
import {
  FaBrain,
  FaBug,
  FaCode,
  FaDatabase,
  FaJava,
  FaNetworkWired,
  FaPlug,
  FaTerminal,
} from "react-icons/fa6";
import {
  SiCplusplus,
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiLeetcode,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSqlalchemy,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";

import { styles } from "../styles";
import { skillCategories } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const SKILL_ICONS = {
  java: { Icon: FaJava, color: "text-orange-400" },
  python: { Icon: SiPython, color: "text-yellow-300" },
  javascript: { Icon: SiJavascript, color: "text-yellow-400" },
  sql: { Icon: FaDatabase, color: "text-sky-400" },
  typescript: { Icon: SiTypescript, color: "text-blue-400" },
  c: { Icon: SiCplusplus, color: "text-indigo-400" },
  react: { Icon: SiReact, color: "text-cyan-400" },
  html: { Icon: SiHtml5, color: "text-orange-500" },
  css: { Icon: SiCss, color: "text-blue-400" },
  tailwind: { Icon: SiTailwindcss, color: "text-teal-400" },
  vite: { Icon: SiVite, color: "text-purple-400" },
  node: { Icon: SiNodedotjs, color: "text-emerald-400" },
  express: { Icon: SiExpress, color: "text-gray-200" },
  fastapi: { Icon: SiFastapi, color: "text-teal-400" },
  api: { Icon: FaPlug, color: "text-violet-300" },
  mongodb: { Icon: SiMongodb, color: "text-green-400" },
  postgresql: { Icon: SiPostgresql, color: "text-sky-400" },
  mysql: { Icon: SiMysql, color: "text-blue-300" },
  sqlite: { Icon: SiSqlite, color: "text-cyan-300" },
  sqlalchemy: { Icon: SiSqlalchemy, color: "text-rose-400" },
  langgraph: { Icon: FaBrain, color: "text-fuchsia-400" },
  langchain: { Icon: SiLangchain, color: "text-emerald-300" },
  llm: { Icon: FaBrain, color: "text-violet-400" },
  prompt: { Icon: FaTerminal, color: "text-pink-400" },
  xgboost: { Icon: FaCode, color: "text-amber-400" },
  scikitlearn: { Icon: SiScikitlearn, color: "text-orange-400" },
  pandas: { Icon: SiPandas, color: "text-indigo-300" },
  numpy: { Icon: SiNumpy, color: "text-sky-300" },
  dsa: { Icon: SiLeetcode, color: "text-amber-400" },
  dbms: { Icon: FaDatabase, color: "text-emerald-300" },
  network: { Icon: FaNetworkWired, color: "text-cyan-400" },
  debug: { Icon: FaBug, color: "text-rose-400" },
  git: { Icon: SiGit, color: "text-orange-500" },
  linux: { Icon: SiLinux, color: "text-yellow-200" },
  postman: { Icon: SiPostman, color: "text-orange-400" },
};

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant(0)}>
        <p className={styles.sectionSubText}>Technical Toolkit</p>
        <h2 className={styles.sectionHeadText}>Skills &amp; Stack.</h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((group, idx) => (
          <motion.div
            key={group.category}
            variants={fadeIn("up", "tween", idx * 0.08, 0.45)}
            className={`bg-tertiary/80 border ${group.accent} rounded-2xl p-6 ${
              idx === skillCategories.length - 1 ? "md:col-span-2" : ""
            }`}
          >
            <h3 className="text-white text-[18px] font-bold mb-4">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {group.items.map((skill) => {
                const entry = SKILL_ICONS[skill.iconKey] || {
                  Icon: FaCode,
                  color: "text-violet-400",
                };
                const { Icon, color } = entry;

                return (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black-100/90 border border-white/10 text-white-100 text-[13px] font-medium hover:border-[#915EFF]/50 transition-colors"
                  >
                    <Icon className={color} size={15} />
                    {skill.name}
                  </span>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "skills");
