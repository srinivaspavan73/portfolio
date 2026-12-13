import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaGithub } from "react-icons/fa6";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

function Project({ title, badge, description, technologies = [], github, link, index = 0 }) {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 20 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);

  const handleMouseMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    mouseX.set(relX - 0.5);
    mouseY.set(relY - 0.5);
    setSpotlight({ x: relX * 100, y: relY * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
      >
        {/* Dynamic cursor copper specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.opacity,
            background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(234, 88, 12, 0.14), transparent 60%)`,
          }}
        />

        <div className="relative z-10">
          {/* Category Badge + Index */}
          <div className="flex items-center justify-between gap-3 mb-5">
            {badge && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/25">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                {badge}
              </span>
            )}
            <span className="font-mono text-xs text-[#A3B1AC]/70">
              0{index + 1}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-[#F5EFE6] tracking-tight mb-3">
            {title}
          </h3>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#A3B1AC] mb-6">
            {description}
          </p>
        </div>

        <div className="relative z-10 pt-2">
          {/* Native Frosted-Glass Tech Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono text-[#F5EFE6]/90 bg-[#08110E]/70 border border-[#F5EFE6]/10 hover:border-[#EA580C]/45 transition-colors duration-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Direct Action Links */}
          <div className="pt-4 border-t border-[#F5EFE6]/10 flex items-center justify-between gap-4">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5EFE6] hover:text-[#F97316] transition-colors duration-200 group"
              >
                <FaGithub className="w-4 h-4 text-[#A3B1AC] group-hover:text-[#F97316] transition-colors" />
                <span>View on GitHub</span>
                <HiOutlineArrowUpRight className="w-4 h-4 text-[#EA580C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            )}
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3B1AC] hover:text-[#F5EFE6] transition-colors duration-200"
              >
                <span>Live Demo</span>
                <HiOutlineArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default Project;
