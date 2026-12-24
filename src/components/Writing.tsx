import { writing } from '../content'
import { Reveal } from './Reveal'

export function Writing() {
  return (
    <section id="writing" className="bg-baby py-[clamp(6rem,12vw,10rem)] text-deep">
      <div className="wrap">
        <Reveal><h2 className="headline">Published writing</h2></Reveal>
        <ul className="mt-14 border-t border-bottle/20">
          {writing.map((w, i) => {
            const body = (
              <>
                <span className="block max-w-[46rem] text-[clamp(1.375rem,2.8vw,2.125rem)] leading-[1.18] font-semibold tracking-[-0.03em] text-balance">{w.title}</span>
                <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-bottle">
                  {w.where}
                  {w.href && (
                    <span className="inline-flex items-center gap-1 font-medium underline decoration-bottle/40 underline-offset-4 transition-colors duration-300 group-hover:decoration-bottle">
                      Read the paper
                      <svg viewBox="0 0 16 16" className="size-3.5 transition-transform duration-500 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 11.5l7-7M6 4.5h5.500v5.500" /></svg>
                    </span>
                  )}
                </span>
              </>
            )
            return (
              <li key={w.title} className="border-b border-bottle/20">
                <Reveal delay={i * 0.06}>
                  {w.href ? <a href={w.href} target="_blank" rel="noreferrer" className="group block py-8">{body}</a> : <div className="py-8">{body}</div>}
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
