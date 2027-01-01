import Link from 'next/link'
import DesktopQrHandoff from '../components/DesktopQrHandoff'
import ChapterRail from './ChapterRail'
import RotationBuilder from './RotationBuilder'
import RestPauseLab from './RestPauseLab'
import StretchGuide from './StretchGuide'
import NutritionCompare from './NutritionCompare'
import s from './guide.module.css'

const PAGE_URL = 'https://jacked.coach/doggcrapp-training/'
const PAGE_TITLE = 'Doggcrapp (DC) Training: Complete Program & Split'
const PAGE_DESCRIPTION =
  'Complete guide to Dante Trudel’s Doggcrapp (DC) training program: 2-way & 3-way splits, rest-pause rules, Widowmakers, extreme stretching, and free CSV logbook.'

const APP_STORE_HERO =
  'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=dc_guide_hero&mt=8&ppid=4ce8ed5d-6cee-49a1-aae4-23bd5f8951db'
const APP_STORE_FINAL =
  'https://apps.apple.com/app/apple-store/id6757132605?pt=128406689&ct=dc_guide_final&mt=8&ppid=4ce8ed5d-6cee-49a1-aae4-23bd5f8951db'

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'doggcrapp training',
    'doggcrapp training program',
    'doggcrapp training split',
    'doggcrapp training spreadsheet',
    'doggcrapp training results',
    'doggcrapp rest pause',
    'dc training',
    'dc training program',
    'dc training split',
    'dc training 2 way split',
    'dc training 3 way split',
    'dante trudel',
    'widowmaker squat',
    'extreme stretching',
    'blast and cruise training',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'article',
    url: PAGE_URL,
    publishedTime: '2026-12-13',
    modifiedTime: '2026-12-14',
    images: [
      {
        url: '/doggcrapp-training/social.png',
        width: 1200,
        height: 630,
        alt: 'Doggcrapp (DC) Training complete program, splits, rest-pause rules, and free CSV logbook',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/doggcrapp-training/social.png'],
  },
}

const CHAPTERS = [
  { id: 'what-is-dc', num: '01', title: 'What DC Training is' },
  { id: 'prerequisites', num: '02', title: 'Who should run it' },
  { id: 'split-architecture', num: '03', title: '2-Way vs 3-Way splits' },
  { id: 'three-exercise-rotation', num: '04', title: '3-exercise rotation & logbook' },
  { id: 'rest-pause-widowmakers', num: '05', title: 'Rest-pause, calves & Widowmakers' },
  { id: 'exercise-selection', num: '06', title: 'Exercise selection compendium' },
  { id: 'extreme-stretching', num: '07', title: 'Extreme stretching manual' },
  { id: 'blast-and-cruise', num: '08', title: 'Blast & cruise periodization' },
  { id: 'nutrition-and-cardio', num: '09', title: 'Nutrition, carb cutoffs & cardio' },
  { id: 'sports-science-audit', num: '10', title: 'Modern sports science audit' },
  { id: 'mistakes-troubleshooting', num: '11', title: '10 mistakes that ruin DC' },
  { id: 'dc-training-results', num: '12', title: 'Doggcrapp training results' },
  { id: 'running-dc-logbook', num: '13', title: 'Running DC day to day' },
  { id: 'faq', num: '14', title: 'Frequently asked questions' },
  { id: 'references', num: '15', title: 'Peer-reviewed references' },
]

const FAQ_ITEMS = [
  {
    q: 'Why is it called Doggcrapp training?',
    a: 'Coach Dante Trudel posted the original method in the early 2000s under the throwaway forum handle "Doggcrapp" on Animal’s board and IntenseMuscle.com. The nickname stuck once the thread went viral, though Trudel and most experienced lifters simply call it DC Training.',
  },
  {
    q: 'How many days a week is Doggcrapp (DC) training?',
    a: 'The classic 2-way DC split runs three non-consecutive days per week (typically Monday, Wednesday, and Friday), alternating Workout A and Workout B. That hits every muscle group three times every 14 days (roughly once every 4.7 days). Advanced lifters on a 3-way split train four days per week (such as Mon, Tue, Thu, Fri).',
  },
  {
    q: 'Can you run a 3-way or 4-day DC training split?',
    a: 'Yes. Dante Trudel endorsed a 3-way split (A: Push + Arms, B: Back Width + Back Thickness, C: Calves + Hamstrings + Quads) rotated across four training days per week for very strong lifters whose 2-way sessions exceed 75 minutes or whose heavy back work limits lower-body recovery.',
  },
  {
    q: 'Is Doggcrapp training good for natural lifters?',
    a: 'Yes, provided you have at least 2 to 3 years of solid lifting technique and make three adjustments: keep Blasts to 6 to 8 weeks before Cruising, eat 1.6 to 2.2 g/kg of protein with a modest 250 to 450 kcal surplus, and favor stable machines or Smith setups on rest-pause sets.',
  },
  {
    q: 'Can you do Doggcrapp training on a cut?',
    a: 'A full DC Blast is designed for maintenance or a calorie surplus because repeated rest-pause failure and Widowmakers demand heavy recovery resources. During an aggressive fat-loss phase, keep the same 2-way split and exercise rotation, drop rest-pause mini-sets and Widowmakers, and run 1 to 2 heavy straight sets at 1 to 2 RIR.',
  },
  {
    q: 'How long should a DC Blast and Cruise last?',
    a: 'Run a Blast for 6 to 10 weeks (most drug-free lifters peak around weeks 6 to 8) and follow it with a 10 to 14 day Cruise. End the Blast early if three or more lifts stall in one week, joints ache past warm-ups, or sleep quality drops.',
  },
  {
    q: 'What is a Widowmaker set in DC training?',
    a: 'A Widowmaker is a single continuous 20-rep breathing quad set performed 3 to 5 minutes after your heavy straight set (4-8 or 6-10 reps) on squats, hack squats, or leg press. You pick a load you could normally lift for 12 to 14 smooth reps and take 2 to 4 deep breaths at the top between single reps until rep 20 locks out.',
  },
  {
    q: 'Is there a free Doggcrapp training spreadsheet or PDF?',
    a: 'Yes. Use the interactive split builder in Chapter 03 above to pick a 2-way or 3-way split, customize all three exercise slots per muscle group, and click "Download 8-week CSV spreadsheet" (opens directly in Google Sheets, Excel, or Numbers) or "Print / Save PDF" with no email signup.',
  },
]

const EXERCISE_TABLE = [
  {
    slot: 'Chest',
    type: 'Rest-Pause',
    reps: '11-15 RP',
    best: 'Incline Smith press, Hammer Strength decline/incline, flat DB press, weighted parallel dips',
    avoid: 'Flat barbell bench to failure without safeties; cable crossovers (poor overload ceiling)',
  },
  {
    slot: 'Shoulders',
    type: 'Rest-Pause',
    reps: '11-20 RP',
    best: 'Smith seated overhead press, Hammer Strength shoulder press, seated DB press, wide upright cable row',
    avoid: 'Behind-the-neck barbell press with tight shoulders; light lateral raises as a primary slot',
  },
  {
    slot: 'Triceps',
    type: 'Rest-Pause',
    reps: '15-20 RP',
    best: 'Reverse-grip Smith bench, close-grip Smith bench, weighted dip machine, decline EZ skullcrusher',
    avoid: 'Heavy free-bar skullcrushers to absolute failure (high elbow stress and face risk)',
  },
  {
    slot: 'Back Width',
    type: 'Rest-Pause',
    reps: '11-15 RP',
    best: 'Weighted pull-ups, rack chins, front neutral-grip pulldowns, Hammer Strength high row',
    avoid: 'Behind-the-neck pulldowns; kipping pull-ups that turn progression into momentum',
  },
  {
    slot: 'Back Thickness',
    type: 'Straight Set',
    reps: '6-9 or 8-12 SS',
    best: 'Floor deadlift (6-9 + 10-12 back-off), rack pull below knee, chest-supported T-bar row, barbell row',
    avoid: 'Rest-pausing heavy spinal rows or deadlifts (lumbar shear skyrockets under fatigue)',
  },
  {
    slot: 'Biceps',
    type: 'Rest-Pause',
    reps: '15-20 RP',
    best: 'Barbell drag curl, preacher machine curl, EZ-bar standing curl, cable straight-bar curl',
    avoid: 'Heavy cheated barbell swings where the lower back lifts the weight',
  },
  {
    slot: 'Forearms',
    type: 'Straight Set',
    reps: '12-20 SS',
    best: 'Pinwheel dumbbell curls, reverse-grip EZ curls, hammer rope curls',
    avoid: 'Heavy wrist curls with compromised wrist angles that trigger medial epicondylitis',
  },
  {
    slot: 'Calves',
    type: 'DC Tempo SS',
    reps: '10-12 (5s/15s)',
    best: 'Leg press calf raise, standing calf machine, donkey calf raise, hack squat calf raise',
    avoid: 'Bouncing 20 fast reps off the Achilles tendon without a bottom pause',
  },
  {
    slot: 'Hamstrings',
    type: 'RP or SS',
    reps: '15-25 RP / 8-12 SS',
    best: 'Seated leg curl (RP), lying leg curl (RP), Romanian deadlift (SS), high-feet sumo leg press (SS)',
    avoid: 'Rest-pausing RDLs or stiff-legged deadlifts (always run hip hinges as straight sets)',
  },
  {
    slot: 'Quads',
    type: 'Heavy + WM',
    reps: '6-10 + 20 WM',
    best: 'Back squat, hack squat, 45-degree leg press, pendulum squat, Smith squat',
    avoid: 'Rest-pausing barbell squats; substituting leg extensions for a loaded knee-flexion compound',
  },
]

const REFERENCES = [
  {
    citation: 'Prestes J, A Tibana R, de Araujo Sousa E, et al. (2019). Strength and Muscular Adaptations After 6 Weeks of Rest-Pause vs. Traditional Multiple-Sets Resistance Training in Trained Subjects. Journal of Strength and Conditioning Research.',
    pmid: '28617715',
    takeaway: 'In trained lifters matching total volume, rest-pause produced similar 1RM strength gains and greater thigh muscle thickness and local muscular endurance in shorter session times.',
  },
  {
    citation: 'Enes A, Alves RC, Schoenfeld BJ, et al. (2021). Rest-pause and drop-set training elicit similar strength and hypertrophy adaptations compared with traditional sets in resistance-trained males. European Journal of Sport Science.',
    pmid: '34260860',
    takeaway: 'Eight-week randomized trial in 28 trained men found broadly comparable hypertrophy across rest-pause, drop sets, and traditional straight sets when volume was equated.',
  },
  {
    citation: 'Robinson ZP, Pelland JC, Remmert JF, et al. (2024). Exploring the Dose-Response Relationship Between Estimated Resistance Training Proximity to Failure, Strength Gain, and Muscle Hypertrophy: A Series of Meta-Regressions. Sports Medicine.',
    pmid: '38970765',
    takeaway: 'Meta-regression showed hypertrophy improved as sets moved closer to failure (lower RIR), while strength gains were less sensitive to training to absolute failure.',
  },
  {
    citation: 'Pelland JC, Remmert JF, Robinson ZP, et al. (2026). The Resistance Training Dose Response: Meta-Regressions Exploring the Effects of Weekly Volume and Frequency on Muscle Hypertrophy and Strength Gains. Sports Medicine.',
    pmid: '41343037',
    takeaway: 'Across 67 studies, higher weekly set volume increased hypertrophy with clear diminishing returns, explaining why well-executed low-volume, high-effort protocols can still drive substantial growth while high-volume approaches remain viable for lagging muscles.',
  },
  {
    citation: 'Nunes JP, Schoenfeld BJ, Nakamura M, et al. (2020). Does stretch training induce muscle hypertrophy in humans? A review of the literature. Clinical Physiology and Functional Imaging.',
    pmid: '31984621',
    takeaway: 'Low-intensity passive stretching rarely grows human muscle on its own; meaningful stretch-mediated hypertrophy generally requires substantial tension or loaded long-length work.',
  },
  {
    citation: 'Nakamura M, Ikezu H, Sato S, et al. (2021). Effects of Adding Inter-Set Static Stretching to Flywheel Resistance Training on Flexibility, Muscular Strength, and Regional Hypertrophy in Young Men. International Journal of Environmental Research and Public Health.',
    pmid: '33916599',
    takeaway: 'Adding brief inter-set static stretches improved flexibility without impairing strength, though extra hypertrophy beyond resistance training alone was not clearly established.',
  },
  {
    citation: 'Kassiano W, Costa B, Kunevaliki G, et al. (2023). Greater Gastrocnemius Muscle Hypertrophy After Partial Range of Motion Training Performed at Long Muscle Lengths. Journal of Strength and Conditioning Research.',
    pmid: '37015016',
    takeaway: 'Emphasizing the deeply stretched bottom range produced significantly greater gastrocnemius hypertrophy than full or shortened ranges, aligning closely with DC Training’s paused-stretch calf protocol.',
  },
  {
    citation: 'Warneke K, Lohmann LH, Lima CD, et al. (2024). Effects of Chronic Static Stretching on Maximal Strength and Muscle Hypertrophy: A Systematic Review and Meta-Analysis with Meta-Regression. Sports Medicine.',
    pmid: '38637473',
    takeaway: 'Chronic high-volume stretching can elicit measurable hypertrophy and strength gains in humans, though typical effective doses far exceed 60 seconds per session.',
  },
  {
    citation: 'Morton RW, Murphy KT, McKellar SR, et al. (2018). A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. British Journal of Sports Medicine.',
    pmid: '28698222',
    takeaway: 'Protein-driven gains in fat-free mass plateaued around 1.6 g/kg/day (upper 95% confidence interval ~2.2 g/kg/day), showing most natural lifters do not need 2.0 g/lb to maximize hypertrophy.',
  },
]

export default function DoggcrappTrainingGuide() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      },
      {
        '@type': 'Article',
        '@id': `${PAGE_URL}#article`,
        mainEntityOfPage: { '@id': `${PAGE_URL}#webpage` },
        headline: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        datePublished: '2026-12-13',
        dateModified: '2026-12-14',
        isAccessibleForFree: true,
        wordCount: 5400,
        articleSection: 'Training Systems',
        about: [
          'Doggcrapp training',
          'DC training',
          'Doggcrapp training program',
          'Dante Trudel',
          'rest-pause training',
          'progressive overload',
          'hypertrophy training',
        ],
        mentions: [
          {
            '@type': 'WebApplication',
            name: 'Doggcrapp Logbook & Rest-Pause Calculator',
            url: 'https://jacked.coach/doggcrapp-logbook/',
            applicationCategory: 'HealthApplication',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          { '@type': 'Person', name: 'Dante Trudel' },
          { '@type': 'Thing', name: 'Rest-pause training' },
          { '@type': 'Thing', name: 'Widowmaker squat' },
          { '@type': 'Thing', name: 'Extreme stretching' },
        ],
        author: {
          '@type': 'Organization',
          name: 'Surpass',
          url: 'https://jacked.coach/about/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Surpass',
          logo: {
            '@type': 'ImageObject',
            url: 'https://jacked.coach/icon-512.png',
          },
        },
        image: 'https://jacked.coach/doggcrapp-training/social.png',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jacked.coach/' },
          { '@type': 'ListItem', position: 2, name: 'Training Library', item: 'https://jacked.coach/blog/' },
          { '@type': 'ListItem', position: 3, name: 'Doggcrapp Training Guide', item: PAGE_URL },
        ],
      },
    ],
  }

  return (
    <div className={s.shell}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className={s.heroBand}>
        <div className={s.heroInner}>
          <nav aria-label="Breadcrumb" className={s.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blog/">Training Library</Link>
            <span>/</span>
            <span aria-current="page">Doggcrapp (DC) Training</span>
          </nav>

          <p className={s.kicker}>Training Manual · Updated December 2026</p>

          <h1 className={s.heroTitle}>
            Doggcrapp (DC) Training:{' '}
            <span className={s.heroTitleAccent}>The Complete Guide</span>
          </h1>

          <p className={s.heroLead}>
            Dante Trudel’s high-intensity bodybuilding system laid out in full: exact 2-way and
            3-way split order, rest-pause execution, Widowmakers, extreme stretching,
            Blast-and-Cruise timing, interactive logbook tools, and how each rule holds up against
            peer-reviewed research.
          </p>

          <div className={s.heroMeta}>
            <span>15 chapters</span>
            <span>Free CSV / PDF logbook</span>
            <span>4 interactive tools</span>
            <span>9 PubMed citations</span>
            <span>
              By <Link href="/about/">Surpass</Link>
            </span>
          </div>

          <div className={s.heroActions}>
            <a href="#split-architecture" className={s.heroPrimary}>
              Build split &amp; download CSV
            </a>
            <Link href="/doggcrapp-logbook/" className={s.heroSecondary}>
              Open Rest-Pause Logbook
            </Link>
            <a
              href={APP_STORE_HERO}
              target="_blank"
              rel="noopener noreferrer"
              className={s.heroSecondary}
              data-app-store-placement="dc_guide_hero"
              data-app-store-campaign="dc_guide_hero"
            >
              Run DC in Surpass for iPhone
            </a>
          </div>

          <dl className={s.specGrid}>
            <div className={s.specCard}>
              <dt>Core Structure</dt>
              <dd>2-Way A/B · 3x/week</dd>
              <small>Mon / Wed / Fri rotating A1-B1-A2 then B2-A3-B3</small>
            </div>
            <div className={s.specCard}>
              <dt>Working Volume</dt>
              <dd>1 all-out set / slot</dd>
              <small>Rest-pause (3 mini-sets), straight set, or Heavy + 20-rep WM</small>
            </div>
            <div className={s.specCard}>
              <dt>Exercise Rotation</dt>
              <dd>3 lifts per body part</dd>
              <small>Each exact lift returns roughly every 14 days to beat the logbook</small>
            </div>
            <div className={s.specCard}>
              <dt>Periodization</dt>
              <dd>6-10 wk Blast / 2 wk Cruise</dd>
              <small>Push PRs until fatigue crests, then drop RP and stretches to reset</small>
            </div>
          </dl>
        </div>
      </header>

      <div className={s.bodyWrap}>
        <ChapterRail chapters={CHAPTERS} />

        <article id="dc-guide-article" className={s.article}>
          <details className={s.mobileToc}>
            <summary>Jump to a chapter (15 sections)</summary>
            <ol>
              {CHAPTERS.map((ch) => (
                <li key={ch.id}>
                  <a href={`#${ch.id}`}>{ch.title}</a>
                </li>
              ))}
            </ol>
          </details>

          <section id="what-is-dc" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 01</p>
            <h2>What Doggcrapp (DC) Training Actually Is</h2>
            <p>
              Doggcrapp Training, almost universally shortened to DC Training, is a low-volume,
              high-frequency, progression-obsessed bodybuilding system created by coach Dante
              Trudel in the early 2000s. The bizarre name started as a throwaway forum handle
              (&ldquo;Doggcrapp&rdquo;) when Trudel began answering training questions in a famous
              thread called <em>Cycles for Pennies</em>, later archived across IntenseMuscle.com.
              He hated the name once the system went viral, which is why most veteran lifters simply
              call it DC.
            </p>
            <p>
              At the time Trudel started posting, mainstream bodybuilding magazines prescribed
              once-a-week body-part splits: 16 to 20 sets of chest every Monday, chasing pumps with
              moderate weights and rarely tracking exact loads from month to month. Trudel looked at
              the biggest lifters in real gyms and noticed a simpler pattern. The men carrying the
              most muscle mass were almost always moving heavy weights for 8 to 15 controlled reps
              on basic compound lifts, eating consistently, and beating their logbook year after
              year.
            </p>
            <p>
              DC Training trims bodybuilding down to progressive overload at higher frequency while
              keeping joint and recovery fatigue manageable. The system rests on six rules:
            </p>
            <ul>
              <li>
                <strong>Strict progressive overload:</strong> Every working set is recorded in a
                logbook. When an exercise returns in your rotation roughly two weeks later, you add
                weight or add reps with identical technique.
              </li>
              <li>
                <strong>One all-out working set per muscle group:</strong> After thorough low-rep
                warm-ups, you pour everything into a single rest-pause set (three mini-sets to
                failure separated by 10 to 15 deep breaths), a heavy straight set, or a heavy quad
                set paired with a 20-rep Widowmaker.
              </li>
              <li>
                <strong>Higher training frequency:</strong> Instead of blasting each muscle once a
                week, the classic 2-way split hits every body part three times every 14 days (about
                every 4.7 days).
              </li>
              <li>
                <strong>Three-exercise rotation:</strong> You assign three distinct exercises to
                each muscle group and cycle through them (A1, A2, A3 and B1, B2, B3). You get high
                muscle frequency without grinding the exact same joint pattern every four days.
              </li>
              <li>
                <strong>Extreme stretching:</strong> Immediately after the working set, while blood
                flow is high, you hold the target muscle in a loaded, maximal stretch for 60 to 90
                seconds.
              </li>
              <li>
                <strong>Blast-and-Cruise periodization plus disciplined eating:</strong> You push
                hard for 6 to 10 weeks (the Blast), then take a planned 10 to 14 day deload (the
                Cruise) before systemic fatigue forces an injury.
              </li>
            </ul>
            <div className={s.callout}>
              <p className={s.calloutLabel}>How the pieces fit</p>
              <p>
                DC Training works as a coupled system where each rule offsets another. Pasting
                rest-pause sets onto a 16-set chest day breaks the recovery math inside three weeks.
                Low volume lets you train each muscle every 4 to 5 days, rotating three lifts keeps
                joints healthy while loads climb, and scheduled Cruises clear accumulated fatigue
                before something tears.
              </p>
            </div>

            <h3>How DC Differs From Heavy Duty, Blood &amp; Guts, and Top-Set/Back-Off</h3>
            <p>
              Lifters often lump Doggcrapp Training together with every other low-volume method. The
              differences matter when choosing a program:
            </p>
            <div className={s.tableWrap}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>System</th>
                    <th>Frequency / Muscle</th>
                    <th>Working Set Format</th>
                    <th>Signature Mechanism</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Doggcrapp (Dante Trudel)</strong></td>
                    <td className={s.monoCell}>Every 4.7 days</td>
                    <td>1 rest-pause set (3 mini-sets), straight set, or Heavy + 20-rep WM</td>
                    <td>3-exercise rotation, extreme stretching, planned 6-10 wk Blast / 2 wk Cruise</td>
                  </tr>
                  <tr>
                    <td><strong>Heavy Duty (Mike Mentzer)</strong></td>
                    <td className={s.monoCell}>Every 7 to 14+ days</td>
                    <td>1 set to failure + forced reps / negatives / pre-exhaust</td>
                    <td>Extreme consolidation with long multi-day layoffs between workouts</td>
                  </tr>
                  <tr>
                    <td><strong>Blood &amp; Guts (Dorian Yates)</strong></td>
                    <td className={s.monoCell}>Once every 7 days</td>
                    <td>1 all-out set across 3 to 4 exercises per muscle group</td>
                    <td>Classic 4-day body-part split with partner-assisted forced reps</td>
                  </tr>
                  <tr>
                    <td><strong>Top-Set / Back-Off (Jordan Peters)</strong></td>
                    <td className={s.monoCell}>Every 4 to 5 days</td>
                    <td>1 heavy straight set (5-9 reps) + 1 lighter back-off set (10-15 reps)</td>
                    <td>Direct descendant of DC that swaps rest-pause for straight-set progression</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="prerequisites" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 02</p>
            <h2>Who Should (and Should Not) Run DC Training</h2>
            <p>
              Dante Trudel was famously strict about prerequisites. He turned lifters away from DC
              on IntenseMuscle every week, usually because they had been training for less than two
              years or could not keep form steady when a set got ugly. That standard existed to keep
              inexperienced lifters from tearing a pec or straining a disc.
            </p>
            <p>
              When you only perform one working set for chest, that set has to be taken to genuine
              mechanical failure with clean bar path, full range of motion, and controlled
              negatives. A novice who stops three reps early because their chest burns leaves half
              the stimulus on the floor. Worse, a novice who tries to reach true failure by bouncing
              barbells off their sternum or folding their lumbar spine on rows gets hurt.
            </p>
            <div className={s.twoColCards}>
              <div className={s.paperCard}>
                <h3>Ready for DC Training</h3>
                <ul>
                  <li>At least 2 to 3 years of consistent lifting with repeatable technique.</li>
                  <li>
                    Able to push a set until the bar slows to a crawl and stops moving without
                    recruiting momentum or jerking joints.
                  </li>
                  <li>
                    Access to a Smith machine, power rack with safeties, or solid converging
                    machines so you can fail safely on rest-pause sets.
                  </li>
                  <li>
                    Willing to log every weight and rep total, eat at maintenance or a surplus, and
                    respect the Cruise when fatigue stacks up.
                  </li>
                </ul>
              </div>
              <div className={s.paperCard}>
                <h3>Wait Before Running DC</h3>
                <ul>
                  <li>
                    Beginners still adding 5 lb to straight sets every week on a standard{' '}
                    <Link href="/programs/">Upper/Lower or Full Body program</Link>.
                  </li>
                  <li>
                    Lifters currently managing active rotator-cuff, elbow, or lumbar disc injuries.
                  </li>
                  <li>
                    Anyone in an aggressive fat-loss deficit (DC Blasts demand recovery calories;
                    use straight sets with controlled volume while dieting hard).
                  </li>
                  <li>
                    Lifters who hate tracking numbers or constantly switch routines out of boredom.
                  </li>
                </ul>
              </div>
            </div>

            <h3>Natural Lifters vs. Enhanced Bodybuilders</h3>
            <p>
              DC Training started in competitive bodybuilding circles where many athletes used
              performance-enhancing drugs. Drug-free lifters have still run DC productively for
              twenty years by making three practical adjustments:
            </p>
            <ol>
              <li>
                <strong>Keep Blasts to 6 to 8 weeks initially:</strong> Enhanced athletes often
                stretch Blasts to 10 or 12 weeks. Most drug-free lifters see logbook velocity peak
                around weeks 6 to 8 before joint ache and sleep disruption creep in.
              </li>
              <li>
                <strong>Use evidence-based protein and moderate surpluses:</strong> You do not need
                2.0 g/lb of protein or a 1,000-calorie surplus to recover from three 55-minute
                sessions per week. A 250 to 450 kcal surplus and 1.6 to 2.2 g/kg of protein cover
                natural recovery cleanly.
              </li>
              <li>
                <strong>Pick joint-friendly exercises for rest-pause:</strong> High-skill free
                weights punish connective tissue under repeated failure. Machines, Smith presses,
                and supported rows let natural lifters push 100% effort safely.
              </li>
            </ol>
          </section>

          <section id="split-architecture" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 03</p>
            <h2>The Exact Split Architecture: 2-Way vs. 3-Way</h2>
            <p>
              Over 90% of lifters should run the <strong>Classic 2-Way Split</strong> trained three
              days per week (typically Monday, Wednesday, and Friday, or Tuesday, Thursday, and
              Saturday). You alternate Workout A and Workout B continuously:
            </p>
            <ul>
              <li>
                <strong>Week 1:</strong> Monday A1, Wednesday B1, Friday A2
              </li>
              <li>
                <strong>Week 2:</strong> Monday B2, Wednesday A3, Friday B3
              </li>
              <li>
                <strong>Week 3:</strong> Monday A1 (now trying to beat Week 1’s logbook), Wednesday
                B1, Friday A2
              </li>
            </ul>
            <p>
              The <strong>internal exercise order</strong> inside Workout A and Workout B protects
              performance on the heaviest lifts of the day:
            </p>
            <ul>
              <li>
                <strong>Workout A (Chest → Shoulders → Triceps → Back Width → Back Thickness):</strong>{' '}
                Pressing runs first while shoulder stabilizers are fresh. Vertical pulling (Back
                Width) precedes rows and deadlifts (Back Thickness) because heavy spinal loading and
                grip fatigue at the end of a deadlift set would ruin your weighted pull-ups or rack
                chins.
              </li>
              <li>
                <strong>Workout B (Biceps → Forearms → Calves → Hamstrings → Quads):</strong>{' '}
                Newcomers constantly ask why biceps come before squats. The answer takes one workout
                to learn: after a heavy quad straight set and a 20-rep breathing Widowmaker, your
                legs are shaking, your heart rate is pinned, and your systemic drive is empty. If
                you put arms last, you will phone them in. Placing hamstrings immediately before
                quads also warms up the knee joint, pumps blood into the posterior thigh, and ensures
                you train hamstrings at full effort rather than limping through leg curls after
                squats.
              </li>
            </ul>

            <h3>When to Move to the Advanced 3-Way Split</h3>
            <p>
              Only move to a 3-Way Split (A/B/C rotated across four days per week, such as Mon, Tue,
              Thu, Fri) when you are strong enough that a 2-Way session consistently drags past 75
              minutes of warm-ups and working sets, or when your heavy back thickness work leaves
              your lower back too fatigued to attack Workout B two days later. For almost everyone
              squatting under 400 lb or pressing under 275 lb, the 2-Way split builds muscle faster
              because the frequency is higher and recovery days are built into every 48-hour gap.
            </p>

            <RotationBuilder />
          </section>

          <section id="three-exercise-rotation" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 04</p>
            <h2>The 3-Exercise Rotation &amp; Beat-the-Logbook Law</h2>
            <p>
              If you tried to run flat barbell bench press to absolute rest-pause failure every
              four to five days, your shoulders and elbows would revolt within a month and your
              numbers would flatline. DC Training solves that problem with the{' '}
              <strong>3-Exercise Rotation</strong>.
            </p>
            <p>
              For every body part slot, you select three distinct, overloadable exercises and lock
              them into Rotation 1, Rotation 2, and Rotation 3. Your chest still gets trained every
              4.7 days, so muscle protein synthesis stays elevated across the week, yet any single
              movement only returns once every 14 days. Those two weeks give connective tissue time
              to recover from a specific groove while giving you enough accumulated strength across
              the other two lifts to come back stronger.
            </p>
            <p>
              Choose three exercises per slot that vary angle or resistance profile without
              sacrificing loadability. For chest, pairing an incline Smith press (upper clavicular
              bias, fixed bar path), a Hammer Strength decline press (lower sternal bias, converging
              arc), and a flat dumbbell press (free-weight horizontal press) covers the full
              pectoralis major while spreading stress across different shoulder angles.
            </p>

            <h3>The Exact Progression and Exercise-Swap Rules</h3>
            <p>
              Every time A1, B1, A2, B2, A3, or B3 comes back around on the calendar, open the prior
              entry and check two numbers: working weight and total reps (for rest-pause, the sum of
              all three mini-sets).
            </p>
            <ol className={s.stepSequence}>
              <li className={s.stepItem}>
                <span className={s.stepBadge}>01</span>
                <div>
                  <h4>Beat the logbook by weight or reps</h4>
                  <p>
                    If you hit 225 lb for 8 + 3 + 2 = 13 RP two weeks ago, today’s mission is 225 lb
                    for 14+ total reps (or 230 lb for at least 11-12+ controlled reps if you were
                    already near the ceiling). Clean form is mandatory; bouncing a rep off your chest
                    to log a fake PR ruins the feedback loop.
                  </p>
                </div>
              </li>
              <li className={s.stepItem}>
                <span className={s.stepBadge}>02</span>
                <div>
                  <h4>Hit the ceiling? Add weight next rotation</h4>
                  <p>
                    Once your total reps reach or exceed the top of the target window (for example,
                    15 total reps in an 11-15 RP slot), write the next weight jump directly into your
                    logbook for two weeks from now (typically +5 lb / +2.5 kg on upper compounds,
                    +5 to +10 lb / +2.5 to +5 kg on lower compounds and machines).
                  </p>
                </div>
              </li>
              <li className={s.stepItem}>
                <span className={s.stepBadge}>03</span>
                <div>
                  <h4>Miss once? Keep the lift and audit recovery</h4>
                  <p>
                    One flat session happens to everyone after bad sleep, travel, or missed meals.
                    Hold the same load and take one more run at beating the number two weeks later.
                  </p>
                </div>
              </li>
              <li className={s.stepItem}>
                <span className={s.stepBadge}>04</span>
                <div>
                  <h4>Miss twice in a row? Rotate the lift out</h4>
                  <p>
                    Dante’s plateau rule is blunt: <strong>beat the logbook or lose the lift</strong>.
                    If an exercise fails to progress across two consecutive rotations (roughly four
                    weeks), remove it from that slot and substitute a fresh movement. You restart
                    progression right away instead of grinding against a stalled groove.
                  </p>
                </div>
              </li>
            </ol>

            <h3>What a Real 8-Week DC Logbook Looks Like (Incline Smith Press, 11-15 RP)</h3>
            <p>
              Here is how a single chest slot progresses across one full 8-week Blast (four returns
              of Workout A1, roughly 14 days apart):
            </p>
            <div className={s.tableWrap}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Blast Week</th>
                    <th>Session</th>
                    <th>Load</th>
                    <th>Mini-Sets</th>
                    <th>Total</th>
                    <th>Logbook Decision</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={s.monoCell}>Week 1</td>
                    <td className={s.monoCell}>A1 #1</td>
                    <td className={s.monoCell}>225 lb</td>
                    <td className={s.monoCell}>8 + 3 + 2</td>
                    <td className={s.monoCell}>13 RP</td>
                    <td>Baseline set. Keep 225 lb next rotation and chase 14-15 reps.</td>
                  </tr>
                  <tr>
                    <td className={s.monoCell}>Week 3</td>
                    <td className={s.monoCell}>A1 #2</td>
                    <td className={s.monoCell}>225 lb</td>
                    <td className={s.monoCell}>9 + 4 + 2</td>
                    <td className={s.monoCell}>15 RP</td>
                    <td>Beat logbook (+2 reps) and hit the 15-rep ceiling. Jump to 230 lb next time.</td>
                  </tr>
                  <tr>
                    <td className={s.monoCell}>Week 5</td>
                    <td className={s.monoCell}>A1 #3</td>
                    <td className={s.monoCell}>230 lb</td>
                    <td className={s.monoCell}>7 + 3 + 2</td>
                    <td className={s.monoCell}>12 RP</td>
                    <td>Clean load progression (+5 lb inside 11-15 RP window). Hold 230 lb.</td>
                  </tr>
                  <tr>
                    <td className={s.monoCell}>Week 7</td>
                    <td className={s.monoCell}>A1 #4</td>
                    <td className={s.monoCell}>230 lb</td>
                    <td className={s.monoCell}>8 + 4 + 2</td>
                    <td className={s.monoCell}>14 RP</td>
                    <td>Beat logbook (+2 reps at 230 lb). Enter Cruise after Week 8; chase 15 RP in Blast 2.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="rest-pause-widowmakers" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 05</p>
            <h2>Rest-Pause Mechanics, Straight Sets, Calves &amp; the Widowmaker</h2>
            <p>
              Rest-pause only applies to stable upper-body lifts and leg curls. Back thickness,
              forearms, calves, and quads each use their own set structure to protect the spine and
              keep output high.
            </p>

            <h3>1. How to Warm Up Without Stealing From the Working Set</h3>
            <p>
              Because you only get one working set, your warm-up has two jobs: raise joint
              temperature and dial in neural coordination without creating local fatigue. Never do
              high-rep burning warm-up sets. Use a crisp low-rep ramp:
            </p>
            <ul>
              <li>Set 1: Empty bar or ~40% working load x 10-12 smooth reps</li>
              <li>Set 2: ~60% working load x 6 reps</li>
              <li>Set 3: ~75% working load x 3-4 reps</li>
              <li>Set 4: ~90% working load x 1-2 crisp reps (just to feel the heavy load)</li>
              <li>Rest 2 to 3 full minutes so phosphocreatine and focus are 100% topped off.</li>
            </ul>

            <h3>2. Executing a True DC Rest-Pause Set</h3>
            <p>
              A DC rest-pause set packs three near-maximal bouts into roughly 90 seconds, keeping
              high-threshold motor units recruited across the entire sequence:
            </p>
            <ol>
              <li>
                <strong>Mini-Set 1:</strong> Lift with an explosive (controlled) positive and a
                deliberate 2 to 3 second negative until you hit true concentric failure (typically 6
                to 10 reps on an 11-15 RP lift). Rack the weight safely.
              </li>
              <li>
                <strong>Rest 1:</strong> Stay seated or positioned at the machine and take{' '}
                <strong>10 to 15 deep diaphragmatic breaths</strong> (roughly 15 to 25 seconds). Do
                not check your phone or wander around the rack.
              </li>
              <li>
                <strong>Mini-Set 2:</strong> Unrack the exact same weight and drive to failure again
                (typically 3 to 5 reps). Rack the weight.
              </li>
              <li>
                <strong>Rest 2:</strong> Take another <strong>10 to 15 deep breaths</strong>.
              </li>
              <li>
                <strong>Mini-Set 3:</strong> Push to failure a final time (typically 1 to 3 reps).
                On safe machines or cables, you may finish the last rep with a controlled static
                hold at mid-range or peak contraction for 10 to 15 seconds until the weight slowly
                gives way.
              </li>
            </ol>
            <p>
              Log the set as individual parts plus the sum, such as <strong>225 lb: 8 + 4 + 2 = 14 RP</strong>.
              Always use the same breathing cadence across rotations; turning 12 breaths into 60
              seconds of pacing around the gym inflates your rep count and hides whether you actually
              got stronger.
            </p>

            <RestPauseLab />

            <h3>3. Why Back Thickness Uses Straight Sets</h3>
            <p>
              Heavy rows, rack pulls, and deadlifts load the lumbar spine isometrically. Taking a
              365 lb barbell row or a 455 lb rack pull to repeated rest-pause failure invites form
              collapse and disc irritation. Instead, Back Thickness runs as straight sets:
            </p>
            <ul>
              <li>
                <strong>Rows (T-bar, barbell, chest-supported, Hammer low row):</strong> One all-out
                straight set of 8 to 12 controlled reps to technical failure.
              </li>
              <li>
                <strong>Deadlifts and rack pulls:</strong> Dante’s classic structure uses two working
                sets: one heavy top set of <strong>6 to 9 reps</strong> (resetting cleanly or touch
                with zero bounce), followed by 3 to 4 minutes of rest and a lighter back-off set of{' '}
                <strong>10 to 12 reps</strong> to push volume without grinding max singles.
              </li>
            </ul>

            <h3>4. The DC Calf Protocol (Zero Bounce, 15-Second Stretch)</h3>
            <p>
              Most lifters train calves by bouncing heavy loads off their Achilles tendon, which
              behaves like a rubber band and steals mechanical tension from the gastrocnemius and
              soleus. DC Training eliminates elastic recoil completely:
            </p>
            <ul>
              <li>
                Perform <strong>1 straight set of 10 to 12 reps</strong> on a leg press, standing
                calf raise, or hack squat.
              </li>
              <li>
                Drive smoothly to full plantar flexion, lower over a strict <strong>5-second
                negative</strong>, sink into full dorsiflexion, and hold a dead-stop{' '}
                <strong>15-second stretch at the bottom of every single rep</strong>.
              </li>
              <li>
                Expect to drop your usual calf weight by 40% to 50% on day one. One 12-rep set takes
                more than three minutes and burns harder than five conventional sets. Because every
                rep already includes a 15-second loaded stretch, calves require no separate post-set
                extreme stretch.
              </li>
            </ul>

            <h3>5. Quads: Heavy Straight Set + The 20-Rep Widowmaker</h3>
            <p>
              Rest-pausing a heavy barbell squat is unsafe once trunk stabilizers fatigue. Quads use
              two separate working sets instead:
            </p>
            <ol>
              <li>
                <strong>Heavy Straight Set:</strong> After warm-ups, perform one heavy straight set
                of <strong>4 to 8 reps</strong> (free squats) or <strong>6 to 10 reps</strong> (hack
                squat, leg press, pendulum squat) to technical failure.
              </li>
              <li>
                <strong>Full Recovery (3 to 5 minutes):</strong> Strip weight down to a challenging
                load you could normally squat for roughly 12 to 14 continuous reps.
              </li>
              <li>
                <strong>The 20-Rep Widowmaker:</strong> Unrack the bar (or release the sled) and do
                not re-rack it until you have completed <strong>20 reps</strong>. Around rep 10 to
                12, your quads will beg you to stop. Stand tall at the top with the weight on your
                back (or legs locked gently on the sled), take 2 to 4 huge breaths, and grind out
                one rep at a time until rep 20 locks out. Once you survive 20 reps cleanly, add 5 to
                10 lb to the Widowmaker next time that exercise rotates back in.
              </li>
            </ol>
          </section>

          <section id="exercise-selection" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 06</p>
            <h2>Exercise Selection Compendium</h2>
            <p>
              Not every gym movement survives DC Training. A good DC exercise meets four criteria:
              it recruits a large amount of target muscle mass, it can be loaded smoothly in small
              increments for years, it fails safely without trapping you under a bar, and its setup
              lets you rack and unrack effortlessly between rest-pause mini-sets.
            </p>
            <p>
              That is why Smith machines, plate-loaded Hammer Strength presses, cable stacks, and
              racked safety-pin setups appear so heavily in Dante’s own exercise lists. Free weights
              are great when they fit the safety profile (weighted pull-ups, dips, barbell curls,
              squats, deadlifts, flat dumbbell presses with a quick knee kick-up), while fixed paths
              shine when you are pushing Mini-Set 3 with burning arms and zero stabilizers left.
            </p>

            <div className={s.tableWrap}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Slot</th>
                    <th>Format</th>
                    <th>Target</th>
                    <th>Dante-Tested Staples</th>
                    <th>Avoid / Caution</th>
                  </tr>
                </thead>
                <tbody>
                  {EXERCISE_TABLE.map((row) => (
                    <tr key={row.slot}>
                      <td><strong>{row.slot}</strong></td>
                      <td className={s.monoCell}>{row.type}</td>
                      <td className={s.monoCell}>{row.reps}</td>
                      <td>{row.best}</td>
                      <td>{row.avoid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={s.callout}>
              <p className={s.calloutLabel}>Practical Check for Dumbbell Rest-Pause</p>
              <p>
                If you pick flat or incline dumbbell presses for a chest slot, remember you must
                kick those dumbbells back up twice more after 15 breaths when your pecs and triceps
                are already smoked. If getting heavy dumbbells into position wastes more energy than
                pressing them, move that slot to a Smith machine or converging chest press.
              </p>
            </div>
          </section>

          <section id="extreme-stretching" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 07</p>
            <h2>Extreme Stretching: Loaded Static Stretches</h2>
            <p>
              Immediately after finishing your working set for a muscle group, while the muscle is
              engorged with blood and fatigued, DC Training prescribes one <strong>extreme stretch</strong>{' '}
              held for <strong>60 to 90 seconds</strong>.
            </p>
            <p>
              In the original IntenseMuscle posts, Dante described extreme stretching as a way to
              expand muscle fascia. Human physiology points to a different mechanism: connective
              tissue fascia does not permanently open up from a 60-second dumbbell fly hold, yet
              heavy static tension at long muscle lengths still builds end-range mobility and helps
              you control deeper positions on your primary lifts.
            </p>
            <p>
              Keep one strict safety boundary: <strong>stretch the muscle belly, never the joint
              capsule or tendon insertion</strong>. A deep, shaking burn across the middle of the
              pec, lat, or quad is productive. A sharp pinch in the front of the shoulder, elbow
              crease, or kneecap is a stop sign. Drop the weight or adjust angle immediately.
            </p>

            <StretchGuide />
          </section>

          <section id="blast-and-cruise" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 08</p>
            <h2>Blast and Cruise Periodization</h2>
            <p>
              You cannot beat your logbook to true rest-pause failure fifty-two weeks a year. Push
              hard long enough and connective tissue recovery falls behind muscular strength,
              systemic fatigue masks your fitness, and nagging elbow or shoulder aches appear. DC
              Training manages fatigue cyclically through alternating <strong>Blasts</strong> and{' '}
              <strong>Cruises</strong>.
            </p>

            <div className={s.twoColCards}>
              <div className={s.paperCard}>
                <h3>The Blast (6 to 10 Weeks)</h3>
                <ul>
                  <li>
                    Full DC protocol: rest-pause sets, Widowmakers, 15-second calf stretches, and
                    extreme stretches after every slot.
                  </li>
                  <li>
                    Mission: beat the logbook on every rotation and push bodyweight gradually upward
                    (if mass gain is the goal).
                  </li>
                  <li>
                    Most natural lifters get their cleanest run over 6 to 8 weeks before fatigue
                    catches up; well-recovered lifters can push to 10 weeks if numbers keep moving.
                  </li>
                </ul>
              </div>
              <div className={s.paperCard}>
                <h3>The Cruise (10 to 14 Days)</h3>
                <ul>
                  <li>
                    Stay on the same 3-day schedule so movement patterns stay grooved, keeping gym
                    time to 35 to 45 minutes.
                  </li>
                  <li>
                    Drop all rest-pause mini-sets, Widowmakers, and extreme stretches. Perform 1 to
                    2 smooth straight sets per exercise stopping 2 to 3 reps shy of failure (RIR 2-3).
                  </li>
                  <li>
                    Use the Cruise to test replacement exercises for any lifts that stalled twice
                    during the Blast so Day 1 of the next Blast starts locked in.
                  </li>
                </ul>
              </div>
            </div>

            <h3>Five Signs to Start the Cruise Early</h3>
            <p>
              Do not wait for a torn pec or tendonitis to declare a Cruise. End the Blast early if
              two or more of these markers show up in the same week:
            </p>
            <ul>
              <li>Three or more exercises stall or regress in the same week despite normal sleep and food.</li>
              <li>Persistent joint ache in elbows, shoulders, knees, or lower back that lingers past warm-ups.</li>
              <li>Waking up tired after full nights of sleep or experiencing an elevated morning resting heart rate.</li>
              <li>Zero mental drive to open the logbook before walking into the gym.</li>
              <li>Pumps feel flat and weights feel unusually heavy during warm-up sets.</li>
            </ul>
            <p>
              During a Cruise, keep protein high and eat at maintenance calories so muscle tissue
              stays fully supported while local inflammation clears. When you return to Blast 2,
              start with fresh replacements for stalled lifts and take one full rotation to ramp
              back into top-end PRs. For more on structured deload math, see our{' '}
              <Link href="/tools/deload-calculator/">Deload Calculator</Link>.
            </p>
          </section>

          <section id="nutrition-and-cardio" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 09</p>
            <h2>Nutrition, Carb Cutoffs &amp; Cardio: Classic DC vs. Modern Evidence</h2>
            <p>
              In Dante’s original writings, food was half the program. He argued that you can train
              like an animal, yet if you under-eat protein and total energy, your logbook will stall
              within a month. Classic DC nutrition had four famous rules:
            </p>
            <ul>
              <li>
                <strong>Very high protein:</strong> Classic DC recommended 1.5 to 2.0 grams of
                protein per pound of bodyweight (300 to 400 g/day for a 200 lb lifter), eaten across
                five to six meals.
              </li>
              <li>
                <strong>Evening carb cutoffs:</strong> Carbohydrates were clustered around morning
                and peri-workout meals, with later meals built around protein, healthy fats, and
                fibrous vegetables.
              </li>
              <li>
                <strong>High hydration:</strong> At least one gallon (~3.8 L) of water per day,
                often accompanied by green tea.
              </li>
              <li>
                <strong>Low-intensity cardio:</strong> Three to four sessions per week of 30 to 45
                minutes of steady walking or incline treadmill work, traditionally done fasted in
                the morning to keep waistlines tight, insulin sensitivity healthy, and appetite
                moving during high-calorie Blasts.
              </li>
            </ul>

            <h3>What Holds Up Under Current Sports Nutrition Research?</h3>
            <p>
              Looking at those four rules alongside human trial data makes DC easier to follow
              without guesswork:
            </p>
            <ul>
              <li>
                <strong>Protein:</strong> A 2018 meta-analysis of 49 randomized trials by{' '}
                <a href="https://pubmed.ncbi.nlm.nih.gov/28698222/" target="_blank" rel="noopener noreferrer">
                  Morton et al. (2018)
                </a>{' '}
                found that protein-driven gains in fat-free mass plateaued around{' '}
                <strong>1.6 g/kg/day</strong>, with an upper 95% confidence interval near{' '}
                <strong>2.2 g/kg/day</strong> (~0.73 to 1.0 g/lb). Eating 1.5 to 2.0 g/lb will not
                hurt healthy kidneys, yet for drug-free lifters it mainly crowds out carbohydrates
                that fuel hard rest-pause sets and 20-rep Widowmakers. Hitting 1.8 to 2.2 g/kg (0.8
                to 1.0 g/lb) daily covers hypertrophy needs while leaving room for carbs around
                training.
              </li>
              <li>
                <strong>Carb cutoffs:</strong> There is no metabolic cliff at 6:00 PM where
                carbohydrates automatically turn into body fat. Carb cutoffs worked in practice
                because they prevented late-night snacking and kept daily calories steady. If you
                train in the evening, eat carbohydrates after your session so glycogen refills
                before your next workout.
              </li>
              <li>
                <strong>Low-intensity cardio:</strong> Walking 30 to 40 minutes three or four times
                a week improves recovery between rest-pause mini-sets, keeps resting heart rate down,
                and burns steady energy during a Blast without interfering with lower-body strength.
              </li>
            </ul>

            <NutritionCompare />
          </section>

          <section id="sports-science-audit" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 10</p>
            <h2>What Modern Sports Science Says About Doggcrapp Training</h2>
            <p>
              Twenty years after Dante Trudel posted DC on bodybuilding forums, exercise scientists
              have tested most of its training variables directly. The data support the core
              structure while updating several of its original mechanistic claims.
            </p>

            <h3>1. Rest-Pause Sets vs. Traditional Straight Sets</h3>
            <p>
              In a six-week randomized trial in resistance-trained subjects,{' '}
              <a href="https://pubmed.ncbi.nlm.nih.gov/28617715/" target="_blank" rel="noopener noreferrer">
                Prestes et al. (2019)
              </a>{' '}
              compared volume-matched rest-pause training against traditional straight sets (3x6 at
              80% 1RM). Both groups made similar 1RM strength gains, while the rest-pause group
              achieved greater thigh muscle thickness and superior muscular endurance in far less
              gym time. A follow-up eight-week trial by{' '}
              <a href="https://pubmed.ncbi.nlm.nih.gov/34260860/" target="_blank" rel="noopener noreferrer">
                Enes et al. (2021)
              </a>{' '}
              in 28 trained men found broadly similar hypertrophy across rest-pause, drop sets, and
              traditional sets when total volume was matched. Takeaway: rest-pause is a highly
              time-efficient way to pile up hard, motor-unit-recruiting repetitions without needing
              two-hour workouts. For a deeper comparison with Myo-reps, read our{' '}
              <Link href="/blog/myo-reps-rest-pause-training-efficiency/">
                Myo-reps and rest-pause guide
              </Link>
              .
            </p>

            <h3>2. Proximity to Failure (RIR 0)</h3>
            <p>
              A 2024 dose-response meta-regression by{' '}
              <a href="https://pubmed.ncbi.nlm.nih.gov/38970765/" target="_blank" rel="noopener noreferrer">
                Robinson et al. (2024)
              </a>{' '}
              examined how Reps in Reserve (RIR) influence hypertrophy and strength. Muscle growth
              increased steadily as sets approached momentary failure (0 RIR), whereas strength gains
              showed a flatter relationship with failure. That aligns with pushing isolation and
              machine rest-pause sets to concentric failure while keeping high-skill spinal lifts
              like deadlifts and heavy squats as controlled straight sets.
            </p>

            <h3>3. Low Volume, Diminishing Returns, and Frequency</h3>
            <p>
              Critics often claim DC Training has &ldquo;too little volume.&rdquo; A 2026
              meta-regression of 67 studies by{' '}
              <a href="https://pubmed.ncbi.nlm.nih.gov/41343037/" target="_blank" rel="noopener noreferrer">
                Pelland et al. (2026)
              </a>{' '}
              adds nuance to both sides. Weekly volume shows a positive dose-response relationship
              with hypertrophy, yet the curve bends sharply with diminishing returns: the earliest
              hard sets per week produce the largest share of muscle growth. Moreover, a single DC
              rest-pause set taken to failure across three mini-sets delivers roughly two to three
              straight sets worth of high-tension, near-failure reps. Across 1.5 sessions per week
              (plus indirect pressing and pulling overlap), each muscle accumulates a solid weekly
              dose of stimulating reps. Where Pelland et al. matter practically: if an advanced
              natural lifter has one lagging muscle (such as side delts or biceps) after two full
              Blasts, adding one targeted straight set on that muscle is reasonable once recovery is
              proven.
            </p>

            <h3>4. Extreme Stretching &amp; Lengthened-Position Tension</h3>
            <p>
              The science on stretching splits cleanly into two findings. First, brief passive
              stretching between or after sets has mixed, modest evidence for directly adding
              hypertrophy on top of hard lifting (
              <a href="https://pubmed.ncbi.nlm.nih.gov/31984621/" target="_blank" rel="noopener noreferrer">
                Nunes et al., 2020
              </a>
              ;{' '}
              <a href="https://pubmed.ncbi.nlm.nih.gov/33916599/" target="_blank" rel="noopener noreferrer">
                Nakamura et al., 2021
              </a>
              ), and{' '}
              <a href="https://pubmed.ncbi.nlm.nih.gov/38637473/" target="_blank" rel="noopener noreferrer">
                Warneke et al. (2024)
              </a>{' '}
              showed that standalone static stretching requires very high weekly durations to rival
              resistance training. Second, <strong>loaded tension at long muscle lengths</strong>{' '}
              during active lifting shows strong hypertrophy benefits in several muscles, notably
              the calves (
              <a href="https://pubmed.ncbi.nlm.nih.gov/37015016/" target="_blank" rel="noopener noreferrer">
                Kassiano et al., 2023
              </a>
              ). Even if extreme stretching does not &ldquo;expand fascia,&rdquo; keeping it in the
              program (especially the 15-second bottom-pause calf protocol and full-range loaded
              stretches) carries minimal fatigue cost when joints stay safe. Read our full review on{' '}
              <Link href="/blog/inter-set-stretching-muscle-growth-science/">
                inter-set stretching science
              </Link>
              .
            </p>

            <div className={s.calloutDark}>
              <p className={s.calloutLabel}>Summary of the evidence</p>
              <p>
                Doggcrapp Training works because it enforces three evidence-backed habits that many
                programs leave optional: <strong>verified progressive overload</strong> (via the
                logbook), <strong>genuine proximity to failure</strong> (via rest-pause and
                Widowmakers), and <strong>multi-times-per-week muscle frequency</strong> without
                junk volume. Its tradeoff is zero margin for sloppy form or skipped deloads.
              </p>
            </div>
          </section>

          <section id="mistakes-troubleshooting" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 11</p>
            <h2>10 Mistakes That Ruin Doggcrapp Training</h2>
            <p>
              Almost every lifter who says &ldquo;I tried DC and burned out&rdquo; or &ldquo;I
              didn’t grow on DC&rdquo; broke one of the rules below. Audit your logbook against this
              list before changing the split:
            </p>
            <ol>
              <li>
                <strong>Adding &ldquo;just a couple extra exercises&rdquo; (volume creep):</strong>{' '}
                Tacking on 3 sets of cable flyes, 4 sets of lateral raises, and extra curls turns a
                focused 50-minute session into more fatigue than a 3x/week rotation can clear. Run
                the system as written for one full Blast before modifying anything.
              </li>
              <li>
                <strong>Faking logbook progress with worse technique:</strong> Turning a controlled
                2-second negative into a chest bounce or quarter-squatting your Widowmaker lets you
                write a bigger number while delivering less tension to the target muscle.
              </li>
              <li>
                <strong>Resting 45 to 60 seconds between rest-pause mini-sets:</strong> Ten to
                fifteen deep breaths is roughly 15 to 25 seconds. Resting a full minute turns a
                rest-pause set into three broken straight sets and breaks logbook comparability.
              </li>
              <li>
                <strong>Rest-pausing squats, deadlifts, or heavy barbell rows:</strong> Keep heavy
                spinal-loading lifts strictly as straight sets (or heavy set plus 20-rep Widowmaker
                for quads) so lumbar fatigue stays manageable across the Blast.
              </li>
              <li>
                <strong>Choosing bad exercises for rest-pause:</strong> Free-weight barbell bench
                without a reliable spotter or awkward heavy dumbbell kick-ups create hesitation right
                when you need to commit to Mini-Set 3. Favor Smith presses, plate-loaded machines,
                and safety-pin setups.
              </li>
              <li>
                <strong>Refusing to rotate out a stalled lift:</strong> Ego keeps lifters hammering a
                stalled incline press for six straight weeks. Miss twice in a row and swap it out
                immediately.
              </li>
              <li>
                <strong>Skipping the Cruise because you feel &ldquo;fine&rdquo;:</strong> Tendons
                and ligaments lag behind muscles in blood supply and adaptation speed. Taking 10 to
                14 days to Cruise after 6 to 10 weeks keeps you lifting heavy for years instead of
                rehabbing a tear.
              </li>
              <li>
                <strong>Turning warm-ups into working sets:</strong> Doing 3x12 at 70% before your
                top set pre-fatigues your target muscle and caps your rest-pause total. Keep warm-ups
                crisp and low-rep.
              </li>
              <li>
                <strong>Running a Blast in a steep calorie deficit:</strong> You can maintain muscle
                with low volume during a cut, yet chasing aggressive rest-pause PRs while eating
                1,800 calories usually ends in flat sessions and cranky joints.
              </li>
              <li>
                <strong>Bouncing calf reps:</strong> If your 12-rep calf set finishes in 25 seconds,
                you trained your Achilles tendon. Respect the 5-second negative and 15-second bottom
                hold.
              </li>
            </ol>
          </section>

          <section id="dc-training-results" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 12</p>
            <h2>Doggcrapp Training Results: What to Expect Across 1, 2, and 3 Blasts</h2>
            <p>
              Most lifters searching for Doggcrapp training results want to know two things: how
              fast logbook strength moves, and how much visible muscle mass an intermediate or
              advanced lifter can add across a full year of Blasts and Cruises.
            </p>
            <div className={s.tableWrap}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Timeline</th>
                    <th>Logbook Performance</th>
                    <th>Physique &amp; Recovery Reality</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={s.monoCell}>Blast 1 (Weeks 1-8)</td>
                    <td>+5 to +15 lb on upper compounds, +10 to +25 lb on leg press / hack squat, +2 to +4 RP reps on isolation slots</td>
                    <td>Early weeks feel deceptive because volume is low; by week 5 neural efficiency jumps and soreness sharpens. Expect 2 to 4 lb of scale gain in a lean surplus.</td>
                  </tr>
                  <tr>
                    <td className={s.monoCell}>Blast 2 (Months 3-5)</td>
                    <td>Slower per-rotation jumps (+1 to +2 reps or +5 lb every 4 weeks), first 1 to 2 stalled lifts rotated out cleanly</td>
                    <td>Visible thickness in upper back, chest, and quads if bodyweight is climbing slowly (~0.5 lb/week). Joint tolerance to extreme stretches improves markedly.</td>
                  </tr>
                  <tr>
                    <td className={s.monoCell}>Blasts 3-4 (6-12 Months)</td>
                    <td>+20 to +45 lb on major pressing/rowing movements and +40 to +80 lb on quad compounds across the year for intermediate lifters</td>
                    <td>Drug-free lifters who stay consistent with food, Cruises, and strict negatives typically gain 6 to 12 lb of lean tissue over a full year while spending under 3.5 hours/week lifting.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Lifters who see disappointing DC training results almost always share one of three
              patterns: they started the program as a beginner who could not reach true failure
              safely, they ate at maintenance or a deficit during a Blast, or they let form loosen
              so logbook numbers went up while target-muscle tension went down.
            </p>
          </section>

          <section id="running-dc-logbook" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 13</p>
            <h2>Running DC Training Day to Day: Your Logbook Workflow</h2>
            <p>
              Most workout apps break down on Doggcrapp Training because they assume you repeat the
              exact same Monday chest workout every seven days with 3x10 straight sets. In DC, you
              need to see the exact numbers from <strong>fourteen days ago</strong> on A1, add
              three rest-pause mini-sets into one clean total, flag when you cross the rep ceiling
              (15, 20, or 30 RP), and track whether a lift has missed twice so it gets rotated out.
            </p>
            <p>
              You can run that workflow in a battered paper notebook, our free browser{' '}
              <Link href="/doggcrapp-logbook/">Doggcrapp Logbook &amp; Rest-Pause Calculator</Link>,
              or directly on your phone. On iPhone, Surpass lets you log unlimited workouts free
              with no account wall, and Surpass Pro includes dedicated Doggcrapp progression
              alongside nine other deterministic models (including Double Progression, RIR-Based,
              5/3/1, GZCLP, and Adaptive). Every time A1, B1, A2, B2, A3, or B3 comes back around,
              your prior rest-pause numbers and next target sit right in front of you before you
              touch the bar.
            </p>

            <h3>Quick Pre-Session Checklist (Print or Save)</h3>
            <ul>
              <li>Check which rotation is up today (A1, B1, A2, B2, A3, or B3).</li>
              <li>Read your exact prior weight and rep total from ~14 days ago before warming up.</li>
              <li>Decide your exact win condition before unracking: +1 rep at the same weight, or the next load jump if you hit the ceiling last time.</li>
              <li>Ramp warm-ups with low reps, rest 2 to 3 minutes, commit fully to the sole working set, and move straight into the 60-90 second extreme stretch.</li>
              <li>Log all three mini-sets plus the sum immediately while seated, then note any joint feedback before moving to the next slot.</li>
            </ul>
          </section>

          <section id="faq" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 14</p>
            <h2>Doggcrapp (DC) Training FAQ</h2>
            <p>
              Direct answers to the most common questions about running Dante Trudel’s DC Training
              program, splits, spreadsheets, and recovery.
            </p>
            <div className={s.faqList}>
              {FAQ_ITEMS.map((item) => (
                <div key={item.q} className={s.faqItem}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="references" className={s.chapter}>
            <p className={s.chapterNum}>Chapter 15</p>
            <h2>Peer-Reviewed References &amp; Further Reading</h2>
            <p>
              Every scientific claim in this guide is anchored to primary peer-reviewed literature
              indexed in PubMed. Where traditional DC lore differs from human outcome trials, both
              views are stated plainly.
            </p>
            <ol className={s.refList}>
              {REFERENCES.map((ref) => (
                <li key={ref.pmid} className={s.refItem}>
                  <p className={s.refCitation}>
                    <strong>{ref.citation}</strong>{' '}
                    <a
                      href={`https://pubmed.ncbi.nlm.nih.gov/${ref.pmid}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      PubMed PMID {ref.pmid}
                    </a>
                  </p>
                  <p className={s.refTakeaway}>{ref.takeaway}</p>
                </li>
              ))}
            </ol>

            <h3>Related Surpass Guides &amp; Free Tools</h3>
            <ul>
              <li>
                <Link href="/doggcrapp-logbook/">Doggcrapp Logbook &amp; Rest-Pause Calculator</Link>
                : fast gym-floor rep counter with shareable totals.
              </li>
              <li>
                <Link href="/blog/myo-reps-rest-pause-training-efficiency/">
                  Myo-Reps and Rest-Pause Training: Efficient Tools, Not Magic
                </Link>
              </li>
              <li>
                <Link href="/blog/inter-set-stretching-muscle-growth-science/">
                  Inter-Set Stretching and Muscle Growth: What Research Shows
                </Link>
              </li>
              <li>
                <Link href="/blog/training-to-failure-proximity/">
                  Training to Failure and Proximity to Failure (RIR)
                </Link>
              </li>
              <li>
                <Link href="/tools/deload-calculator/">Free Deload Calculator</Link> and{' '}
                <Link href="/tools/smart-warm-up-calculator/">Smart Warm-Up Calculator</Link>
              </li>
            </ul>
          </section>
        </article>
      </div>

      <section className={s.finalBand}>
        <div className={s.finalInner}>
          <div>
            <h2>Beat your logbook every rotation.</h2>
            <p>
              Log your workouts free on iPhone with zero account wall. Upgrade to Surpass Pro for
              built-in Doggcrapp progression, 9 other deterministic progression models, and live
              next-set targets.
            </p>
          </div>
          <div className={s.finalActions}>
            <a
              href={APP_STORE_FINAL}
              target="_blank"
              rel="noopener noreferrer"
              className={s.finalBtnDark}
              data-global-cta="dc_guide_final"
              data-app-store-placement="dc_guide_final"
              data-app-store-campaign="dc_guide_final"
            >
              Get Surpass for iPhone
            </a>
            <Link href="/doggcrapp-logbook/" className={s.finalBtnLight}>
              Open DC Logbook
            </Link>
            <DesktopQrHandoff
              url={APP_STORE_FINAL}
              title="Scan on iPhone"
              caption="Run Doggcrapp progression free in Surpass"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
