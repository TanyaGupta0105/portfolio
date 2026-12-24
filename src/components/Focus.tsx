import { useInView } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { focus, type Tone } from '../content'
import { Drawing } from './Drawing'
import { Reveal } from './Reveal'

const tones: Record<Tone, string> = {
  bottle: 'bg-bottle text-baby',
  mist: 'bg-mist text-bottle',
  baby: 'bg-baby text-bottle',
}

// The set of cards is repeated so the loop has no visible start or end, even on a 4K screen.
const COPIES = 4
const DRIFT = 32 // pixels per second
const HOLD = 3500 // ms to rest after someone moves the cards themselves

const icons = {
  previous: 'm15 5-7 7 7 7',
  next: 'm9 5 7 7-7 7',
  pause: 'M9 6v12M15 6v12',
  play: 'M8.500 5.800v12.400L18 12z',
}

function Control({ icon, label, onClick }: { icon: keyof typeof icons; label: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid size-11 place-items-center rounded-full bg-mist text-bottle transition-colors duration-300 hover:bg-baby">
      <svg viewBox="0 0 24 24" className="size-5" fill={icon === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={icons[icon]} />
      </svg>
    </button>
  )
}

export function Focus() {
  const view = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const drawn = useInView(view, { once: true, amount: 0.4 })
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const playingRef = useRef(playing)
  playingRef.current = playing

  // Position lives outside React: it changes every frame.
  const pos = useRef({ offset: 0, target: null as number | null, speed: 0, step: 1, heldUntil: 0, hover: false, drag: null as null | { x: number; from: number; lastX: number; lastT: number; v: number } })

  useEffect(() => {
    const box = view.current!
    const list = track.current!
    const p = pos.current
    const wide = window.matchMedia('(min-width: 640px)')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let last = 0
    let pad = 0

    const place = () => {
      const loop = p.step * focus.length
      const wrapped = ((p.offset % loop) + loop) % loop
      list.style.transform = `translate3d(${pad - loop - wrapped}px,0,0)`
    }
    const measure = () => {
      const [a, b] = list.children as unknown as HTMLElement[]
      const step = b.offsetLeft - a.offsetLeft
      // Keep the same card in place when the card width changes.
      p.offset = (p.offset / p.step) * step
      p.target = null
      p.step = step
      pad = Math.max(22, (box.clientWidth - 1120) / 2)
      place()
    }
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (p.target !== null) {
        p.speed = 0
        p.offset += (p.target - p.offset) * (still.matches ? 1 : 1 - Math.exp(-dt * 7))
        if (Math.abs(p.target - p.offset) < 0.4) {
          p.offset = p.target
          p.target = null
        }
      } else {
        const resting = !playingRef.current || !wide.matches || p.drag || p.hover || now < p.heldUntil || list.matches(':focus-visible')
        p.speed = p.drag ? 0 : p.speed + ((resting ? 0 : DRIFT) - p.speed) * (1 - Math.exp(-dt * 4))
        p.offset += p.speed * dt
      }
      place()
      raf = requestAnimationFrame(frame)
    }
    // Sideways trackpad swipes and shift + wheel. Ordinary scrolling still moves the page.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      p.target = null
      p.offset += e.deltaX
      p.heldUntil = performance.now() + HOLD
    }

    const resize = new ResizeObserver(measure)
    resize.observe(box)
    const visible = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      last = performance.now()
      if (e.isIntersecting) raf = requestAnimationFrame(frame)
    })
    visible.observe(box)
    box.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      cancelAnimationFrame(raf)
      resize.disconnect()
      visible.disconnect()
      box.removeEventListener('wheel', onWheel)
    }
  }, [])

  const settle = (offset: number) => {
    const p = pos.current
    p.target = Math.round(offset / p.step) * p.step
    p.heldUntil = performance.now() + HOLD
  }
  const move = (dir: 1 | -1) => {
    const p = pos.current
    settle((Math.round((p.target ?? p.offset) / p.step) + dir) * p.step)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    move(e.key === 'ArrowRight' ? 1 : -1)
  }

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return
    const p = pos.current
    e.currentTarget.setPointerCapture(e.pointerId)
    p.target = null
    p.drag = { x: e.clientX, from: p.offset, lastX: e.clientX, lastT: e.timeStamp, v: 0 }
  }
  const onPointerMove = (e: PointerEvent) => {
    const p = pos.current
    if (!p.drag) return
    const dt = Math.max(1, e.timeStamp - p.drag.lastT)
    p.drag.v = 0.7 * ((p.drag.lastX - e.clientX) / dt) + 0.3 * p.drag.v
    p.drag.lastX = e.clientX
    p.drag.lastT = e.timeStamp
    p.offset = p.drag.from + p.drag.x - e.clientX
  }
  const onPointerEnd = (e: PointerEvent) => {
    const p = pos.current
    if (!p.drag) return
    // Carry a flick onwards, then come to rest on a card.
    const v = e.timeStamp - p.drag.lastT < 80 ? p.drag.v : 0
    const moved = Math.abs(p.offset - p.drag.from) > 4
    p.drag = null
    if (moved) settle(p.offset + v * 260)
  }

  return (
    <section id="focus" className="overflow-hidden pb-[clamp(6rem,12vw,10rem)]">
      <Reveal className="wrap flex items-end justify-between gap-6">
        <h2 className="headline max-w-[14ch]">What I’m working through</h2>
        <div className="hidden gap-3 sm:flex">
          <Control icon={playing ? 'pause' : 'play'} label={playing ? 'Pause the moving cards' : 'Play the moving cards'} onClick={() => setPlaying(!playing)} />
          <Control icon="previous" label="Previous topic" onClick={() => move(-1)} />
          <Control icon="next" label="Next topic" onClick={() => move(1)} />
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div
          ref={view}
          className="mt-12 cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onPointerEnter={(e) => { pos.current.hover = e.pointerType === 'mouse' }}
          onPointerLeave={() => { pos.current.hover = false }}
        >
          <ul
            ref={track}
            tabIndex={0}
            aria-label="Topics. Use the left and right arrow keys to move."
            onKeyDown={onKeyDown}
            className="flex w-max gap-5 will-change-transform focus-visible:outline-offset-[-2px]"
          >
            {Array.from({ length: COPIES }, (_, copy) =>
              focus.map((f) => (
                // The second copy is the one that starts on screen, so it is the one screen readers get.
                <li key={`${copy}-${f.title}`} aria-hidden={copy !== 1 || undefined} className={`flex min-h-[31rem] w-[min(82vw,23rem)] shrink-0 flex-col rounded-[1.75rem] p-7 sm:p-8 ${tones[f.tone]}`}>
                  <h3 className="text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em]">{f.title}</h3>
                  <p className="mt-4 leading-normal">{f.text}</p>
                  <div className="mt-auto pt-8"><Drawing name={f.drawing} drawn={drawn} /></div>
                </li>
              )),
            )}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
