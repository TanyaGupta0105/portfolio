import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { nav, person } from '../content'

export function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 768px)')
    const onWide = () => wide.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`border-b border-ink/5 transition-colors duration-300 ${open ? 'bg-white' : 'bg-white/90 backdrop-blur-xl backdrop-saturate-150'}`}>
        <nav aria-label="Main" className="wrap flex h-13 items-center justify-between">
          <a href="#top" onClick={() => setOpen(false)} className="font-semibold tracking-tight">
            {person.name}
          </a>
          <ul className="hidden gap-8 text-sm md:flex">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-2 text-ink/75 transition-colors duration-300 hover:text-bottle">{l.label}</a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="-mr-2.5 grid size-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <span className="relative block h-2.5 w-5">
              <span className={`absolute inset-x-0 h-[1.5px] bg-ink transition-all duration-300 ${open ? 'top-1 rotate-45' : 'top-0'}`} />
              <span className={`absolute inset-x-0 h-[1.5px] bg-ink transition-all duration-300 ${open ? 'top-1 -rotate-45' : 'top-2'}`} />
            </span>
          </button>
        </nav>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="h-[calc(100dvh-3.25rem)] overflow-y-auto bg-white md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="wrap pt-8">
              {nav.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.4 }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-3xl font-semibold tracking-tight">{l.label}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
