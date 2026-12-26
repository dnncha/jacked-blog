export const APP_STORE_BASE = 'https://apps.apple.com/app/apple-store/id6757132605'
export const APP_STORE_PROVIDER_TOKEN = '128406689'

export function campaignToken(value) {
  const clean = String(value || 'surpass_coach').replace(/[^a-zA-Z0-9_]/g, '_')
  if (clean.length <= 30) return clean
  let hash = 0
  for (const c of String(value || '')) hash = (Math.imul(hash, 31) + c.charCodeAt(0)) >>> 0
  return clean.slice(0, 22) + '_' + hash.toString(36)
}

export function productPage(campaign) {
  const key = String(campaign || '')
  if (/import|hevy|strong_|csv/.test(key)) return '17c620c3-741d-4a4e-9cbb-67c365eec41c'
  if (/volume|muscle_|hypertrophy|blog_alternatives_to_r|alternatives-to-rp|deload|split/.test(key)) return 'c4fbbea9-d083-44a4-bb75-dbd7ddd5fda0'
  if (/rest_time|warm_up|exercise_|^ex_|plates|logger/.test(key)) return '0272684d-f87d-4283-941c-e7dea038e7cc'
  return '4ce8ed5d-6cee-49a1-aae4-23bd5f8951db'
}

export function buildAppStoreUrl(campaign) {
  const raw = String(campaign || 'surpass_coach')
  const params = new URLSearchParams({
    pt: APP_STORE_PROVIDER_TOKEN,
    ct: campaignToken(raw),
    mt: '8',
    ppid: productPage(raw),
  })
  return `${APP_STORE_BASE}?${params.toString()}`
}
