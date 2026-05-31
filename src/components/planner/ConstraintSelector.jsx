const groups = [
  {
    key: "distance",
    title: "移動距離",
    options: ["附近 30 分鐘內", "1 小時內", "都可以"],
  },
  {
    key: "budget",
    title: "花費",
    options: ["低預算", "普通", "不限制"],
  },
  {
    key: "energy",
    title: "體力",
    options: ["很累，只想輕鬆", "普通", "想多走一點"],
  },
];

export default function ConstraintSelector({ constraints, setConstraints }) {
  return (
    <section className="space-y-4">
      <div>
        <p className="text-[13px] tracking-[.2em] text-blue-200/60">REAL WORLD</p>
        <h3 className="mt-2 text-[24px] font-semibold tracking-[-.03em] text-white">今天可以接受？</h3>
      </div>

      <div className="grid gap-4">
        {groups.map((group) => (
          <div className="rounded-[26px] border border-white/10 bg-white/7 p-3 backdrop-blur-2xl" key={group.key}>
            <p className="mb-3 px-2 text-[13px] font-medium text-blue-100/70">{group.title}</p>
            <div className="grid grid-cols-3 gap-2">
              {group.options.map((option) => {
                const active = constraints[group.key] === option;
                return (
                  <button
                    className={`min-h-11 rounded-[18px] px-2 text-[12px] font-medium leading-4 transition duration-300 active:scale-95 ${
                      active
                        ? "bg-blue-500 text-white shadow-[0_0_24px_rgba(59,130,246,.28)]"
                        : "bg-slate-950/22 text-slate-300 hover:bg-white/10"
                    }`}
                    key={option}
                    onClick={() => setConstraints((value) => ({ ...value, [group.key]: option }))}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
