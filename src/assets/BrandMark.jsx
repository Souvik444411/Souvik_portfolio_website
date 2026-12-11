export function BrandMark({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="10"
        fill="#0b0c12"
        stroke="url(#sc-border-grad)"
        strokeWidth="1.25"
      />
      <path
        d="M14 14.5C14 12.8431 15.3431 11.5 17 11.5H23.5C25.1569 11.5 26.5 12.8431 26.5 14.5V15.5M14 25.5C14 27.1569 15.3431 28.5 17 28.5H23.5C25.1569 28.5 26.5 27.1569 26.5 25.5V24.5"
        stroke="url(#sc-brand-grad)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M14 18.5L26.5 21.5"
        stroke="#f8fafc"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="sc-brand-grad" x1="14" y1="11.5" x2="26.5" y2="28.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60a5fa" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id="sc-border-grad" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(96, 165, 250, 0.45)" />
          <stop offset="1" stopColor="rgba(167, 139, 250, 0.25)" />
        </linearGradient>
      </defs>
    </svg>
  )
}
