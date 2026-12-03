import { motion } from 'framer-motion'
import { Captions, MessageCircleQuestion, Repeat, Gauge, Mic, ArrowRight } from 'lucide-react'
import { SectionHead, Stagger, StaggerItem, ease } from './Reveal.jsx'

export default function Steps() {
  return (
    <section className="section" id="how">
      <div className="container">
        <SectionHead eyebrow="Bắt đầu trong 1 phút" title="3 bước để “sống” cùng tiếng Trung" />
        <div className="steps-wrap">
          <svg className="steps__line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M20 20 C 250 -10, 400 50, 500 20 S 800 -10, 980 20"
              fill="none" stroke="var(--red)" strokeWidth="2" strokeDasharray="6 8"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease }}
            />
          </svg>
          <Stagger className="steps" gap={0.2}>
            <StaggerItem className="step" whileHover={{ y: -6 }}>
              <div className="step__n">1</div>
              <h4>Chọn ngôn ngữ mẹ đẻ</h4>
              <p>Tiếng Việt, English, Thai… Phụ đề &amp; giải thích sẽ hiển thị theo ngôn ngữ của bạn.</p>
              <div className="mini-list"><span className="on">Tiếng Việt <i>●</i></span><span>English <i>○</i></span><span>ไทย <i>○</i></span></div>
            </StaggerItem>
            <StaggerItem className="step" whileHover={{ y: -6 }}>
              <div className="step__n">2</div>
              <h4>Chọn nội dung yêu thích</h4>
              <p>Phim ngôn tình, hoạt hình, cổ trang, tin tức hay vlog — lọc theo cấp HSK của bạn.</p>
              <div className="mini-chips"><span>Ngôn tình</span><span className="on">Cổ trang</span><span>Hoạt hình</span><span className="on">Vlog</span><span>Tin tức</span></div>
            </StaggerItem>
            <StaggerItem className="step" whileHover={{ y: -6 }}>
              <div className="step__n">3</div>
              <h4>Xem, chạm, nói</h4>
              <p>Xem với phụ đề song ngữ, chạm để tra từ, rồi shadowing để luyện phát âm.</p>
              <div className="mini-ctrl"><span><Captions size={18} /></span><span><MessageCircleQuestion size={18} /></span><span><Repeat size={18} /></span><span><Gauge size={18} /></span><span className="on pulse"><Mic size={18} /></span></div>
            </StaggerItem>
          </Stagger>
        </div>
        <div className="steps__more">
          <motion.a href="guide.html" className="btn btn--ghost" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            Xem hướng dẫn sử dụng chi tiết <ArrowRight size={18} aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </section>
  )
}
