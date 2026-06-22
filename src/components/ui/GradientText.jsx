export default function GradientText({ children, bright = false, className = '' }) {
  return (
    <span className={`${bright ? 'text-gradient-bright' : 'text-gradient'} ${className}`}>
      {children}
    </span>
  )
}
