import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { HiBars3, HiXMark } from "react-icons/hi2";

import { styles } from "../styles";
import { navLinks, profile } from "../constants";
import { logo } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${
        styles.paddingX
      } w-full flex items-center py-4 fixed top-0 z-20 transition-colors duration-200 ${
        scrolled
          ? "bg-primary/85 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <a
          href="#"
          className="flex items-center gap-2.5"
          onClick={() => {
            setActive("");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img
            src={logo}
            alt="Sandipan Biswas logo"
            className="w-9 h-9 object-contain"
          />
          <p className="text-white text-[17px] font-bold tracking-tight flex items-center">
            {profile.handle}
            <span className="sm:inline hidden text-secondary font-medium ml-2">
              | {profile.institution}
            </span>
          </p>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <ul className="list-none flex flex-row gap-7">
            {navLinks.map((nav) => (
              <li
                key={nav.id}
                className={`${
                  active === nav.title ? "text-white" : "text-secondary"
                } hover:text-white text-[15px] font-medium cursor-pointer transition-colors`}
                onClick={() => setActive(nav.title)}
              >
                <a href={`#${nav.id}`}>{nav.title}</a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 pl-4 border-l border-white/15">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-secondary hover:text-white transition-colors"
            >
              <FaGithub size={19} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-secondary hover:text-white transition-colors"
            >
              <FaLinkedin size={19} />
            </a>
          </div>
        </div>

        <div className="md:hidden flex flex-1 justify-end items-center">
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setToggle((prev) => !prev)}
            className="text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            {toggle ? <HiXMark size={26} /> : <HiBars3 size={26} />}
          </button>

          {toggle && (
            <div className="p-5 black-gradient border border-white/10 absolute top-16 right-4 min-w-[180px] z-20 rounded-xl shadow-2xl">
              <ul className="list-none flex flex-col gap-3.5">
                {navLinks.map((nav) => (
                  <li
                    key={nav.id}
                    className={`font-medium cursor-pointer text-[15px] ${
                      active === nav.title ? "text-white" : "text-secondary"
                    }`}
                  >
                    <a
                      href={`#${nav.id}`}
                      onClick={() => {
                        setToggle(false);
                        setActive(nav.title);
                      }}
                    >
                      {nav.title}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-4 mt-4 pt-3 border-t border-white/10">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="text-secondary hover:text-white"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="text-secondary hover:text-white"
                >
                  <FaLinkedin size={18} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
