import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { amoli } from '../content'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function Amoli() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.15'] })
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.86, 1])

  return (
    <section id="amoli" className="overflow-hidden bg-deep py-[clamp(6rem,12vw,10rem)] text-white">
      <Reveal className="wrap grid gap-6 md:grid-cols-2 md:items-end">
        <h2 className="text-[clamp(3rem,8vw,6.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-baby">{amoli.title}</h2>
        <p className="max-w-[34rem] text-xl leading-normal tracking-[-0.015em] text-white/85 md:pb-2">{amoli.text}</p>
      </Reveal>
      <motion.div ref={ref} style={{ scale }} className="mx-auto mt-14 w-[min(100%-1.5rem,84rem)] overflow-hidden rounded-[1.75rem]">
        <Photo name="amoli" label="Amoli Trust at work" alt="An Amoli Trust session" dark className="aspect-4/3 w-full md:aspect-video md:max-h-[40rem]" />
      </motion.div>
      <Reveal className="wrap mt-16 grid gap-12 md:grid-cols-2 md:items-end">
        <p>
          <span className="block text-[clamp(4rem,11vw,8.5rem)] leading-none font-semibold tracking-[-0.03em] text-baby">{amoli.figure}</span>
          <span className="mt-3 block text-xl text-white/85">{amoli.figureLabel}</span>
        </p>
        <dl className="border-t border-white/15 md:mb-1">
          {amoli.facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-white/15 py-3.5">
              <dt className="text-white/75">{f.label[0].toUpperCase() + f.label.slice(1)}</dt>
              <dd className="text-xl font-semibold tracking-tight">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
