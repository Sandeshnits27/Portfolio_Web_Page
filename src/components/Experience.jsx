import { motion } from "framer-motion";
import {
  FaAward,
  FaBriefcase,
  FaCertificate,
  FaGraduationCap,
  FaUsers,
} from "react-icons/fa6";

import { styles } from "../styles";
import { achievementBadges, credentials, experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const TIMELINE_ICONS = {
  society: FaUsers,
  gdsc: FaBriefcase,
  education: FaGraduationCap,
  school: FaGraduationCap,
};

const TimelineCard = ({ item, index }) => {
  const Icon = TIMELINE_ICONS[item.iconKey] || FaBriefcase;

  return (
    <motion.div
      variants={fadeIn("up", "tween", index * 0.08, 0.45)}
      className="relative pl-12 sm:pl-16 pb-10 last:pb-0"
    >
      <div className="absolute left-0 top-1 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-tertiary border border-[#915EFF]/50 flex items-center justify-center text-[#c4b5fd] shadow-md">
        <Icon size={17} />
      </div>

      <div className="bg-tertiary/90 border border-white/10 hover:border-[#915EFF]/40 rounded-2xl p-6 transition-colors">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-white text-[20px] font-bold">{item.title}</h3>
            <p className="text-[#c4b5fd] text-[15px] font-semibold mt-0.5">
              {item.organization}
              <span className="text-secondary font-normal">
                {" "}
                · {item.location}
              </span>
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-1">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#915EFF]/15 text-[#c4b5fd] border border-[#915EFF]/30">
              {item.badge}
            </span>
            <span className="text-xs text-secondary">{item.date}</span>
          </div>
        </div>

        <ul className="mt-4 list-disc ml-5 space-y-2">
          {item.points.map((point, idx) => (
            <li
              key={`exp-point-${idx}`}
              className="text-white-100/90 text-[14px] leading-relaxed"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant(0)}>
        <p className={styles.sectionSubText}>Experience &amp; Background</p>
        <h2 className={styles.sectionHeadText}>Experience &amp; Education.</h2>
      </motion.div>

      <div className="mt-12 relative before:content-[''] before:absolute before:left-[17px] sm:before:left-[21px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#915EFF] before:via-[#00cea8]/50 before:to-transparent">
        {experiences.map((item, index) => (
          <TimelineCard
            key={`${item.organization}-${index}`}
            item={item}
            index={index}
          />
        ))}
      </div>

      <motion.div
        variants={fadeIn("up", "tween", 0.15, 0.5)}
        className="mt-14"
      >
        <h3 className="text-white text-[22px] font-bold mb-5">
          Honors, Awards &amp; Certifications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {credentials.map((cred) => {
            const isHonor = cred.type === "Honor";
            return (
              <div
                key={cred.title}
                className="flex items-start gap-4 bg-black-100/90 border border-white/10 rounded-xl p-4 hover:border-[#915EFF]/40 transition-colors"
              >
                <div
                  className={`mt-0.5 p-2.5 rounded-lg ${
                    isHonor
                      ? "bg-amber-500/15 text-amber-400"
                      : "bg-cyan-500/15 text-cyan-400"
                  }`}
                >
                  {isHonor ? (
                    <FaAward size={18} />
                  ) : (
                    <FaCertificate size={18} />
                  )}
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-secondary font-semibold">
                    {cred.type}
                  </span>
                  <h4 className="text-white text-[15px] font-semibold mt-0.5">
                    {cred.title}
                  </h4>
                  <p className="text-secondary text-[13px] mt-0.5">
                    {cred.issuer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        variants={fadeIn("up", "tween", 0.2, 0.5)}
        className="mt-14"
      >
        <h3 className="text-white text-[22px] font-bold mb-5">
          Achievement Photos
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievementBadges.map((badge) => (
            <div
              key={badge.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-black-100/90 p-3 hover:border-[#915EFF]/50 transition-colors"
            >
              <div className="h-[220px] sm:h-[190px] lg:h-[210px] flex items-center justify-center overflow-hidden rounded-xl bg-[#050816]">
                <img
                  src={badge.image}
                  alt={badge.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 px-1 text-center text-[13px] font-semibold text-white-100">
                {badge.title}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
