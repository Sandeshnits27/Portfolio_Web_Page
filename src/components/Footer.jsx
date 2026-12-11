import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "../constants";

const Footer = () => {
  return (
    <footer className="w-full py-6 px-6 bg-black-100/70 border-t border-white/10 text-secondary flex flex-col sm:flex-row items-center justify-between gap-4 max-w-7xl mx-auto rounded-t-2xl">
      <p className="text-xs sm:text-sm">
        © {new Date().getFullYear()} {profile.name} · {profile.institution}
      </p>

      <div className="flex items-center gap-5 text-white">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-secondary hover:text-white transition-colors"
        >
          <FaGithub size={20} />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-secondary hover:text-white transition-colors"
        >
          <FaLinkedin size={20} />
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="text-secondary hover:text-white transition-colors"
        >
          <FaEnvelope size={20} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
