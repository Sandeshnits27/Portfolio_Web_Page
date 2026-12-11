import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare, FaCodeBranch, FaGithub } from "react-icons/fa6";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { notableRepos, profile, projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const CATEGORIES = ["All", "AI & ML", "Systems & Backend", "Full-Stack"];

const ProjectCard = ({
  name,
  category,
  highlight,
  gradient,
  description,
  tags,
  source_code_link,
}) => {
  return (
    <article className="bg-tertiary border border-white/10 hover:border-[#915EFF]/50 rounded-2xl p-5 flex flex-col justify-between card-hover h-full">
      <div>
        <div
          className={`relative w-full h-[145px] rounded-xl bg-gradient-to-br ${gradient} border border-white/10 p-4 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/40 text-white-100 border border-white/15">
              {category}
            </span>

            <a
              href={source_code_link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${name} source code on GitHub`}
              className="black-gradient w-9 h-9 rounded-full flex justify-center items-center text-white border border-white/15 hover:scale-105 transition-transform"
            >
              <FaGithub size={17} />
            </a>
          </div>

          <div>
            <p className="text-xs font-mono text-[#c4b5fd] truncate">
              {highlight}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-white font-bold text-[20px] leading-snug">
            {name}
          </h3>
          <p className="mt-2 text-secondary text-[13.5px] leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-x-2.5 gap-y-1">
          {tags.map((tag) => (
            <span
              key={`${name}-${tag.name}`}
              className={`text-[12.5px] font-medium ${tag.color}`}
            >
              #{tag.name}
            </span>
          ))}
        </div>

        <a
          href={source_code_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c4b5fd] hover:text-white transition-colors"
        >
          Code <FaArrowUpRightFromSquare size={10} />
        </a>
      </div>
    </article>
  );
};

const Works = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <>
      <motion.div variants={textVariant(0)}>
        <p className={styles.sectionSubText}>GitHub Highlights</p>
        <h2 className={styles.sectionHeadText}>Featured Projects.</h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.08, 0.5)}
        className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 mt-3"
      >
        <p className="text-secondary text-[16px] max-w-2xl leading-[28px]">
          Selected engineering builds from my GitHub spanning AI agent backends,
          production ML pipelines, cryptographic payment systems, and full-stack
          TypeScript applications.
        </p>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#915EFF] text-white shadow-md shadow-[#915EFF]/25"
                    : "bg-tertiary text-secondary hover:text-white border border-white/10"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>

      <div className="mt-10 bg-black-100/80 border border-white/10 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-secondary mr-1">
            <FaCodeBranch size={13} className="text-[#915EFF]" />
            More on GitHub:
          </span>
          {notableRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-tertiary/90 hover:bg-tertiary border border-white/10 hover:border-[#915EFF]/40 text-xs text-white-100 transition-colors"
            >
              <span className="font-semibold">{repo.name}</span>
              <span className="text-secondary ml-1.5">· {repo.tag}</span>
            </a>
          ))}
        </div>

        <a
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#915EFF] hover:bg-[#7c45f3] text-white text-xs font-semibold whitespace-nowrap transition-colors"
        >
          <FaGithub size={15} />
          View All Repositories
        </a>
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
