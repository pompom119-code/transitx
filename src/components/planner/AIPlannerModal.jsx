import Modal from "../Modal.jsx";
import AIJourneyFlow from "./AIJourneyFlow.jsx";

export default function AIPlannerModal({ onClose, onAddPlan }) {
  return (
    <Modal onClose={onClose}>
      <div className="planner-shell relative -mx-1 overflow-hidden rounded-[34px] px-1 pb-2">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_4%,rgba(59,130,246,.18),transparent_24%),radial-gradient(circle_at_88%_34%,rgba(168,85,247,.13),transparent_30%)]" />
        <div className="relative">
          <p className="text-[13px] font-medium tracking-[.24em] text-blue-200/60">TRANSITX AI JOURNEY</p>
          <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-[-.045em] text-white">
            先理解你，再安排城市
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-slate-300">
            TransitX 會先問位置、需求、時間和人數，再用分段選項陪你排出今天最適合的路線。
          </p>
        </div>

        <div className="relative mt-7">
          <AIJourneyFlow onAddPlan={onAddPlan} />
        </div>
      </div>
    </Modal>
  );
}
