import { motion } from 'motion/react'

const MotionSpan = motion.span

const orbs = [
  {
    id: 'one',
    className: 'animated-background__orb animated-background__orb--one',
    animate: {
      x: [0, 54, -20, 0],
      y: [0, 32, 70, 0],
      scale: [1, 1.08, 0.94, 1],
    },
    transition: {
      duration: 18,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  {
    id: 'two',
    className: 'animated-background__orb animated-background__orb--two',
    animate: {
      x: [0, -45, 25, 0],
      y: [0, 52, -18, 0],
      scale: [1, 0.96, 1.1, 1],
    },
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  {
    id: 'three',
    className: 'animated-background__orb animated-background__orb--three',
    animate: {
      x: [0, 20, -32, 0],
      y: [0, -38, 28, 0],
      scale: [1, 1.04, 0.92, 1],
    },
    transition: {
      duration: 22,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
]

function AnimatedBackground() {
  return (
    <div className="animated-background" aria-hidden="true">
      {orbs.map((orb) => (
        <MotionSpan
          key={orb.id}
          className={orb.className}
          animate={orb.animate}
          transition={orb.transition}
        />
      ))}
    </div>
  )
}

export default AnimatedBackground
