export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* laptop screen */}
      <rect x="4" y="4" width="16" height="12" rx="1.5" />
      {/* laptop base */}
      <path d="M2 20h20" />
      <path d="M9 16.5l-1 3.5" />
      <path d="M15 16.5l1 3.5" />
      {/* </> code symbol on screen */}
      <path d="M10 8l-2 2 2 2" />
      <path d="M14 8l2 2-2 2" />
    </svg>
  )
}
