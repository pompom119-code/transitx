import { motion } from "framer-motion";

export default function AIOptionStep({ step, current, total, selectedNeeds, onChoose, onBack }) {
  return (
    <motion.section
      className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/8 p-5 backdrop-blur-3xl"
      initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
      transition={{ duration: 0.48, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(96,165,250,.22),transparent_30%),radial-gradient(circle_at_86%_78%,rgba(34,211,238,.11),transparent_26%)]" />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[13px] tracking-[.2em] text-blue-200/60">STEP {current} / {total}</p>
            <h3 className="mt-2 text-[25px] font-semibold tracking-[-.035em] text-white">
              {step.time} {step.title}
            </h3>
          </div>
          <button className="rounded-full bg-white/10 px-4 py-2 text-[13px] font-medium text-blue-100" onClick={onBack}>
            返回
          </button>
        </div>

        <p className="mt-3 text-[14px] leading-6 text-slate-300">{step.subtitle}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {selectedNeeds.slice(0, 4).map((need) => (
            <span className="rounded-full border border-white/10 bg-slate-950/30 px-3 py-1 text-[12px] text-blue-100/74" key={need}>
              {need}
            </span>
          ))}
        </div>

        <div className="mt-6 grid gap-4">
          {step.options.map((option, index) => (
            <motion.button
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/28 p-4 text-left transition hover:bg-white/10"
              key={option.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.42 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChoose(option)}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] font-medium tracking-[.18em] text-blue-200/56">OPTION {String.fromCharCode(65 + index)}</p>
                  <h4 className="mt-2 text-[21px] font-semibold tracking-[-.025em] text-white">{option.label}</h4>
                  <p className="mt-1 text-[15px] font-medium text-blue-100">{option.place}</p>
                </div>
                <span className="rounded-full bg-blue-500/18 px-3 py-1 text-[12px] font-medium text-blue-100">{option.moodTag}</span>
              </div>
              <p className="mt-4 text-[13px] leading-6 text-slate-300">{option.reason}</p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-[12px] text-slate-300">
                <span className="rounded-full bg-white/7 px-3 py-2">{option.duration}</span>
                <span className="rounded-full bg-white/7 px-3 py-2">{option.transport}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
