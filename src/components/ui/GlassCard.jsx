import { motion } from 'framer-motion'

// Reusable glassmorphism card with optional motion + hover glow + lift.
export default function GlassCard({
  children,
  className = '',
  hover = true,
  lift = true,
  as: Tag = motion.div,
  ...props
}) {
  const hoverProps =
    hover && lift
      ? {
          whileHover: { y: -6 },
          transition: { type: 'spring', stiffness: 300, damping: 22 },
        }
      : {}
  return (
    <Tag className={`glass ${hover ? 'glass-hover' : ''} ${className}`} {...hoverProps} {...props}>
      {children}
    </Tag>
  )
}
