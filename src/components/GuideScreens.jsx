import { motion } from 'framer-motion'
import { Copy, Languages, Pencil, MicOff, ChevronLeft, Captions, MessageCircleQuestion, SkipBack, Pause, SkipForward, Mic } from 'lucide-react'

/* Small "tap here" pulse used to point at the control a step talks about */
export function Tap({ style }) {
  return (
    <span className="tap" style={style} aria-hidden="true">
      <i /><i />
    </span>
  )
}

/* Positions (in % of the 393×852 app screenshots) of the controls we point at */
export const POS = {
  subBtn: { left: '93%', top: '8.8%' },
  word: { left: '36%', top: '43.8%' },
  line: { left: '50%', top: '47.6%' },
  speed: { left: '9.7%', top: '84.5%' },
  repeat: { left: '90.3%', top: '84.5%' },
  explain: { left: '13.2%', top: '91.8%' },
  shadow: { left: '86.8%', top: '91.8%' },
  full: { left: '92.9%', top: '34.7%' },
  search: { left: '92.5%', top: '5.3%' },
}

/** A real screenshot of the app (from the Figma design), with optional overlays on top. */
export function Shot({ src, alt = '', children }) {
  return (
    <div className="screen screen--shot">
      <img className="shot__img" src={`screens/${src}.webp`} alt={alt} loading="lazy" draggable="false" />
      {children}
    </div>
  )
}

const sheetIn = { initial: { y: '100%' }, whileInView: { y: 0 }, viewport: { once: true }, transition: { delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }

export function HomeShot() {
  return <Shot src="home" alt="Trang chủ VidiChinese"><Tap style={POS.search} /></Shot>
}

export function PlayerGuideScreen() {
  return <Shot src="player-hl" alt="Màn xem video với phụ đề"><Tap style={POS.explain} /></Shot>
}

export function SubSettingsScreen() {
  const rows = [
    ['Kí tự Trung Quốc', 'Giản thể'],
    ['Phụ đề thứ hai', 'Tiếng Việt'],
    ['Cỡ chữ', 'Bình thường'],
  ]
  return (
    <Shot src="player" alt="Cài đặt phụ đề">
      <Tap style={POS.subBtn} />
      <div className="dim" />
      <motion.div className="bsheet" {...sheetIn}>
        <div className="sheet__grab" />
        {rows.map(([l, v]) => <div key={l} className="bs-row"><b>{l}</b><span>{v} ⌄</span></div>)}
        <div className="bs-row"><b>Hiển thị cả hai phụ đề</b><span className="sw on" /></div>
        <div className="bs-row"><b>Pinyin</b><span className="sw on" /></div>
      </motion.div>
    </Shot>
  )
}

export function SubLargeShot() {
  return <Shot src="sub-large" alt="Phụ đề cỡ chữ lớn" />
}

export function WordTapScreen() {
  return (
    <Shot src="player-hl" alt="Chạm vào từ để tra nghĩa">
      <Tap style={POS.word} />
      <motion.img
        className="word-card" src="screens/word-card.webp" alt="Thẻ từ: phiên âm, nghĩa, Lookup và Listen"
        initial={{ opacity: 0, y: 12, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
        transition={{ delay: 0.6, type: 'spring' }}
      />
    </Shot>
  )
}

export function DictShot() {
  return <Shot src="dict" alt="Từ điển chi tiết" />
}

export function ExplainShot() {
  return <Shot src="explain" alt="AI giải thích câu" />
}

export function LongPressScreen() {
  return (
    <Shot src="player-hl" alt="Nhấn giữ phụ đề">
      <Tap style={POS.line} />
      <div className="dim" />
      <motion.div className="bsheet" {...sheetIn}>
        <div className="sheet__grab" />
        <div className="menu-row"><span><Copy size={15} /></span>Sao chép</div>
        <div className="menu-row"><span><Languages size={15} /></span>Sao chép phụ đề song ngữ</div>
        <div className="menu-row"><span><Pencil size={15} /></span>Chỉnh sửa</div>
      </motion.div>
    </Shot>
  )
}

export function SpeedScreen() {
  return (
    <Shot src="player-hl" alt="Đổi tốc độ phát">
      <Tap style={POS.speed} />
      <div className="dim" />
      <motion.div className="bsheet" {...sheetIn}>
        <div className="sheet__grab" />
        <b className="bs-title">Tốc độ phát</b>
        <div className="speed"><span>0.5</span><span>0.75</span><span className="on">1.0</span><span>1.25</span><span>1.5</span></div>
      </motion.div>
    </Shot>
  )
}

export function RepeatShot() {
  return <Shot src="player-hl" alt="Lặp câu"><Tap style={POS.repeat} /></Shot>
}

export function ShadowShot({ step = 1 }) {
  return <Shot src={`shadow-${step}`} alt={`Shadowing bước ${step}`} />
}
export const ShadowShot1 = () => <ShadowShot step={1} />
export const ShadowShot2 = () => <ShadowShot step={2} />
export const ShadowShot3 = () => <ShadowShot step={3} />

export function ShadowStartShot() {
  return <Shot src="player-hl" alt="Nút Shadowing"><Tap style={POS.shadow} /></Shot>
}

export function MicPermissionScreen() {
  return (
    <Shot src="player-hl" alt="Cấp quyền micro">
      <div className="dim" />
      <motion.div className="bsheet bsheet--center" {...sheetIn}>
        <span className="perm-ic"><MicOff size={22} /></span>
        <b>Chưa có quyền micro</b>
        <small>Hãy cho phép app dùng micro trong Cài đặt để luyện nói.</small>
        <span className="btn-fake">Mở Cài đặt</span>
      </motion.div>
    </Shot>
  )
}

export function PremiumShot() {
  return <Shot src="premium" alt="Get a Premium" />
}

export function OnboardLangScreen() {
  const langs = ['English', 'Tiếng Việt', 'ไทย', 'Español', 'Deutsch', '日本語', '한국어']
  return (
    <div className="screen screen--lang screen--app">
      <div className="lang__head"><img className="lang__logo" src="logo.png" alt="" /><span className="lang__bubble">Chọn ngôn ngữ mẹ đẻ của bạn</span></div>
      {langs.map((l, i) => <div key={l} className={`lang__row ${i === 1 ? 'on' : ''}`}>{l}<i /></div>)}
      <span className="btn-fake">Tiếp tục</span>
      <Tap style={{ left: '50%', bottom: '4%' }} />
    </div>
  )
}

export function AppearanceScreen() {
  return (
    <div className="screen screen--settings screen--app">
      <b className="news__title">Giao diện</b>
      {[['Theo hệ thống', true], ['Sáng', false], ['Tối', false]].map(([l, on]) => (
        <div key={l} className={`lang__row ${on ? 'on' : ''}`} style={{ margin: '0 1.1em .4em' }}>{l}<i /></div>
      ))}
      <div className="theme-prev">
        <div className="tp tp--light"><i /><i /><i /></div>
        <div className="tp tp--dark"><i /><i /><i /></div>
      </div>
      <span className="btn-fake" style={{ margin: 'auto 1.1em 0' }}>Áp dụng</span>
    </div>
  )
}

export function NewsReaderScreen() {
  return <Shot src="home" alt="Danh mục Tin tức ở Trang chủ"><Tap style={{ left: '68.7%', top: '50.6%' }} /></Shot>
}

export function LandscapeScreen() {
  return (
    <div className="land">
      <div className="land__screen land__screen--shot">
        <img src="screens/video-frame.webp" alt="" />
        <div className="land__top"><ChevronLeft size={20} /><b>A Week of My High School Life in China</b><Captions size={20} /></div>
        <div className="land__sub"><small>diànhuà xiān bùyào guà, děng wǒchá yíxià.</small><b className="zh">电话先不要挂，等我查一下</b><small>Đừng tắt máy xuống, đợi tôi tra một chút.</small></div>
        <div className="land__ctrl"><span><MessageCircleQuestion size={16} /></span><span><SkipBack size={16} /></span><span><Pause size={16} /></span><span><SkipForward size={16} /></span><span className="on"><Mic size={16} /></span><i><b /></i></div>
      </div>
    </div>
  )
}
