import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { person } from '../content'
import { Photo } from './Photo'

const LINES = 15
// How far each settled line runs, like lines of text in a paragraph. 0 is a paragraph break.
const RAG = [0.94, 0.88, 0.97, 0.5, 0, 0.92, 0.98, 0.86, 0.95, 0.36, 0, 0.96, 0.9, 0.97, 0.62]

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const smooth = (n: number) => n * n * (3 - 2 * n)

/** Tangled signals enter the portrait on the left and leave it as a written page on the right. */
function paint(ctx: CanvasRenderingContext2D, w: number, h: number, box: { x: number; y: number; w: number; h: number }, t: number, intro: number, calm: number) {
  ctx.clearRect(0, 0, w, h)
  ctx.lineCap = 'round'

  const ink = ctx.createLinearGradient(0, 0, box.x, 0)
  ink.addColorStop(0, '#bfe6c8')
  ink.addColorStop(0.55, '#6fb488')
  ink.addColorStop(1, '#0b4634')

  const inEnd = box.x + 24
  const drawnTo = inEnd * smooth(clamp(intro / 0.55))
  const right = box.x + box.w
  const room = w - right - Math.max(22, (w - 1120) / 2)
  const amp = Math.min(64, box.x * 0.3) * (1 - calm)
  // Room for the tallest wave, so no line is cut off at the edge.
  const pad = amp * 1.55 + 2

  for (let i = 0; i < LINES; i++) {
    const yOut = box.y + (box.h * (i + 1)) / (LINES + 1)
    const yIn = pad + ((h - 2 * pad) * i) / (LINES - 1)
    const a = i * 1.7
    const b = i * 2.9

    ctx.beginPath()
    for (let x = -4; x <= drawnTo; x += 5) {
      const settled = smooth(clamp(x / inEnd))
      const wave = Math.sin(x * 0.011 + a + t * 0.32) + 0.55 * Math.sin(x * 0.027 + b - t * 0.45)
      const y = yIn + (yOut - yIn) * settled + wave * amp * (1 - settled)
      if (x === -4) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.strokeStyle = ink
    ctx.lineWidth = 1.4
    ctx.stroke()

    // The page writes itself, one line after another.
    const written = smooth(clamp((intro - 0.45 - i * 0.024) / 0.2))
    if (RAG[i] && written > 0) {
      ctx.beginPath()
      ctx.moveTo(right - 24, yOut)
      ctx.lineTo(right + room * RAG[i] * written, yOut)
      ctx.strokeStyle = '#0b4634'
      ctx.lineWidth = 1.6
      ctx.stroke()
    }
  }
}

export function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')!
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let box = { x: 0, y: 0, w: 0, h: 0 }
    let raf = 0
    let start = 0

    const render = (now: number) => {
      start ||= now
      const t = (now - start) / 1000
      const calm = clamp(window.scrollY / (window.innerHeight * 0.75))
      paint(ctx, w, h, box, still ? 0 : t, still ? 1 : clamp((t - 0.2) / 3), still ? 0 : calm)
    }
    const loop = (now: number) => {
      render(now)
      raf = requestAnimationFrame(loop)
    }
    const measure = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = stage.current!.clientWidth
      h = stage.current!.clientHeight
      const f = frame.current!
      box = { x: f.offsetLeft, y: f.offsetTop, w: f.offsetWidth, h: f.offsetHeight }
      el.width = w * dpr
      el.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      render(performance.now())
    }

    const resize = new ResizeObserver(measure)
    resize.observe(stage.current!)
    const visible = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop)
    })
    visible.observe(stage.current!)
    return () => {
      cancelAnimationFrame(raf)
      resize.disconnect()
      visible.disconnect()
    }
  }, [])

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" className="flex min-h-svh flex-col overflow-hidden pt-13">
      <div className="wrap pt-[clamp(2.5rem,7svh,5rem)] text-center">
        <motion.h1 {...rise(0)} className="text-[clamp(3.25rem,9vw,7rem)] leading-none font-semibold tracking-[-0.05em] text-bottle">
          {person.name}
        </motion.h1>
        <motion.p {...rise(0.12)} className="mx-auto mt-5 max-w-[24ch] text-[clamp(1.25rem,2.3vw,1.75rem)] leading-snug tracking-[-0.02em] text-balance text-muted sm:max-w-none">
          {person.tagline}
        </motion.p>
      </div>
      <div ref={stage} className="relative mt-[clamp(1.5rem,4svh,3rem)] mb-[clamp(1.5rem,5svh,3.5rem)] grid min-h-96 flex-1 place-items-center">
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        <div ref={frame} className="relative aspect-4/5 w-[clamp(11.5rem,54vw,21rem)] sm:w-[clamp(15rem,min(26vw,42svh),23rem)]">
          <motion.div {...rise(0.25)} className="size-full overflow-hidden rounded-[1.75rem]">
            <Photo name="portrait" label="Portrait" alt="Tanya Gupta" className="size-full" eager />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
