import { useNavigate } from "react-router-dom";
import { HiOutlineArrowLeft } from "react-icons/hi2";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#08110E] text-[#F5EFE6] flex items-center justify-center px-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="fixed inset-0 film-grain-overlay z-[1]"
      />
      <div
        aria-hidden="true"
        className="fixed -top-40 left-1/4 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(234, 88, 12, 0.14) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 glass-panel rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#EA580C] mb-3">
          404 / Route Not Found
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl text-[#F5EFE6] mb-4">
          Off the Orbital Path
        </h1>
        <p className="text-sm sm:text-base text-[#A3B1AC] leading-relaxed mb-8">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EA580C] hover:bg-[#F97316] text-sm font-semibold text-[#F5EFE6] shadow-copper-glow transition-all duration-300"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </button>
      </div>
    </div>
  );
}

export default NotFound;
