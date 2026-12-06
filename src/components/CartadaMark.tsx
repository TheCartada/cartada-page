import type { DiamondPosition, MarkVariant } from '../data/content'

const diamonds: Record<Exclude<DiamondPosition, 'none'>, string> = {
  top: 'M40 3L57 20L40 37L23 20Z',
  right: 'M60 23L77 40L60 57L43 40Z',
  bottom: 'M40 43L57 60L40 77L23 60Z',
  left: 'M20 23L37 40L20 57L3 40Z',
}

const positions = Object.keys(diamonds) as Exclude<DiamondPosition, 'none'>[]

type CartadaMarkProps = {
  size?: number
  variant?: MarkVariant
  accent?: DiamondPosition
  rotated?: boolean
  className?: string
  title?: string
}

/**
 * Losango de quatro cartas. Uma única fonte para logo, ícones de serviço e rodapé.
 */
export function CartadaMark({
  size = 40,
  variant = 'brand',
  accent = 'right',
  rotated = false,
  className,
  title,
}: CartadaMarkProps) {
  const outline = variant === 'outline'

  return (
    <svg
      className={['mark', `mark--${variant}`, className].filter(Boolean).join(' ')}
      width={size}
      height={size}
      viewBox="0 0 80 80"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <g transform={rotated ? 'rotate(45 40 40)' : undefined}>
        {positions.map((position) => {
          const isAccent = position === accent
          return (
            <path
              key={position}
              d={diamonds[position]}
              fill={
                outline ? 'none' : isAccent ? 'var(--mark-accent)' : 'var(--mark-base)'
              }
              stroke={
                outline
                  ? isAccent
                    ? 'var(--mark-accent)'
                    : 'var(--mark-stroke)'
                  : undefined
              }
              strokeWidth={outline ? 2.5 : undefined}
            />
          )
        })}
      </g>
    </svg>
  )
}
