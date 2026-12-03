import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

/** Fade + slide in when scrolled into view. */
export function Reveal({ children, delay = 0, y = 40, x = 0, className, as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Container that staggers its <StaggerItem> children. */
export function Stagger({ children, className, gap = 0.1, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </Tag>
  )
}

export const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease } },
}

export function StaggerItem({ children, className, as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag className={className} variants={itemVariants} {...rest}>
      {children}
    </Tag>
  )
}

/** Section heading with eyebrow + title + subtitle. */
export function SectionHead({ eyebrow, title, sub }) {
  return (
    <Stagger className="section__head" gap={0.12}>
      <StaggerItem as="span" className="eyebrow">{eyebrow}</StaggerItem>
      <StaggerItem as="h2">{title}</StaggerItem>
      {sub && <StaggerItem as="p">{sub}</StaggerItem>}
    </Stagger>
  )
}
