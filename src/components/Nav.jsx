import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ease } from './Reveal.jsx'

const homeLinks = [
  ['#features', 'Tính năng'],
  ['#demo', 'Dùng thử'],
  ['#screens', 'Giao diện'],
  ['#pricing', 'Premium'],
]

export function Logo() {
  return (
    <a href="index.html" className="logo">
      <motion.img className="logo__mark logo__mark--img" src="logo-mark.png" alt="VidiChinese" whileHover={{ rotate: -8, scale: 1.1 }} transition={{ type: 'spring', stiffness: 400 }} />
      <span className="logo__text">VidiChinese</span>
    </a>
  )
}

export default function Nav({ page = 'home' }) {
  const isHome = page === 'home'
  // On the guide page, section anchors point back to the landing page
  const links = [
    ...homeLinks.map(([h, l]) => [isHome ? h : 'index.html' + h, l]),
    ['guide.html', 'Hướng dẫn'],
  ]
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <motion.header
      className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="container nav__inner">
        <Logo />
        <nav className="nav__links">
          {links.map(([href, label]) => (
            <a key={href} href={href} className={!isHome && href === 'guide.html' ? 'active' : ''}>{label}</a>
          ))}
        </nav>
        <motion.a href={isHome ? '#download' : 'index.html#download'} className="btn btn--primary btn--sm nav__cta" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          Tải app
        </motion.a>
        <button className="nav__burger" aria-label="Mở menu" onClick={() => setOpen(o => !o)}>
          <span /><span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav__mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {links.map(([href, label], i) => (
              <motion.a
                key={href} href={href} onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              >
                {label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
