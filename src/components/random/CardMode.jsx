import { motion } from "framer-motion";

const cardBacks = [
  "radial-gradient(circle at 50% 28%, rgba(156,203,255,.16), transparent 28%), linear-gradient(145deg, rgba(7,17,31,.96), rgba(22,31,55,.82))",
  "radial-gradient(circle at 54% 30%, rgba(244,240,232,.13), transparent 30%), linear-gradient(145deg, rgba(8,16,31,.96), rgba(45,36,68,.72))",
  "radial-gradient(circle at 48% 26%, rgba(94,128,115,.16), transparent 29%), linear-gradient(145deg, rgba(6,18,32,.96), rgba(29,54,61,.72))",
];

export default function CardMode({ onPick }) {
  return (
    <section className="random-card-section">
      <div>
        <p className="c-kicker">MYSTERY CARD GRID</p>
        <h2 className="mt-2 text-[26px] font-semibold tracking-[-.035em] text-white">神秘卡九宮格</h2>
      </div>

      <div className="random-card-grid">
        {Array.from({ length: 9 }).map((_, index) => (
          <motion.button
            key={index}
            className="tarot-card group relative overflow-hidden border border-white/10 shadow-[0_22px_60px_rgba(0,0,0,.26)]"
            style={{ background: cardBacks[index % cardBacks.length] }}
            whileHover={{ scale: 1.01, y: -6 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={onPick}
          >
            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(135deg,transparent_0_44%,rgba(244,240,232,.22)_45%,transparent_46%),radial-gradient(circle,rgba(244,240,232,.28)_0_1px,transparent_1.4px)] [background-size:54px_54px,58px_58px]" />
            <div className="absolute inset-x-4 top-4 h-px bg-gradient-to-r from-transparent via-[#f4f0e8]/35 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 h-px bg-gradient-to-r from-transparent via-[#9ccbff]/22 to-transparent" />

            <motion.div
              className="absolute inset-0 grid place-items-center"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 4.2 + index * 0.08, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="random-card-core relative grid place-items-center rounded-full border border-white/10 bg-white/[.045] backdrop-blur-2xl">
                <div className="absolute inset-3 rounded-full border border-white/10" />
                <span className="random-card-mystery relative">?</span>
              </div>
            </motion.div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="text-[10px] tracking-[.28em] text-white/36">TRANSITX</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#f4f0e8]/70 shadow-[0_0_10px_rgba(244,240,232,.35)]" />
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
