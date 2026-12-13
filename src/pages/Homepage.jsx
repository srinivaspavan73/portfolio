import { motion } from "framer-motion";
import {
  HiOutlineArrowUp,
  HiOutlineArrowDownTray,
  HiOutlineArrowRight,
  HiOutlineAcademicCap,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineArrowUpRight,
} from "react-icons/hi2";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import StarfieldCanvas from "../components/StarfieldCanvas.jsx";
import Navbar from "../components/Navbar.jsx";
import OrbitalSystem from "../components/OrbitalSystem.jsx";
import ExperienceItem from "../components/ExperienceItem.jsx";
import Project from "../components/Project.jsx";
import user_info from "../data/user_info.js";

function SectionHeader({ eyebrow, title, subtitle, centered = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={centered ? "text-center max-w-2xl mx-auto mb-12 sm:mb-14" : "max-w-2xl mb-10 sm:mb-12"}
    >
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#EA580C] mb-3">
        {eyebrow}
      </p>
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5EFE6] tracking-tight leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-[#A3B1AC] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

function Homepage() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const skillCategories = Object.entries(user_info.skills);

  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#08110E] text-[#F5EFE6] overflow-x-hidden"
    >
      {/* 3D Drifting Micro-Particle Starfield */}
      <StarfieldCanvas />

      {/* Subtle SVG Film-Grain Noise Overlay */}
      <div aria-hidden="true" className="fixed inset-0 film-grain-overlay z-[1]" />

      {/* Ambient Botanical Emerald & Warm Copper Radial Glows */}
      <div
        aria-hidden="true"
        className="fixed -top-32 -left-32 w-[560px] h-[560px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.10) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      <div
        aria-hidden="true"
        className="fixed top-[22%] -right-40 w-[620px] h-[620px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(234, 88, 12, 0.14) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        aria-hidden="true"
        className="fixed bottom-0 left-1/3 w-[520px] h-[520px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, rgba(234, 88, 12, 0.06) 50%, transparent 75%)",
          filter: "blur(90px)",
        }}
      />

      {/* Floating Frosted Glass Navbar */}
      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* HERO SECTION */}
        <section className="pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="lg:col-span-7 text-center lg:text-left"
            >
              {/* Emerald-dot status pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel mb-7">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                <span className="font-mono text-xs text-[#F5EFE6]/90 tracking-wide">
                  {user_info.main.badge}
                </span>
              </div>

              {/* Editorial Serif Display Headline */}
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.6rem] text-[#F5EFE6] leading-[1.03] tracking-tight mb-6">
                Building Intelligent
                <span className="block italic text-[#F97316] mt-1">
                  Agentic AI &amp; RAG Systems
                </span>
              </h1>

              {/* Bio */}
              <p className="text-base sm:text-lg text-[#A3B1AC] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9 font-light">
                {user_info.main.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href="#projects"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#EA580C] hover:bg-[#F97316] text-sm font-semibold text-[#F5EFE6] shadow-copper-glow transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explore Projects</span>
                  <HiOutlineArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={user_info.resume.link}
                  download="Bitra_Pavan_Kumar_Resume.pdf"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full glass-panel glass-panel-hover text-sm font-semibold text-[#F5EFE6] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <HiOutlineArrowDownTray className="w-4 h-4 text-[#F97316]" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </motion.div>

            {/* Hero Right Column: Interactive Concentric Orbital System */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <OrbitalSystem />
            </motion.div>
          </div>
        </section>

        {/* SECTION 01: PRODUCTION EXPERIENCE */}
        <section id="experience" className="py-16 sm:py-24 scroll-mt-24">
          <SectionHeader
            eyebrow="01 / PRODUCTION EXPERIENCE"
            title="Production Agentic Systems"
            subtitle="Engineering multi-agent enterprise workflows, hybrid RAG pipelines, and automated evaluation suites."
          />

          <div className="relative border-l border-[#EA580C]/40 ml-2 sm:ml-3 space-y-8">
            {user_info.experience.map((exp, idx) => (
              <ExperienceItem key={idx} experience={exp} index={idx} />
            ))}
          </div>
        </section>

        {/* SECTION 02: TECHNICAL STACK */}
        <section id="skills" className="py-16 sm:py-24 scroll-mt-24">
          <SectionHeader
            eyebrow="02 / TECHNICAL STACK"
            title="Cascading AI & Engineering Stack"
            subtitle="Core models, agent orchestration frameworks, data libraries, and enterprise automation platforms."
            centered
          />

          <div className="space-y-9 sm:space-y-10 max-w-4xl mx-auto">
            {skillCategories.map(([category, items], catIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: catIndex * 0.08 }}
                className="text-center"
              >
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="h-px w-6 bg-[#EA580C]/40" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3B1AC]">
                    {category}
                  </h3>
                  <span className="h-px w-6 bg-[#EA580C]/40" />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                  {items.map((skill, idx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        delay: catIndex * 0.05 + idx * 0.03,
                      }}
                      whileHover={{
                        y: -4,
                        scale: 1.04,
                        transition: { type: "spring", stiffness: 360, damping: 18 },
                      }}
                      className="glass-panel glass-panel-hover rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-[#F5EFE6] cursor-default select-none inline-flex items-center gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full ${
                          idx % 3 === 0 ? "bg-[#10B981]" : "bg-[#EA580C]"
                        }`}
                      />
                      <span>{skill}</span>
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 03: SELECTED AI SYSTEMS */}
        <section id="projects" className="py-16 sm:py-24 scroll-mt-24">
          <SectionHeader
            eyebrow="03 / SELECTED AI SYSTEMS"
            title="Featured AI Architectures"
            subtitle="Self-correcting retrieval systems and automated LLM evaluation harnesses built for reliability."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {user_info.projects.map((project, idx) => (
              <Project
                key={project.title}
                index={idx}
                title={project.title}
                badge={project.badge}
                description={project.description}
                technologies={project.technologies}
                github={project.github}
                link={project.link}
              />
            ))}
          </div>
        </section>

        {/* SECTION 04: EDUCATION & CONTACT */}
        <section id="contact" className="py-16 sm:py-24 scroll-mt-24">
          <SectionHeader
            eyebrow="04 / EDUCATION & CONTACT"
            title={user_info.contact.title}
            subtitle={user_info.contact.description}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            {/* Compact Glass Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#08110E]/70 border border-[#F5EFE6]/10 mb-6">
                  <HiOutlineAcademicCap className="w-4 h-4 text-[#F97316]" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#F5EFE6]">
                    Education
                  </span>
                </div>

                {user_info.education.map((edu, idx) => (
                  <div key={idx}>
                    <h3 className="text-lg sm:text-xl font-bold text-[#F5EFE6] leading-snug">
                      {edu.school}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A3B1AC] mt-2 leading-relaxed">
                      {edu.degree}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/25">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      <span className="font-mono text-xs text-[#10B981]">
                        {edu.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-[#F5EFE6]/10 flex items-center justify-between text-xs font-mono text-[#A3B1AC]">
                <span>Base Location</span>
                <span className="text-[#F5EFE6]">{user_info.main.location}</span>
              </div>
            </motion.div>

            {/* Direct Clickable Contact Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {/* Email Card */}
              <a
                href={`mailto:${user_info.main.email}`}
                className="group glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="p-2.5 rounded-xl bg-[#EA580C]/15 border border-[#EA580C]/30 text-[#F97316]">
                    <HiOutlineEnvelope className="w-5 h-5" />
                  </span>
                  <HiOutlineArrowUpRight className="w-4 h-4 text-[#A3B1AC] group-hover:text-[#F97316] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#A3B1AC] mb-1">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-[#F5EFE6] break-all">
                    {user_info.main.email}
                  </p>
                </div>
              </a>

              {/* Phone Card */}
              <a
                href={`tel:${user_info.main.phone.replace(/\s+/g, "")}`}
                className="group glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="p-2.5 rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981]">
                    <HiOutlinePhone className="w-5 h-5" />
                  </span>
                  <HiOutlineArrowUpRight className="w-4 h-4 text-[#A3B1AC] group-hover:text-[#F97316] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#A3B1AC] mb-1">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-[#F5EFE6]">
                    {user_info.main.phone}
                  </p>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href={user_info.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="p-2.5 rounded-xl bg-[#F5EFE6]/5 border border-[#F5EFE6]/15 text-[#F5EFE6] group-hover:text-[#F97316] transition-colors">
                    <FaLinkedin className="w-5 h-5" />
                  </span>
                  <HiOutlineArrowUpRight className="w-4 h-4 text-[#A3B1AC] group-hover:text-[#F97316] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#A3B1AC] mb-1">
                    LinkedIn
                  </p>
                  <p className="text-sm font-semibold text-[#F5EFE6]">
                    linkedin.com/in/bitrapavankumar
                  </p>
                </div>
              </a>

              {/* GitHub Card */}
              <a
                href={user_info.socials.github}
                target="_blank"
                rel="noreferrer"
                className="group glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="p-2.5 rounded-xl bg-[#F5EFE6]/5 border border-[#F5EFE6]/15 text-[#F5EFE6] group-hover:text-[#F97316] transition-colors">
                    <FaGithub className="w-5 h-5" />
                  </span>
                  <HiOutlineArrowUpRight className="w-4 h-4 text-[#A3B1AC] group-hover:text-[#F97316] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#A3B1AC] mb-1">
                    GitHub
                  </p>
                  <p className="text-sm font-semibold text-[#F5EFE6]">
                    github.com/srinivaspavan73
                  </p>
                </div>
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* MINIMAL GLASS FOOTER */}
      <footer className="relative z-10 border-t border-[#F5EFE6]/10 bg-[#08110E]/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#A3B1AC]">
            {user_info.footer}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel glass-panel-hover text-xs font-medium text-[#F5EFE6] hover:text-[#F97316] transition-colors"
          >
            <span>Back to top</span>
            <HiOutlineArrowUp className="w-3.5 h-3.5 text-[#EA580C]" />
          </button>
        </div>
      </footer>
    </div>
  );
}

export default Homepage;
