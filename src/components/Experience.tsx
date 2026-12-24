import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { experience } from '../content'
import { Reveal } from './Reveal'

export function Experience() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="experience" className="bg-mist py-[clamp(6rem,12vw,10rem)]">
      <div className="wrap">
        <Reveal><h2 className="headline max-w-[16ch]">Government, industry and research</h2></Reveal>
        <Reveal className="mt-14">
          <ul className="border-t border-rule">
            {experience.map((job, i) => {
              const isOpen = open === i
              return (
                <li key={job.role + job.dates} className="border-b border-rule">
                  <h3>
                    <button
                      type="button"
                      id={`job-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`job-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 py-6 text-left md:grid-cols-[1fr_12rem_auto]"
                    >
                      <span>
                        <span className="block text-[clamp(1.25rem,2.2vw,1.625rem)] leading-tight font-semibold tracking-[-0.025em] transition-colors duration-300 group-hover:text-bottle">{job.org}</span>
                        <span className="mt-1 block text-muted">{job.role}<span className="md:hidden">, {job.dates}</span></span>
                      </span>
                      <span className="hidden text-muted tabular-nums md:block">{job.dates}</span>
                      <span aria-hidden="true" className={`relative size-9 rounded-full transition-colors duration-300 ${isOpen ? 'bg-bottle text-baby' : 'bg-baby text-bottle'}`}>
                        <span className="absolute top-1/2 left-1/2 h-[1.75px] w-3.5 -translate-1/2 bg-current" />
                        <span className={`absolute top-1/2 left-1/2 h-3.5 w-[1.75px] -translate-1/2 bg-current transition-transform duration-500 ease-soft ${isOpen ? 'scale-y-0' : ''}`} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`job-panel-${i}`}
                        role="region"
                        aria-labelledby={`job-${i}`}
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <ul className="max-w-[44rem] space-y-3 pr-4 pb-8">
                          {job.points.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
