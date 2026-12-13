import { useEffect, useRef } from "react";

export default function StarfieldCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d", { alpha: true });
    let width = 0; let height = 0; let frame = 0; let particles = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth; height = window.innerHeight;
      canvas.width = width * dpr; canvas.height = height * dpr;
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(150, Math.floor((width * height) / 9500));
      particles = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, z: Math.random() * 0.8 + 0.2, r: Math.random() * 1.15 + 0.25, phase: Math.random() * Math.PI * 2, copper: Math.random() > 0.82 }));
    };
    const move = (event) => { pointer.tx = (event.clientX / width - 0.5) * 20; pointer.ty = (event.clientY / height - 0.5) * 20; };
    const draw = (time) => {
      context.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.035; pointer.y += (pointer.ty - pointer.y) * 0.035;
      for (const p of particles) {
        p.y -= p.z * 0.18; if (p.y < -3) { p.y = height + 3; p.x = Math.random() * width; }
        const x = p.x + pointer.x * p.z; const y = p.y + pointer.y * p.z;
        const pulse = 0.36 + 0.3 * (Math.sin(time * 0.0007 + p.phase) + 1) / 2;
        context.beginPath(); context.arc(x, y, p.r * p.z + 0.2, 0, Math.PI * 2);
        context.fillStyle = p.copper ? `rgba(234, 88, 12, ${pulse * 0.62})` : `rgba(245, 239, 230, ${pulse})`; context.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    resize(); window.addEventListener("resize", resize); window.addEventListener("pointermove", move, { passive: true }); frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); };
  }, []);
  return <><canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" /><div className="grain-overlay" aria-hidden="true" /></>;
}
