import { Logo } from './Nav.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo />
        <nav>
          <a href="#">Điều khoản sử dụng</a>
          <a href="#">Chính sách bảo mật</a>
          <a href="guide.html">Hướng dẫn sử dụng</a>
          <a href="index.html#faq">Hỗ trợ</a>
        </nav>
        <small>© 2026 VidiChinese. All rights reserved.</small>
      </div>
    </footer>
  )
}
