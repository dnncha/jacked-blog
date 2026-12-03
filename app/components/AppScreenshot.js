const WIDTHS = [320, 480, 640, 960]

export function screenshotId(index) {
  return String(index).padStart(2, '0')
}

export function screenshotSrc(index, width = 640, format = 'webp', variant = 'store') {
  const prefix = variant === 'web' ? 'surpass-web' : 'surpass'
  return `/marketing/screens/${prefix}-${screenshotId(index)}-${width}.${format}`
}

export function screenshotSources(index, variant = 'store') {
  const id = screenshotId(index)
  const prefix = variant === 'web' ? 'surpass-web' : 'surpass'
  return {
    avif: WIDTHS.map((width) => `/marketing/screens/${prefix}-${id}-${width}.avif ${width}w`).join(', '),
    webp: WIDTHS.map((width) => `/marketing/screens/${prefix}-${id}-${width}.webp ${width}w`).join(', '),
    fallback: `/marketing/screens/${prefix}-${id}-640.webp`,
    preload: `/marketing/screens/${prefix}-${id}-480.webp`,
  }
}

export default function AppScreenshot({
  index,
  alt,
  sizes = '(max-width: 760px) 72vw, 320px',
  priority = false,
  className = '',
  variant = 'store',
}) {
  const sources = screenshotSources(index, variant)
  const width = variant === 'web' ? 1080 : 1320
  const height = variant === 'web' ? 2040 : 2868

  return (
    <picture>
      <source type="image/avif" srcSet={sources.avif} sizes={sizes} />
      <source type="image/webp" srcSet={sources.webp} sizes={sizes} />
      <img
        className={className}
        src={sources.fallback}
        width={width}
        height={height}
        alt={alt}
        decoding={priority ? 'sync' : 'async'}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'low'}
      />
    </picture>
  )
}
