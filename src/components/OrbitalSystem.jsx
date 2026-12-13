import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const ORBITAL_NODES = [
  {
    label: "LangGraph",
    role: "Orchestration",
    positionClass: "top-[6%] left-[12%] sm:left-[16%]",
    delay: 0,
    accent: "copper",
  },
  {
    label: "Copilot Studio",
    role: "Multi-Agent",
    positionClass: "top-[14%] right-[4%] sm:right-[6%]",
    delay: 0.6,
    accent: "emerald",
  },
  {
    label: "ChromaDB",
    role: "Vector RAG",
    positionClass: "top-[48%] -right-[2%] sm:right-[0%]",
    delay: 1.2,
    accent: "copper",
  },
  {
    label: "LLM Eval",
    role: "Guardrails",
    positionClass: "bottom-[6%] right-[14%] sm:right-[18%]",
    delay: 1.8,
    accent: "emerald",
  },
  {
    label: "Python",
    role: "Core Runtime",
    positionClass: "bottom-[14%] left-[10%] sm:left-[12%]",
    delay: 2.4,
    accent: "copper",
  },
  {
    label: "Dataverse",
    role: "Enterprise CRM",
    positionClass: "top-[46%] left-[0%] sm:left-[2%]",
    delay: 3.0,
    accent: "emerald",
  },
];

/**
 * Interactive 3D concentric orbital AI architecture constellation.
 * Features mouse-tilt perspective, rotating copper/emerald hairline rings,
 * floating glass tech nodes, and a central translucent Agentic Core prism.
 */
function OrbitalSystem() {
  const containerRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 18, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const handleMouseMove = (event) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[520px] aspect-square mx-auto flex items-center justify-center select-none"
      style={{ perspective: 1100 }}
    >
      {/* Ambient copper & emerald glow behind the orbital core */}
      <div
        aria-hidden="true"
        className="absolute inset-10 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(234, 88, 12, 0.22) 0%, rgba(16, 185, 129, 0.10) 45%, transparent 72%)",
          filter: "blur(28px)",
        }}
      />

      {/* 3D Tilting Stage */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Tilted Orbital Rings Plane */}
        <div
          aria-hidden="true"
          className="absolute inset-4 sm:inset-6 flex items-center justify-center pointer-events-none"
          style={{ transform: "rotateX(58deg) rotateZ(-14deg)", transformStyle: "preserve-3d" }}
        >
          {/* Outer Copper Hairline Orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            className="absolute w-full h-full rounded-full border border-[#EA580C]/30"
          >
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#F97316] shadow-[0_0_12px_rgba(249,115,22,0.9)]" />
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#F5EFE6]/70" />
          </motion.div>

          {/* Mid-Outer Emerald & Champagne Orbit */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute w-[78%] h-[78%] rounded-full border border-[#10B981]/25 border-dashed"
          >
            <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.9)]" />
          </motion.div>

          {/* Inner Copper Specular Orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute w-[56%] h-[56%] rounded-full border border-[#EA580C]/40"
          >
            <span className="absolute top-2 left-6 w-1.5 h-1.5 rounded-full bg-[#EA580C]" />
          </motion.div>
        </div>

        {/* Subtle upright secondary ring for 3D depth */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          className="absolute w-[76%] h-[76%] rounded-full border border-[#F5EFE6]/[0.07] pointer-events-none"
        />

        {/* Central Translucent 3D Agentic Core Prism */}
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-20 flex flex-col items-center justify-center"
          style={{ transform: "translateZ(42px)" }}
        >
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
            {/* Inner Warm Copper Core Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-2xl bg-gradient-to-br from-[#EA580C]/45 via-[#F97316]/25 to-[#10B981]/20 blur-xl animate-pulse"
            />

            {/* Isometric Translucent Prism SVG */}
            <svg
              viewBox="0 0 160 160"
              className="w-full h-full drop-shadow-[0_18px_35px_rgba(0,0,0,0.6)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="prismTop" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F97316" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0E1A16" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="prismLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#08110E" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="prismRight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EA580C" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#0E1A16" stopOpacity="0.88" />
                </linearGradient>
              </defs>

              {/* Top Diamond Face */}
              <polygon
                points="80,16 138,48 80,80 22,48"
                fill="url(#prismTop)"
                stroke="#F5EFE6"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              {/* Left Face */}
              <polygon
                points="22,48 80,80 80,144 22,112"
                fill="url(#prismLeft)"
                stroke="#F5EFE6"
                strokeOpacity="0.28"
                strokeWidth="1.2"
              />
              {/* Right Face */}
              <polygon
                points="138,48 138,112 80,144 80,80"
                fill="url(#prismRight)"
                stroke="#EA580C"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              {/* Inner glowing wireframe core */}
              <polygon
                points="80,38 112,56 80,74 48,56"
                fill="#EA580C"
                fillOpacity="0.18"
                stroke="#F97316"
                strokeOpacity="0.7"
                strokeWidth="1"
              />
            </svg>

            {/* Core Badge Label */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="px-3 py-1.5 rounded-full bg-[#08110E]/80 backdrop-blur-md border border-[#F5EFE6]/20 shadow-lg flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                <span className="font-mono text-[11px] font-medium tracking-wide text-[#F5EFE6]">
                  Agentic Core
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating Frosted Glass Tech Nodes */}
        {ORBITAL_NODES.map((node) => (
          <motion.div
            key={node.label}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -6, 0],
            }}
            transition={{
              opacity: { duration: 0.6, delay: node.delay * 0.12 },
              scale: { duration: 0.6, delay: node.delay * 0.12 },
              y: {
                duration: 4.5 + (node.delay % 2),
                repeat: Infinity,
                ease: "easeInOut",
                delay: node.delay * 0.35,
              },
            }}
            whileHover={{ scale: 1.07, y: -4 }}
            className={`absolute z-30 ${node.positionClass}`}
            style={{ transform: "translateZ(60px)" }}
          >
            <div className="glass-panel glass-panel-hover rounded-full px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 cursor-default">
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full ${
                  node.accent === "copper"
                    ? "bg-[#EA580C] shadow-[0_0_8px_rgba(234,88,12,0.8)]"
                    : "bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                }`}
              />
              <span className="text-xs font-medium text-[#F5EFE6] whitespace-nowrap">
                {node.label}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default OrbitalSystem;
