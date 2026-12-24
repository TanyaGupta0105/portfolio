import { motion } from 'motion/react'
import type { DrawingName } from '../content'

type Shape = { d: string; strong?: boolean; fill?: boolean }

const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`

/** Each drawing is about its subject. Canvas is 320 by 240. */
const drawings: Record<DrawingName, Shape[]> = {
  // Lattices are the mathematics behind most quantum-safe encryption: find the nearest point.
  lattice: [
    ...Array.from({ length: 7 }, (_, i) => ({ d: `M${10 + i * 40} 220L${70 + i * 40} 20` })),
    ...Array.from({ length: 6 }, (_, i) => ({ d: `M${10 + i * 12} ${220 - i * 40}L${250 + i * 12} ${220 - i * 40}` })),
    { d: 'M34 140L188 72', strong: true },
    { d: circle(34, 140, 5), fill: true },
    { d: circle(188, 72, 5), fill: true },
    { d: circle(166, 100, 9), strong: true },
  ],
  // Person, agent, merchant. The second handoff is the one nobody has written rules for.
  handoff: [
    { d: circle(50, 120, 32) },
    { d: circle(160, 120, 32), strong: true },
    { d: circle(270, 120, 32) },
    { d: 'M50 88C50 30 160 30 160 88', strong: true },
    { d: 'M160 152C160 196 192 203 207 200' },
    { d: 'M229 192C250 184 270 172 270 152' },
    { d: circle(160, 120, 5), fill: true },
  ],
  wallet: [
    { d: box(62, 24, 196, 122, 14) },
    { d: box(50, 46, 220, 122, 14) },
    { d: box(38, 70, 244, 146, 16), strong: true },
    { d: 'M282 122h-52a21 21 0 0 0 0 42h52', strong: true },
    { d: circle(232, 143, 5), fill: true },
  ],
  route: [
    { d: 'M20 60H300' }, { d: 'M20 120H300' }, { d: 'M20 180H300' },
    { d: 'M80 20V220' }, { d: 'M160 20V220' }, { d: 'M240 20V220' },
    { d: 'M40 180H68a12 12 0 0 0 12-12V132a12 12 0 0 1 12-12H148a12 12 0 0 0 12-12V72a12 12 0 0 1 12-12H266', strong: true },
    { d: circle(34, 180, 6), fill: true },
    { d: circle(276, 60, 10), strong: true },
  ],
  copies: [
    ...[0, 1, 2, 3, 4].map((i) => ({ d: circle(208 - i * 21, 120, 82), strong: i === 4 })),
    { d: 'M152 92A40 40 0 1 0 152 148', strong: true },
  ],
  orbit: [
    { d: circle(160, 120, 34), strong: true },
    { d: 'M20 120a140 44 0 1 0 280 0a140 44 0 1 0 -280 0' },
    { d: 'M61 21a140 44 45 1 0 198 198a140 44 45 1 0 -198 -198' },
    { d: 'M259 21a140 44 -45 1 0 -198 198a140 44 -45 1 0 198 -198' },
    { d: circle(300, 120, 5), fill: true },
    { d: circle(61, 21, 5), fill: true },
    { d: circle(61, 219, 5), fill: true },
  ],
}

export function Drawing({ name, drawn }: { name: DrawingName; drawn: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 320 240"
      className="w-full"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      initial="hidden"
      animate={drawn ? 'shown' : 'hidden'}
    >
      {drawings[name].map((s, i) =>
        s.fill ? (
          <motion.path key={i} d={s.d} fill="currentColor" stroke="none"
            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { delay: 1.1, duration: 0.5 } } }} />
        ) : (
          <motion.path key={i} d={s.d} strokeWidth={s.strong ? 2.25 : 1} strokeOpacity={s.strong ? 1 : 0.5}
            variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1, transition: { delay: 0.05 * i, duration: 1.3, ease: [0.22, 1, 0.36, 1], opacity: { delay: 0.05 * i, duration: 0.2 } } } }} />
        ),
      )}
    </motion.svg>
  )
}
