import { execFileSync } from 'node:child_process'

const utilityProbe = `
  import assert from 'node:assert/strict'
  import { readFileSync } from 'node:fs'
  import { buildAppStoreUrl, campaignToken, productPage } from './app/campaign.mjs'
  import {
    appStoreAttribution,
    buildPageViewProperties,
    captureAttribution,
    ctaViewKey,
    createPageViewTracker,
    experimentProperties,
    experimentReady,
    MIXPANEL_READY_EVENT,
    outboundClickKey,
    prepareSession,
    registerWebAnalyticsContext,
    sessionIdentifier,
    LANDING_PAGE_STORAGE_KEY,
    SESSION_ID_STORAGE_KEY,
    SESSION_TIMEOUT_MS,
    SESSION_STARTED_STORAGE_KEY,
    trackSafely,
    toolCompletionProperties,
    webVitalProperties,
  } from './app/components/WebAnalytics.js'

  const calls = []
  const tracker = createPageViewTracker((name, properties) => {
    calls.push({ name, properties })
    return true
  })
  const page = { pathname: '/tools/next-set-calculator', search: '?utm_source=google&range=5-8' }
  assert.equal(tracker.track({ ...page, properties: { pathname: page.pathname } }), true)
  assert.equal(tracker.track({ ...page, properties: { pathname: page.pathname } }), false)
  assert.equal(tracker.track({ ...page, search: '?utm_source=newsletter&range=5-8', properties: { pathname: page.pathname } }), false)
  assert.equal(tracker.track({ ...page, search: '?range=8-12', properties: { pathname: page.pathname } }), true)
  assert.equal(calls.filter((call) => call.name === 'web_page_view').length, 2)

  class Storage {
    values = new Map()
    getItem(key) { return this.values.get(key) ?? null }
    setItem(key, value) { this.values.set(key, String(value)) }
  }
  const storage = new Storage()
  const sessionId = sessionIdentifier(storage)
  assert.match(sessionId, /^[A-Za-z0-9][A-Za-z0-9._~:/+-]*$/)
  assert.equal(sessionIdentifier(storage), sessionId)
  assert.equal(sessionIdentifier(null), sessionIdentifier(null), 'blocked session storage should still reuse an in-memory session key')

  const sessionState = new Storage()
  const firstSession = prepareSession(sessionState, 1_000)
  const continuedSession = prepareSession(sessionState, 1_000 + SESSION_TIMEOUT_MS - 1)
  const expiredSession = prepareSession(sessionState, 1_000 + SESSION_TIMEOUT_MS - 1 + SESSION_TIMEOUT_MS)
  assert.equal(continuedSession, firstSession, 'active sessions should retain their ephemeral identity')
  assert.notEqual(expiredSession, firstSession, 'inactive sessions should rotate their ephemeral identity')
  assert.equal(sessionState.getItem(SESSION_STARTED_STORAGE_KEY), '', 'rotating a session should require a fresh session-start event')
  const firstVisit = captureAttribution({
    pathname: '/hevy-alternative',
    search: '?utm_source=google&utm_medium=organic&utm_campaign=launch&app_store_campaign=hevy_alternative_hero',
  }, storage)
  const secondVisit = captureAttribution({
    pathname: '/tools/hevy-import-checker',
    search: '?utm_source=newsletter&utm_medium=email&utm_campaign=followup&utm_content=result',
  }, storage)
  assert.equal(firstVisit.first.utm_campaign, 'launch')
  assert.equal(firstVisit.first.app_store_campaign, 'hevy_alternative_hero')
  assert.equal(secondVisit.first.utm_source, 'google')
  assert.equal(secondVisit.last.utm_source, 'newsletter')
  assert.equal(storage.getItem(LANDING_PAGE_STORAGE_KEY), '/hevy-alternative')

  const legacyStorage = new Storage()
  legacyStorage.setItem('jacked:analytics:session-id', 'legacy-session-1')
  assert.equal(sessionIdentifier(legacyStorage), 'legacy-session-1')
  assert.equal(legacyStorage.getItem(SESSION_ID_STORAGE_KEY), 'legacy-session-1')
  assert.equal(legacyStorage.getItem('jacked:analytics:session-id'), '')

  const properties = buildPageViewProperties({
    pathname: '/tools/hevy-import-checker',
    search: '?utm_source=newsletter',
    referrer: 'https://google.example/search?email=person@example.com',
    viewportWidth: 390,
    attribution: secondVisit,
    sessionId,
  })
  assert.equal(properties.pathname, '/tools/hevy-import-checker')
  assert.equal(properties.canonical_url, 'https://jacked.coach/tools/hevy-import-checker/')
  assert.equal(properties.page_type, 'tool')
  assert.equal(properties.tool_name, 'hevy-import-checker')
  assert.equal(properties.referrer, 'https://google.example')
  assert.equal(properties.referrer_domain, 'google.example')
  assert.equal(properties.viewport_class, 'mobile')
  assert.equal(properties.session_id, sessionId)
  assert.equal(properties.first_touch_utm_source, 'google')
  assert.equal(properties.last_touch_utm_campaign, 'followup')
  assert.ok(!JSON.stringify(properties).includes('person@example.com'))

  assert.deepEqual(appStoreAttribution('https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=homepage_hero&mt=8'), {
    provider_token: '128406689',
    app_store_campaign: 'homepage_hero',
  })
  assert.equal(
    outboundClickKey({ pathname: '/workout-tracker', search: '?utm_source=google&range=5-8', placement: 'seo_workout_tracker_hero', appStoreCampaign: 'seo_workout_tracker' }),
    '/workout-tracker?range=5-8:seo_workout_tracker_hero:seo_workout_tracker',
  )
  assert.equal(
    outboundClickKey({ pathname: '/workout-tracker', search: '?range=5-8&utm_source=other', placement: 'seo_workout_tracker_hero', appStoreCampaign: 'seo_workout_tracker' }),
    '/workout-tracker?range=5-8:seo_workout_tracker_hero:seo_workout_tracker',
    'attribution-only query changes should not create a second outbound-click key',
  )
  assert.equal(
    ctaViewKey({
      pathname: '/',
      placement: 'homepage_hero',
      experimentName: 'homepage_hero_cta',
      experimentVariant: 'outcome_v1',
      appStoreCampaign: 'surpass_coach_home_hero_outcome_v1',
    }),
    '/:homepage_hero:homepage_hero_cta:outcome_v1:surpass_coach_home_hero_outcome_v1',
    'CTA exposure identity must retain variant and campaign so assignment changes cannot be merged',
  )
  assert.equal(trackSafely('web_page_view', {}, undefined), false)

  const experimentAnchor = {
    getAttribute(name) {
      return {
        'data-experiment': 'homepage_hero_cta',
        'data-experiment-variant': 'control',
        'data-hero-presentation': 'screen',
        'data-copy-version': 'home_promise_v2',
      }[name] || null
    },
  }
  assert.deepEqual(experimentProperties(experimentAnchor), {
    experiment_name: 'homepage_hero_cta',
    experiment_variant: 'control',
    hero_presentation: 'screen',
    copy_version: 'home_promise_v2',
  })
  assert.equal(experimentReady(experimentAnchor), true)
  assert.equal(experimentReady({ getAttribute(name) { return name === 'data-experiment-ready' ? 'false' : null } }), false)
  assert.deepEqual(experimentProperties({ getAttribute: () => 'https://not-allowed.example' }), {})
  assert.deepEqual(toolCompletionProperties({
    getAttribute(name) { return name === 'data-tool-completion-state' ? 'completed' : null }
  }), { tool_completion_state: 'completed' })

  assert.deepEqual(webVitalProperties('LCP', 2499.7), {
    metric_name: 'LCP',
    metric_value: 2500,
    metric_rating: 'good',
    metric_unit: 'ms',
  })
  assert.deepEqual(webVitalProperties('CLS', 0.12345), {
    metric_name: 'CLS',
    metric_value: 0.123,
    metric_rating: 'needs_improvement',
    metric_unit: 'score',
  })
  assert.equal(webVitalProperties('INP', -1), null)
  assert.equal(webVitalProperties('URL', 100), null)

  const registrations = []
  const mixpanel = {
    register(properties) { registrations.push(['register', properties]) },
    register_once(properties) { registrations.push(['register_once', properties]) },
  }
  assert.equal(registerWebAnalyticsContext(mixpanel, {
    landing_page: '/workout-tracker',
    viewport_class: 'mobile',
    first_touch_utm_source: 'google',
    last_touch_utm_campaign: 'followup',
  }), true)
  assert.equal(registrations[0][1].analytics_schema_version, '2')
  assert.equal(registrations[0][1].platform, 'web')
  assert.equal(registrations[0][1].landing_page, '/workout-tracker')
  assert.equal(registrations[1][1].first_touch_utm_source, 'google')

  assert.equal(MIXPANEL_READY_EVENT, 'surpass:mixpanel-ready')
  const analyticsScript = readFileSync('./public/surpass-analytics.js', 'utf8')
  assert.ok(analyticsScript.includes('surpass:mixpanel-ready'), 'analytics loader must dispatch surpass:mixpanel-ready')
  assert.ok(analyticsScript.includes("api_transport:'sendBeacon'"), 'analytics loader must use sendBeacon transport')
  assert.ok(!analyticsScript.includes('3500'), 'analytics loader must not delay Mixpanel initialization by 3500ms')
  const layoutSource = readFileSync('./app/layout.js', 'utf8')
  assert.ok(layoutSource.includes('strategy="afterInteractive"'), 'layout must load surpass-analytics.js with afterInteractive')
  const homeClientSource = readFileSync('./app/page.client.js', 'utf8')
  assert.ok(!homeClientSource.includes('homepage_hero_cta'), 'homepage hero A/B split must stay retired')

  const longCampaignUrl = new URL(buildAppStoreUrl('seo_best_physique_tracker_apps_very_long_campaign_name'))
  assert.equal(longCampaignUrl.searchParams.get('pt'), '128406689')
  assert.equal(longCampaignUrl.searchParams.get('mt'), '8')
  assert.ok(longCampaignUrl.searchParams.get('ct').length <= 30)
  assert.equal(longCampaignUrl.searchParams.get('ppid'), productPage('seo_best_physique_tracker_apps_very_long_campaign_name'))
  assert.equal(new URL(buildAppStoreUrl('seo_import_hevy')).searchParams.get('ppid'), '17c620c3-741d-4a4e-9cbb-67c365eec41c')
  assert.equal(campaignToken('surpass_coach_home_hero').length <= 30, true)
`

execFileSync(process.execPath, [
  '--input-type=module',
  '-e',
  utilityProbe,
], { cwd: new URL('..', import.meta.url), stdio: 'inherit' })

console.log('web analytics tests passed')
