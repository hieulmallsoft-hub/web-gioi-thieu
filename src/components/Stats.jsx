import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { Stagger, StaggerItem } from './Reveal.jsx'

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: v => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <b ref={ref}>{val.toLocaleString('vi-VN')}{val === to ? suffix : ''}</b>
}

export default function Stats() {
  return (
    <section className="stats">
      <Stagger className="container stats__grid" gap={0.12}>
        <StaggerItem className="stat"><Counter to={5000} suffix="+" /><span>video &amp; tập phim</span></StaggerItem>
        <StaggerItem className="stat"><Counter to={7} /><span>ngôn ngữ phụ đề</span></StaggerItem>
        <StaggerItem className="stat"><Counter to={6} /><span>cấp độ HSK</span></StaggerItem>
        <StaggerItem className="stat"><b>1 chạm</b><span>để dịch &amp; giải thích</span></StaggerItem>
      </Stagger>
    </section>
  )
}
