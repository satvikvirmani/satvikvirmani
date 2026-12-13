/** A small, original stand-in for Wingy: round body, big eyes, flapping wings. */
export default function WingyBuddy({ asleep = false, size = 96, className = "" }: { asleep?: boolean; size?: number; className?: string }) {
  return (
    <svg
      className={`wingy ${asleep ? "is-asleep" : ""} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label={asleep ? "Wingy, asleep" : "Wingy"}
    >
      <g className="wingy__wing wingy__wing--l">
        <path d="M44 58 C20 30, 2 44, 8 62 C14 78, 34 72, 44 66 Z" fill="#fff" stroke="#0A0A0A" strokeWidth="3" />
      </g>
      <g className="wingy__wing wingy__wing--r">
        <path d="M76 58 C100 30, 118 44, 112 62 C106 78, 86 72, 76 66 Z" fill="#fff" stroke="#0A0A0A" strokeWidth="3" />
      </g>
      <ellipse cx="60" cy="66" rx="26" ry="28" fill="#FF4FB8" stroke="#0A0A0A" strokeWidth="3" />
      <ellipse cx="54" cy="78" rx="10" ry="6" fill="#FF8FD3" opacity=".7" />
      {asleep ? (
        <g stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M44 62 q5 4 10 0" />
          <path d="M66 62 q5 4 10 0" />
        </g>
      ) : (
        <g className="wingy__eyes">
          <circle cx="49" cy="60" r="7" fill="#fff" stroke="#0A0A0A" strokeWidth="2.5" />
          <circle cx="71" cy="60" r="7" fill="#fff" stroke="#0A0A0A" strokeWidth="2.5" />
          <circle cx="50" cy="61" r="3.2" fill="#0A0A0A" />
          <circle cx="72" cy="61" r="3.2" fill="#0A0A0A" />
        </g>
      )}
      <path d="M55 74 q5 5 10 0" stroke="#0A0A0A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M60 38 q-2 -10 6 -14" stroke="#0A0A0A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="67" cy="23" r="4" fill="#D4FF3A" stroke="#0A0A0A" strokeWidth="2" />
    </svg>
  );
}
