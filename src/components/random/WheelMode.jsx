import { motion } from "framer-motion";

const palette = [
  ["#2563eb", "#7c3aed"],
  ["#0ea5e9", "#1d4ed8"],
  ["#8b5cf6", "#312e81"],
  ["#14b8a6", "#155e75"],
  ["#f59e0b", "#7c2d12"],
  ["#ec4899", "#581c87"],
  ["#60a5fa", "#4338ca"],
  ["#22c55e", "#0f766e"],
];

function polarToCartesian(cx, cy, radius, angle) {
  const radians = ((angle - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians),
  };
}

function describeSlice(index, total) {
  const startAngle = (360 / total) * index;
  const endAngle = (360 / total) * (index + 1);
  const start = polarToCartesian(150, 150, 128, endAngle);
  const end = polarToCartesian(150, 150, 128, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

  return [
    `M 150 150`,
    `L ${start.x} ${start.y}`,
    `A 128 128 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

export default function WheelMode({ options, spinning, rotation, onSpin }) {
  const segments = options.slice(0, 8);

  return (
    <section className="space-y-6">
      <div>
        <p className="text-[13px] font-normal tracking-[.2em] text-blue-200/70">DESTINY WHEEL</p>
        <h2 className="mt-2 text-[25px] font-semibold tracking-[-.03em] text-white">宇宙命運輪盤</h2>
      </div>

      <div className="cosmic-panel relative min-h-[430px] overflow-hidden rounded-[36px] border border-white/10 px-5 pb-7 pt-8 shadow-[0_26px_80px_rgba(0,0,0,.34)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,rgba(96,165,250,.26),transparent_34%),radial-gradient(circle_at_82%_74%,rgba(168,85,247,.18),transparent_28%),linear-gradient(180deg,rgba(15,23,42,.82),rgba(2,6,23,.94))]" />
        <div className="absolute left-1/2 top-7 z-20 -translate-x-1/2">
          <motion.div
            className="relative h-10 w-8"
            animate={spinning ? { rotate: [0, -7, 8, -4, 0] } : { rotate: 0 }}
            transition={{ duration: 0.55, repeat: spinning ? Infinity : 0 }}
          >
            <div className="absolute left-1/2 top-0 h-9 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-white via-blue-100 to-blue-400 shadow-[0_0_16px_rgba(147,197,253,.8)]" />
            <div className="absolute left-1/2 top-7 h-0 w-0 -translate-x-1/2 border-l-[11px] border-r-[11px] border-t-[18px] border-l-transparent border-r-transparent border-t-blue-100 drop-shadow-[0_0_12px_rgba(255,255,255,.75)]" />
          </motion.div>
        </div>

        <div className="relative mt-5 grid place-items-center">
          <motion.svg
            className="h-[300px] w-[300px] overflow-visible drop-shadow-[0_0_52px_rgba(59,130,246,.24)]"
            viewBox="0 0 300 300"
            animate={{ rotate: rotation }}
            transition={{
              duration: spinning ? 3.1 : 0.7,
              ease: spinning ? [0.08, 0.78, 0.16, 1] : [0.2, 0.8, 0.2, 1],
            }}
          >
            <defs>
              <filter id="wheelGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {segments.map((_, index) => (
                <linearGradient id={`wheel-${index}`} x1="0" x2="1" y1="0" y2="1" key={index}>
                  <stop offset="0%" stopColor={palette[index][0]} stopOpacity="0.92" />
                  <stop offset="100%" stopColor={palette[index][1]} stopOpacity="0.82" />
                </linearGradient>
              ))}
            </defs>

            <circle cx="150" cy="150" r="139" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.18)" strokeWidth="1.5" />
            {segments.map((option, index) => {
              const mid = (360 / segments.length) * index + 360 / segments.length / 2;
              const text = polarToCartesian(150, 150, 84, mid);
              return (
                <g key={`${option}-${index}`}>
                  <path
                    d={describeSlice(index, segments.length)}
                    fill={`url(#wheel-${index})`}
                    stroke="rgba(255,255,255,.13)"
                    strokeWidth="1"
                    filter="url(#wheelGlow)"
                  />
                  <circle cx={text.x} cy={text.y} r="2.2" fill="rgba(255,255,255,.55)" />
                </g>
              );
            })}
            <circle cx="150" cy="150" r="72" fill="rgba(2,6,23,.48)" stroke="rgba(255,255,255,.18)" strokeWidth="1.4" />
            <circle cx="150" cy="150" r="50" fill="url(#coreGradient)" opacity=".2" />
            <defs>
              <radialGradient id="coreGradient">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="48%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#7c3aed" />
              </radialGradient>
            </defs>
          </motion.svg>

          <div className="pointer-events-none absolute grid h-28 w-28 place-items-center rounded-full border border-white/20 bg-white/10 text-center shadow-[inset_0_1px_0_rgba(255,255,255,.2),0_0_34px_rgba(96,165,250,.26)] backdrop-blur-2xl">
            <motion.div
              className="h-14 w-14 rounded-full bg-[radial-gradient(circle_at_34%_28%,rgba(255,255,255,.92),rgba(96,165,250,.72)_34%,rgba(59,130,246,.16)_72%,transparent)]"
              animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>

        <div className="relative mt-4 flex flex-wrap justify-center gap-2">
          {segments.map((option, index) => (
            <span className="rounded-full border border-white/10 bg-white/7 px-3 py-1 text-[12px] text-blue-100/78" key={`${option}-label-${index}`}>
              {option}
            </span>
          ))}
        </div>

        <button
          className="primary-pill relative mx-auto mt-6 flex h-12 px-8"
          disabled={spinning}
          onClick={onSpin}
        >
          {spinning ? "命運旋轉中" : "轉動命運"}
        </button>
      </div>
    </section>
  );
}
