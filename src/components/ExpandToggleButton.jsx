import './ExpandToggleButton.css';

export default function ExpandToggleButton({
  expanded,
  onClick,
  controlsId,
  collapsedLabel,
  expandedLabel,
  dataTrack,
}) {
  return (
    <div className="etb-wrap">
      <button
        type="button"
        className={`etb-btn${expanded ? ' is-expanded' : ''}`}
        aria-expanded={expanded}
        aria-controls={controlsId}
        data-track={dataTrack}
        onClick={onClick}
      >
        <span>{expanded ? expandedLabel : collapsedLabel}</span>
        <svg
          className="etb-chevron"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}
