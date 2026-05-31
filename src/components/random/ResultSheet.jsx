import { AnimatePresence, motion } from "framer-motion";
import { PremiumIcon } from "./PremiumIcons.jsx";

export default function ResultSheet({ result, icon = "pin", onAgain, onAdd, onClose }) {
  const resultCard = typeof result === "object" ? result : null;
  const displayResult = resultCard?.result || result;
  const displayIcon = resultCard?.icon || icon;

  function ResultIcon() {
    if (["door", "food", "ball", "pin", "movie", "trophy"].includes(displayIcon)) {
      return <PremiumIcon type={displayIcon} className="h-28 w-28 opacity-85" />;
    }

    return <span className="grid h-28 w-28 place-items-center text-[72px] leading-none">{displayIcon}</span>;
  }

  return (
    <AnimatePresence>
      {result && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-[#050816]/60 p-6 backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.section
            className="w-[min(560px,calc(100vw-40px))] overflow-hidden rounded-[32px] border border-white/10 bg-[rgba(8,12,28,.78)] p-5 shadow-[0_30px_90px_rgba(0,0,0,.45)] backdrop-blur-3xl"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative grid min-h-[250px] place-items-center overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_50%_24%,rgba(244,240,232,.12),transparent_38%),linear-gradient(180deg,rgba(18,27,48,.78),rgba(7,17,31,.92))]">
              <motion.div
                initial={{ scale: 0.9, filter: "blur(8px)" }}
                animate={{ scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid place-items-center text-center"
              >
                <ResultIcon />
                <p className="c-kicker mt-3">TONIGHT SAYS</p>
                {resultCard && (
                  <p className="mt-2 text-[13px] font-semibold tracking-[.18em] text-white/42">
                    {resultCard.id} · {resultCard.title}
                  </p>
                )}
                <h2 className="mt-3 max-w-[360px] text-[32px] font-bold leading-tight tracking-[-.04em] text-[#f4f0e8]">
                  {displayResult}
                </h2>
              </motion.div>
            </div>
            <div className="mt-4 grid gap-3">
              <button className="c-primary h-12" onClick={onAgain}>再抽一次</button>
              <button className="c-secondary h-12" onClick={onAdd}>加入今日計畫</button>
              <button className="h-12 rounded-full bg-white/[.06] text-[15px] font-medium text-white/68" onClick={onClose}>關閉</button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
