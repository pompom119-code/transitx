import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ScratchMode({ result, onReveal }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const revealedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(rect.width * ratio);
    canvas.height = Math.floor(rect.height * ratio);
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.scale(ratio, ratio);

    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#f8fafc");
    gradient.addColorStop(0.22, "#94a3b8");
    gradient.addColorStop(0.48, "#e2e8f0");
    gradient.addColorStop(0.72, "#64748b");
    gradient.addColorStop(1, "#f1f5f9");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.globalAlpha = 0.18;
    for (let i = 0; i < 220; i += 1) {
      ctx.fillStyle = i % 2 ? "#ffffff" : "#334155";
      ctx.fillRect(Math.random() * rect.width, Math.random() * rect.height, Math.random() * 18 + 3, 1);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "rgba(15, 23, 42, .48)";
    ctx.font = "600 13px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.letterSpacing = "4px";
    ctx.fillText("SCRATCH THE SIGNAL", rect.width / 2, rect.height / 2);
  }, []);

  function getPoint(event) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const touch = event.touches?.[0];
    return {
      x: (touch?.clientX ?? event.clientX) - rect.left,
      y: (touch?.clientY ?? event.clientY) - rect.top,
    };
  }

  function draw(event) {
    if (!drawingRef.current || revealedRef.current) return;
    event.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const point = getPoint(event);

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    const gradient = ctx.createRadialGradient(point.x, point.y, 2, point.x, point.y, 28);
    gradient.addColorStop(0, "rgba(0,0,0,1)");
    gradient.addColorStop(0.62, "rgba(0,0,0,.86)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (Math.random() > 0.45) measureProgress();
  }

  function measureProgress() {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] < 40) clear += 1;
    }
    const nextProgress = clear / (data.length / 16);
    setProgress(nextProgress);
    if (nextProgress > 0.7 && !revealedRef.current) {
      revealedRef.current = true;
      setRevealed(true);
      const ctx2 = canvas.getContext("2d");
      ctx2.clearRect(0, 0, canvas.width, canvas.height);
      window.setTimeout(onReveal, 420);
    }
  }

  function start(event) {
    drawingRef.current = true;
    draw(event);
  }

  function stop() {
    drawingRef.current = false;
    measureProgress();
  }

  return (
    <section className="space-y-6">
      <div>
        <p className="text-[13px] font-normal tracking-[.2em] text-blue-200/70">SCRATCH SIGNAL</p>
        <h2 className="mt-2 text-[25px] font-semibold tracking-[-.03em] text-white">銀色命運刮刮樂</h2>
      </div>

      <div className="cosmic-panel relative min-h-[372px] overflow-hidden rounded-[36px] border border-white/10 p-6 shadow-[0_26px_80px_rgba(0,0,0,.34)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(96,165,250,.24),transparent_34%),radial-gradient(circle_at_78%_78%,rgba(168,85,247,.18),transparent_28%),linear-gradient(180deg,rgba(15,23,42,.76),rgba(2,6,23,.96))]" />
        <motion.div
          className="relative mt-5 h-[248px] overflow-hidden rounded-[34px] border border-white/12 bg-[radial-gradient(circle_at_50%_20%,rgba(147,197,253,.28),transparent_32%),linear-gradient(145deg,rgba(15,23,42,.72),rgba(30,41,59,.45))] shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_30px_80px_rgba(0,0,0,.32)]"
          animate={revealed ? { boxShadow: "0 0 72px rgba(96,165,250,.34), inset 0 1px 0 rgba(255,255,255,.16)" } : {}}
          transition={{ duration: 0.65 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,.18),transparent_18%),radial-gradient(circle_at_78%_70%,rgba(96,165,250,.18),transparent_22%)]" />
          <div className="absolute inset-0 grid place-items-center px-8 text-center">
            <div>
              <p className="text-[12px] tracking-[.24em] text-blue-100/60">TONIGHT'S SIGNAL</p>
              <h3 className="mt-4 text-[30px] font-semibold leading-tight tracking-[-.04em] text-white drop-shadow-[0_0_24px_rgba(147,197,253,.28)]">
                {result}
              </h3>
              <p className="mt-4 text-[14px] leading-6 text-blue-100/68">城市已經把答案藏在光裡，慢慢刮開它。</p>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            className={`scratch-canvas absolute inset-0 h-full w-full ${revealed ? "opacity-0" : "opacity-100"}`}
            onMouseDown={start}
            onMouseMove={draw}
            onMouseUp={stop}
            onMouseLeave={stop}
            onTouchStart={start}
            onTouchMove={draw}
            onTouchEnd={stop}
          />

          {!revealed && (
            <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-slate-950/28 px-4 py-2 text-[12px] text-white/76 backdrop-blur-xl">
              刮開 {Math.min(70, Math.round(progress * 100))}% / 70%
            </div>
          )}
        </motion.div>

        <p className="relative mt-5 text-center text-[13px] leading-6 text-blue-100/62">
          按住滑鼠或手指拖曳，刮開銀色遮罩。超過 70% 後會自動揭曉命運。
        </p>
      </div>
    </section>
  );
}
