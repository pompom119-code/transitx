import Modal from "./Modal.jsx";

const actions = [
  ["plan", "幫我規劃行程"],
  ["food", "決定吃什麼"],
  ["outside", "決定要不要出門"],
  ["nearby", "推薦附近景點"],
  ["challenge", "給我一個任務"],
];

export default function QuickExplorePanel({ onClose, quickAction }) {
  return (
    <Modal onClose={onClose}>
      <p className="c-kicker">QUICK EXPLORE</p>
      <h2 className="mt-3 text-[32px] font-bold tracking-[-.04em] text-[#f4f0e8]">你現在想做什麼？</h2>
      <div className="mt-7 grid gap-3">
        {actions.map(([id, label]) => (
          <button className="c-secondary justify-start px-5" key={id} onClick={() => quickAction(id)}>
            {label}
          </button>
        ))}
      </div>
    </Modal>
  );
}
