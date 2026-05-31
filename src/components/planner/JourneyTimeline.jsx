import { motion } from "framer-motion";

const imageMap = [
  ["淡水", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"],
  ["九份", "https://images.unsplash.com/photo-1533658925625-8f94e8bda5c9?auto=format&fit=crop&w=900&q=80"],
  ["信義", "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80"],
  ["大稻埕", "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80"],
  ["北投", "https://images.unsplash.com/photo-1544989164-31dc3c645987?auto=format&fit=crop&w=900&q=80"],
  ["華山", "https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=900&q=80"],
  ["咖啡", "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"],
  ["夜", "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80"],
];

const fallbackImage = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80";

function getImage(item) {
  const source = `${item.place || ""} ${item.imageQuery || ""}`;
  const matched = imageMap.find(([keyword]) => source.includes(keyword));
  return matched?.[1] || fallbackImage;
}

export default function JourneyTimeline({ plan, onAddPlan, onVariant }) {
  return (
    <section className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/8 p-5 backdrop-blur-3xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(96,165,250,.22),transparent_30%),radial-gradient(circle_at_86%_78%,rgba(34,211,238,.11),transparent_26%)]" />
      <div className="relative">
        <p className="text-[13px] tracking-[.2em] text-blue-200/60">AI JOURNEY</p>
        <h3 className="mt-3 text-[25px] font-semibold leading-tight tracking-[-.035em] text-white">
          TransitX 找到今晚適合你的路線
        </h3>
        <div className="mt-5 rounded-[26px] border border-white/10 bg-slate-950/32 p-4">
          <h4 className="text-[21px] font-semibold tracking-[-.025em] text-white">{plan.title}</h4>
          <p className="mt-2 text-[14px] leading-6 text-blue-100/72">{plan.subtitle}</p>
          <p className="mt-3 text-[13px] leading-6 text-slate-300">{plan.summary}</p>
        </div>

        <div className="relative mt-6 grid gap-5 pl-3 before:absolute before:left-[22px] before:top-4 before:h-[calc(100%-34px)] before:w-px before:bg-blue-300/18">
          {plan.items.map((item, index) => (
            <motion.article
              className="relative grid grid-cols-[26px_1fr] gap-3"
              key={`${item.time}-${item.place}-${index}`}
              initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: index * 0.08, duration: 0.48, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="relative z-10 mt-4 h-5 w-5 rounded-full border border-blue-100/30 bg-blue-500/30 shadow-[0_0_22px_rgba(96,165,250,.45)]" />
              <div className="overflow-hidden rounded-[26px] border border-white/10 bg-white/7">
                <div className="relative h-36">
                  <img className="h-full w-full object-cover" src={getImage(item)} alt={item.place} loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/82 via-slate-950/10 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/12 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-xl">
                    {item.moodTag}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[13px] font-medium text-blue-200">{item.time} · {item.duration}</p>
                  <h5 className="mt-1 text-[18px] font-semibold text-white">{item.place}</h5>
                  <p className="mt-1 text-[14px] font-medium text-slate-200">{item.action}</p>
                  <p className="mt-3 text-[13px] leading-6 text-slate-300">AI 推薦原因：{item.reason}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 grid gap-3">
          <button className="primary-pill h-12 w-full" onClick={() => onAddPlan(plan.title)}>
            加入今日計畫
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button className="h-12 rounded-full bg-white/10 text-[14px] font-medium text-blue-100" onClick={() => onVariant("relax")}>
              換一個更輕鬆的
            </button>
            <button className="h-12 rounded-full bg-white/10 text-[14px] font-medium text-blue-100" onClick={() => onVariant("lively")}>
              換一個更熱鬧的
            </button>
          </div>
          <button className="h-12 rounded-full border border-white/10 bg-slate-950/28 text-[14px] font-medium text-slate-200" onClick={() => window.alert("交通方式：以捷運與短距離步行為主，詳細路線之後可接地圖 API。")}>
            查看交通方式
          </button>
        </div>
      </div>
    </section>
  );
}
