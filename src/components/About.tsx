import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { about } from '../content'

function Word({ children, at, progress }: { children: string; at: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, at, [0.18, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = about.split(' ')
  return (
    <section aria-label="About" className="wrap py-[clamp(6rem,14vw,11rem)]">
      <p ref={ref} className="mx-auto max-w-[56rem] text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.18] font-semibold tracking-[-0.03em] text-bottle">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} at={[i / words.length, Math.min(1, (i + 4) / words.length)]}>{w}</Word>
        ))}
      </p>
    </section>
  )
}
