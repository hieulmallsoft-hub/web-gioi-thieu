import { motion } from 'framer-motion'
import { Crown } from 'lucide-react'
import { SectionHead, Stagger, StaggerItem } from './Reveal.jsx'

export default function Pricing() {
  return (
    <section className="section section--tint" id="pricing">
      <div className="container">
        <SectionHead eyebrow="Premium" title="Nâng cấp trải nghiệm của bạn" sub="Bắt đầu miễn phí. Nâng cấp khi bạn muốn học không giới hạn." />
        <Stagger className="plans" gap={0.15}>
          <StaggerItem className="plan" whileHover={{ y: -6 }}>
            <h4>Miễn phí</h4>
            <p className="price">0₫</p>
            <ul className="ticks">
              <li>Xem nội dung có phụ đề song ngữ</li>
              <li>Tra từ 1 chạm</li>
              <li>Lưu phim yêu thích</li>
            </ul>
            <a href="#download" className="btn btn--ghost">Tải app</a>
          </StaggerItem>
          <StaggerItem className="plan-glow" whileHover={{ y: -6, scale: 1.01 }}>
            <div className="plan plan--pro">
              <motion.span className="plan__badge" animate={{ rotate: [-3, 3, -3] }} transition={{ repeat: Infinity, duration: 2.5 }}>Giảm 90% tuần đầu</motion.span>
              <h4 className="plan__title">Premium <Crown size={22} aria-hidden="true" /></h4>
              <p className="price"><s>286.000₫</s> 28.600₫<small>/tuần đầu</small></p>
              <ul className="ticks">
                <li>Không quảng cáo</li>
                <li>Giải thích AI không giới hạn</li>
                <li>Shadowing &amp; chấm điểm phát âm</li>
                <li>Chỉnh sửa &amp; sao chép phụ đề</li>
                <li>Toàn bộ kho phim &amp; tin tức</li>
              </ul>
              <motion.a href="#download" className="btn btn--primary btn--shine" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>Bắt đầu dùng thử miễn phí</motion.a>
              <small className="plan__note">Sau đó tự động gia hạn 286.000₫/tuần. Huỷ bất cứ lúc nào.</small>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
