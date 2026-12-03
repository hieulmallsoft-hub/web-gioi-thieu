import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Languages, Captions, Copy, Newspaper, Search, SunMoon } from 'lucide-react'
import Phone from './Phone.jsx'
import { HomeShot, ExplainShot, ShadowShot2 } from './GuideScreens.jsx'
import { SectionHead, Stagger, StaggerItem, ease } from './Reveal.jsx'

const FEATURES = [
  {
    n: '01', title: 'Học qua nội dung đời thực',
    text: 'Xem phim, nghe tin tức, vlog bằng tiếng Trung. Mọi nguồn đều là “ngôn ngữ thực tế” — đúng cách người bản xứ nói mỗi ngày.',
    ticks: ['Phụ đề 3 tầng: Pinyin • Chữ Hán • Tiếng Việt', 'Chuyển giản thể / phồn thể tuỳ ý', 'Phân loại theo cấp độ HSK 1 → 6'],
    Screen: HomeShot, theme: 'warm',
  },
  {
    n: '02', title: 'Chạm 1 lần để dịch & giải thích',
    text: 'Nhấn vào bất kỳ từ nào để xem phiên âm, nghĩa, ví dụ, từ đồng nghĩa. Bấm “Giải thích” để AI phân tích từ vựng và ngữ pháp của cả câu.',
    ticks: ['Từ điển tích hợp với ví dụ & từ trái nghĩa', 'Giải thích ngữ pháp bằng tiếng Việt', 'Lưu từ & phim yêu thích để ôn lại'],
    Screen: ExplainShot, theme: 'violet', rev: true,
  },
  {
    n: '03', title: 'Nói như người bản xứ với Shadowing',
    text: 'Nghe câu gốc → nhớ lại → nói theo → nghe lại giọng mình. Kỹ thuật bắt chước giúp bạn nói tiếng Trung tự nhiên như người bản xứ.',
    ticks: ['4 bước: Nghe • Tiếng vang • Nói • Phát lại', 'Lặp câu, chỉnh tốc độ phát', 'Tự động ghi âm, luyện liền mạch'],
    Screen: ShadowShot2, theme: 'mint',
  },
]

function FeatureRow({ f }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgRotate = useTransform(scrollYProgress, [0, 1], f.rev ? [12, -6] : [-12, 6])
  const phoneY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const hzY = useTransform(scrollYProgress, [0, 1], [-40, 80])

  return (
    <div ref={ref} className={`feature ${f.rev ? 'feature--rev' : ''}`}>
      <Stagger className="feature__copy" gap={0.1}>
        <StaggerItem as="span" className="feature__num">{f.n}</StaggerItem>
        <StaggerItem as="h3">{f.title}</StaggerItem>
        <StaggerItem as="p">{f.text}</StaggerItem>
        <ul className="ticks">
          {f.ticks.map(t => <StaggerItem as="li" key={t}>{t}</StaggerItem>)}
        </ul>
      </Stagger>

      <div className={`feature__visual theme--${f.theme}`}>
        <motion.div className="feature__bg" style={{ rotate: bgRotate }} />
        <motion.span className="feature__hz" style={{ y: hzY }} aria-hidden="true">{f.n === '01' ? '看' : f.n === '02' ? '懂' : '说'}</motion.span>
        <motion.div
          style={{ y: phoneY }}
          initial={{ opacity: 0, x: f.rev ? -80 : 80, rotate: f.rev ? -8 : 8 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease }}
        >
          <Phone tilt><f.Screen /></Phone>
        </motion.div>
      </div>
    </div>
  )
}

const MINI = [
  [Languages, '7 ngôn ngữ', 'Tiếng Việt, English, ไทย, Español, Deutsch, 日本語, 한국어.'],
  [Captions, 'Phụ đề song ngữ', 'Bật/tắt pinyin, đổi phụ đề thứ hai, chỉnh cỡ chữ theo ý bạn.'],
  [Copy, 'Sao chép & chỉnh sửa', 'Nhấn giữ để copy phụ đề song ngữ hoặc tự sửa bản dịch.'],
  [Newspaper, 'Tin tức có phụ đề', 'Đọc tin thịnh hành mỗi ngày, mỗi câu đều có pinyin & bản dịch.'],
  [Search, 'Tìm kiếm thông minh', 'Tìm phim, chủ đề, từ khoá. Gợi ý nội dung bạn sẽ thích.'],
  [SunMoon, 'Sáng / Tối', 'Giao diện theo hệ thống, dễ chịu cho mắt khi xem đêm.'],
]

function SpotCard({ ic, title, text }) {
  const onMove = e => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <StaggerItem className="fcard" onMouseMove={onMove} whileHover={{ y: -8 }}>
      <motion.span className="fcard__ic" whileHover={{ rotate: [0, -12, 12, 0], scale: 1.15 }} transition={{ duration: 0.5 }}>{(() => { const I = ic; return <I size={22} strokeWidth={2} aria-hidden="true" /> })()}</motion.span>
      <h4>{title}</h4>
      <p>{text}</p>
    </StaggerItem>
  )
}

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <SectionHead
          eyebrow="Tính năng"
          title={<>Mọi thứ bạn cần để hiểu <span className="hl">tiếng Trung thật</span></>}
          sub="Không còn sách giáo khoa khô khan. VidiChinese biến từng câu thoại thành một bài học."
        />
        {FEATURES.map(f => <FeatureRow key={f.n} f={f} />)}
        <Stagger className="fgrid" gap={0.08}>
          {MINI.map(([ic, t, p]) => <SpotCard key={t} ic={ic} title={t} text={p} />)}
        </Stagger>
      </div>
    </section>
  )
}
