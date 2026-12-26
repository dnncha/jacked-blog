import { campaignToken, productPage } from '../campaign.mjs'
const APP_STORE_BASE = 'https://apps.apple.com/app/apple-store/id6757132605'
const APP_STORE_PROVIDER_TOKEN = '128406689'

const intents = [
  {
    key: 'workout_apps',
    pattern: /\b(apps?|tracker|tracking|workout log|logging|hevy|fitnotes|strong app|boostcamp|rp hypertrophy|import|alternative)\b/i,
    headline: 'Bring your workout history with you.',
    copy: 'Surpass imports compatible CSV history from Hevy, Strong, FitNotes, JEFIT, and Boostcamp on device, then keeps your previous set and next target in view.',
    label: 'Import and train with Surpass',
  },
  {
    key: 'nutrition',
    pattern: /\b(protein|creatine|supplement|nutrition|calorie|diet|caffeine|carbohydrate|meal|hydration|macro|macros)\b/i,
    headline: 'Track protein, macros, and training in one app.',
    copy: 'Surpass 6.0 includes a built-in Macros tab synced to your training day with free barcode scanning, AI meal photo and nutrition label logging, and daily protein targets beside your workouts.',
    label: 'Track training & macros in Surpass',
  },
  {
    key: 'recovery',
    pattern: /\b(recovery|sleep|fatigue|deload|soreness|stress|overtraining|rest day|injury|pain|hrv|readiness)\b/i,
    headline: 'Pair morning HRV readiness with your training load.',
    copy: 'Surpass 6.0 combines iPhone Camera Finger PPG and Polar H10 HRV readiness, Apple Health sleep and resting heart rate fusion, and ACWR workload telemetry so you know when to push or deload.',
    label: 'Track HRV & readiness in Surpass',
  },
  {
    key: 'exercise',
    pattern: /\b(exercise|bench|squat|deadlift|curl|press|row|pulldown|pull-up|lunge|fly|raise|extension|machine|free weight|barbell|dumbbell|cable)\b/i,
    headline: 'Keep exercise changes inside the workout.',
    copy: 'Log the set, compare your previous result, and swap to a close alternative without rebuilding the whole session.',
    label: 'Run your workout in Surpass',
  },
  {
    key: 'progression',
    pattern: /\b(progressive|progression|double progression|rir|rpe|reps in reserve|one rep max|1rm|strength|load|plateau|personal record|rep range)\b/i,
    headline: 'Turn this idea into the next set.',
    copy: 'Surpass keeps your previous result, target load, rep range, RIR, and rest timer together while you train.',
    label: 'Track your next set',
  },
  {
    key: 'programming',
    pattern: /\b(volume|weekly sets?|split|program|programming|routine|workout plan|frequency|hypertrophy|muscle growth|periodization)\b/i,
    headline: 'See the week, then run the workout.',
    copy: 'Surpass connects weekly hard-set targets with the exercises, rep ranges, and next-set guidance in today’s session.',
    label: 'Track weekly targets',
  },
]

function searchableText(post) {
  return [
    post?.slug,
    post?.title,
    post?.excerpt,
    post?.category,
    ...(Array.isArray(post?.keywords) ? post.keywords : [post?.keywords]),
  ].filter(Boolean).join(' ')
}

export function blogAcquisitionForPost(post) {
  const match = intents.find(intent => intent.pattern.test(searchableText(post)))
  const intent = match || {
    key: 'training',
    headline: 'Apply this in your next workout.',
    copy: 'Surpass keeps working sets, recent performance, next targets, rest timing, and weekly muscle totals in one iPhone workout log.',
    label: 'Get Surpass for iPhone',
  }

  return {
    ...intent,
    campaign: post?.slug ? campaignToken(`blog_${post.slug}`) : `blog_${intent.key}`,
  }
}

export function blogAppStoreUrl(post) {
  const url = new URL(APP_STORE_BASE)
  url.search = new URLSearchParams({
    pt: APP_STORE_PROVIDER_TOKEN,
    ct: blogAcquisitionForPost(post).campaign,
    mt: '8',
    ppid: productPage(post?.slug || blogAcquisitionForPost(post).campaign),
  }).toString()
  return url.toString()
}

export const blogCampaigns = [
  ...intents.map(intent => `blog_${intent.key}`),
  'blog_training',
]
