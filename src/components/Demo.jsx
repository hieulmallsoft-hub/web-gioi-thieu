import { useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { ArrowDown, Volume2 } from 'lucide-react'
import { SectionHead, Reveal } from './Reveal.jsx'

const WORDS = [
  { s: '我', t: '我', py: 'wǒ', type: 'Đại từ • HSK 1', mean: 'Tôi, mình, tớ', ex: ['我是越南人。', 'Tôi là người Việt Nam.'] },
  { s: '在', t: '在', py: 'zài', type: 'Giới từ • HSK 1', mean: 'Ở, tại (chỉ nơi chốn)', ex: ['我在家。', 'Tôi ở nhà.'] },
  { s: '高中', t: '高中', py: 'gāozhōng', type: 'Danh từ • HSK 3', mean: 'Trung học phổ thông (cấp 3)', ex: ['我在高中学习。', 'Tôi học ở trường cấp 3.'] },
  { s: '上学', t: '上學', py: 'shàngxué', type: 'Động từ • HSK 2', mean: 'Đi học, đến trường', ex: ['他每天七点上学。', 'Mỗi ngày cậu ấy đi học lúc 7 giờ.'] },
  { s: '的', t: '的', py: 'de', type: 'Trợ từ • HSK 1', mean: 'Trợ từ sở hữu / bổ nghĩa (“của”)', ex: ['我的书。', 'Sách của tôi.'] },
  { s: '一周', t: '一週', py: 'yì zhōu', type: 'Cụm danh từ • HSK 2', mean: 'Một tuần', ex: ['一周有七天。', 'Một tuần có bảy ngày.'] },
]

function Toggle({ label, on, set }) {
  return (
    <button className={`tg ${on ? 'on' : ''}`} onClick={() => set(!on)} aria-pressed={on}>
      <span className="tg__track"><motion.span className="tg__knob" layout transition={{ type: 'spring', stiffness: 600, damping: 30 }} /></span>
      {label}
    </button>
  )
}

export default function Demo() {
  const [cur, setCur] = useState(2)
  const [py, setPy] = useState(true)
  const [vi, setVi] = useState(true)
  const [trad, setTrad] = useState(false)
  const w = WORDS[cur]

  const speak = () => {
    if (!('speechSynthesis' in window)) return
    const u = new SpeechSynthesisUtterance(w.s)
    u.lang = 'zh-CN'; u.rate = 0.8
    const v = speechSynthesis.getVoices().find(v => /zh/i.test(v.lang))
    if (v) u.voice = v
    speechSynthesis.cancel(); speechSynthesis.speak(u)
  }

  return (
    <section className="section section--dark" id="demo">
      <div className="demo__stars" aria-hidden="true" />
      <div className="container demo">
        <SectionHead eyebrow="Dùng thử ngay" title={<>Chạm vào một từ bất kỳ <motion.span style={{ display: 'inline-block' }} animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}><ArrowDown size={36} strokeWidth={2} aria-hidden="true" style={{ verticalAlign: '-0.1em' }} /></motion.span></>} sub="Đây chính là cách VidiChinese hoạt động trong app." />

        <Reveal className="demo__box">
          <div className="demo__toggles">
            <Toggle label="Pinyin" on={py} set={setPy} />
            <Toggle label="Tiếng Việt" on={vi} set={setVi} />
            <Toggle label="Phồn thể" on={trad} set={setTrad} />
          </div>

          <LayoutGroup>
            <div className="demo__line">
              {WORDS.map((x, i) => (
                <motion.button
                  key={i}
                  className={`word ${i === cur ? 'active' : ''}`}
                  onClick={() => setCur(i)}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.92 }}
                >
                  {i === cur && <motion.span layoutId="word-bg" className="word__bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <motion.span className="w-py" animate={{ opacity: py ? 1 : 0, y: py ? 0 : 6 }}>{x.py}</motion.span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={trad ? x.t : x.s} className="w-hz" initial={{ rotateX: 90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} exit={{ rotateX: -90, opacity: 0 }} transition={{ duration: 0.25 }}>
                      {trad ? x.t : x.s}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              ))}
            </div>
          </LayoutGroup>

          <motion.p className="demo__vi" animate={{ opacity: vi ? 1 : 0, height: vi ? 'auto' : 0 }}>
            Một tuần đi học ở trường trung học phổ thông của tôi
          </motion.p>

          <AnimatePresence mode="wait">
            <motion.div
              key={cur + (trad ? 't' : 's')}
              className="demo__card"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <div className="dc-left"><span className="dc-hz">{trad ? w.t : w.s}</span><span className="dc-py">{w.py}</span></div>
              <div className="dc-right">
                <span className="dc-tag">{w.type}</span>
                <p className="dc-mean">{w.mean}</p>
                <p className="dc-ex"><span className="zh">{w.ex[0]}</span> — {w.ex[1]}</p>
              </div>
              <motion.button className="dc-speak" onClick={speak} aria-label="Nghe phát âm" whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}><Volume2 size={20} /></motion.button>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
