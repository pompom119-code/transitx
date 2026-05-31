import { motion } from "framer-motion";

const defaultOptions = ["美食", "拍照", "夜景", "放鬆", "咖啡廳", "不想走太多", "捷運方便", "隨機"];

export default function MoodSelector({ options = defaultOptions, selected = [], setSelected, onToggle }) {
  function toggleMood(mood) {
    if (onToggle) {
      onToggle(mood);
      return;
    }

    setSelected?.((items) => (items.includes(mood) ? items.filter((item) => item !== mood) : [...items, mood]));
  }

  return (
    <section className="space-y-4">
      <div>
        <p className="text-[13px] tracking-[.2em] text-blue-200/60">AI PREFERENCE</p>
        <h3 className="mt-2 text-[24px] font-semibold tracking-[-.03em] text-white">你今天想靠近什麼感覺？</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {options.map((mood) => {
          const active = selected.includes(mood);

          return (
            <motion.button
              className={`relative h-14 overflow-hidden rounded-full border text-[15px] font-medium transition ${
                active
                  ? "border-blue-200/30 bg-blue-500/22 text-white shadow-[0_0_28px_rgba(59,130,246,.24)]"
                  : "border-white/10 bg-white/7 text-blue-100/72 hover:bg-white/10"
              }`}
              key={mood}
              whileTap={{ scale: 0.96 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              onClick={() => toggleMood(mood)}
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                <span className="c-chip-line-icon" />
                {mood}
              </span>
              {active && (
                <motion.span
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,.24),transparent_38%)]"
                  layoutId={`mood-glow-${mood}`}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
