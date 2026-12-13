import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const nodes = [
  { label: "LangGraph", angle: -90, radius: 44, tone: "copper" },
  { label: "Copilot Studio", angle: -30, radius: 78, tone: "sage" },
  { label: "ChromaDB", angle: 30, radius: 70, tone: "copper" },
  { label: "LLM Eval", angle: 90, radius: 44, tone: "sage" },
  { label: "Python", angle: 150, radius: 78, tone: "copper" },
  { label: "Dataverse", angle: 210, radius: 70, tone: "sage" },
];
export default function OrbitalSystem() {
  const x = useMotionValue(0); const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), { stiffness: 100, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-11, 11]), { stiffness: 100, damping: 20 });
  const move = (event) => { const rect = event.currentTarget.getBoundingClientRect(); x.set((event.clientX - rect.left) / rect.width - 0.5); y.set((event.clientY - rect.top) / rect.height - 0.5); };
  return <motion.div className="orbital-stage" onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ rotateX, rotateY }}>
    <div className="orbit orbit-outer" /><div className="orbit orbit-mid" /><div className="orbit orbit-inner" />
    <div className="orbit-axis axis-one" /><div className="orbit-axis axis-two" />
    {nodes.map((node) => { const radians = node.angle * Math.PI / 180; return <motion.div key={node.label} className={`orbit-node ${node.tone}`} style={{ left: `${50 + Math.cos(radians) * node.radius}%`, top: `${50 + Math.sin(radians) * node.radius}%` }} animate={{ y: [0, -5, 0] }} transition={{ duration: 3.5 + (node.angle % 3), repeat: Infinity, ease: "easeInOut", delay: Math.abs(node.angle) / 100 }}><span className="node-spark" />{node.label}</motion.div>; })}
    <motion.div className="agent-prism" animate={{ y: [0, -8, 0], rotateY: [0, 4, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}><span className="prism-glyph">✳</span><span className="prism-title">Agentic</span><span className="prism-subtitle">CORE</span></motion.div>
    <span className="system-caption">AUTONOMOUS INTELLIGENCE <i>•</i> 01</span>
  </motion.div>;
}
