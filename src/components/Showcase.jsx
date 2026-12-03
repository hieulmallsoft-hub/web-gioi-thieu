import { motion } from 'framer-motion'
import { SectionHead, ease } from './Reveal.jsx'

const SHOTS = [
  ['01-intro', 'Học tiếng Trung qua video'],
  ['02-subtitles', 'Xem video với phụ đề đầy đủ'],
  ['03-levels', 'Giao diện rõ ràng với nhiều cấp độ'],
  ['04-tap', 'Chạm và dịch ngay lập tức'],
  ['05-shadowing', 'Các tính năng liền mạch'],
  ['06-ai', 'Tương tác giải thích AI'],
]

export default function Showcase() {
  return (
    <section className="section showcase" id="showcase">
      <div className="container">
        <SectionHead eyebrow="Khám phá VidiChinese" title="Một app, đủ mọi công cụ để hiểu tiếng Trung thật" />
        <motion.img
          className="showcase__banner"
          src="promo/banner.webp"
          alt="VidiChinese – Học tiếng Trung qua video: phim và tin tức, pinyin cụ thể, đánh dấu từ vựng, phụ đề chính xác"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease }}
        />
      </div>
      <div className="showcase__track">
        {SHOTS.map(([src, alt], i) => (
          <motion.figure
            key={src}
            className="showcase__item"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (i % 3) * 0.12, duration: 0.7, ease }}
            whileHover={{ y: -10 }}
          >
            <img src={`promo/${src}.webp`} alt={alt} loading="lazy" draggable="false" />
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
