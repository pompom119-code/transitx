import { motion } from "framer-motion";

const steps = ["目前城市", "晚間天氣", "交通時間", "你的偏好"];

export default function AIThinkingAnimation({ error }) {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[34px] border border-white/10 bg-slate-950/52 p-6 backdrop-blur-3xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,.2),transparent_28%),radial-gradient(circle_at_84%_78%,rgba(168,85,247,.15),transparent_28%)]" />
      <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 340 360" aria-hidden="true">
        <motion.path
          d="M28 264C80 188 125 226 166 170C211 108 254 128 312 68"
          stroke="rgba(147,197,253,.58)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="460"
          initial={{ strokeDashoffset: 460 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 1.65, ease: [0.2, 0.8, 0.2, 1] }}
        />
        <motion.circle
          r="5"
          fill="#bfdbfe"
          filter="drop-shadow(0 0 14px rgba(147,197,253,.9))"
          initial={{ cx: 28, cy: 264 }}
          animate={{ cx: [28, 116, 166, 238, 312], cy: [264, 214, 170, 114, 68] }}
          transition={{ duration: 1.75, repeat: Infinity, repeatDelay: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </svg>

      <div className="relative grid min-h-[300px] place-items-center text-center">
        <div>
          <motion.div
            className="mx-auto h-24 w-24 rounded-full border border-blue-200/20 bg-blue-500/10 shadow-[0_0_60px_rgba(59,130,246,.32)]"
            animate={{ scale: [1, 1.12, 1], opacity: [0.72, 1, 0.72] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <h3 className="mt-7 text-[25px] font-semibold tracking-[-.03em] text-white">TransitX AI 正在分析</h3>
          <div className="mt-6 grid gap-3">
            {steps.map((step, index) => (
              <motion.p
                className="text-[14px] text-blue-100/72"
                key={step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.22, duration: 0.45 }}
              >
                • {step}
              </motion.p>
            ))}
          </div>
          {error && <p className="mt-5 rounded-2xl bg-rose-500/10 px-4 py-3 text-[13px] leading-6 text-rose-200">{error}</p>}
        </div>
      </div>
    </div>
  );
}
