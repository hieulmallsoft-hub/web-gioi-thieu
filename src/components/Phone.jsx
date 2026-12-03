import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/** iPhone-style frame. With `tilt`, rotates in 3D following the mouse. */
export default function Phone({ children, className = '', tilt = false, style }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 15 })
  const glareX = useTransform(mx, [-0.5, 0.5], ['0%', '100%'])

  const onMove = e => {
    if (!tilt) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  return (
    <motion.div
      className={`phone ${className}`}
      style={tilt ? { ...style, rotateX: rx, rotateY: ry, transformPerspective: 1200 } : style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="phone__notch" />
      {children}
      {tilt && <motion.div className="phone__glare" style={{ '--gx': glareX }} />}
    </motion.div>
  )
}

export function StatusBar() {
  return (
    <div className="sb">
      <span>9:41</span>
      <span className="sb__icons">
        <svg viewBox="0 0 18 12" width="16"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2" width="3" height="10" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
        <svg viewBox="0 0 26 12" width="22"><rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke="currentColor" /><rect x="2" y="2" width="16" height="8" rx="2" /><rect x="23.5" y="4" width="2" height="4" rx="1" /></svg>
      </span>
    </div>
  )
}
