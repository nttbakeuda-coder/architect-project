import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

type Props = {
  to: number
  from?: number
  duration?: number
  suffix?: string
  prefix?: string
  decimals?: number
  className?: string
  once?: boolean
  amount?: number
}

export function CountUp({
  to,
  from = 0,
  duration = 2.2,
  suffix = '',
  prefix = '',
  decimals = 0,
  className,
  once = true,
  amount = 0.5,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once, amount })
  const [value, setValue] = useState(from)

  useEffect(() => {
    if (!inView) return
    const controls = animate(from, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    })
    return controls.stop
  }, [inView, from, to, duration])

  const formatted = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
