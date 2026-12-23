import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type ScriptNameProps = {
  children: string
  className?: string
  delay?: number
  playOnMount?: boolean
}

export function ScriptName({
  children,
  className = '',
  delay = 0,
  playOnMount = false,
}: ScriptNameProps) {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const show = reduced || playOnMount || inView

  return (
    <p ref={ref} className={`overflow-visible font-hand text-muted ${className}`}>
      <motion.span
        className="inline-block overflow-visible px-[0.12em] pt-[0.22em] pb-[0.34em]"
        initial={reduced ? false : { opacity: 0.2, clipPath: 'inset(-40% 100% -55% -10%)' }}
        animate={show ? { opacity: 1, clipPath: 'inset(-40% -10% -55% -10%)' } : undefined}
        transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </p>
  )
}
