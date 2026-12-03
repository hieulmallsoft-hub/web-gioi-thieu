import { SectionHead, Stagger, StaggerItem } from './Reveal.jsx'

const QUOTES = [
  ['L', '#00b37a', 'Linh', 'Sinh viên, Hà Nội', 'Mình xem phim cổ trang mỗi tối, chạm vào từ nào lạ là có nghĩa luôn. 3 tháng lên được HSK 3.'],
  ['M', '#f2a541', 'Minh', 'Nhân viên XNK, TP.HCM', 'Tính năng shadowing chấm điểm từng chữ rất hay, mình sửa được thanh điệu sai từ lâu.'],
  ['H', '#2a9d8f', 'Hà', 'Giáo viên, Đà Nẵng', 'Phần giải thích ngữ pháp bằng tiếng Việt dễ hiểu hơn hẳn sách. Tin tức có pinyin cũng tiện.'],
]

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Người học nói gì" title="Học mà như đang xem phim" />
        <Stagger className="quotes" gap={0.15}>
          {QUOTES.map(([a, c, n, r, q], i) => (
            <StaggerItem key={n} as="figure" className="quote" whileHover={{ y: -8, rotate: i === 1 ? 0 : i === 0 ? -1 : 1 }}>
              <span className="quote__mark" aria-hidden="true">“</span>
              <p>{q}</p>
              <figcaption><span className="av" style={{ '--c': c }}>{a}</span><b>{n}</b><small>{r}</small></figcaption>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
