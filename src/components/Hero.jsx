import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Star, ChevronLeft, Ellipsis, Captions, MessageCircleQuestion, Repeat, Gauge, Mic, Volume2, Bookmark, Heart, Newspaper, Video, BookOpen, UtensilsCrossed, Plane, Music, Landmark } from 'lucide-react'
import Phone, { StatusBar } from './Phone.jsx'
import StoreButtons from './StoreButtons.jsx'
import { ease } from './Reveal.jsx'

// Subtitle lines played in the hero phone (karaoke style)
const LINES = [
  { words: [['我', 'wǒ'], ['在', 'zài'], ['高中', 'gāozhōng'], ['上学', 'shàngxué'], ['的', 'de'], ['一周', 'yì zhōu']], vi: 'Một tuần đi học ở trường THPT', key: '高中', mean: 'Trung học phổ thông', hsk: 'HSK 3' },
  { words: [['今天', 'jīntiān'], ['我们', 'wǒmen'], ['有', 'yǒu'], ['数学', 'shùxué'], ['考试', 'kǎoshì']], vi: 'Hôm nay chúng tớ có bài kiểm tra toán', key: '数学', mean: 'Toán học, môn toán', hsk: 'HSK 2' },
  { words: [['中午', 'zhōngwǔ'], ['在', 'zài'], ['食堂', 'shítáng'], ['吃饭', 'chīfàn']], vi: 'Buổi trưa ăn cơm ở căng tin', key: '食堂', mean: 'Căng tin, nhà ăn', hsk: 'HSK 3' },
  { words: [['放学', 'fàngxué'], ['以后', 'yǐhòu'], ['去', 'qù'], ['打', 'dǎ'], ['篮球', 'lánqiú']], vi: 'Tan học xong đi chơi bóng rổ', key: '篮球', mean: 'Bóng rổ', hsk: 'HSK 2' },
]
const LINE_MS = 3200

const TITLE = ['Học', 'tiếng', 'Trung', 'qua', { t: 'phim,', hl: true }, { t: 'tin', hl: true }, { t: 'tức', hl: true }, '&', 'video', 'thật']

export default function Hero() {
  const [idx, setIdx] = useState(0)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const hanziY = useTransform(scrollYProgress, [0, 1], [0, -200])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % LINES.length), LINE_MS)
    return () => clearInterval(t)
  }, [])

  const line = LINES[idx]
  const visible = [0, 1, 2].map(k => (idx + k - 1 + LINES.length) % LINES.length)

  return (
    <section className="hero" ref={ref}>
      <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
      <motion.div className="hero__hanzi" style={{ y: hanziY }} aria-hidden="true">学中文</motion.div>

      <div className="container hero__inner">
        <motion.div className="hero__copy" style={{ opacity: copyOpacity }}>
          <motion.span className="pill" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <span className="dot" /> Dịch phụ đề video tiếng Trung
          </motion.span>

          <h1 className="hero__title">
            {TITLE.map((w, i) => {
              const text = typeof w === 'string' ? w : w.t
              return (
                <span className="word-mask" key={i}>
                  <motion.span
                    className={typeof w === 'string' ? '' : 'hl'}
                    initial={{ y: '110%', rotate: 6 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.9, ease }}
                  >
                    {text}
                  </motion.span>
                </span>
              )
            })}
          </h1>

          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}>
            Xem nội dung thực tế bằng tiếng Trung với phụ đề song ngữ, pinyin và giải thích chi tiết. Chạm 1 lần để dịch, lưu từ, rồi luyện nói như người bản xứ.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8 }}>
            <StoreButtons />
          </motion.div>

          <motion.div className="hero__proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
            <div className="avatars"><span>小</span><span>明</span><span>A</span><span>+</span></div>
            <p><strong>4.8<Star className="inline-ic star" size={14} fill="currentColor" aria-hidden="true" /></strong> từ hàng nghìn người học • Miễn phí dùng thử</p>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          style={{ y: phoneY }}
          initial={{ opacity: 0, y: 80, rotate: 6 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.4, duration: 1.2, ease }}
        >
          <div className="hero__ring" aria-hidden="true" />
          <div className="floaty">
            <Phone className="phone--hero" tilt>
              <div className="screen screen--player">
                <StatusBar />
                <div className="pl-top">
                  <span className="ic"><ChevronLeft size={14} /></span>
                  <div className="pl-title"><b>中国高中生VLOG：上学的一周</b><small>A Week of My High School Life</small></div>
                  <span className="ic"><Ellipsis size={14} /></span>
                </div>
                <div className="video video--school">
                  <div className="video__sun" />
                  <div className="video__hills" />
                  <div className="video__birds" aria-hidden="true"><i /><i /><i /></div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={idx}
                      className="video__cap"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      {line.words.map(w => w[0]).join('')}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <ul className="subs">
                  {visible.map((li, pos) => {
                    const L = LINES[li]
                    const active = pos === 1
                    return (
                      <motion.li
                        layout
                        key={li}
                        className={`sub ${active ? 'sub--active' : ''}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: active ? 1 : 0.55, y: 0 }}
                        transition={{ duration: 0.5, ease }}
                      >
                        <p className="py">{L.words.map(w => w[1]).join(' ')}</p>
                        <p className="hz">
                          {L.words.map(([hz], wi) => (
                            <motion.span
                              key={wi + '-' + idx}
                              className={hz === L.key && active ? 'kw' : ''}
                              initial={active ? { color: '#16131a' } : false}
                              animate={active ? { color: hz === L.key ? '#fff' : '#00b37a' } : {}}
                              transition={{ delay: 0.25 + wi * 0.35, duration: 0.2 }}
                            >
                              {hz}{' '}
                            </motion.span>
                          ))}
                        </p>
                        <p className="vi">{L.vi}</p>
                      </motion.li>
                    )
                  })}
                </ul>

                <div className="ctrl">
                  <div className="ctrl__bar">
                    <span>00:{String(23 + idx * 3).padStart(2, '0')}</span>
                    <i><motion.b key={idx} initial={{ width: `${20 + idx * 12}%` }} animate={{ width: `${32 + idx * 12}%` }} transition={{ duration: LINE_MS / 1000, ease: 'linear' }} /></i>
                    <span>45:23</span>
                  </div>
                  <div className="ctrl__btns">
                    <span><em><Captions size={14} /></em>Phụ đề</span><span><em><MessageCircleQuestion size={14} /></em>Giải</span><span><em><Repeat size={14} /></em>Lặp</span><span><em><Gauge size={14} /></em>Tốc độ</span><span className="mic"><em><Mic size={14} /></em>Nói</span>
                  </div>
                </div>
              </div>
            </Phone>
          </div>

          {/* Floating dictionary card follows the current keyword */}
          <motion.div
            className="float-card float-card--dict"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease }}
          >
            <AnimatePresence mode="wait">
              <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, delay: 0.1 }}>
                <div className="fc-head"><span className="fc-hz">{line.key}</span><span className="fc-hsk">{line.hsk}</span></div>
                <p className="fc-py">{line.words.find(w => w[0] === line.key)[1]}</p>
                <p className="fc-mean">{line.mean}</p>
              </motion.div>
            </AnimatePresence>
            <div className="fc-actions"><span><Volume2 size={14} aria-hidden="true" /> Nghe</span><span><Bookmark size={14} aria-hidden="true" /> Lưu từ</span></div>
          </motion.div>

          <motion.div
            className="float-card float-card--score"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4, duration: 0.8, ease }}
          >
            <ScoreRing value={92} />
            <div><b>Phát âm tuyệt vời!</b><small>Shadowing • câu 2/48</small></div>
          </motion.div>

          <motion.div
            className="float-chip"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, type: 'spring', stiffness: 260, damping: 18 }}
          >
            <span>Vi</span> Phụ đề Tiếng Việt
          </motion.div>
        </motion.div>
      </div>

      <div className="container marquee-wrap">
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map(k => (
              <div key={k} className="marquee__group">
                <span><Heart size={16} /> Phim ngôn tình</span><span><Newspaper size={16} /> Tin tức</span><span><Video size={16} /> Vlog đời sống</span><span><BookOpen size={16} /> Truyện ngắn HSK</span><span><UtensilsCrossed size={16} /> Ẩm thực</span><span><Plane size={16} /> Du lịch</span><span><Music size={16} /> Âm nhạc</span><span><Landmark size={16} /> Phim cổ trang</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ScoreRing({ value, size = 52, big = false }) {
  const r = 20, c = 2 * Math.PI * r
  return (
    <div className={`ring ${big ? 'ring--lg' : ''}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r={r} className="ring__bg" />
        <motion.circle
          cx="24" cy="24" r={r} className="ring__fg"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.4, ease }}
        />
      </svg>
      <span>{value}</span>
    </div>
  )
}
