export default function CyberCheckbox({ checked, onChange, label = "已完成", disabled = false }) {
  return (
    <div className="cyberpunk-checkbox-container">
      <label className="cyber-checkbox">
        <input type="checkbox" checked={checked} disabled={disabled} onChange={onChange} />
        <span className="checkbox">
          <svg
            className="check-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        <span className="label-text">{label}</span>
        <span className="glow-layer" />
        <span className="glitch-layer" />
      </label>
    </div>
  );
}
