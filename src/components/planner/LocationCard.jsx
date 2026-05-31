import { motion } from "framer-motion";

export default function LocationCard({ location, locationError, setLocation, locating, locateMe, manualOpen, setManualOpen }) {
  const locationText = locating ? "正在取得你的所在位置..." : locationError || location;

  return (
    <section className="planner-card relative overflow-hidden rounded-[30px] border border-white/10 bg-white/8 p-5 backdrop-blur-3xl">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-25" viewBox="0 0 320 180" aria-hidden="true">
        <path d="M14 92C62 54 91 64 126 92s69 50 126 11c21-15 34-18 54-15" stroke="rgba(156,203,255,.55)" strokeWidth="1" fill="none" />
        <path d="M18 136c38-28 80-27 128 4s85 17 144-34" stroke="rgba(244,240,232,.25)" strokeWidth="1" fill="none" />
      </svg>

      <div className="relative">
        <div className="flex items-center gap-3">
          <motion.span
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/12 bg-white/8"
            animate={{ opacity: [0.74, 1, 0.74] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="h-3 w-3 rounded-full bg-[#9ccbff] shadow-[0_0_16px_rgba(156,203,255,.55)]" />
          </motion.span>
          <div>
            <p className="c-kicker">CURRENT LOCATION</p>
            <h3 className="mt-1 text-[21px] font-semibold tracking-[-.02em] text-white">目前位置</h3>
          </div>
        </div>

        <button className="mt-5 w-full rounded-[24px] border border-white/10 bg-slate-950/28 px-4 py-4 text-left" onClick={locateMe}>
          <p className={`text-[15px] font-medium ${locationError ? "text-rose-200" : "text-blue-100"}`}>{locationText}</p>
          <p className="mt-1 text-[12px] text-blue-100/52">點擊自動定位，TransitX 會用真實經緯度規劃行程。</p>
        </button>

        {manualOpen && (
          <input
            className="mt-3 h-12 w-full rounded-2xl border border-white/10 bg-white/10 px-4 text-[15px] text-white outline-none placeholder:text-slate-400"
            placeholder="輸入目前位置，例如：台北車站、板橋、石碇高中"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          />
        )}

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="h-11 rounded-full bg-[#f4f0e8] text-[14px] font-medium text-[#07111f] transition active:scale-95" onClick={locateMe}>
            自動定位
          </button>
          <button className="h-11 rounded-full border border-white/10 bg-white/8 text-[14px] font-medium text-blue-100 transition hover:bg-white/12 active:scale-95" onClick={() => setManualOpen(!manualOpen)}>
            手動輸入
          </button>
        </div>
      </div>
    </section>
  );
}
