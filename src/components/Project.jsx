import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";

export default function Project({ project, index }) {
  const x = useMotionValue(0); const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 180, damping: 22 });
  const handleMove = (event) => { const bounds = event.currentTarget.getBoundingClientRect(); x.set((event.clientX - bounds.left) / bounds.width - 0.5); y.set((event.clientY - bounds.top) / bounds.height - 0.5); };
  return <motion.article className="glass-card project-card" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} onMouseMove={handleMove} onMouseLeave={() => { x.set(0); y.set(0); }} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, delay: index * 0.12 } } }}>
    <div className="project-meta"><span className="project-number">0{index + 1} / SYSTEM</span><span className="project-badge">{project.badge}</span></div><div className="project-orbit-art"><span className="art-orbit art-orbit-one" /><span className="art-orbit art-orbit-two" /><span className="art-core">{index === 0 ? "R" : "E"}</span><span className="art-node">{index === 0 ? "VERIFY" : "EVAL"}</span></div>
    <h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="project-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><a className="project-link" href={project.github} target="_blank" rel="noreferrer"><FaGithub /> View on GitHub <FaArrowUpRightFromSquare /></a>
  </motion.article>;
}
