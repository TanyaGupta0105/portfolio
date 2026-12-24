import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Amoli } from './components/Amoli'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Focus } from './components/Focus'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Record } from './components/Record'
import { Rooms } from './components/Rooms'
import { Writing } from './components/Writing'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <About />
        <Focus />
        <Experience />
        <Amoli />
        <Rooms />
        <Writing />
        <Record />
      </main>
      <Contact />
    </MotionConfig>
  )
}
