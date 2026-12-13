import { motion } from "framer-motion";
import { HiOutlineMapPin, HiOutlineCalendarDays } from "react-icons/hi2";

function ExperienceItem({ experience, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
      className="relative pl-8 sm:pl-10"
    >
      {/* Burnished Copper Timeline Node */}
      <span
        aria-hidden="true"
        className="absolute -left-[7px] top-7 flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#08110E] border-2 border-[#EA580C] shadow-[0_0_12px_rgba(234,88,12,0.65)]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
      </span>

      <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/25 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#10B981]">
                Current Role
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#F5EFE6] tracking-tight">
              {experience.position}
            </h3>
            <p className="text-sm sm:text-base font-medium text-[#F97316] mt-1">
              {experience.company}
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs sm:text-sm text-[#A3B1AC] font-mono">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#08110E]/60 border border-[#F5EFE6]/10">
              <HiOutlineCalendarDays className="w-4 h-4 text-[#EA580C]" />
              {experience.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#08110E]/60 border border-[#F5EFE6]/10">
              <HiOutlineMapPin className="w-4 h-4 text-[#10B981]" />
              {experience.location}
            </span>
          </div>
        </div>

        <ul className="space-y-3.5">
          {experience.descriptions.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#A3B1AC]"
            >
              <span
                aria-hidden="true"
                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EA580C] flex-shrink-0"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default ExperienceItem;
