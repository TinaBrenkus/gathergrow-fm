import Image from 'next/image'

interface LogoProps {
  /** Width in pixels — height auto-calculated from aspect ratio */
  size?: number
  className?: string
}

// UPDATE: Set your logo's aspect ratio after adding your logo file
// Measure: width / height of your cropped logo PNG
const ASPECT_RATIO = 2.37 // Example: 2.37:1 (wider than tall)

export default function Logo({ size = 160, className = '' }: LogoProps) {
  const width = size
  const height = Math.round(size / ASPECT_RATIO)

  return (
    <Image
      src="/images/logo.png"
      alt="Your Project Name"
      width={width}
      height={height}
      className={className}
      style={{ objectFit: 'contain' }}
      priority
    />
  )
}
