import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'
import Phone from '../components/Phone.jsx'
import { Reveal, Stagger, StaggerItem, ease } from '../components/Reveal.jsx'
import {
  Rocket, Compass, Clapperboard, Captions, BookOpen, Sparkles, Copy, Repeat, Mic, MonitorPlay, Newspaper, Settings, Crown,
  Gauge, MessageCircleQuestion, SkipForward, Pause, Lightbulb, Info, Search, X, SearchX, Target,
} from 'lucide-react'

const Ic = ({ as: C, size = 20 }) => <C size={size} strokeWidth={2} aria-hidden="true" />
import { SettingsScreen } from '../components/Screens.jsx'
import {
  OnboardLangScreen, HomeShot, PlayerGuideScreen, SubSettingsScreen, SubLargeShot, WordTapScreen, DictShot, ExplainShot,
  LongPressScreen, SpeedScreen, RepeatShot, ShadowStartShot, ShadowShot1, ShadowShot2, ShadowShot3, MicPermissionScreen,
  LandscapeScreen, NewsReaderScreen, AppearanceScreen, PremiumShot,
} from '../components/GuideScreens.jsx'

const CONTROLS = [
  [Gauge, 'Tốc độ', 'Biểu tượng đồng hồ bên trái thanh thời gian: phát chậm lại hoặc nhanh hơn.'],
  [Repeat, 'Lặp', 'Biểu tượng bên phải thanh thời gian: lặp lại câu đang phát.'],
  [MessageCircleQuestion, 'Giải thích', 'Nhờ AI dịch và phân tích từ vựng, ngữ pháp của câu đang phát.'],
  [SkipForward, 'Trước / Sau', 'Nhảy về câu trước hoặc tới câu tiếp theo.'],
  [Pause, 'Mở / Dừng', 'Phát hoặc tạm dừng video.'],
  [Mic, 'Shadowing', 'Nút xanh lớn bên phải: luyện nói theo câu gốc.'],
]

function Controls() {
  return (
    <Stagger className="controls" gap={0.07}>
      {CONTROLS.map(([ic, t, d]) => (
        <StaggerItem key={t} className="control">
          <span className={`control__ic ${t === 'Shadowing' ? 'red' : ''}`}><Ic as={ic} size={18} /></span>
          <div><b>{t}</b><p>{d}</p></div>
        </StaggerItem>
      ))}
    </Stagger>
  )
}

const SECTIONS = [
  {
    id: 'bat-dau', icon: Rocket, title: 'Bắt đầu sử dụng',
    intro: 'Chỉ mất khoảng 1 phút để thiết lập lần đầu.',
    steps: [
      'Tải VidiChinese từ App Store hoặc Google Play rồi mở app.',
      'Ở màn chào, chạm <b>Tiếp tục</b> (đồng nghĩa bạn đồng ý Điều khoản & Chính sách bảo mật).',
      'Chọn <b>ngôn ngữ mẹ đẻ</b>, ví dụ Tiếng Việt. Ngôn ngữ này dùng cho phụ đề thứ hai và phần giải thích.',
      'Lướt qua 3 màn giới thiệu tính năng.',
      'Ở màn Premium, chạm <b>Bắt đầu dùng thử</b>, hoặc đóng màn này để dùng bản miễn phí.',
    ],
    tip: 'Bạn có thể đổi ngôn ngữ bất cứ lúc nào trong Cài đặt → Ngôn ngữ ứng dụng.',
    screens: [OnboardLangScreen],
  },
  {
    id: 'tim-noi-dung', icon: Compass, title: 'Tìm nội dung để học',
    intro: 'Phim, hoạt hình, vlog, tin tức… đều được gắn nhãn cấp độ HSK.',
    steps: [
      'Ở <b>Trang chủ</b>, xem các mục <b>Xem tiếp</b>, <b>Danh mục</b> (phim ngôn tình, phim hoạt hình, phim ngắn, tin tức, phim tiên hiệp…) và <b>Phim hot</b>.',
      'Nhìn nhãn <b>HSK</b> trên poster để chọn nội dung vừa sức. HSK 1–2 dành cho người mới, HSK 5–6 cho trình độ cao.',
      'Chạm biểu tượng <b>kính lúp</b> để tìm theo tên phim hoặc chủ đề. App lưu lịch sử tìm kiếm và gợi ý nội dung phù hợp.',
      'Phim đã lưu nằm ở tab <b>Yêu thích</b> trên thanh dưới cùng.',
    ],
    tip: 'Mới bắt đầu? Hãy chọn vlog đời sống HSK 1–2: câu ngắn, nói chậm, từ vựng quen thuộc.',
    screens: [HomeShot],
  },
  {
    id: 'xem-video', icon: Clapperboard, title: 'Xem video với phụ đề',
    intro: 'Mỗi câu thoại hiện 3 dòng: pinyin, chữ Hán và bản dịch. Câu đang phát được tô nổi bật.',
    steps: [
      'Mở một video, phụ đề sẽ tự cuộn theo lời thoại. Câu đang phát có nền xanh, từ đang đọc được tô màu.',
      'Chạm vào một câu bất kỳ trong danh sách để <b>nhảy tới đoạn đó</b>.',
      'Dùng thanh điều khiển phía dưới video:',
    ],
    extra: <Controls />,
    screens: [PlayerGuideScreen],
  },
  {
    id: 'phu-de', icon: Captions, title: 'Tuỳ chỉnh phụ đề',
    intro: 'Hiển thị phụ đề theo đúng cách bạn muốn học.',
    steps: [
      'Trong khi xem, chạm biểu tượng <b>phụ đề</b> ở góc trên bên phải.',
      '<b>Kí tự Trung Quốc</b>: chọn Giản thể hoặc Phồn thể.',
      '<b>Phụ đề thứ hai</b>: chọn ngôn ngữ bản dịch (Tiếng Việt, English…).',
      '<b>Cỡ chữ</b>: kéo thanh trượt để chữ to hoặc nhỏ hơn.',
      'Bật/tắt <b>Hiển thị cả hai phụ đề</b> và <b>Pinyin</b>.',
    ],
    tip: 'Khi đã quen mặt chữ, hãy tắt Pinyin để luyện đọc chữ Hán. Tắt cả bản dịch nếu muốn thử thách nghe hiểu.',
    screens: [SubSettingsScreen, SubLargeShot],
  },
  {
    id: 'tra-tu', icon: BookOpen, title: 'Tra từ 1 chạm',
    intro: 'Gặp từ lạ? Chạm vào nó, không cần thoát video.',
    steps: [
      'Chạm vào <b>bất kỳ từ nào</b> trong phụ đề tiếng Trung.',
      'Một thẻ nhỏ hiện ra với <b>phiên âm</b> và <b>nghĩa</b> của từ.',
      'Chạm <b>Listen</b> (Nghe) để nghe phát âm chuẩn.',
      'Chạm <b>Lookup</b> (Tra cứu) để mở từ điển đầy đủ: cấp độ HSK/TOCFL, loại từ, các nghĩa, từ ghép, từ trái nghĩa, từ cận nghĩa và hình ảnh minh hoạ.',
    ],
    tip: 'Đừng tra mọi từ. Chỉ tra những từ lặp lại nhiều lần, bạn sẽ nhớ lâu hơn.',
    screens: [WordTapScreen, DictShot],
  },
  {
    id: 'giai-thich', icon: Sparkles, title: 'Giải thích câu bằng AI',
    intro: 'Hiểu không chỉ nghĩa từng từ mà cả cấu trúc câu.',
    steps: [
      'Khi gặp câu khó, chạm nút <b>Giải thích</b> ở góc dưới bên trái.',
      'AI sẽ <b>dịch cả câu</b>, liệt kê <b>từ vựng</b> kèm pinyin và <b>phân tích ngữ pháp</b> bằng tiếng Việt.',
      'Muốn hỏi thêm, gõ vào ô <b>Nhập câu hỏi…</b> rồi chạm nút gửi màu xanh.',
    ],
    tip: 'Thử hỏi: “Cho tôi thêm 3 ví dụ với cấu trúc này” hoặc “Từ này khác gì với …?”.',
    screens: [ExplainShot],
  },
  {
    id: 'sao-chep', icon: Copy, title: 'Sao chép & chỉnh sửa phụ đề',
    intro: 'Lưu câu hay vào ghi chú, hoặc sửa bản dịch theo ý bạn.',
    steps: [
      '<b>Nhấn giữ</b> vào một câu phụ đề.',
      'Chọn <b>Sao chép</b> để copy câu tiếng Trung.',
      'Chọn <b>Sao chép phụ đề song ngữ</b> để copy cả câu gốc và bản dịch.',
      'Chọn <b>Chỉnh sửa</b> để sửa bản dịch, rồi bấm <b>OK</b> để lưu.',
    ],
    tip: 'Dán câu song ngữ vào app ghi chú để tạo sổ câu mẫu của riêng bạn.',
    screens: [LongPressScreen],
  },
  {
    id: 'lap-toc-do', icon: Repeat, title: 'Lặp câu & đổi tốc độ',
    intro: 'Nghe đi nghe lại cho đến khi nghe rõ từng âm.',
    steps: [
      'Chạm biểu tượng <b>lặp</b> ở bên phải thanh thời gian để lặp lại câu đang phát. Chạm lần nữa để tắt.',
      'Chạm biểu tượng <b>đồng hồ tốc độ</b> ở bên trái thanh thời gian để phát chậm hơn hoặc nhanh hơn.',
      'Dùng <b>Trước</b> / <b>Sau</b> để chuyển nhanh giữa các câu.',
    ],
    tip: 'Lần đầu xem ở tốc độ chậm, lần sau trả về 1.0x để quen tốc độ nói thật.',
    screens: [RepeatShot, SpeedScreen],
  },
  {
    id: 'shadowing', icon: Mic, title: 'Luyện nói với Shadowing',
    intro: 'Nghe người bản xứ nói, nhại lại ngay rồi nghe lại giọng mình để sửa phát âm.',
    steps: [
      'Chạm nút <b>Shadowing</b> (nút xanh lớn ở góc dưới bên phải). Lần đầu, chạm <b>Cho phép</b> để app dùng micro.',
      'Một bảng hiện ra với câu đang học và 4 bước: <b>Nghe</b> → <b>Tiếng vang</b> → <b>Nói</b> → <b>Phát lại</b>.',
      '<b>Nghe</b>: nghe câu gốc. <b>Tiếng vang</b>: nhớ lại và hiểu những gì đã nghe.',
      '<b>Nói</b>: chạm micro và đọc to câu đó, app sẽ ghi âm tự động.',
      '<b>Phát lại</b>: nghe lại giọng mình để so với câu gốc. Bật <b>Tiếng vang tự động</b> / <b>Ghi âm tự động</b> để luyện liền mạch.',
    ],
    note: 'Lỡ từ chối quyền micro? Vào Cài đặt của điện thoại → VidiChinese → bật Micro.',
    screens: [ShadowShot1, ShadowShot3],
  },
  {
    id: 'xem-ngang', icon: MonitorPlay, title: 'Chế độ xem ngang',
    intro: 'Xem toàn màn hình mà vẫn giữ phụ đề song ngữ.',
    steps: [
      'Xoay ngang điện thoại khi đang xem video.',
      'Phụ đề hiện ở giữa màn hình, thanh điều khiển thu gọn bên dưới.',
      'Chạm vào màn hình để ẩn hoặc hiện thanh điều khiển.',
    ],
    screens: [LandscapeScreen], landscape: true,
  },
  {
    id: 'tin-tuc', icon: Newspaper, title: 'Đọc tin tức',
    intro: 'Cập nhật tin tức Trung Quốc mỗi ngày, mỗi câu đều có pinyin và bản dịch.',
    steps: [
      'Ở <b>Trang chủ</b>, chạm <b>Tin tức</b> trong mục <b>Danh mục</b>.',
      'Chọn một bản tin. Bản tin có pinyin và bản dịch cho từng câu, giống như khi xem phim.',
      'Bạn dùng được mọi công cụ quen thuộc: chạm từ để tra, Giải thích, Lặp, Tốc độ và Shadowing.',
    ],
    screens: [NewsReaderScreen],
  },
  {
    id: 'cai-dat', icon: Settings, title: 'Cài đặt',
    intro: 'Mở tab Hồ sơ ở góc phải thanh dưới cùng.',
    steps: [
      '<b>Ngôn ngữ ứng dụng</b>: đổi ngôn ngữ giao diện và phụ đề thứ hai mặc định.',
      '<b>Cài đặt phụ đề</b>: giản/phồn thể, pinyin, cỡ chữ.',
      '<b>Giao diện</b>: Theo hệ thống, Sáng hoặc Tối. Chọn xong chạm <b>Áp dụng</b>.',
      '<b>Phản hồi</b>: gửi góp ý hoặc báo lỗi cho đội ngũ VidiChinese.',
      '<b>Câu hỏi thường gặp</b>: giải đáp nhanh các thắc mắc.',
    ],
    screens: [SettingsScreen, AppearanceScreen],
  },
  {
    id: 'premium', icon: Crown, title: 'Premium & quản lý gói',
    intro: 'Mở khoá toàn bộ tính năng và kho nội dung.',
    steps: [
      'Chạm biểu tượng <b>vương miện</b> ở góc trên Trang chủ, rồi chạm <b>START FREE TRIAL</b>.',
      'Tuần đầu tiên được <b>giảm 90%</b>, sau đó tự động gia hạn 286.000₫/tuần.',
      '<b>Huỷ trên iPhone</b>: Cài đặt → [tên của bạn] → Đăng ký → VidiChinese → Huỷ đăng ký.',
      '<b>Huỷ trên Android</b>: Google Play → ảnh đại diện → Thanh toán và gói thuê bao → Gói thuê bao → VidiChinese → Huỷ.',
    ],
    note: 'Hãy huỷ trước thời điểm gia hạn ít nhất 24 giờ để không bị tính phí kỳ tiếp theo.',
    screens: [PremiumShot],
  },
]

const TIPS = [
  ['1', 'Lần xem 1', 'Bật cả pinyin và tiếng Việt, xem để hiểu nội dung.'],
  ['2', 'Lần xem 2', 'Tắt tiếng Việt. Gặp từ lạ thì chạm để tra và lưu lại.'],
  ['3', 'Lần xem 3', 'Tắt pinyin, chỉ còn chữ Hán. Dùng Lặp với những câu khó.'],
  ['4', 'Luyện nói', 'Chọn 5 câu yêu thích và Shadowing đến khi nói trôi chảy như câu gốc.'],
]

const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/<[^>]+>/g, '').toLowerCase()

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' }
    )
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    // At the very bottom, the last sections may never cross the trigger band
    const onScroll = () => {
      if (ids.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 300) setActive(ids[ids.length - 1])
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [ids.join()])
  return active
}

function GuideSection({ s, index }) {
  return (
    <section id={s.id} className="g-sec">
      <div className="g-sec__copy">
        <Reveal className="g-sec__head">
          <span className="g-sec__ic"><Ic as={s.icon} size={22} /></span>
          <div>
            <span className="g-sec__n">Phần {index + 1}</span>
            <h2>{s.title}</h2>
          </div>
        </Reveal>
        <Reveal as="p" className="g-sec__intro" delay={0.05}>{s.intro}</Reveal>
        <Stagger as="ol" className="g-steps" gap={0.08}>
          {s.steps.map((t, i) => (
            <StaggerItem as="li" key={i}>
              <span className="g-steps__n">{i + 1}</span>
              <span dangerouslySetInnerHTML={{ __html: t }} />
            </StaggerItem>
          ))}
        </Stagger>
        {s.extra}
        {s.tip && <Reveal className="callout callout--tip"><b><Lightbulb size={17} aria-hidden="true" /> Mẹo</b><p>{s.tip}</p></Reveal>}
        {s.note && <Reveal className="callout callout--note"><b><Info size={17} aria-hidden="true" /> Lưu ý</b><p>{s.note}</p></Reveal>}
      </div>
      <div className={`g-sec__visual ${s.screens.length > 1 ? 'two' : ''} ${s.landscape ? 'landscape' : ''}`}>
        {s.screens.map((S, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60, rotate: i ? 4 : -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: i * 0.15, ease }}
          >
            {s.landscape ? <S /> : <Phone className="phone--guide" tilt><S /></Phone>}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default function Guide() {
  const [q, setQ] = useState('')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const tocRef = useRef(null)

  const list = useMemo(() => {
    const k = strip(q.trim())
    if (!k) return SECTIONS
    return SECTIONS.filter(s => strip([s.title, s.intro, ...s.steps, s.tip || '', s.note || ''].join(' ')).includes(k))
  }, [q])

  const active = useScrollSpy(list.map(s => s.id))

  // keep the active chip visible in the horizontal mobile TOC
  useEffect(() => {
    const el = tocRef.current?.querySelector(`[data-id="${active}"]`)
    if (el && window.innerWidth < 980) el.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [active])

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <Nav page="guide" />

      <header className="g-hero">
        <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
        <div className="container g-hero__inner">
          <motion.span className="pill" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <span className="dot" /> Trung tâm trợ giúp
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease }}>
            Hướng dẫn sử dụng <span className="hl">VidiChinese</span>
          </motion.h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8 }}>
            Từ lần mở app đầu tiên đến luyện nói như người bản xứ: tất cả trong {SECTIONS.length} phần ngắn gọn.
          </motion.p>
          <motion.label className="g-search" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>
            <Search size={20} aria-hidden="true" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Tìm hướng dẫn: tra từ, pinyin, micro, huỷ gói…" aria-label="Tìm trong hướng dẫn" />
            {q && <button onClick={() => setQ('')} aria-label="Xoá"><X size={16} /></button>}
          </motion.label>
          <Stagger className="g-quick" gap={0.05}>
            {SECTIONS.slice(0, 13).map(s => (
              <StaggerItem key={s.id} as="a" href={`#${s.id}`} className="g-quick__item" whileHover={{ y: -4 }}>
                <span><Ic as={s.icon} size={18} /></span>{s.title}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </header>

      <div className="container g-layout">
        <aside className="g-toc" ref={tocRef}>
          <b className="g-toc__title">Nội dung</b>
          <nav>
            {list.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} data-id={s.id} className={active === s.id ? 'on' : ''}>
                {active === s.id && <motion.span layoutId="toc-pill" className="g-toc__pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="g-toc__n">{SECTIONS.indexOf(s) + 1}</span>
                <span className="g-toc__t">{s.title}</span>
              </a>
            ))}
          </nav>
        </aside>

        <main className="g-content">
          <AnimatePresence mode="popLayout">
            {list.length === 0 && (
              <motion.div key="empty" className="g-empty" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <span><SearchX size={40} strokeWidth={1.6} aria-hidden="true" /></span>
                <b>Không tìm thấy hướng dẫn cho “{q}”</b>
                <p>Thử từ khoá khác như “phụ đề”, “tra từ”, “shadowing”, “huỷ”.</p>
              </motion.div>
            )}
          </AnimatePresence>
          {list.map(s => <GuideSection key={s.id} s={s} index={SECTIONS.indexOf(s)} />)}

          {!q && (
            <section className="g-tips" id="meo-hoc">
              <Reveal className="g-sec__head">
                <span className="g-sec__ic"><Ic as={Target} size={22} /></span>
                <div><span className="g-sec__n">Bonus</span><h2>Lộ trình học hiệu quả với 1 video</h2></div>
              </Reveal>
              <Stagger className="g-tips__grid" gap={0.12}>
                {TIPS.map(([n, t, d]) => (
                  <StaggerItem key={n} className="g-tip" whileHover={{ y: -6 }}>
                    <span className="g-tip__n">{n}</span><b>{t}</b><p>{d}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </section>
          )}

          <Reveal className="g-help">
            <div>
              <h3>Vẫn cần trợ giúp?</h3>
              <p>Gửi góp ý trong app ở <b>Cài đặt → Phản hồi</b>, hoặc xem các câu hỏi thường gặp.</p>
            </div>
            <div className="g-help__btns">
              <motion.a href="index.html#faq" className="btn btn--light" whileHover={{ scale: 1.04 }}>Câu hỏi thường gặp</motion.a>
              <motion.a href="index.html#download" className="btn btn--primary" whileHover={{ scale: 1.04 }}>Tải app</motion.a>
            </div>
          </Reveal>
        </main>
      </div>

      <Footer />
    </>
  )
}
