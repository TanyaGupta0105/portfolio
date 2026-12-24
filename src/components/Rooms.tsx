import { campus, rooms } from '../content'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function Rooms() {
  const [lead, ...rest] = rooms
  return (
    <section id="rooms" className="wrap py-[clamp(6rem,12vw,10rem)]">
      <Reveal><h2 className="headline max-w-[18ch]">Rooms where the rules get discussed</h2></Reveal>

      <Reveal className="mt-14 grid items-end gap-x-10 gap-y-7 md:grid-cols-[1.9fr_1fr]">
        <Photo name={lead.photo} label={lead.title} alt={lead.title} className="aspect-4/3 w-full rounded-[1.75rem] md:aspect-16/10" />
        <div>
          <h3 className="text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em]">{lead.title}</h3>
          <p className="mt-2 text-muted">{lead.role}</p>
          <p className="mt-4">{lead.text}</p>
        </div>
      </Reveal>

      <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2">
        {rest.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.1}>
            <Photo name={r.photo} label={r.title} alt={r.title} className="aspect-4/3 w-full rounded-[1.75rem]" />
            <h3 className="mt-6 text-[1.375rem] leading-tight font-semibold tracking-[-0.025em]">{r.title}</h3>
            <p className="mt-1.5 text-muted">{r.role}</p>
            <p className="mt-3 max-w-[30rem]">{r.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20 grid gap-10 border-t border-rule pt-10 md:grid-cols-2">
        {campus.map((c) => (
          <div key={c.title}>
            <h3 className="text-[1.375rem] leading-tight font-semibold tracking-[-0.025em]">{c.title}</h3>
            <p className="mt-1.5 text-muted">{c.dates}</p>
            {c.text && <p className="mt-3 max-w-[32rem]">{c.text}</p>}
          </div>
        ))}
      </Reveal>
    </section>
  )
}
