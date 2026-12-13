import { useEffect, useRef } from "react";

/**
 * Full-screen 3D drifting micro-particle starfield rendered on HTML5 Canvas.
 * Uses only warm champagne (#F5EFE6), burnished copper (#EA580C), and subtle
 * botanical emerald (#10B981) particles with smooth mouse parallax.
 */
function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (event) => {
      mouse.targetX = (event.clientX / width - 0.5) * 2;
      mouse.targetY = (event.clientY / height - 0.5) * 2;
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const PARTICLE_COUNT = Math.min(130, Math.max(70, Math.floor((width * height) / 14000)));
    const MAX_DEPTH = 1000;

    const palette = [
      { r: 245, g: 239, b: 230, weight: 0.7 }, // Champagne Ivory
      { r: 234, g: 88, b: 12, weight: 0.22 }, // Burnished Copper
      { r: 16, g: 185, b: 129, weight: 0.08 }, // Botanical Emerald
    ];

    const pickColor = () => {
      const rand = Math.random();
      let acc = 0;
      for (const item of palette) {
        acc += item.weight;
        if (rand <= acc) return item;
      }
      return palette[0];
    };

    const createParticle = (randomZ = true) => {
      const color = pickColor();
      return {
        x: (Math.random() - 0.5) * width * 1.6,
        y: (Math.random() - 0.5) * height * 1.6,
        z: randomZ ? Math.random() * MAX_DEPTH : MAX_DEPTH,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14 - 0.04,
        vz: 0.25 + Math.random() * 0.45,
        radius: 0.7 + Math.random() * 1.5,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.01 + Math.random() * 0.02,
        color,
      };
    };

    const particles = Array.from({ length: PARTICLE_COUNT }, () =>
      createParticle(true)
    );

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.targetX - mouse.x) * 0.045;
      mouse.y += (mouse.targetY - mouse.y) * 0.045;

      const cx = width / 2;
      const cy = height / 2;
      const fov = 480;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.z -= p.vz;
          p.twinklePhase += p.twinkleSpeed;

          if (p.z <= 20) {
            particles[i] = createParticle(false);
            continue;
          }
        }

        const scale = fov / (fov + p.z);
        const depthFactor = 1 - p.z / MAX_DEPTH;

        const parallaxX = mouse.x * 38 * depthFactor;
        const parallaxY = mouse.y * 38 * depthFactor;

        const screenX = cx + p.x * scale - parallaxX;
        const screenY = cy + p.y * scale - parallaxY;

        if (screenX < -20 || screenX > width + 20 || screenY < -20 || screenY > height + 20) {
          continue;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(p.twinklePhase);
        const alpha = Math.min(0.85, (0.15 + depthFactor * 0.65) * twinkle);
        const size = Math.max(0.5, p.radius * scale * 1.45);

        ctx.beginPath();
        ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Subtle warm halo on closer copper/ivory particles
        if (depthFactor > 0.68 && size > 1.2) {
          ctx.beginPath();
          ctx.arc(screenX, screenY, size * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${(alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", resizeCanvas);
    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}

export default StarfieldCanvas;
