import { motion } from "framer-motion";

export default function MysteryBoxMode({ charging, onDecide }) {
  return (
    <section className="space-y-6">
      <div>
        <p className="c-kicker">DESTINY BUTTON</p>
        <h2 className="mt-2 text-[25px] font-semibold tracking-[-.03em] text-white">命運按鈕</h2>
      </div>

      <div className="cosmic-panel relative grid min-h-[360px] place-items-center overflow-hidden rounded-[32px] border border-white/10 shadow-[0_26px_80px_rgba(0,0,0,.28)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(244,240,232,.1),transparent_36%),linear-gradient(180deg,rgba(18,27,48,.72),rgba(7,17,31,.96))]" />
        <motion.div
          className="absolute h-60 w-60 rounded-full border border-white/8 bg-white/[.025]"
          animate={charging ? { scale: [1, 1.22, 1.04], opacity: [0.3, 0.75, 0.24] } : { scale: [1, 1.04, 1], opacity: [0.18, 0.34, 0.18] }}
          transition={{ duration: charging ? 0.9 : 4.4, repeat: charging ? 0 : Infinity, ease: "easeInOut" }}
        />

        <motion.button
          className="relative grid h-44 w-44 place-items-center rounded-full border border-white/12 bg-[radial-gradient(circle_at_35%_20%,rgba(255,255,255,.18),transparent_22%),linear-gradient(145deg,rgba(18,27,48,.92),rgba(8,12,28,.76))] text-center text-[20px] font-semibold tracking-[-.02em] text-[#f4f0e8] shadow-[0_24px_80px_rgba(0,0,0,.34)]"
          animate={charging ? { scale: [1, 0.96, 1.06, 1] } : { y: [0, -4, 0] }}
          transition={{ duration: charging ? 0.9 : 3.8, repeat: charging ? 0 : Infinity, ease: "easeInOut" }}
          onClick={onDecide}
        >
          幫我決定
        </motion.button>
      </div>
    </section>
  );
}
