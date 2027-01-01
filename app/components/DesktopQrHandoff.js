'use client'

import { QRCodeSVG } from 'qrcode.react'
import styles from './DesktopQrHandoff.module.css'

export default function DesktopQrHandoff({
  url,
  eyebrow = 'IPHONE HANDOFF',
  title = 'Scan with iPhone camera',
  caption = 'Open Surpass directly in the App Store',
  className = '',
}) {
  if (!url || url.length > 1200) return null
  return (
    <aside className={`${styles.card}${className ? ` ${className}` : ''}`} aria-label={title}>
      <div className={styles.code}>
        <QRCodeSVG
          value={url}
          size={78}
          marginSize={1}
          bgColor="#ffffff"
          fgColor="#0a0b0d"
          level="M"
          title={title}
        />
      </div>
      <div className={styles.copy}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <strong className={styles.title}>{title}</strong>
        <span className={styles.caption}>{caption}</span>
      </div>
    </aside>
  )
}
