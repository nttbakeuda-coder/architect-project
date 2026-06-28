import { motion, type Variants } from 'framer-motion'

type Props = {
  text: string
  className?: string
  delay?: number
  staggerChildren?: number
  once?: boolean
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
}

const container: Variants = {
  hidden: {},
  visible: (custom: { delay: number; stagger: number }) => ({
    transition: {
      delayChildren: custom.delay,
      staggerChildren: custom.stagger,
    },
  }),
}

const word: Variants = {
  hidden: { opacity: 0, y: '50%', filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

export function WordsReveal({
  text,
  className,
  delay = 0,
  staggerChildren = 0.08,
  once = true,
  as = 'h2',
}: Props) {
  const Tag = motion[as] as typeof motion.h2
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      variants={container}
      custom={{ delay, stagger: staggerChildren }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.4 }}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            variants={word}
            className="inline-block"
            style={{ marginRight: '0.25em' }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
