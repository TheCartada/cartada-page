type DiamondBulletProps = {
  size?: number
  tone?: 'current' | 'accent' | 'paper'
  className?: string
}

export function DiamondBullet({
  size = 10,
  tone = 'current',
  className,
}: DiamondBulletProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 10 10"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5 0L10 5L5 10L0 5Z"
        fill={tone === 'accent' ? 'var(--red-dark)' : tone === 'paper' ? 'var(--on-graf)' : 'currentColor'}
      />
    </svg>
  )
}
