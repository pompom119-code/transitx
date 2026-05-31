export default function Modal({ children, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="modal-sheet" onClick={(event) => event.stopPropagation()}>
        <button className="c-modal-close" onClick={onClose} aria-label="關閉">
          ×
        </button>
        {children}
      </section>
    </div>
  );
}
