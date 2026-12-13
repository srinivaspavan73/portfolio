import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { HiOutlineArrowUpRight, HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import user_info from "../data/user_info.js";

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-7xl rounded-full glass-panel px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4"
      >
        {/* Left: Profile Avatar + Name */}
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-full pr-2"
        >
          <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[#08110E]/90 border border-[#F5EFE6]/15 group-hover:border-[#EA580C]/60 transition-colors duration-300 shadow-inner">
<img
  src="/profilepic.png"
  alt={user_info.main.name}
  width={36}
  height={36}
  loading="eager"
  fetchPriority="high"
  className="w-full h-full rounded-full object-cover object-top"
/>
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#10B981] ring-2 ring-[#0E1A16]"
            />
          </span>
          <span className="text-sm sm:text-[15px] font-semibold tracking-tight text-[#F5EFE6] group-hover:text-[#F97316] transition-colors duration-300 truncate">
            {user_info.main.name}
          </span>
        </a>

        {/* Center: Smooth-scroll Anchor Links + Resume */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-[#A3B1AC] hover:text-[#F5EFE6] hover:bg-[#F5EFE6]/5 transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href={user_info.resume.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-[#F5EFE6] border border-[#EA580C]/35 bg-[#EA580C]/10 hover:bg-[#EA580C]/20 hover:border-[#EA580C]/70 transition-all duration-200"
          >
            <span>Resume</span>
            <HiOutlineArrowUpRight className="w-3.5 h-3.5 text-[#F97316]" />
          </a>
        </div>

        {/* Right: Social Icons + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={user_info.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-full text-[#A3B1AC] hover:text-[#F5EFE6] hover:bg-[#F5EFE6]/10 border border-transparent hover:border-[#EA580C]/35 transition-all duration-200"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href={user_info.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 rounded-full text-[#A3B1AC] hover:text-[#F5EFE6] hover:bg-[#F5EFE6]/10 border border-transparent hover:border-[#EA580C]/35 transition-all duration-200"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-full text-[#A3B1AC] hover:text-[#F5EFE6] hover:bg-[#F5EFE6]/10 transition-colors"
          >
            {mobileOpen ? (
              <HiOutlineXMark className="w-5 h-5" />
            ) : (
              <HiOutlineBars3 className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-auto max-w-7xl mt-2 rounded-2xl glass-panel p-4 flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#A3B1AC] hover:text-[#F5EFE6] hover:bg-[#F5EFE6]/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={user_info.resume.link}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-[#F5EFE6] border border-[#EA580C]/40 bg-[#EA580C]/15"
            >
              <span>Resume</span>
              <HiOutlineArrowUpRight className="w-4 h-4 text-[#F97316]" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;