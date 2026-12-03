import { motion } from 'framer-motion'

const Apple = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3-.79-1.55.02-2.97.9-3.77 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.51 1.25-2.58-.03-.01-2.4-.92-2.36-3.69ZM14.1 5.86c.63-.77 1.06-1.83.94-2.9-.91.04-2.01.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.27Z" /></svg>
)
const Play = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34a853" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1Z" /><path fill="#fbbc04" d="m16.7 15.3-3.3-3.3 3.3-3.3 3.8 2.2c1 .6 1 1.6 0 2.2l-3.8 2.2Z" /><path fill="#ea4335" d="M16.7 15.3 13.4 12l-9.8 9.7c.4.2.9.2 1.4-.1l11.7-6.3Z" /><path fill="#4285f4" d="M16.7 8.7 5 2.4c-.5-.3-1-.3-1.4-.1l9.8 9.7 3.3-3.3Z" /></svg>
)

export default function StoreButtons({ light = false, center = false }) {
  const cls = `store ${light ? 'store--light' : ''}`
  const hover = { y: -4, scale: 1.03 }
  return (
    <div className={`hero__actions ${center ? 'center' : ''}`}>
      <motion.a href="#download" className={cls} whileHover={hover} whileTap={{ scale: 0.96 }}>
        <Apple /><span><small>Tải trên</small>App Store</span>
      </motion.a>
      <motion.a href="#download" className={cls} whileHover={hover} whileTap={{ scale: 0.96 }}>
        <Play /><span><small>Tải trên</small>Google Play</span>
      </motion.a>
    </div>
  )
}
