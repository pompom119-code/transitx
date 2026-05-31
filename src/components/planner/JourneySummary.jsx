import { motion } from "framer-motion";

const transportMethods = ["步行", "捷運", "YouBike", "計程車"];

export default function JourneySummary({ summary, onAddPlan, onRestart }) {
  function addPlan() {
    onAddPlan?.(summary);
  }

  return (
    <motion.section
      className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/8 p-5 backdrop-blur-3xl"
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative">
        <p className="c-kicker">JOURNEY SUMMARY</p>
        <h3 className="mt-3 text-[27px] font-bold leading-tight tracking-[-.04em] text-[#f4f0e8]">
          {summary.title}
        </h3>
        <p className="mt-3 text-[15px] leading-7 text-slate-300">{summary.subtitle}</p>

        <div className="mt-6 space-y-4">
          {summary.items.map((item, index) => (
            <motion.article
              className="relative rounded-[28px] border border-white/10 bg-slate-950/24 p-4"
              key={`${item.time}-${item.place}-${index}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {index < summary.items.length - 1 && (
                <span className="absolute left-[27px] top-14 h-[calc(100%+16px)] w-px bg-gradient-to-b from-[#9ccbff]/35 to-transparent" />
              )}

              <div className="flex gap-4">
                <div className="relative z-10 mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#9ccbff]/15">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9ccbff]" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[13px] font-medium text-[#9ccbff]/80">{item.time}</p>
                      <h4 className="mt-1 text-[19px] font-semibold tracking-[-.02em] text-white">{item.place}</h4>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[12px] text-blue-100">
                      {item.moodTag}
                    </span>
                  </div>

                  <p className="mt-3 text-[14px] leading-6 text-slate-300">{item.reason}</p>

                  <div className="mt-4 grid gap-2 text-[13px] text-blue-100/72">
                    <p>交通方式：{item.transport}</p>
                    <p>停留時間：{item.duration}</p>
                    <p>美食推薦：{item.food}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {transportMethods.map((method) => {
                      const active = item.transport?.includes(method);
                      return (
                        <span
                          className={`rounded-full border px-3 py-1 text-[12px] ${
                            active ? "border-white/20 bg-[#f4f0e8] text-[#07111f]" : "border-white/10 bg-white/6 text-slate-400"
                          }`}
                          key={method}
                        >
                          {method}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 grid gap-3">
          <motion.button className="c-primary h-14 text-[16px]" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={addPlan}>
            加入今日計畫
          </motion.button>
          <button className="c-secondary h-12" onClick={onRestart}>
            重新調整條件
          </button>
        </div>
      </div>
    </motion.section>
  );
}
