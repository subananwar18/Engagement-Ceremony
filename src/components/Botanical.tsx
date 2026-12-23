type BotanicalProps = {
  src: string
  className?: string
  eager?: boolean
}

export function Botanical({ src, className = '', eager = false }: BotanicalProps) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`pointer-events-none select-none ${className}`}
    />
  )
}
