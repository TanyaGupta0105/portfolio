import { useState } from 'react'
import { person } from '../content'
import { Reveal } from './Reveal'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }
  return (
    <footer id="contact" className="bg-bottle text-white">
      <Reveal className="wrap py-[clamp(6rem,13vw,11rem)] text-center">
        <h2 className="text-[clamp(2.75rem,8vw,6.5rem)] leading-none font-semibold tracking-[-0.045em] text-baby">Let’s talk policy</h2>
        <p className="mx-auto mt-6 max-w-[30rem] text-xl leading-normal tracking-[-0.015em] text-white/85">
          For research, roles or a roundtable that needs someone taking careful notes.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={`mailto:${person.email}`} className="rounded-full bg-baby px-6 py-3 font-medium text-deep transition-colors duration-300 hover:bg-white">Email Tanya</a>
          <button type="button" onClick={copy} className="min-w-40 rounded-full px-6 py-3 font-medium text-baby ring-1 ring-baby/50 transition duration-300 ring-inset hover:ring-baby">
            <span aria-live="polite">{copied ? 'Address copied' : 'Copy address'}</span>
          </button>
          {person.linkedin && (
            <a href={person.linkedin} target="_blank" rel="noreferrer" className="rounded-full px-6 py-3 font-medium text-baby ring-1 ring-baby/50 transition duration-300 ring-inset hover:ring-baby">LinkedIn</a>
          )}
        </div>
        <p className="mt-6 break-words text-white/75">{person.email}</p>
      </Reveal>
      <div className="wrap flex justify-between gap-6 border-t border-white/15 py-6 text-sm text-white/75">
        <p>© {new Date().getFullYear()} {person.name}</p>
        <a href="#top" className="transition-colors duration-300 hover:text-white">Back to top</a>
      </div>
    </footer>
  )
}
