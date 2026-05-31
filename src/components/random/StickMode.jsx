import { motion } from "framer-motion";

export default function StickMode({ sticks, rolling, onShake }) {
  const visibleSticks = Array.from({ length: 12 }, (_, index) => sticks[index % sticks.length] || `命運 ${index + 1}`);

  return (
    <section className="space-y-6">
      <div>
        <p className="text-[13px] font-normal tracking-[.24em] text-amber-100/70">NIGHT OMIKUJI</p>
        <h2 className="mt-2 text-[26px] font-semibold tracking-[-.035em] text-white">日式命運神籤</h2>
      </div>

      <div className="relative grid min-h-[390px] place-items-center overflow-hidden rounded-[38px] border border-amber-100/10 bg-[radial-gradient(circle_at_50%_12%,rgba(251,191,36,.18),transparent_32%),linear-gradient(180deg,rgba(30,25,23,.64),rgba(9,14,28,.92))] p-6 shadow-[0_28px_88px_rgba(0,0,0,.4)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(255,255,255,.08),transparent_16%),radial-gradient(circle_at_84%_80%,rgba(251,191,36,.11),transparent_18%)]" />

        <motion.div
          className="relative mt-4 h-60 w-40"
          animate={rolling ? { rotate: [-6, 7, -8, 6, -3, 0], x: [-8, 9, -10, 7, -3, 0] } : { y: [0, -4, 0] }}
          transition={rolling ? { duration: 0.95, ease: [0.24, 0.85, 0.25, 1] } : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        >
          {visibleSticks.map((stick, index) => (
            <motion.div
              key={`${stick}-${index}`}
              className="absolute left-1/2 top-0 h-36 w-3 origin-bottom rounded-full bg-[linear-gradient(90deg,#6b3f18,#d6a15a_45%,#f3d28b_55%,#7a471e)] shadow-[0_12px_20px_rgba(0,0,0,.28)]"
              style={{ x: -6, rotate: -38 + index * 7 }}
              animate={rolling ? { rotate: [-38 + index * 7, -44 + index * 7, -30 + index * 7, -38 + index * 7] } : {}}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            >
              <span className="absolute left-1/2 top-3 h-4 w-px -translate-x-1/2 bg-amber-950/30" />
            </motion.div>
          ))}

          <motion.div
            className="absolute left-1/2 top-10 h-44 w-4 origin-top rounded-full bg-[linear-gradient(90deg,#7c4a20,#f1c978_48%,#fff1b7_58%,#8a5528)] shadow-[0_18px_26px_rgba(0,0,0,.38)]"
            style={{ x: -8, rotate: 4 }}
            animate={rolling ? { y: [0, 70, 138], rotate: [4, 18, 72], opacity: [0, 1, 1] } : { opacity: 0 }}
            transition={{ duration: 1.25, delay: 0.35, ease: [0.18, 0.84, 0.28, 1] }}
          />

          <div className="absolute bottom-0 h-44 w-40 rounded-[46px] border border-amber-100/18 bg-[linear-gradient(145deg,rgba(74,44,20,.98),rgba(163,103,49,.88)_48%,rgba(72,42,20,.94))] shadow-[inset_8px_0_18px_rgba(255,255,255,.08),inset_-12px_0_24px_rgba(0,0,0,.28),0_28px_70px_rgba(0,0,0,.42)]">
            <div className="absolute left-6 right-6 top-5 h-5 rounded-full bg-black/30 shadow-[inset_0_2px_6px_rgba(0,0,0,.5)]" />
            <div className="absolute inset-x-5 bottom-8 h-px bg-amber-100/22" />
            <div className="absolute inset-x-7 bottom-14 h-px bg-amber-100/16" />
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-24 rounded-[28px] border border-amber-100/16 bg-amber-100/10 px-5 py-3 text-center text-[13px] text-amber-100/78 backdrop-blur-xl"
          animate={rolling ? { opacity: [0, 1], y: [12, 0] } : { opacity: 0 }}
        >
          木籤正在掉落...
        </motion.div>

        <button className="absolute bottom-7 h-12 rounded-full bg-white px-8 text-[15px] font-medium text-slate-950 shadow-[0_0_34px_rgba(251,191,36,.26)]" onClick={onShake}>
          搖一搖
        </button>
      </div>
    </section>
  );
}
