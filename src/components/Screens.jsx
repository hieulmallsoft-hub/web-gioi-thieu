import { motion } from 'framer-motion'
import { StatusBar } from './Phone.jsx'
import { House, BookOpen, Bookmark, User, ArrowUp, Mic, Volume2, Copy, Globe, Captions, SunMoon, Crown, ChevronRight, MessageSquare, CircleHelp, Heart } from 'lucide-react'
import { ScoreRing } from './Hero.jsx'

const pop = (i, base = 0.3) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: base + i * 0.08, duration: 0.5 },
})

export function HomeScreen() {
  const cards = [
    ['p2', '夏天', 'HSK 2', 'Mùa hè năm ấy', '那年夏天'],
    ['p3', '重庆', 'HSK 1', 'Lẩu Trùng Khánh', '重庆火锅'],
    ['p4', '月光', 'HSK 4', 'Ánh trăng', '月光下'],
  ]
  return (
    <div className="screen screen--home">
      <StatusBar />
      <div className="home-head"><b>VidiChinese</b><span className="avatar-sm">B</span></div>
      <div className="chips">
        {['For you', 'Phim', 'Hoạt hình', 'Tin tức'].map((c, i) => (
          <motion.span key={c} className={i === 0 ? 'on' : ''} {...pop(i, 0.2)}>{c}</motion.span>
        ))}
      </div>
      <motion.div className="banner poster--p1 shimmer" {...pop(0, 0.35)}>
        <div className="poster__hz">三生缘</div>
        <div className="banner__meta"><b>Duyên Ba Kiếp</b><small>三生缘 • Cổ trang</small><span className="tag">HSK 3</span></div>
      </motion.div>
      <div className="row-head"><b>Phim hot</b><small>Xem tất cả</small></div>
      <div className="cards">
        {cards.map(([p, hz, hsk, t, zh], i) => (
          <motion.div key={t} className="card" {...pop(i, 0.5)} whileHover={{ y: -4 }}>
            <div className={`poster poster--${p}`}><span className="poster__hz">{hz}</span><span className="tag">{hsk}</span></div>
            <b>{t}</b><small>{zh}</small>
          </motion.div>
        ))}
      </div>
      <div className="row-head"><b>Xem tiếp</b><small>Xem tất cả</small></div>
      <motion.div className="continue poster--p5" {...pop(0, 0.8)}>
        <span className="poster__hz">一周</span>
        <i><motion.b initial={{ width: 0 }} whileInView={{ width: '58%' }} viewport={{ once: true }} transition={{ delay: 1, duration: 1.2 }} /></i>
      </motion.div>
      <TabBar active={0} />
    </div>
  )
}

export function TabBar({ active }) {
  const tabs = [[House, 'Trang chủ'], [BookOpen, 'Từ vựng'], [Bookmark, 'Yêu thích'], [User, 'Hồ sơ']]
  return (
    <div className="tabbar">
      {tabs.map(([I, l], i) => <span key={l} className={i === active ? 'on' : ''}><I size={16} strokeWidth={2} /><small>{l}</small></span>)}
    </div>
  )
}

export function ExplainScreen() {
  const vocab = [['今天', 'jīntiān', 'hôm nay'], ['我们', 'wǒmen', 'chúng tôi'], ['数学', 'shùxué', 'môn toán'], ['考试', 'kǎoshì', 'kỳ thi, kiểm tra']]
  return (
    <div className="screen screen--explain">
      <StatusBar />
      <div className="video video--city small"><div className="video__cap">今天我们有数学考试</div></div>
      <div className="sheet">
        <div className="sheet__grab" />
        <motion.div className="bubble bubble--me" initial={{ opacity: 0, x: 30, scale: 0.8 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, type: 'spring' }}>
          Hãy giúp tôi hiểu câu này
        </motion.div>
        <motion.div className="typing" initial={{ opacity: 1 }} whileInView={{ opacity: 0, height: 0 }} viewport={{ once: true }} transition={{ delay: 1.4, duration: 0.2 }}>
          <i /><i /><i />
        </motion.div>
        <motion.div className="bubble bubble--ai" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1.5, duration: 0.5 }}>
          <b>Dịch:</b> “Hôm nay chúng tớ có bài kiểm tra toán.”
          <hr />
          <b>Từ vựng</b>
          <ol>
            {vocab.map(([zh, py, vi], i) => (
              <motion.li key={zh} {...pop(i, 1.8)}><span className="zh">{zh}</span> {py} — {vi}</motion.li>
            ))}
          </ol>
          <b>Ngữ pháp</b>
          <p>Thời gian (今天) đứng <u>trước</u> động từ: <span className="zh">主语 + 时间 + 有 + N</span></p>
        </motion.div>
        <div className="ask"><span>Hỏi thêm về câu này…</span><em><ArrowUp size={14} strokeWidth={2.5} /></em></div>
      </div>
    </div>
  )
}

export function ShadowScreen() {
  return (
    <div className="screen screen--shadow">
      <StatusBar />
      <div className="video video--school small"><div className="video__sun" /><div className="video__hills" /></div>
      <div className="sh-steps"><span className="done">1 Nghe</span><span className="done">2 Nhắc lại</span><span className="on">3 Nói</span><span>4 Kết quả</span></div>
      <div className="sh-card">
        <p className="sh-hz">
          {[['中午', 'g'], ['在', 'g'], ['食堂', 'y'], ['吃饭', 'g']].map(([w, c], i) => (
            <motion.span key={w} className={c} initial={{ color: '#16131a' }} whileInView={{ color: c === 'g' ? '#1a8c62' : '#e08a00' }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.4 }}>{w} </motion.span>
          ))}
        </p>
        <p className="sh-py">Zhōngwǔ zài shítáng chīfàn</p>
        <p className="sh-vi">Buổi trưa ăn cơm ở căng tin</p>
        <div className="wave">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${-(i * 0.13) % 1.1}s` }} />)}</div>
        <div className="sh-rec"><span className="rec-btn"><Mic size={20} /></span><small>Đang ghi âm… nói theo câu trên</small></div>
      </div>
      <motion.div className="sh-score" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 2.2, type: 'spring' }}>
        <ScoreRing value={88} size={46} />
        <div><b>Rất tốt!</b><small>Chú ý thanh điệu của 食 (shí)</small></div>
      </motion.div>
    </div>
  )
}

export function SplashScreen() {
  return (
    <div className="screen screen--splash">
      <motion.img className="splash__logo splash__logo--img" src="logo.png" alt="VidiChinese" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2.4, repeat: Infinity }} />
      <b>VidiChinese</b><small>Translate subtitles for videos</small>
      <span className="btn-fake">Tiếp tục</span>
    </div>
  )
}

export function OnboardScreen() {
  return (
    <div className="screen screen--onb">
      <div className="onb__art poster--p1 shimmer"><span className="poster__hz">看</span></div>
      <div className="dots"><i className="on" /><i /><i /></div>
      <b>Học tiếng Trung qua nội dung thực tế</b>
      <small>Phim ảnh, âm thanh, tin tức đều là nguồn học “ngôn ngữ thực tế”</small>
      <span className="btn-fake">Tiếp tục</span>
    </div>
  )
}

export function LanguageScreen() {
  const langs = ['English', 'Tiếng Việt', 'ไทย', 'Español', 'Deutsch', '日本語', '한국어']
  return (
    <div className="screen screen--lang">
      <div className="lang__head"><img className="lang__logo" src="logo.png" alt="" /><span className="lang__bubble">Chọn ngôn ngữ mẹ đẻ của bạn</span></div>
      {langs.map((l, i) => <div key={l} className={`lang__row ${i === 1 ? 'on' : ''}`}>{l}<i /></div>)}
      <span className="btn-fake">Tiếp tục</span>
    </div>
  )
}

export function DictScreen() {
  return (
    <div className="screen screen--dict">
      <div className="dict__head"><span className="dict__hz">术</span><span className="dict__acts"><Volume2 size={16} /> <Copy size={15} /></span></div>
      <p className="dict__py">[shù]</p>
      <b>Danh từ</b>
      <ul><li>Kỹ thuật, phương pháp</li><li>Thuật, nghệ thuật</li><li>Học thuật, chuyên môn</li></ul>
      <b>Ví dụ</b>
      <ul className="ex"><li><span className="zh">技术</span> jìshù — kỹ thuật</li><li><span className="zh">艺术</span> yìshù — nghệ thuật</li><li><span className="zh">手术</span> shǒushù — phẫu thuật</li></ul>
      <b>Đồng nghĩa</b>
      <div className="mini-chips small"><span>法</span><span>技</span><span>艺</span></div>
    </div>
  )
}

export function NewsScreen() {
  return (
    <div className="screen screen--news">
      <b className="news__title">Tin tức</b>
      <div className="row-head"><b>Tin tức thịnh hành</b><small>Xem tất cả</small></div>
      <div className="news__hero poster--p6 shimmer"><span className="poster__hz">新闻</span><span className="tag">HSK 3</span></div>
      <small className="muted">Thể thao • 24.10.2025</small>
      <b className="news__h">Đội tuyển bóng bàn giành 3 HCV</b>
      <small className="zh muted">乒乓球队获得三枚金牌</small>
      <div className="news__row"><div className="poster poster--p3" /><div><small className="muted">Du lịch</small><b>Mùa thu ở Cửu Trại Câu</b><span className="tag tag--inline">HSK 2</span></div></div>
      <div className="news__row"><div className="poster poster--p4" /><div><small className="muted">Công nghệ</small><b>Tàu cao tốc mới 450km/h</b><span className="tag tag--inline">HSK 4</span></div></div>
      <TabBar active={0} />
    </div>
  )
}

export function SettingsScreen() {
  const rows = [[Globe, 'Ngôn ngữ ứng dụng', 'Tiếng Việt'], [Captions, 'Cài đặt phụ đề', 'Pinyin, cỡ chữ'], [SunMoon, 'Giao diện', 'Theo hệ thống']]
  return (
    <div className="screen screen--settings">
      <b className="news__title">Cài đặt</b>
      <div className="premium-card"><div><b>Get Premium</b><small>Không quảng cáo<br />Mở tất cả tính năng</small><span className="btn-fake btn-fake--light">Thử ngay</span></div><span className="crown"><Crown size={30} /></span></div>
      <small className="muted grp">Chung</small>
      {rows.map(([I, t, s]) => <div key={t} className="set"><span><I size={16} /></span><div><b>{t}</b><small>{s}</small></div><i><ChevronRight size={16} /></i></div>)}
      <small className="muted grp">Trợ giúp</small>
      <div className="set"><span><MessageSquare size={16} /></span><div><b>Phản hồi</b></div><i><ChevronRight size={16} /></i></div>
      <div className="set"><span><CircleHelp size={16} /></span><div><b>Câu hỏi thường gặp</b></div><i><ChevronRight size={16} /></i></div>
      <TabBar active={3} />
    </div>
  )
}

export function FavScreen() {
  const items = [['p1', '缘', 'HSK 3', 'Duyên Ba Kiếp'], ['p2', '夏', 'HSK 2', 'Mùa hè năm ấy'], ['p5', '周', 'HSK 1', 'Một tuần cấp 3'], ['p4', '月', 'HSK 4', 'Ánh trăng']]
  return (
    <div className="screen screen--fav">
      <b className="news__title">Phim yêu thích</b>
      <div className="fav-grid">
        {items.map(([p, hz, hsk, t]) => (
          <div key={t} className="card"><div className={`poster poster--${p} tall`}><span className="poster__hz">{hz}</span><span className="tag">{hsk}</span><span className="heart"><Heart size={14} fill="currentColor" /></span></div><b>{t}</b></div>
        ))}
      </div>
      <TabBar active={2} />
    </div>
  )
}

export function PremiumScreen() {
  return (
    <div className="screen screen--premium">
      <b className="prem__title">Get a Premium</b>
      <small>Change your experience</small>
      <div className="prem__art"><span><Crown size={56} strokeWidth={1.6} /></span></div>
      <p className="prem__off">Giảm 90% tuần đầu tiên!</p>
      <small>Sau đó tự động gia hạn ₫286.000/tuần</small>
      <span className="btn-fake btn-fake--red">BẮT ĐẦU DÙNG THỬ</span>
    </div>
  )
}
