export default function SceneFallback({ label = 'Sculptural Study' }) {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center p-6"
      role="img"
      aria-label={label}
    >
      <svg
        viewBox="0 0 220 220"
        className="w-40 md:w-48 lg:w-52 text-[#F3F1EB]"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="110"
          cy="110"
          r="82"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.22"
        />
        <ellipse
          cx="110"
          cy="110"
          rx="82"
          ry="30"
          stroke="currentColor"
          strokeWidth="0.9"
          transform="rotate(-24 110 110)"
          opacity="0.7"
        />
        <ellipse
          cx="110"
          cy="110"
          rx="82"
          ry="30"
          stroke="currentColor"
          strokeWidth="0.9"
          transform="rotate(38 110 110)"
          opacity="0.45"
        />
        <circle
          cx="110"
          cy="110"
          r="14"
          stroke="#C65D3A"
          strokeWidth="1.2"
        />
        <circle cx="110" cy="110" r="3" fill="#C65D3A" />
      </svg>
    </div>
  );
}
