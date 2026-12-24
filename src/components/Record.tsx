import { education, honours, skills } from '../content'
import { Reveal } from './Reveal'

export function Record() {
  return (
    <section id="honours" className="wrap py-[clamp(6rem,12vw,10rem)]">
      <div className="grid gap-x-20 gap-y-20 md:grid-cols-2">
        <Reveal>
          <h2 className="text-[clamp(1.875rem,3.4vw,2.75rem)] leading-tight font-semibold tracking-[-0.035em]">First place, four times</h2>
          <ul className="mt-8">
            {honours.map((h) => (
              <li key={h.title} className="grid grid-cols-[4rem_1fr] border-t border-rule py-5">
                <span className="text-muted tabular-nums">{h.year}</span>
                <span>
                  <span className="block font-semibold">{h.title}</span>
                  <span className="mt-0.5 block text-muted">{h.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-[clamp(1.875rem,3.4vw,2.75rem)] leading-tight font-semibold tracking-[-0.035em]">Education</h2>
          <ul className="mt-8">
            {education.map((e) => (
              <li key={e.title} className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-rule py-5">
                <span>
                  <span className="block font-semibold">{e.title}</span>
                  <span className="mt-0.5 block text-muted">{e.where}</span>
                </span>
                <span className="text-right">
                  <span className="block font-medium text-bottle">{e.grade}</span>
                  <span className="mt-0.5 block text-muted tabular-nums">{e.dates}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Reveal className="mt-20">
        <h2 className="text-[clamp(1.875rem,3.4vw,2.75rem)] leading-tight font-semibold tracking-[-0.035em]">Skills</h2>
        <dl className="mt-8 grid gap-x-20 gap-y-8 md:grid-cols-2">
          {skills.map((s) => (
            <div key={s.label} className="border-t border-rule pt-5">
              <dt className="font-semibold">{s.label}</dt>
              <dd className="mt-1 text-muted">{s.items}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
