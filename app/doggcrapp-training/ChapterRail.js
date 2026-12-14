'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import s from './guide.module.css'

export default function ChapterRail({ chapters }) {
  const [activeId, setActiveId] = useState(chapters[0]?.id || '')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const sections = chapters
      .map((ch) => document.getElementById(ch.id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0,
      },
    )

    sections.forEach((section) => observer.observe(section))

    let frame = 0
    function updateProgress() {
      frame = 0
      const article = document.getElementById('dc-guide-article')
      if (!article) return
      const rect = article.getBoundingClientRect()
      const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.65)
      const scrolled = Math.min(total, Math.max(0, -rect.top + 96))
      setProgress(Math.round((scrolled / total) * 1000) / 1000)
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [chapters])

  return (
    <aside className={s.rail} aria-label="Guide chapters">
      <div className={s.railHead}>
        <p className={s.railTitle}>Contents</p>
        <span className={s.railPct} aria-hidden="true">
          {Math.round(progress * 100)}%
        </span>
      </div>
      <div className={s.railProgressTrack} aria-hidden="true">
        <div
          className={s.railProgressBar}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <ol className={s.railList}>
        {chapters.map((ch) => {
          const isActive = activeId === ch.id
          return (
            <li key={ch.id}>
              <a
                href={`#${ch.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={isActive ? s.railLinkActive : s.railLink}
                onClick={() => setActiveId(ch.id)}
              >
                <span className={s.railNum}>{ch.num}</span>
                <span>{ch.title}</span>
              </a>
            </li>
          )
        })}
      </ol>

      <div className={s.railToolBox}>
        <p>
          Training right now? Use the gym-floor rest-pause counter to check if you beat your last
          total.
        </p>
        <Link href="/doggcrapp-logbook/" className={s.railToolLink}>
          Open DC Logbook →
        </Link>
      </div>
    </aside>
  )
}
