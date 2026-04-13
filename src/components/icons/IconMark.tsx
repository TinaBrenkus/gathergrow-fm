import Image from 'next/image'

interface IconMarkProps {
  /** Size in pixels (square) */
  size?: number
  className?: string
}

export default function IconMark({ size = 24, className = '' }: IconMarkProps) {
  return (
    <Image
      src="/images/icon.png"
      alt="Your Project Name"
      width={size}
      height={size}
      className={className}
      style={{ objectFit: 'contain' }}
    />
  )
}
