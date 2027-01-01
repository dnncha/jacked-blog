'use client'

import { buildAppStoreUrl, campaignToken } from '../campaign.mjs'
import DesktopQrHandoff from '../components/DesktopQrHandoff'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'

import { decodePlanPayload } from './planContract.mjs'

function countLabel(count, singular, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`
}

function ActionLinks({ deepLink = '', handoffUrl = '', campaign = 'plan_share_web' }) {
  const storeUrl = buildAppStoreUrl(campaign)
  return (
    <>
      <div className="shared-plan-actions">
        {deepLink ? (
          <>
            <a
              className="shared-plan-button shared-plan-button-primary"
              href={storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-global-cta="plan_share_store"
              data-app-store-placement="plan_share_web"
              data-app-store-campaign={campaign}
            >
              1. Install Surpass free on iPhone
            </a>
            <a
              className="shared-plan-button shared-plan-button-secondary"
              href={deepLink}
              onClick={() => window.mixpanel?.track?.('workout_open_requested', { campaign })}
            >
              2. Already installed? Open in Surpass
            </a>
          </>
        ) : (
          <a
            className="shared-plan-button shared-plan-button-primary"
            href={storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-global-cta="plan_share_invalid_store"
            data-app-store-placement="plan_share_invalid"
            data-app-store-campaign={campaign}
          >
            Start free on iPhone
          </a>
        )}
        <Link className="shared-plan-button shared-plan-button-ghost" href="/">
          See how Surpass works
        </Link>
      </div>
      <div className="shared-plan-qr">
        <DesktopQrHandoff
          url={handoffUrl && handoffUrl.length <= 700 ? handoffUrl : storeUrl}
          title={deepLink && handoffUrl && handoffUrl.length <= 700 ? 'Scan to open on iPhone' : 'Scan on iPhone'}
          caption={deepLink && handoffUrl && handoffUrl.length <= 700 ? 'Open this shared plan directly on your iPhone' : 'Download Surpass free on the App Store'}
        />
      </div>
    </>
  )
}

function InvalidPlan() {
  return (
    <section className="shared-plan-shell" role="alert">
      <p className="shared-plan-eyebrow">PLAN LINK UNAVAILABLE</p>
      <h1>This plan link is invalid or incomplete.</h1>
      <p className="shared-plan-lede">
        Ask the person who shared it to send the link again, or start a new plan in Surpass.
      </p>
      <ActionLinks />
    </section>
  )
}

function SharedPlan({ plan, query }) {
  const params = new URLSearchParams(query)
  const source = params.get('ct')
  const campaign = source && /^[a-zA-Z0-9_]{1,30}$/.test(source) ? campaignToken(source) : 'plan_share_web'
  const deepLink = 'jacked://plan?' + new URLSearchParams({ p: params.get('p'), c: params.get('c'), utm_campaign: campaign })
  const handoffUrl = 'https://jacked.coach/plan/?' + new URLSearchParams({ p: params.get('p'), c: params.get('c'), ct: campaign })
  return (
    <section className="shared-plan-shell" aria-live="polite">
      <p className="shared-plan-eyebrow">READ-ONLY PLAN SHARE</p>
      <h1>{plan.t}</h1>
      <p className="shared-plan-lede">New to Surpass? Install Surpass free first, then return here and tap Open in Surpass to load this plan into your workouts.</p>

      <div className="shared-plan-days">
        {plan.d.map((day, index) => (
          <article className="shared-plan-day" key={`${day.n}-${index}`}>
            <div className="shared-plan-day-heading">
              <span className="shared-plan-day-number">DAY {String(index + 1).padStart(2, '0')}</span>
              <h2>{day.n}</h2>
            </div>
            <p className="shared-plan-meta">
              {countLabel(day.c, 'exercise')} · {countLabel(day.s, 'working set', 'working sets')}
            </p>
            {(day.r || day.q) && (
              <p className="shared-plan-targets">
                {[day.r, day.q].filter(Boolean).join(' · ')}
              </p>
            )}
            <ul className="shared-plan-exercises">
              {day.x.map((line, lineIndex) => <li key={`${line}-${lineIndex}`}>{line}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <ActionLinks deepLink={deepLink} handoffUrl={handoffUrl} campaign={campaign} />
      <p className="shared-plan-notice">
        This preview includes plan prescriptions only. It does not include private notes, logged history,
        account details, or independent training verification.
      </p>
    </section>
  )
}

export default function PlanClient() {
  const searchParams = useSearchParams()
  const [fragment, setFragment] = useState(null)
  useEffect(() => {
    const read = () => setFragment(window.location.hash.slice(1))
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  const query = searchParams.toString() || fragment
  const [state, setState] = useState({ status: 'loading', plan: null })

  useEffect(() => {
    if (query === null) return
    let cancelled = false

    async function load() {
      try {
        const plan = await decodePlanPayload({
          query: new URLSearchParams(query),
          href: window.location.href,
        })
        if (!cancelled) {
          window.mixpanel?.track?.('plan_share_web_opened', {
            campaign: /^[a-zA-Z0-9_]{1,30}$/.test(new URLSearchParams(query).get('ct') || '') ? new URLSearchParams(query).get('ct') : 'plan_share',
            source: 'web_link',
          })
          setState({ status: 'ready', plan })
        }
      } catch {
        if (!cancelled) setState({ status: 'invalid', plan: null })
      }
    }

    load()
    return () => { cancelled = true }
  }, [query])

  return (
    <>
      <style>{`
        .shared-plan-shell {
          width: min(760px, calc(100% - 32px));
          margin: 0 auto;
          padding: clamp(56px, 9vw, 92px) 0 84px;
          color: var(--bone);
        }
        .shared-plan-eyebrow {
          margin: 0 0 14px;
          color: var(--signal);
          font-family: var(--font-mono), monospace;
          font-size: 0.74rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .shared-plan-shell h1 {
          max-width: 700px;
          margin: 0;
          font-family: var(--font-display), var(--font-sans), sans-serif;
          font-size: clamp(2.4rem, 6vw, 4.2rem);
          font-weight: 700;
          line-height: 0.98;
          letter-spacing: -0.04em;
          color: var(--bone);
        }
        .shared-plan-lede {
          max-width: 620px;
          margin: 18px 0 32px;
          color: var(--fog);
          font-size: 1.04rem;
          line-height: 1.62;
        }
        .shared-plan-days {
          display: grid;
          gap: 16px;
        }
        .shared-plan-day {
          padding: 24px;
          border: 1px solid var(--hairline-strong);
          border-radius: var(--radius-lg);
          background: var(--ink);
          box-shadow: var(--specular);
        }
        .shared-plan-day-heading {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 8px;
        }
        .shared-plan-day-number {
          color: var(--signal);
          font-family: var(--font-mono), monospace;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
        }
        .shared-plan-day h2 {
          margin: 0;
          color: var(--bone);
          font-family: var(--font-display), var(--font-sans), sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          letter-spacing: -0.025em;
        }
        .shared-plan-meta {
          margin: 0 0 14px;
          color: var(--muted);
          font-family: var(--font-mono), monospace;
          font-size: 0.8rem;
        }
        .shared-plan-targets {
          margin: -4px 0 14px;
          color: var(--bone);
          font-size: 0.88rem;
          font-weight: 600;
        }
        .shared-plan-exercises {
          display: grid;
          gap: 10px;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .shared-plan-exercises li {
          padding-top: 10px;
          border-top: 1px solid var(--hairline);
          color: var(--bone);
          line-height: 1.5;
        }
        .shared-plan-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 28px;
        }
        .shared-plan-qr {
          margin-top: 16px;
        }
        .shared-plan-button {
          display: inline-flex;
          box-sizing: border-box;
          min-height: 48px;
          align-items: center;
          justify-content: center;
          padding: 0 22px;
          border-radius: 999px;
          font-size: 0.92rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 140ms var(--ease-out), border-color 140ms var(--ease-out), transform 120ms var(--ease-out);
        }
        .shared-plan-button:active {
          transform: scale(0.97);
        }
        .shared-plan-button-primary {
          color: var(--void);
          background: var(--signal);
          border: 1px solid var(--signal);
        }
        .shared-plan-button-secondary {
          border: 1px solid var(--hairline-strong);
          background: var(--graphite);
          color: var(--bone);
        }
        .shared-plan-button-ghost {
          border: 1px solid var(--hairline);
          background: transparent;
          color: var(--fog);
        }
        .shared-plan-notice {
          margin: 22px 0 0;
          padding: 18px;
          border: 1px solid var(--hairline);
          border-radius: var(--radius-md);
          background: var(--ink);
          color: var(--muted);
          font-size: 0.82rem;
          line-height: 1.55;
        }
        @media (max-width: 560px) {
          .shared-plan-shell { width: min(100% - 28px, 760px); }
          .shared-plan-day { padding: 20px; }
          .shared-plan-actions { display: grid; }
          .shared-plan-button { width: 100%; }
        }
      `}</style>
      {state.status === 'ready' && state.plan
        ? <SharedPlan plan={state.plan} query={query} />
        : state.status === 'invalid'
          ? <InvalidPlan />
          : <section className="shared-plan-shell" aria-live="polite">
            <p className="shared-plan-eyebrow">READ-ONLY PLAN SHARE</p>
            <h1>Loading shared plan…</h1>
            <p className="shared-plan-lede">New to Surpass? Install Surpass free first, then return here and tap Open in Surpass to load this plan into your workouts.</p>
          </section>}
    </>
  )
}
