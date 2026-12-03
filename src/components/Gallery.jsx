import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Phone from './Phone.jsx'
import { SectionHead } from './Reveal.jsx'
import { SplashScreen, LanguageScreen, OnboardScreen, SettingsScreen, FavScreen } from './Screens.jsx'
import { Shot } from './GuideScreens.jsx'

const shot = (src, alt) => () => <Shot src={src} alt={alt} />

const ITEMS = [
  ['Màn chào', SplashScreen],
  ['Chọn ngôn ngữ', LanguageScreen],
  ['Giới thiệu', OnboardScreen],
  ['Trang chủ', shot('home', 'Trang chủ')],
  ['Xem phim', shot('player-hl', 'Xem phim với phụ đề')],
  ['Từ điển', shot('dict', 'Từ điển')],
  ['Giải thích AI', shot('explain', 'AI giải thích câu')],
  ['Shadowing', shot('shadow-3', 'Shadowing')],
  ['Yêu thích', FavScreen],
  ['Cài đặt', SettingsScreen],
  ['Premium', shot('premium', 'Premium')],
]

export default function Gallery() {
  const section = useRef(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] })
  // Phones drift horizontally while you scroll past the section
  const x = useTransform(scrollYProgress, [0, 1], ['8%', '-38%'])

  return (
    <section className="section section--tint gallery-section" id="screens" ref={section}>
      <div className="container">
        <SectionHead eyebrow="Giao diện" title="Thiết kế gọn gàng, tập trung vào việc học" sub="Kéo để xem thêm →" />
      </div>
      <div className="gallery">
        <motion.div className="gallery__track" style={{ x }} drag="x" dragConstraints={{ left: -1400, right: 200 }} dragElastic={0.1}>
          {ITEMS.map(([label, S], i) => (
            <motion.div
              key={label}
              className="g-item"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.7 }}
              style={{ marginTop: i % 2 ? 50 : 0 }}
            >
              <motion.div whileHover={{ y: -12, rotate: i % 2 ? 2 : -2 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                <Phone className="phone--sm"><S /></Phone>
              </motion.div>
              <p>{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
