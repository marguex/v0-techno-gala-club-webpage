export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <rect x="12" y="44" width="18" height="44" rx="9" fill="#19D3C5" />
      <rect x="41" y="24" width="18" height="64" rx="9" fill="#FF3EA5" />
      <rect x="70" y="56" width="18" height="32" rx="9" fill="#FFD93D" />
      <circle cx="79" cy="32" r="9" fill="#FFD93D" />
    </svg>
  )
}
