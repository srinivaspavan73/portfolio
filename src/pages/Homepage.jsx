import { motion } from "framer-motion";
import { FaArrowDown, FaArrowUp, FaEnvelope, FaGithub, FaLinkedin, FaLocationDot, FaPhone } from "react-icons/fa6";
import info from "../data/user_info.js";
import StarfieldCanvas from "../components/StarfieldCanvas.jsx";
import Navbar from "../components/Navbar.jsx";
import OrbitalSystem from "../components/OrbitalSystem.jsx";
import Project from "../components/Project.jsx";

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
function SectionHeading({ number, label, title }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="section-heading"><span className="eyebrow"><span className="copper">{number}</span> / {label}</span><h2>{title}</h2></motion.div>;
}

export default function Homepage() {
  return <div className="site-shell" id="top">
    <StarfieldCanvas /><div className="ambient ambient-copper" /><div className="ambient ambient-emerald" /><Navbar />
    <main className="page-content">
      <section className="hero section-wrap">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
          <motion.div variants={reveal} className="status-pill"><span className="status-dot" />AI Developer <i>·</i> Cognizant <i>·</i> Hyderabad</motion.div>
          <motion.p variants={reveal} className="hero-kicker">INTELLIGENCE, IN MOTION</motion.p>
          <motion.h1 variants={reveal}>Building Intelligent <em>Agentic AI</em> &amp; RAG Systems</motion.h1>
          <motion.p variants={reveal} className="hero-description">{info.main.description}</motion.p>
          <motion.div variants={reveal} className="hero-actions"><a className="button button-copper" href="#projects">Explore Projects <FaArrowDown /></a><a className="button button-glass" href={info.resume.link} target="_blank" rel="noreferrer">Download Resume (PDF) <span>↗</span></a></motion.div>
          <motion.div variants={reveal} className="hero-location"><FaLocationDot /> {info.main.location}<span className="location-rule" /> Available for thoughtful collaboration</motion.div>
        </motion.div>
        <div className="hero-visual"><OrbitalSystem /></div><a href="#experience" className="scroll-cue"><span /> Scroll to explore</a>
      </section>
      <section id="experience" className="section-wrap content-section"><SectionHeading number="01" label="PRODUCTION EXPERIENCE" title="Systems built for the real world." />
        {info.experience.map((job) => <motion.article key={job.company} className="glass-card experience-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}><div className="experience-top"><div><span className="eyebrow copper">{job.duration}</span><h3>{job.position}</h3><p className="company-name">{job.company}</p></div><span className="experience-location"><FaLocationDot /> {job.location}</span></div><div className="experience-rule" /><ul className="experience-list">{job.descriptions.map((line) => <li key={line}>{line}</li>)}</ul></motion.article>)}
      </section>
      <section id="skills" className="section-wrap content-section skills-section"><SectionHeading number="02" label="TECHNICAL STACK" title="A constellation of capabilities." /><div className="skill-constellation">{Object.entries(info.skills).map(([category, skills], row) => <motion.div className="skill-row" key={category} initial={{ opacity: 0, x: row % 2 ? 36 : -36 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, delay: row * 0.08 }}><span className="skill-category">{category}</span><div className="skill-pills">{skills.map((skill, i) => <motion.span key={skill} className="skill-pill" whileHover={{ y: -5, scale: 1.04 }} transition={{ type: "spring", stiffness: 350, damping: 18, delay: (i % 4) * 0.025 }}>{skill}</motion.span>)}</div></motion.div>)}</div></section>
      <section id="projects" className="section-wrap content-section"><SectionHeading number="03" label="SELECTED AI SYSTEMS" title="Ideas engineered into systems." /><div className="project-grid">{info.projects.map((project, index) => <Project key={project.title} project={project} index={index} />)}</div></section>
      <section id="contact" className="section-wrap content-section contact-section"><SectionHeading number="04" label="EDUCATION & CONTACT" title="Grounded in learning. Open to what’s next." /><div className="contact-grid">
        <motion.article className="glass-card education-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}><span className="card-index">EDUCATION / 2021—25</span><div className="edu-mark">K<span>·</span>K</div><h3>{info.education.degree}</h3><p>{info.education.school}</p><span className="edu-year">{info.education.year}</span></motion.article>
        <div className="contact-links"><a className="glass-card contact-link" href={info.socials.email}><FaEnvelope /><span><small>EMAIL</small>{info.main.email}</span><b>↗</b></a><a className="glass-card contact-link" href={`tel:${info.main.phone.replaceAll(" ", "")}`}><FaPhone /><span><small>PHONE</small>{info.main.phone}</span><b>↗</b></a><a className="glass-card contact-link" href={info.socials.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /><span><small>LINKEDIN</small>Connect professionally</span><b>↗</b></a><a className="glass-card contact-link" href={info.socials.github} target="_blank" rel="noreferrer"><FaGithub /><span><small>GITHUB</small>Explore the work</span><b>↗</b></a></div>
      </div></section>
    </main>
    <footer className="site-footer"><span>© 2026 Bitra Pavan Kumar</span><span className="footer-note">Built with curiosity <i>✳</i></span><a href="#top">Back to top <FaArrowUp /></a></footer>
  </div>;
}
