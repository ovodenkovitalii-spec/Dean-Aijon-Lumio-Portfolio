type LogoProps = {
  showLabel?: boolean
  size?: number
  className?: string
}

export function Logo({ showLabel = true, size = 32, className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo.svg"
        alt=""
        width={size}
        height={size}
        className="shrink-0"
        aria-hidden="true"
      />
      {showLabel && (
        <span className="text-heading text-sm font-semibold tracking-tight">
          Dean<span className="text-accent">.</span>
        </span>
      )}
    </span>
  )
}
