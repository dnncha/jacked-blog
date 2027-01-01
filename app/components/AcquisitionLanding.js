'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Download } from 'lucide-react'
import CompareWorkout from './CompareWorkout'
import AppScreenshot from './AppScreenshot'
import DesktopQrHandoff from './DesktopQrHandoff'

function campaignFromHref(href) {
  try {
    return new URL(href).searchParams.get('ct') || ''
  } catch {
    return ''
  }
}

function AppStoreLink({
  href,
  placement,
  children = 'Start free on iPhone',
  experimentName = '',
  experimentVariant = '',
  heroPresentation = '',
  copyVersion = '',
  className = '',
  ariaLabel = '',
}) {
  return (
    <a
      className={`acquisition-store-link${className ? ` ${className}` : ''}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel || undefined}
      data-global-cta={placement}
      data-app-store-placement={placement}
      data-app-store-campaign={campaignFromHref(href)}
      data-experiment={experimentName || undefined}
      data-experiment-variant={experimentVariant || undefined}
      data-hero-presentation={heroPresentation || undefined}
      data-copy-version={copyVersion || undefined}
    >
      <Download aria-hidden="true" size={23} strokeWidth={2.2} />
      <span>
        <small>Free on the App Store</small>
        {children}
      </span>
    </a>
  )
}

export default function AcquisitionLanding({
  eyebrow,
  title,
  intro,
  campaignUrl,
  campaignKey,
  heroImage,
  heroImageAlt,
  benefits,
  steps,
  comparison,
  faqs,
  related,
  finalTitle,
  finalCopy,
  canonicalPath = '/',
  heroPresentation = 'photo',
  benefitsTitle = 'Less admin between sets. More useful training context.',
  benefitsIntro = 'Surpass keeps the details that change your next decision inside the active workout.',
  flowTitle = 'From your last result to the next working set.',
  flowIntro = 'The app stays focused on the workout you are running, not a feed or a generic dashboard.',
  comparisonTitle = 'A training log should help with the next decision.',
  comparisonIntro = 'History is most useful when it is visible before the set it affects.',
  comparisonLabel = 'Basic workout log and Surpass comparison',
  comparisonLeftLabel = 'Basic log',
  comparisonMomentLabel = 'Training moment',
  comparisonRightLabel = 'Surpass',
  faqTitle = 'Questions lifters ask before switching.',
  sources = [],
  sourcesNote = '',
  dockTitle = 'Keep your next set clear.',
}) {
  const copyVersion = 'acquisition_promise_v2'
  const heroActionsRef = useRef(null)
  const [showMobileDock, setShowMobileDock] = useState(false)

  useEffect(() => {
    const heroActions = heroActionsRef.current
    if (!heroActions) return undefined
    if (!('IntersectionObserver' in window)) {
      setShowMobileDock(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      setShowMobileDock(!entry.isIntersecting)
    }, { threshold: 0.15 })
    observer.observe(heroActions)
    return () => observer.disconnect()
  }, [])

  const canonicalUrl = `https://jacked.coach${canonicalPath === '/' ? '/' : `${canonicalPath.replace(/\/$/, '')}/`}`
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: intro,
    url: canonicalUrl,
    isPartOf: { '@type': 'WebSite', name: 'Surpass', url: 'https://jacked.coach' },
    about: {
      '@type': 'SoftwareApplication',
      name: 'Surpass',
      operatingSystem: 'iOS',
      applicationCategory: 'HealthApplication',
    },
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Surpass', item: 'https://jacked.coach/' },
      { '@type': 'ListItem', position: 2, name: title, item: canonicalUrl },
    ],
  }

  return (
    <div className="acquisition-page">
      <style>{`
        :root {
          --acq-gold: #FFD60A;
          --acq-gold-bright: #ffe047;
          --acq-text: #F2F4F8;
          --acq-muted: #A8B3C2;
          --acq-tertiary: #808A99;
          --acq-line: #2A2E38;
          --acq-panel: #12141A;
          --acq-carbon: #1A1D24;
        }

        .acquisition-page,
        .acquisition-page * { box-sizing: border-box; }

        .acquisition-page {
          color: var(--acq-text);
          background: #050507;
        }

        .acquisition-wrap {
          width: min(1120px, calc(100% - 32px));
          margin: 0 auto;
        }

        .acquisition-hero {
          min-height: 620px;
          display: grid;
          align-items: center;
          border-bottom: 1px solid var(--acq-line);
          background:
            linear-gradient(90deg, rgba(5,5,7,0.98) 0%, rgba(5,5,7,0.88) 46%, rgba(5,5,7,0.34) 80%, rgba(5,5,7,0.18) 100%),
            linear-gradient(180deg, transparent 52%, #050507 100%),
            var(--acq-hero-image) 68% center / cover no-repeat;
        }

        .acquisition-hero.screen {
          background:
            linear-gradient(90deg, rgba(5,5,7,1) 0%, rgba(5,5,7,0.94) 48%, rgba(5,5,7,0.24) 74%, rgba(5,5,7,0.06) 100%),
            linear-gradient(180deg, transparent 64%, #050507 100%),
            var(--acq-hero-image) calc(100% - 8vw) center / auto 82% no-repeat,
            #050507;
        }

        .acquisition-hero-copy { max-width: 680px; padding: 64px 0 76px; }

        .acquisition-eyebrow {
          margin: 0 0 12px;
          color: var(--acq-gold);
          font-size: 0.85rem;
          font-weight: 700;
        }

        .acquisition-hero h1 {
          max-width: 760px;
          margin: 0;
          font-size: clamp(2.6rem, 6vw, 4.8rem);
          line-height: 0.98;
          letter-spacing: -0.028em;
          font-weight: 850;
        }

        .acquisition-hero-copy > p:not(.acquisition-eyebrow) {
          max-width: 640px;
          margin: 20px 0 0;
          color: var(--acq-muted);
          font-size: clamp(1.04rem, 1.9vw, 1.2rem);
          line-height: 1.62;
        }

        .acquisition-actions {
          margin-top: 28px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
        }

        .acquisition-store-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          min-height: 54px;
          padding: 0 24px;
          border: 1px solid var(--acq-gold);
          border-radius: 999px;
          color: #0b0c0e;
          background: var(--acq-gold);
          text-decoration: none;
          font-size: 0.96rem;
          font-weight: 600;
          transition: background-color 140ms ease, transform 140ms ease;
        }
        .acquisition-store-link:active { transform: scale(0.97); }

        .acquisition-store-link > svg { flex: 0 0 auto; }
        .acquisition-store-link > span:last-child { display: grid; line-height: 1.15; }
        .acquisition-store-link small { font-size: 0.74rem; font-weight: 700; color: #272419; }

        .acquisition-store-note {
          margin: 12px 0 0;
          color: var(--acq-tertiary);
          font-size: 0.88rem;
          font-weight: 600;
        }

        .acquisition-section { padding: 72px 0; border-bottom: 1px solid var(--acq-line); }
        .acquisition-section.soft { background: #0A0C10; }

        .acquisition-heading { max-width: 740px; margin-bottom: 32px; }
        .acquisition-heading h2 {
          margin: 0;
          font-size: clamp(1.9rem, 3.6vw, 3rem);
          line-height: 1.08;
          letter-spacing: -0.025em;
        }
        .acquisition-heading p { margin: 14px 0 0; color: var(--acq-muted); font-size: 1.02rem; }

        .acquisition-benefits {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .acquisition-card {
          padding: 24px;
          border: 1px solid var(--acq-line);
          border-radius: 14px;
          background: var(--acq-panel);
        }
        .acquisition-card span {
          display: inline-block;
          margin-bottom: 12px;
          font-family: var(--font-mono), ui-monospace, monospace;
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--acq-gold);
          letter-spacing: 0.06em;
        }
        .acquisition-card h3 { margin: 0; font-size: 1.16rem; line-height: 1.25; }
        .acquisition-card p { margin: 10px 0 0; color: var(--acq-muted); line-height: 1.62; }

        .acquisition-flow { display: grid; grid-template-columns: 0.82fr 1.18fr; gap: 48px; align-items: center; }
        .acquisition-photo {
          width: 100%;
          min-height: 500px;
          object-fit: cover;
          border: 1px solid var(--acq-line);
          border-radius: 18px;
        }
        .acquisition-photo.screen {
          max-height: 660px;
          padding: 16px;
          object-fit: contain;
          background: #0A0C10;
        }
        .acquisition-steps { display: grid; gap: 10px; }
        .acquisition-step { display: grid; grid-template-columns: 44px 1fr; gap: 16px; padding: 18px 0; border-bottom: 1px solid var(--acq-line); }
        .acquisition-step > strong { color: var(--acq-gold); font-size: 1.12rem; }
        .acquisition-step h3 { margin: 0; font-size: 1.1rem; }
        .acquisition-step p { margin: 6px 0 0; color: var(--acq-muted); }

        .acquisition-comparison { overflow: hidden; border: 1px solid var(--acq-line); border-radius: 14px; background: var(--acq-panel); }
        .acquisition-comparison-row { display: grid; grid-template-columns: 0.72fr 1fr 1fr; }
        .acquisition-comparison-row + .acquisition-comparison-row { border-top: 1px solid var(--acq-line); }
        .acquisition-comparison-row > * { padding: 18px 20px; }
        .acquisition-comparison-row > * + * { border-left: 1px solid var(--acq-line); }
        .acquisition-comparison-row strong { color: var(--acq-text); }
        .acquisition-comparison-row span { color: var(--acq-muted); }
        .acquisition-comparison-head { background: var(--acq-carbon); font-size: 0.84rem; font-weight: 750; }
        .acquisition-comparison-head > *:last-child { color: var(--acq-gold); }

        .acquisition-sources { margin-top: 22px; color: var(--acq-tertiary); font-size: 0.88rem; }
        .acquisition-sources p { margin: 0 0 8px; }
        .acquisition-sources ul { display: flex; flex-wrap: wrap; gap: 6px 18px; margin: 0; padding: 0; list-style: none; }
        .acquisition-sources a { color: var(--acq-muted); text-decoration: underline; text-underline-offset: 3px; }

        .acquisition-faq { display: grid; gap: 10px; }
        .acquisition-faq details { padding: 18px 22px; border: 1px solid var(--acq-line); border-radius: 12px; background: var(--acq-panel); }
        .acquisition-faq summary { cursor: pointer; font-weight: 750; color: var(--acq-text); }
        .acquisition-faq p { margin: 12px 0 0; color: var(--acq-muted); }

        .acquisition-related { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 26px; }
        .acquisition-related a {
          padding: 8px 14px;
          border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
          background: var(--ink, #0f1116);
          border-radius: 999px;
          color: var(--fog, #9da6b5);
          text-decoration: none;
          font-size: 0.84rem;
          font-weight: 500;
          transition: border-color 140ms ease, color 140ms ease;
        }
        .acquisition-related a:hover,
        .acquisition-related a:focus-visible {
          border-color: rgba(255, 255, 255, 0.28);
          color: var(--bone, #f4f6f9);
        }

        .acquisition-final { padding: 84px 0; text-align: center; background: #050507; }
        .acquisition-final h2 { max-width: 760px; margin: 0 auto; font-size: clamp(2rem, 4.4vw, 3.6rem); line-height: 1.04; letter-spacing: -0.025em; }
        .acquisition-final p { max-width: 620px; margin: 18px auto 26px; color: var(--acq-muted); font-size: 1.06rem; }

        .acquisition-mobile-dock {
          display: none;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transform: translateY(calc(100% + 20px));
          transition: opacity 180ms ease, transform 180ms ease, visibility 180ms ease;
        }

        .acquisition-mobile-dock[aria-hidden="true"] { display: none; }

        @media (max-width: 820px) {
          .acquisition-page { padding-bottom: 78px; }
          .acquisition-hero {
            min-height: 580px;
            background:
              linear-gradient(180deg, rgba(5,5,7,0.92) 0%, rgba(5,5,7,0.86) 70%, #050507 100%),
              var(--acq-hero-image) 61% center / cover no-repeat;
          }
          .acquisition-hero-copy { padding: 56px 0; }
          .acquisition-benefits { grid-template-columns: 1fr; }
          .acquisition-flow { grid-template-columns: 1fr; gap: 30px; }
          .acquisition-photo { min-height: 380px; }
          .acquisition-comparison-row { grid-template-columns: 1fr; }
          .acquisition-comparison-row > * + * { border-left: 0; border-top: 1px solid var(--acq-line); }
          .acquisition-comparison-head { display: none; }
          .acquisition-comparison-row span[data-label]::before { content: attr(data-label); display: block; margin-bottom: 4px; color: var(--acq-gold); font-size: 0.78rem; font-weight: 750; }
          .acquisition-hero.screen {
            min-height: 980px;
            align-items: start;
            background:
              linear-gradient(180deg, rgba(5,5,7,1) 0%, rgba(5,5,7,0.96) 42%, rgba(5,5,7,0.2) 60%, rgba(5,5,7,0.06) 82%, #050507 100%),
              var(--acq-hero-image) center calc(100% - 18px) / auto 35% no-repeat,
              #050507;
          }
          .acquisition-hero.screen .acquisition-hero-copy { padding: 48px 0 410px; }
          .acquisition-mobile-dock {
            position: fixed;
            right: 0;
            bottom: 0;
            left: 0;
            z-index: 90;
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
            border-top: 1px solid var(--acq-line);
            background: #1A1D24;
          }
          .acquisition-mobile-dock.acquisition-mobile-dock-visible {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0);
          }
          @media (prefers-reduced-motion: reduce) {
            .acquisition-mobile-dock { transition: none; }
          }
          .acquisition-mobile-dock-copy {
            min-width: 0;
            flex: 1 1 auto;
          }
          .acquisition-mobile-dock-copy strong,
          .acquisition-mobile-dock-copy span {
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .acquisition-mobile-dock-copy strong { color: #F2F4F8; font-size: 0.88rem; }
          .acquisition-mobile-dock-copy span { margin-top: 2px; color: #A8B3C2; font-size: 0.76rem; }
          .acquisition-mobile-dock-link {
            flex: 0 0 auto;
            min-height: 48px;
            padding: 0 14px;
            border-radius: 10px;
            font-size: 0.88rem;
          }
          .acquisition-mobile-dock-link > span:first-child { display: none; }
          .acquisition-mobile-dock-link small { display: none; }
          .acquisition-mobile-dock-link > span:last-child { display: block; color: #11100c; }
        }
      `}</style>

      <link rel="preload" as="image" href={heroImage} fetchPriority="high" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className={`acquisition-hero ${heroPresentation}`} style={{ '--acq-hero-image': `url('${heroImage}')` }}>
        <div className="acquisition-wrap">
          <div className="acquisition-hero-copy">
            <p className="acquisition-eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p>{intro}</p>
            {/^seo_import_(hevy|strong|workout_history)$/.test(campaignKey) && <p><Link href="/training-audit/" style={{ color: 'var(--signal)', textDecoration: 'underline' }}>Analyse your Hevy or Strong CSV free →</Link></p>}
            <div ref={heroActionsRef} className="acquisition-actions">
              <AppStoreLink
                href={campaignUrl}
                placement={`${campaignKey}_hero`}
                experimentName="acquisition_hero_cta"
                experimentVariant="outcome_v1"
                heroPresentation={heroPresentation}
                copyVersion={copyVersion}
              />
              <DesktopQrHandoff
                url={campaignUrl}
                title="Scan on iPhone"
                caption="Open Surpass directly in the App Store"
              />
            </div>
            <p className="acquisition-store-note">Free to download. No account required. Workout history stays on your iPhone.</p>
          </div>
        </div>
      </section>

      <div className="acquisition-wrap"><CompareWorkout source={campaignKey} /></div>

      <section className="acquisition-section">
        <div className="acquisition-wrap">
          <div className="acquisition-heading">
            <h2>{benefitsTitle}</h2>
            <p>{benefitsIntro}</p>
          </div>
          <div className="acquisition-benefits">
            {benefits.map((benefit, index) => (
              <article className="acquisition-card" key={benefit.title}>
                <span>{index + 1}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="acquisition-section soft">
        <div className="acquisition-wrap acquisition-flow">
          {(() => {
            const screenMatch = heroImage.match(/surpass-(web-)?(\d{2})-/)
            return screenMatch
              ? <AppScreenshot className={`acquisition-photo ${heroPresentation}`} index={Number(screenMatch[2])} variant={screenMatch[1] ? 'web' : 'store'} alt={heroImageAlt} sizes="(max-width: 760px) 70vw, 280px" />
              : <img className={`acquisition-photo ${heroPresentation}`} src={heroImage} alt={heroImageAlt} width={1287} height={2796} loading="lazy" decoding="async" />
          })()}
          <div>
            <div className="acquisition-heading">
              <h2>{flowTitle}</h2>
              <p>{flowIntro}</p>
            </div>
            <div className="acquisition-steps">
              {steps.map((step, index) => (
                <div className="acquisition-step" key={step.title}>
                  <strong>0{index + 1}</strong>
                  <div><h3>{step.title}</h3><p>{step.copy}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="acquisition-section">
        <div className="acquisition-wrap">
          <div className="acquisition-heading">
            <h2>{comparisonTitle}</h2>
            <p>{comparisonIntro}</p>
          </div>
          <div className="acquisition-comparison" role="table" aria-label={comparisonLabel}>
            <div className="acquisition-comparison-row acquisition-comparison-head" role="row">
              <span role="columnheader">{comparisonMomentLabel}</span><span role="columnheader">{comparisonLeftLabel}</span><span role="columnheader">{comparisonRightLabel}</span>
            </div>
            {comparison.map(([moment, comparisonCopy, surpassCopy]) => (
              <div className="acquisition-comparison-row" role="row" key={moment}>
                <strong role="cell">{moment}</strong><span role="cell" data-label={comparisonLeftLabel}>{comparisonCopy}</span><span role="cell" data-label={comparisonRightLabel}>{surpassCopy}</span>
              </div>
            ))}
          </div>
          {sources.length > 0 && (
            <div className="acquisition-sources">
              {sourcesNote && <p>{sourcesNote}</p>}
              <ul>
                {sources.map(([href, label]) => (
                  <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="acquisition-section soft">
        <div className="acquisition-wrap">
          <div className="acquisition-heading"><h2>{faqTitle}</h2></div>
          <div className="acquisition-faq">
            {faqs.map(({ question, answer }) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
          <div className="acquisition-related" aria-label="Related Surpass guides">
            {related.map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}
          </div>
        </div>
      </section>

      <section className="acquisition-final">
        <div className="acquisition-wrap">
          <h2>{finalTitle}</h2>
          <p>{finalCopy}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <AppStoreLink href={campaignUrl} placement={`${campaignKey}_final`} copyVersion={copyVersion} />
            <DesktopQrHandoff
              url={campaignUrl}
              title="Scan on iPhone"
              caption="Open Surpass directly in the App Store"
            />
          </div>
        </div>
      </section>

      <div
        className={`acquisition-mobile-dock${showMobileDock ? ' acquisition-mobile-dock-visible' : ''}`}
        aria-hidden={!showMobileDock}
        aria-label="Start Surpass on iPhone"
      >
        <div className="acquisition-mobile-dock-copy">
          <strong>{dockTitle}</strong>
          <span>Free on the App Store · no account required</span>
        </div>
        <AppStoreLink
          href={campaignUrl}
          placement={`${campaignKey}_mobile_dock`}
          experimentName="acquisition_mobile_cta"
          experimentVariant="sticky_outcome_v1"
          className="acquisition-mobile-dock-link"
          ariaLabel="Start free with Surpass on iPhone"
          heroPresentation={heroPresentation}
          copyVersion={copyVersion}
        >
          Start free
        </AppStoreLink>
      </div>
    </div>
  )
}
