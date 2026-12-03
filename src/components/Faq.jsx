import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHead, Stagger, StaggerItem } from './Reveal.jsx'

const QA = [
  ['Tôi mới bắt đầu, có học được không?', 'Có. Nội dung được gắn nhãn HSK 1 → 6, kèm pinyin và bản dịch tiếng Việt cho từng câu nên người mới vẫn theo kịp.'],
  ['App hỗ trợ những ngôn ngữ nào?', 'Giao diện và phụ đề thứ hai hỗ trợ Tiếng Việt, English, Thai, Spanish, German, Japanese và Korean.'],
  ['Shadowing là gì?', 'Là kỹ thuật nghe một câu của người bản xứ rồi nói lặp lại ngay. App ghi âm giọng bạn và chấm điểm phát âm từng chữ.'],
  ['Có thể xem chữ phồn thể không?', 'Có, bạn đổi giữa giản thể và phồn thể trong phần Cài đặt phụ đề.'],
  ['Huỷ gói Premium thế nào?', 'Bạn huỷ bất cứ lúc nào trong phần quản lý gói đăng ký của App Store hoặc Google Play.'],
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq">
      <div className="container container--narrow">
        <SectionHead eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" />
        <Stagger className="faq" gap={0.08}>
          {QA.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <StaggerItem key={q} className={`faq__item ${isOpen ? 'open' : ''}`}>
                <button className="faq__q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  {q}
                  <motion.span className="faq__icon" animate={{ rotate: isOpen ? 45 : 0 }}>+</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="faq__a">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
