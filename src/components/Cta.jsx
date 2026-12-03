import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import StoreButtons from './StoreButtons.jsx'
import { Reveal } from './Reveal.jsx'

const FLOATERS = ['你好', '谢谢', '加油', '朋友', '学习', '电影', '中文', '喜欢']

export default function Cta() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1])
  const rot = useTransform(scrollYProgress, [0, 1], [-6, 6])

  return (
    <section className="cta" id="download" ref={ref}>
      <motion.div className="cta__hanzi" style={{ scale, rotate: rot }} aria-hidden="true">加油</motion.div>
      <div className="cta__floaters" aria-hidden="true">
        {FLOATERS.map((w, i) => (
          <motion.span
            key={w}
            style={{ left: `${(i * 13 + 5) % 95}%`, top: `${(i * 29 + 10) % 85}%` }}
            animate={{ y: [0, -20, 0], rotate: [0, i % 2 ? 8 : -8, 0] }}
            transition={{ duration: 4 + (i % 3), repeat: Infinity, delay: i * 0.3 }}
          >
            {w}
          </motion.span>
        ))}
      </div>
      <Reveal className="container cta__inner">
        <h2>Bắt đầu nói tiếng Trung<br />từ bộ phim tối nay</h2>
        <p>Tải VidiChinese miễn phí trên iOS &amp; Android.</p>
        <StoreButtons light center />
      </Reveal>
    </section>
  )
}
