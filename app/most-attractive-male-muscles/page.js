import Link from 'next/link'
import { buildAppStoreUrl } from '../campaign.mjs'
import DesktopQrHandoff from '../components/DesktopQrHandoff'
import ChapterRail from './ChapterRail'
import MuscleHeatmapLab from './MuscleHeatmapLab'
import MetaForestPlot from './MetaForestPlot'
import EyeTrackingChart from './EyeTrackingChart'
import MaleVsFemaleGapChart from './MaleVsFemaleGapChart'
import InvertedUCurveChart from './InvertedUCurveChart'
import ProportionCalculator from './ProportionCalculator'
import CitationBox from './CitationBox'
import {
  CHAPTERS,
  computeRandomEffectsMeta,
  DURKEE_MUSCLES,
  FAQ_ITEMS,
  RANKED_MUSCLES,
  REFERENCES,
  STUDY_METADATA,
  TRAINING_ALLOCATION,
} from './studyData.mjs'
import s from './study.module.css'

const PAGE_URL = STUDY_METADATA.url
const PAGE_TITLE = STUDY_METADATA.title
const PAGE_DESCRIPTION = STUDY_METADATA.description
const OG_IMAGE = '/og-most-attractive-male-muscles.png'

const APP_STORE_HERO = buildAppStoreUrl('attractiveness_study_hero')
const APP_STORE_FINAL = buildAppStoreUrl('attractiveness_study_final')

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'most attractive male muscles',
    'what muscles do women find most attractive',
    'most attractive body parts on men',
    'male V-taper science',
    'waist to chest ratio men',
    'shoulder to waist ratio attractive',
    'ideal male body fat percentage attractiveness',
    'male muscularity meta-analysis',
    'eye tracking male attractiveness',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'article',
    url: PAGE_URL,
    publishedTime: STUDY_METADATA.publishedDate,
    modifiedTime: STUDY_METADATA.modifiedDate,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Most Attractive Male Muscles: Meta-Analysis of What Women Prefer on Surpass',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
}

export default function MostAttractiveMaleMusclesPage() {
  const meta = computeRandomEffectsMeta()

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
        '@type': 'ScholarlyArticle',
        '@id': `${PAGE_URL}#article`,
        mainEntityOfPage: { '@id': `${PAGE_URL}#webpage` },
        headline: PAGE_TITLE,
        alternativeHeadline: 'What Muscle Groups Do Women Find Most Sexually Attractive on Men? 19-Study Meta-Analysis',
        description: PAGE_DESCRIPTION,
        datePublished: STUDY_METADATA.publishedDate,
        dateModified: STUDY_METADATA.modifiedDate,
        isAccessibleForFree: true,
        inLanguage: 'en-US',
        articleSection: 'Research Synthesis',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '#direct-answer-summary'],
        },
        about: [
          'Most attractive male muscles',
          'Male bodily attractiveness',
          'Human mate selection',
          'Skeletal muscle hypertrophy',
          'Waist-to-chest ratio',
          'Shoulder-to-waist ratio',
          'Eye-tracking visual attention',
        ],
        citation: REFERENCES.map((ref) => ref.citation),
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
        image: `https://jacked.coach${OG_IMAGE}`,
      },
      {
        '@type': 'ItemList',
        '@id': `${PAGE_URL}#muscle-ranking`,
        name: '14 Male Muscle Groups Ranked by Female Sexual Attractiveness (Meta-Analysis)',
        itemListOrder: 'https://schema.org/ItemListOrderDescending',
        numberOfItems: RANKED_MUSCLES.length,
        itemListElement: RANKED_MUSCLES.map((muscle, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: muscle.name,
          description: `Composite score ${muscle.compositeScore}/100. Women's Durkee et al. (2019) rating: ${muscle.womenMean.toFixed(2)}/7 (#${muscle.womenRank}).`,
          url: `https://jacked.coach${muscle.muscleGuideHref}`,
        })),
      },
      {
        '@type': 'Dataset',
        '@id': `${PAGE_URL}#dataset`,
        name: 'Cross-Paradigm Meta-Analysis of Female Preferences for Male Muscle Groups and Proportions',
        description:
          'Synthesized dataset spanning 19 peer-reviewed studies across isolated 14-muscle ratings (Durkee et al., 2019), DerSimonian-Laird random-effects upper-torso attractiveness correlations (k = 5, N = 528, pooled r = 0.755), infrared eye-tracking fixation distributions (Garza et al., 2017), 3D body sculpting (Crossley et al., 2012), and real-world mating outcomes (Lidborg et al., 2022, N = 177,044).',
        url: PAGE_URL,
        sameAs: 'https://jacked.coach/most-attractive-male-muscles-data.json',
        keywords: [
          'most attractive male muscles',
          'male bodily attractiveness',
          'waist-to-chest ratio',
          'shoulder-to-waist ratio',
          'eye tracking',
        ],
        creator: {
          '@type': 'Organization',
          name: 'Surpass',
          url: 'https://jacked.coach/about/',
        },
        license: 'https://creativecommons.org/licenses/by/4.0/',
        distribution: [
          {
            '@type': 'DataDownload',
            encodingFormat: 'text/csv',
            contentUrl: 'https://jacked.coach/most-attractive-male-muscles-data.csv',
          },
          {
            '@type': 'DataDownload',
            encodingFormat: 'application/json',
            contentUrl: 'https://jacked.coach/most-attractive-male-muscles-data.json',
          },
        ],
      },
      {
        '@type': 'WebApplication',
        '@id': `${PAGE_URL}#proportion-calculator`,
        name: 'Male V-Taper, Waist-to-Chest & Shoulder-to-Waist Ratio Calculator',
        url: `${PAGE_URL}#proportion-lab`,
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Any',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jacked.coach/' },
          { '@type': 'ListItem', position: 2, name: 'Research Lab', item: 'https://jacked.coach/research/' },
          { '@type': 'ListItem', position: 3, name: 'Most Attractive Male Muscles', item: PAGE_URL },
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
            <Link href="/research/">Research Lab</Link>
            <span>/</span>
            <span aria-current="page">Most Attractive Male Muscles</span>
          </nav>

          <div className={s.heroTopGrid}>
            <div className={s.heroCopy}>
              <p className={s.kicker}>Surpass Research Synthesis · Meta-Analysis · December 2026</p>

              <h1 className={s.heroTitle}>
                What Muscle Groups Do Women Find{' '}
                <span className={s.heroTitleAccent}>Most Sexually Attractive</span> on Men?
              </h1>

              <p className={s.heroLead}>
                A quantitative meta-analysis and cross-paradigm review of 19 peer-reviewed studies
                spanning isolated 14-muscle ratings, 3D body sculpting, infrared eye-tracking, and
                real-world mating outcomes across more than 180,000 participants.
              </p>

              <div className={s.heroMeta}>
                <span>19 peer-reviewed studies</span>
                <span>N &gt; 180,000 pooled participants</span>
                <span>14 muscle groups ranked</span>
                <span>6 interactive figures</span>
                <span>
                  By <Link href="/about/">Surpass</Link>
                </span>
              </div>

              <div className={s.heroActions}>
                <a href="#muscle-heatmap" className={s.heroPrimary}>
                  Explore the 14-muscle map
                </a>
                <a href="#proportion-lab" className={s.heroSecondary}>
                  Benchmark your V-taper
                </a>
                <a
                  href={APP_STORE_HERO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.heroSecondary}
                  data-app-store-placement="attractiveness_study_hero"
                  data-app-store-campaign="attractiveness_study_hero"
                >
                  Track aesthetic volume in Surpass
                </a>
              </div>
              <div style={{ marginTop: 16 }}>
                <DesktopQrHandoff
                  url={APP_STORE_HERO}
                  title="Scan to track on iPhone"
                  caption="Run aesthetic volume targets free in Surpass"
                />
              </div>
            </div>

            <figure className={s.heroVisual}>
              <img
                src="/images/attractiveness-study/hero-vtaper-anatomy.webp"
                alt="Sculptural obsidian male torso anatomical study with gold V-taper geometry lines tracing shoulder width to a narrow waist"
                width={1600}
                height={900}
                loading="eager"
                fetchPriority="high"
                className={s.heroImg}
              />
              <figcaption className={s.heroVisualCap}>
                <strong>Plate 01 · V-Taper Geometry</strong>
                <span>WCR 0.72-0.77 · SWR ~1.57</span>
              </figcaption>
            </figure>
          </div>

          <div className={s.kpiStrip}>
            <div className={s.kpiCard}>
              <p className={s.kpiLabel}>Pooled Torso Effect</p>
              <p className={s.kpiVal}>r = {meta.pooledR.toFixed(3)}</p>
              <p className={s.kpiSub}>
                95% CI [{meta.pooledLow.toFixed(2)}, {meta.pooledHigh.toFixed(2)}], explaining{' '}
                {meta.pooledR2Pct}% of rated bodily attractiveness (k = {meta.k}).
              </p>
            </div>
            <div className={s.kpiCard}>
              <p className={s.kpiLabel}>Top 3 Isolated Ratings</p>
              <p className={s.kpiVal}>Obliques · Glutes · Abs</p>
              <p className={s.kpiSub}>
                Durkee et al. (2019), n = 503 women. Upper traps ranked dead last (3.04 / 7.00).
              </p>
            </div>
            <div className={s.kpiCard}>
              <p className={s.kpiLabel}>First Body Eye Fixations</p>
              <p className={s.kpiVal}>95.3%</p>
              <p className={s.kpiSub}>
                Land on chest (57.8%) and midriff (37.6%) combined. Thighs and lower legs drew 3.1%.
              </p>
            </div>
            <div className={s.kpiCard}>
              <p className={s.kpiLabel}>Sweet-Spot Body Fat</p>
              <p className={s.kpiVal}>12-16%</p>
              <p className={s.kpiSub}>
                Peak attractiveness at 15.89% fat (Brierley 2016) and BMI 23.2-24.8 (Xia 2025).
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className={s.bodyLayout}>
        <ChapterRail chapters={CHAPTERS} />

        <article id="attractiveness-study-article" className={s.article}>
          <details className={s.mobileToc}>
            <summary>Jump to study section (13 chapters)</summary>
            <ol>
              {CHAPTERS.map((ch) => (
                <li key={ch.id}>
                  <a href={`#${ch.id}`}>{ch.title}</a>
                </li>
              ))}
            </ol>
          </details>

          <section id="executive-findings" className={s.section}>
            <p className={s.sectionNum}>Section 01</p>
            <h2 className={s.sectionTitle}>What Muscles Do Women Find Most Attractive on Men? (Ranked)</h2>

            <div id="direct-answer-summary" className={s.callout}>
              <p className={s.calloutTitle}>Quick Answer from 19 Peer-Reviewed Studies (N &gt; 180,000)</p>
              <p style={{ marginBottom: 12 }}>
                Across isolated muscle ratings, 3D torso regressions, and eye-tracking labs, the
                most attractive male muscles to women are the <strong>obliques, abs, broad
                shoulders (lateral delts), lean upper chest, glutes, biceps, and upper back
                (lats)</strong>, anchored by a waist-to-chest ratio of <strong>0.72 to 0.77</strong>{' '}
                and <strong>12% to 16% body fat</strong>. Upper traps rank dead last (3.04 / 7.00).
              </p>
              <ol className={s.quickRankList}>
                <li>
                  <strong>Obliques &amp; Waist Taper</strong> (Composite 86.3 · #1 in Durkee et al., 2019 at 4.88/7)
                </li>
                <li>
                  <strong>Abdominals</strong> (Composite 84.4 · #1 total eye-tracking fixation count in Garza et al., 2017)
                </li>
                <li>
                  <strong>Shoulders &amp; Lateral Delts</strong> (Composite 83.9 · drives 79.6% SHR attractiveness variance in Mautz et al., 2013)
                </li>
                <li>
                  <strong>Upper Chest (Pectorals)</strong> (Composite 78.8 · #1 first eye fixation at 40.1% and 56% WCR variance in Maisey et al., 1999)
                </li>
                <li>
                  <strong>Glutes</strong> (Composite 76.6 · #2 isolated female rating at 4.87/7, beating abs, biceps, and chest)
                </li>
                <li>
                  <strong>Biceps &amp; Arms</strong> (Composite 75.8 · #4 isolated female rating at 4.67/7 with tightest agreement, SD = 1.17)
                </li>
                <li>
                  <strong>Upper Back &amp; Lats</strong> (Composite 70.8 · essential width anchor for the V-taper from front and rear views)
                </li>
              </ol>
            </div>
            <p className={s.prose}>
              Ask lifters which muscle groups women care about most and you hear two cliches: giant
              biceps and a thick bench-press chest. Ask evolutionary psychologists, eye-tracking
              labs, and 3D body-scan studies, and a sharper, more surprising architecture appears.
              Female attraction to the male body is governed by{' '}
              <strong>geometry first and isolated muscle volume second</strong>. Specifically, four
              independent experimental paradigms (direct muscle surveys, anthropometric regressions,
              infrared eye-tracking, and interactive 3D sculpting) converge on a remarkably coherent
              blueprint.
            </p>
            <p className={s.prose}>
              Across our random-effects meta-analysis of {meta.k} controlled bodily-attractiveness
              studies (N = {meta.totalN}), upper-torso proportions and strength cues yield a pooled
              correlation of <strong>r = {meta.pooledR.toFixed(3)}</strong> (95% CI [
              {meta.pooledLow.toFixed(3)}, {meta.pooledHigh.toFixed(3)}]), accounting for{' '}
              <strong>{meta.pooledR2Pct}%</strong> of the variance in female ratings of male bodies.
              In real-world behavioral datasets spanning 96 studies and 177,044 men (Lidborg, Cross
              &amp; Boothroyd, 2022), body masculinity (strength and muscularity) is the{' '}
              <strong>only sexually dimorphic male trait</strong> that significantly predicts both
              mating success (r = 0.133) and reproductive output (r = 0.143), beating height, facial
              masculinity, and circulating testosterone.
            </p>

            <div className={s.summaryGrid}>
              <div className={s.summaryCard}>
                <span className={s.summaryBadge}>Finding 01 · Frame Dominance</span>
                <h3>The V-taper drives 56% to 79.6% of controlled variance</h3>
                <p>
                  Broad shoulders and upper lats tapering to a narrow waist (WCR 0.72-0.77, SWR ~1.57)
                  eclipse height and overall body weight whenever female raters evaluate whole male
                  bodies (Maisey 1999; Mautz 2013; Price 2013; Sell 2017).
                </p>
              </div>
              <div className={s.summaryCard}>
                <span className={s.summaryBadge}>Finding 02 · Isolated Ranking</span>
                <h3>Obliques, glutes, abs, biceps, and shoulders top direct ratings</h3>
                <p>
                  In Durkee et al. (2019, n = 503 women), obliques (4.88/7) and glutes (4.87/7) beat
                  abs (4.79), biceps (4.67), shoulders (4.66), and pectorals (4.20). Glutes were the
                  sole lower-body muscle above the 50% importance line.
                </p>
              </div>
              <div className={s.summaryCard}>
                <span className={s.summaryBadge}>Finding 03 · Gaze Reality</span>
                <h3>Eyes lock onto chest and midriff within 300 ms</h3>
                <p>
                  Infrared eye-tracking (Garza et al., 2017) found 95.3% of initial body-only
                  fixations hit the chest (57.8%) and midriff (37.6%). Lower legs received 1 first
                  fixation out of 898 trials (0.1%).
                </p>
              </div>
              <div className={s.summaryCard}>
                <span className={s.summaryBadge}>Finding 04 · Male Calibration Error</span>
                <h3>Men overshoot female muscle ideals on all 14 muscle groups</h3>
                <p>
                  Men overestimate female preference by 28-30 lb of muscle (Pope 2000), +7.1 cm of
                  chest girth (Crossley 2012), and rate every single muscle larger than women do,
                  especially abs (d = -0.65), pecs (d = -0.63), and traps (d = -0.63).
                </p>
              </div>
            </div>
          </section>

          <section id="muscle-heatmap" className={s.section}>
            <p className={s.sectionNum}>Section 02</p>
            <h2 className={s.sectionTitle}>14-Muscle Attractiveness Ranking &amp; Interactive Heatmap</h2>
            <p className={s.prose}>
              Single-method rankings mislead lifters because each experimental method measures a
              different slice of perception. Isolated muscle drawings (Durkee et al., 2019) capture
              explicit female preferences for individual parts but strip away 3D torso geometry.
              Whole-body regressions (Maisey 1999; Mautz 2013; Sell 2017) capture silhouette power
              but bundle deltoids, lats, and pectorals into one upper-torso ratio. Eye-tracking
              (Garza 2017; Dixson 2014) captures involuntary attention without asking what women
              think they value.
            </p>
            <p className={s.prose}>
              Below, switch between our transparent composite ranking (45% Durkee 2019 female rating,
              35% whole-body silhouette leverage, 20% eye-tracking salience) and each raw primary
              signal on its own. Click any muscle on the anterior or posterior figure, or in the
              ranked list, to inspect its full empirical dossier.
            </p>

            <MuscleHeatmapLab />

            <h3 className={s.subTitle}>Complete 14-Muscle Primary Dataset (Durkee et al., 2019 + Synthesis)</h3>
            <p className={s.prose}>
              Every numerical score in columns 2 through 6 comes verbatim from Table 1 and Table 2 of
              Durkee et al. (2019, PMID 31167552, n = 503 women, n = 942 men, n = 76 trainers). The
              rightmost column shows our derived cross-paradigm composite score (0-100).
            </p>

            <div className={s.tableWrap}>
              <table className={s.dataTable}>
                <thead>
                  <tr>
                    <th>Muscle Group</th>
                    <th>Women (1-7)</th>
                    <th>Men (1-7)</th>
                    <th>Sex Gap (d)</th>
                    <th>Trainer Diff.</th>
                    <th>Women SPA r</th>
                    <th>Composite</th>
                  </tr>
                </thead>
                <tbody>
                  {RANKED_MUSCLES.map((m) => (
                    <tr key={m.id}>
                      <td>
                        <Link href={m.muscleGuideHref}>
                          <strong>{m.name}</strong>
                        </Link>
                      </td>
                      <td>
                        {m.womenMean.toFixed(2)} (#{m.womenRank})
                      </td>
                      <td>
                        {m.menMean.toFixed(2)} (#{m.menRank})
                      </td>
                      <td>{m.cohenD.toFixed(2)}</td>
                      <td>
                        {m.trainerDifficulty.toFixed(2)} (#{m.trainerRank})
                      </td>
                      <td>+{m.womenSpaR.toFixed(3)}</td>
                      <td>
                        <strong>{m.compositeScore.toFixed(1)}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="meta-analysis" className={s.section}>
            <p className={s.sectionNum}>Section 03</p>
            <h2 className={s.sectionTitle}>How Much Does Muscularity Matter? Random-Effects Meta-Analysis</h2>
            <p className={s.prose}>
              To quantify how strongly upper-body muscularity and torso taper predict male bodily
              attractiveness without cherry-picking a single headline number, we pooled the five
              independent controlled studies reporting variance explained, standardized regression
              slopes, or odds ratios linking upper-torso geometry/strength directly to female
              attractiveness judgments: Maisey et al. (1999), Price et al. (2013), Mautz et al.
              (2013), Garza et al. (2017), and Sell et al. (2017).
            </p>
            <p className={s.prose}>
              Converting every effect to Pearson r, applying Fisher&apos;s z transformation, and
              fitting a DerSimonian-Laird random-effects model yields a pooled correlation of{' '}
              <strong>r = {meta.pooledR.toFixed(3)}</strong> (95% CI [{meta.pooledLow.toFixed(3)},{' '}
              {meta.pooledHigh.toFixed(3)}], fixed-effect r = {meta.fixedR.toFixed(3)}), equivalent
              to <strong>{meta.pooledR2Pct}%</strong> of variance in controlled body ratings.
              Between-study heterogeneity is high (Q({meta.df}) = {meta.qStat}, tau2 = {meta.tau2},
              I2 = {meta.i2Pct}%), and that heterogeneity is informative rather than noise: studies
              that experimentally isolate rotating 3D V-taper geometry (Mautz 2013, r = 0.892) or
              standardized shirtless strength cohorts (Sell 2017, r = 0.837) capture cleaner signal
              than unedited 3D scans of ordinary campus men (Price 2013, r = 0.536).
            </p>

            <MetaForestPlot />

            <div className={s.callout}>
              <p className={s.calloutTitle}>Why Lab r = 0.755 Shrinks to Real-World r = 0.133</p>
              <p>
                Controlled photo labs remove clothing, facial expression, voice, humor, social
                status, and personality. When those variables return in real-world mating data across
                96 studies and 177,044 men (Lidborg et al., 2022), muscularity&apos;s correlation
                with mating success settles at r = 0.133 (r = 0.142 for actual mating behaviors) and
                reproductive output at r = 0.143. That ecological dilution is expected, yet notice
                the punchline: even after real-world dilution, strength and muscularity still
                outperform height (r = 0.057 mating; r = 0.006 reproduction), facial masculinity (r =
                0.080), and circulating testosterone (r = 0.093).
              </p>
            </div>
          </section>

          <section id="five-paradoxes" className={s.section}>
            <p className={s.sectionNum}>Section 04</p>
            <h2 className={s.sectionTitle}>Do Women Prefer Abs, Shoulders, Chest, Arms, or Glutes? (5 Paradoxes)</h2>
            <p className={s.prose}>
              Reading any one paper in isolation creates apparent contradictions. Put all 19 studies
              side by side and five deep structural patterns emerge that completely change how a
              man should train for aesthetics.
            </p>

            <div className={s.paradoxStack}>
              <div className={s.paradoxCard}>
                <div className={s.paradoxHead}>
                  <span className={s.paradoxNum}>Paradox 01</span>
                  <h3>Why Pecs Ranked #10 Isolated, Yet the Chest Captured 40.1% of First Glances</h3>
                </div>
                <p>
                  In Durkee et al. (2019), women ranked isolated pectoralis size 10th out of 14
                  muscles (4.20/7) and disagreed sharply with men (5.01/7, d = -0.63). Yet in Garza
                  et al. (2017), the chest absorbed 40.1% of all first eye fixations and led every
                  body region in return glances. In Maisey et al. (1999), waist-to-chest ratio alone
                  explained 56% of male bodily attractiveness.
                </p>
                <p>
                  The resolution is architectural. When women evaluate a whole torso, they read the
                  upper chest together with broad deltoids and wide lats as a single horizontal span
                  contrasted against a tight waist. When men isolate &ldquo;chest&rdquo; in the gym,
                  they chase thick lower-pec sag from endless flat and decline benching, pushing
                  chest circumference +7.1 cm past what women actually sculpt in 3D (Crossley et al.,
                  2012). Upper clavicular chest shelf plus shoulder width wins; oversized lower-pec
                  bulk triggers the exact &ldquo;brawny&rdquo; penalty.
                </p>
              </div>

              <div className={s.paradoxCard}>
                <div className={s.paradoxHead}>
                  <span className={s.paradoxNum}>Paradox 02</span>
                  <h3>The Glute Blind Spot: #2 for Women, Treated as an Afterthought by Men</h3>
                </div>
                <p>
                  Across all 14 muscles in Durkee et al. (2019), glutes finished second for women
                  (4.87/7), edging out abs (4.79), biceps (4.67), and shoulders (4.66). Even more
                  telling: glutes were the only lower-body muscle to cross the 50% &ldquo;affects
                  attractiveness&rdquo; threshold, had one of the smallest sex gaps (d = -0.15), and
                  showed near-zero correlation with female self-perceived attractiveness (r = 0.098,
                  p = 0.228), meaning attraction to developed glutes is broadly shared across women
                  rather than niche.
                </p>
                <p>
                  Meanwhile, men routinely skip posterior-chain work or assume leg day means
                  oversized quads (which ranked 9th at 4.20/7 and widen hip/thigh girth against the
                  V-taper). Deep hip hinges, Romanian deadlifts, and full-depth squats build crisp
                  glute shape that reads clearly in fitted trousers without bloating waist or thigh
                  width.
                </p>
              </div>

              <div className={s.paradoxCard}>
                <div className={s.paradoxHead}>
                  <span className={s.paradoxNum}>Paradox 03</span>
                  <h3>The Upper-Trap Penalty: The Only Muscle Women Actively Scored Below Neutral</h3>
                </div>
                <p>
                  Thirteen of fourteen muscle groups in Durkee et al. (2019) clustered near or above
                  the 4.00 neutral midpoint. One muscle fell off a cliff: the trapezius scored{' '}
                  <strong>3.04 / 7.00</strong> among women, with one of the widest male-female gaps
                  in the dataset (d = -0.63).
                </p>
                <p>
                  Look at silhouette geometry and the reason is obvious. Massive upper traps fill the
                  angle between the neck and the acromion, converting a crisp 90-degree
                  coat-hanger shoulder line into a sloped bottle neck. That optical illusion shrinks
                  perceived biacromial breadth, blunts the V-taper, and reads as aggressive
                  hyper-dominance (the Brawny archetype) rather than athletic proportion.
                </p>
              </div>

              <div className={s.paradoxCard}>
                <div className={s.paradoxHead}>
                  <span className={s.paradoxNum}>Paradox 04</span>
                  <h3>Leanness Is the Multiplier, Not Raw Scale Weight</h3>
                </div>
                <p>
                  In Crossley et al. (2012), the average real young man had a BMI of 24.54. When
                  women sculpted their ideal 3D male body from scratch, they chose a BMI of{' '}
                  <strong>24.46</strong>. Almost identical body weight, radically different tissue
                  distribution: +6.4 cm on the chest, -5.6 cm off the waist, -8.0 cm off the hips
                  (WCR dropping from 0.88 to 0.77).
                </p>
                <p>
                  Xia et al. (2025) reinforced this across China, Lithuania, and the UK using DXA
                  body scans: body fat percentage acted as the primary gatekeeper (optimal BMI
                  23.2-24.8), and broad shoulders could not rescue a soft midsection. Adding 10 lb of
                  lean upper-body mass while carrying 24% body fat barely moves attractiveness;
                  dropping from 22% to 14% body fat simultaneously narrows the waist, exposes
                  obliques (#1) and abs (#3), sharpens jawline definition, and drops WCR into the
                  0.74-0.77 sweet spot.
                </p>
              </div>

              <div className={s.paradoxCard}>
                <div className={s.paradoxHead}>
                  <span className={s.paradoxNum}>Paradox 05</span>
                  <h3>Why Trainer Difficulty Predicts Female Preference (The Honest Signal Effect)</h3>
                </div>
                <p>
                  Durkee et al. (2019) asked 76 certified trainers to rank how difficult each muscle
                  group is to develop and display visibly. Trainers ranked obliques #1 (5.33/7) and
                  abdominals #2 (5.32/7) because both require sustained low body fat plus training
                  consistency. Women independently ranked obliques #1 and abs #3.
                </p>
                <p>
                  By contrast, trainers ranked biceps easiest of all 14 muscles (#14, 3.61/7), yet
                  women still ranked biceps #4 (4.67/7) with the tightest rating agreement (SD =
                  1.17) in the entire study. Why the exception? Biceps sit right in the center of the
                  human upper-body strength heuristic (Lassek &amp; Gaulin, 2009; Sell et al., 2017)
                  and remain visible in short sleeves whenever the torso is covered.
                </p>
              </div>
            </div>
          </section>

          <section id="eye-tracking" className={s.section}>
            <p className={s.sectionNum}>Section 05</p>
            <h2 className={s.sectionTitle}>Where Do Women Look First on a Man&apos;s Body? (Eye-Tracking Data)</h2>
            <p className={s.prose}>
              Questionnaire studies suffer from social desirability bias: respondents sometimes report
              what sounds tasteful rather than what captures their attention in real time. Infrared
              eye-tracking bypasses that filter by measuring millisecond-level first fixations, total
              fixation counts, and visual regressions (return glances).
            </p>
            <p className={s.prose}>
              Garza, Heredia &amp; Cieslicka (2017, PMID 28147709) tracked 90 women across 898
              initial fixations while manipulating waist-to-chest ratio (0.70, 0.80, 0.90) and body
              hair. The spatial concentration was extreme: <strong>chest (360 first fixations,
              40.1%)</strong> and <strong>midriff (234 first fixations, 26.1%)</strong> dominated
              initial body scanning, accounting for <strong>95.3%</strong> of all non-head first
              fixations. Over the full viewing window, women placed more total fixations on the
              midriff than on any other region (beating the head at t = 5.28 and chest at t = 3.85,
              both p &lt; 0.001), while returning repeatedly to the chest (visual regressions beating
              midriff at t = 6.00 and thighs at t = 5.25).
            </p>

            <figure className={s.plateDark}>
              <img
                src="/images/attractiveness-study/eyetracking-gaze-plate.webp"
                alt="Editorial thermal eye-tracking map showing female visual fixation blooms concentrated across the male upper chest and midriff with cool unlit lower legs"
                width={1600}
                height={900}
                loading="lazy"
                className={s.plateImg}
              />
              <figcaption className={s.plateCaptionDark}>
                <strong>Plate 02 · Infrared Gaze Concentration (Garza et al., 2017):</strong>{' '}
                Initial female body fixations cluster overwhelmingly on the chest (57.8% of body-only
                first glances) and midriff/obliques (37.6%), linked by rapid saccade sweeps that
                measure upper-torso-to-waist taper while thighs and lower legs stay cool.
                <div className={s.plateBadges}>
                  <span className={s.plateBadge}>Chest: 40.1% first fixations</span>
                  <span className={s.plateBadge}>Midriff: #1 total fixation count</span>
                  <span className={s.plateBadge}>Thighs + Legs: 2.1% combined</span>
                </div>
              </figcaption>
            </figure>

            <EyeTrackingChart />

            <p className={s.prose}>
              Crucially, back-view eye-tracking tells the exact same story from behind. Dixson et
              al. (2014) tracked women viewing rear-posed male somatotypes (mesomorphic, ectomorphic,
              endomorphic). Within the first 1,000 milliseconds, gaze patterns diverged by build: on
              muscular mesomorphs, eyes swept cleanly across the upper-back-to-waist taper; on
              endomorphs carrying midsection fat, fixations stalled disproportionately on the lower
              back and waist. Both front and back visual systems appear tuned to compute one rapid
              geometric ratio: <strong>upper torso width divided by midsection girth</strong>.
            </p>
          </section>

          <section id="male-misperception" className={s.section}>
            <p className={s.sectionNum}>Section 06</p>
            <h2 className={s.sectionTitle}>What Men Think Women Want vs. What Women Actually Choose</h2>
            <p className={s.prose}>
              One of the most replicated findings in body-image science is that men systematically
              misread what women want. In Pope et al. (2000, PMID 10910794), college-aged men across
              the United States, France, and Austria estimated that women preferred a male physique
              roughly <strong>30 lb (14 kg) more muscular</strong> than the men&apos;s own bodies,
              and chose a personal ideal ~28 lb (13 kg) larger. Women in the companion assessment
              chose ordinary lean physiques far below those projections.
            </p>
            <p className={s.prose}>
              Nineteen years later, Durkee et al. (2019) mapped that exact bias muscle by muscle
              across 1,445 adults. Men rated larger muscle mass higher than women did on{' '}
              <strong>all 14 muscle groups without a single exception</strong> (p &lt; 0.01 on all
              14, mean Cohen d = -0.34). Interactive 3D sculpting (Crossley et al., 2012) confirmed
              the exact centimeter error: men sculpted a 111.3 cm chest at BMI 25.86, while women
              stopped at a 104.2 cm chest at BMI 24.46.
            </p>

            <MaleVsFemaleGapChart />

            <p className={s.prose}>
              Why does this gap persist across decades and continents? Evolutionary psychologists
              point to <strong>intrasexual competition</strong>. Extreme muscle size (massive traps,
              thick pectorals, heavy mass-monster arms) reliably intimidates and impresses other men:
              in Frederick &amp; Haselton (2007), the hyper-muscular &ldquo;Brawny&rdquo; silhouette
              scored an overwhelming <strong>8.01 / 9.00</strong> on physical dominance. Men
              unconsciously mistake what earns respect in the weight room for what maximizes romantic
              appeal.
            </p>
          </section>

          <section id="muscularity-curve" className={s.section}>
            <p className={s.sectionNum}>Section 07</p>
            <h2 className={s.sectionTitle}>Ideal Male Body Fat Percentage &amp; Muscularity Sweet Spot</h2>
            <p className={s.prose}>
              Does attractiveness rise forever with extra muscle mass, or does it turn downward?
              Two landmark papers look superficially opposed until you compare their stimulus ranges:
            </p>
            <p className={s.prose}>
              In <strong>Frederick &amp; Haselton (2007, PMID 17578932)</strong>, 141 women rated six
              silhouettes spanning chubby to bodybuilder-extreme (&ldquo;Brawny&rdquo;). Sexual
              desirability climbed sharply from Chubby (2.95) to Typical (4.28) to Slender (5.42) to
              Toned (6.87) and peaked at <strong>Built (6.97)</strong>, then dropped to{' '}
              <strong>6.37</strong> at Brawny. Look at the companion trait curves below to see the
              mechanism: moving from Toned to Brawny increased perceived dominance (+2.31 points),
              but simultaneously tanked perceived romantic commitment (-1.14 points, down to 4.02)
              and spiked perceived volatility (+1.67 points, up to 6.04).
            </p>

            <figure className={s.platePaper}>
              <img
                src="/images/attractiveness-study/physique-spectrum-triptych.webp"
                alt="Three-panel editorial ink illustration comparing an average straight-torso male build, a highlighted golden-triangle lean Built V-taper build, and a hyper-muscular Brawny build with sloping traps"
                width={1600}
                height={900}
                loading="lazy"
                className={s.plateImg}
              />
              <div className={s.triptychLabels}>
                <div className={s.triptychLabelItem}>
                  <span className={s.triptychLabelTitle}>Straight-Torso Average</span>
                  <span className={s.triptychLabelMeta}>Desirability 4.28 / 9 · WCR ~0.88</span>
                </div>
                <div className={s.triptychLabelItem}>
                  <span className={s.triptychLabelPeak}>Lean Athletic V-Taper (Peak)</span>
                  <span className={s.triptychLabelMeta}>Desirability 6.97 / 9 · 12-16% Fat</span>
                </div>
                <div className={s.triptychLabelItem}>
                  <span className={s.triptychLabelTitle}>Hyper-Muscular Brawny</span>
                  <span className={s.triptychLabelMeta}>Desirability 6.37 / 9 · Traps 3.04 / 7</span>
                </div>
              </div>
              <figcaption className={s.plateCaptionPaper}>
                <strong>Plate 03 · The Inverted-U Inflection:</strong> Female ratings climb sharply
                from straight-torso builds to lean athletic V-taper frames, then dip when heavy
                lower-pec bulk and oversized sloping traps erode shoulder-line crispness and spike
                perceived volatility (Frederick &amp; Haselton, 2007; Durkee et al., 2019).
              </figcaption>
            </figure>

            <InvertedUCurveChart />

            <p className={s.prose}>
              Now compare <strong>Sell, Lukaszewski &amp; Townsley (2017, PMID 29237852)</strong>,
              who photographed 192 real college men (including lifters, not IFBB pros) and measured
              their actual upper-body strength on gym machines. Within that realistic natural range,
              there was <strong>zero inverted-U downturn</strong>: the strongest-looking natural men
              received the highest attractiveness scores linearly (r &gt; 0.80, explaining over 70%
              of variance). Put both papers together and the practical ceiling is crystal clear:
              almost no natural lifter accidentally crosses into the &ldquo;too big&rdquo; Brawny
              penalty. The true optimum is the lean, athletic <strong>Built</strong> build: strong
              upper frame, flat midsection, roughly 12-16% body fat.
            </p>

            <div className={s.callout}>
              <p className={s.calloutTitle}>Body Fat &amp; Health Alignment (Brierley et al., 2016; Xia et al., 2025)</p>
              <p>
                Unlike female body ideals, where observers in Brierley et al. (2016, PMID 27257677)
                pushed preferred female fat below healthy clinical norms (16.31% vs 21-33% healthy
                range), male attractiveness and apparent health aligned almost identically: observers
                optimized male attractiveness at <strong>15.89% body fat</strong> and male health at{' '}
                <strong>14.75%</strong> (squarely inside the 8-21% healthy range). Across China,
                Lithuania, and the UK, Xia et al. (2025) confirmed an optimal male BMI of{' '}
                <strong>23.2 to 24.8 kg/m2</strong>. You do not need single-digit photoshoot
                shredding; sustainable 12-16% leanness maximizes both health markers and visual
                appeal.
              </p>
            </div>
          </section>

          <section id="proportion-lab" className={s.section}>
            <p className={s.sectionNum}>Section 08</p>
            <h2 className={s.sectionTitle}>Ideal Shoulder-to-Waist &amp; Waist-to-Chest Ratio Calculator</h2>
            <p className={s.prose}>
              Numbers from academic papers only help once you map them onto your own frame. Use the
              sliders below to enter relaxed standing measurements and body fat estimate. The tool
              compares your Waist-to-Chest Ratio (WCR), Shoulder-to-Waist Ratio (SWR), and adiposity
              directly against the empirical targets from Maisey (1999), Crossley (2012), Brierley
              (2016), Garza (2017), and Xia (2025), then flags your single highest-ROI lever.
            </p>

            <figure className={s.plateDark}>
              <img
                src="/images/attractiveness-study/vtaper-geometry-blueprint.webp"
                alt="Front and back Vitruvian technical blueprint of an athletic male physique with gold proportion lines across shoulders, chest, waist, and glutes"
                width={1600}
                height={900}
                loading="lazy"
                className={s.plateImg}
              />
              <figcaption className={s.plateCaptionDark}>
                <strong>Plate 04 · Anterior &amp; Posterior Proportion Landmarks:</strong> Measure
                shoulders around the widest lateral-delt span, chest across the nipple line, waist
                relaxed at the navel, and hips across the fullest point of the glutes.
              </figcaption>
            </figure>

            <ProportionCalculator />
          </section>

          <section id="moderators" className={s.section}>
            <p className={s.sectionNum}>Section 09</p>
            <h2 className={s.sectionTitle}>Moderators: Mating Context, Rater SPA &amp; Global Variance</h2>
            <p className={s.prose}>
              Female preferences are neither monolithic nor rigid across every context. Four
              well-documented moderators shift where the peak sits:
            </p>

            <h3 className={s.subTitle}>1. Short-Term vs. Long-Term Mating Context</h3>
            <p className={s.prose}>
              In Frederick &amp; Haselton (2007), women reported that their short-term sexual
              partners were significantly more muscular than their long-term partners (Cohen d = 0.36
              to 0.47). Men in the upper tiers of muscularity likewise reported higher short-term
              partner counts (corroborated at national population scale in NHANES III by Lassek &amp;
              Gaulin, 2009). Yet Price et al. (2013, PMID 23300976) showed that a low waist-to-chest
              ratio remains the #1 morphological predictor for <strong>both</strong> short-term (beta
              = -0.532) and long-term (beta = -0.539) attractiveness. The shift is in extreme bulk,
              not in V-taper geometry: a lean, V-tapered &ldquo;Toned/Built&rdquo; frame wins both
              markets simultaneously.
            </p>

            <h3 className={s.subTitle}>2. Female Self-Perceived Attractiveness (SPA)</h3>
            <p className={s.prose}>
              Table 2 of Durkee et al. (2019) uncovered a subtle condition-dependent pattern: women
              with higher self-perceived attractiveness did not significantly increase their demand
              for obliques (r = 0.086, n.s.) or glutes (r = 0.098, n.s.) because nearly all women
              valued those highly already. Instead, higher-SPA women showed significantly stronger
              preferences specifically for <strong>shoulders (r = 0.257, p &lt; 0.001)</strong>,{' '}
              <strong>calves (r = 0.233, p = 0.002)</strong>, <strong>triceps (r = 0.212)</strong>,{' '}
              <strong>biceps (r = 0.211)</strong>, <strong>pectoralis (r = 0.204)</strong>, and{' '}
              <strong>forearms (r = 0.203)</strong>.
            </p>

            <h3 className={s.subTitle}>3. Height and Shoulder-to-Hip Interaction</h3>
            <p className={s.prose}>
              Pazhoohi, Garza &amp; Kingstone (2023, PMID 36074312, N = 659 women across four
              experiments) showed that height and shoulder-to-hip ratio interact significantly.
              Crucially for shorter or average-height men, Mautz et al. (2013) proved that SHR
              explained <strong>79.6%</strong> of bodily attractiveness variance versus{' '}
              <strong>5.1%</strong> for height. While you cannot change your skeletal height after
              puberty, widening your lateral delts and lats while keeping your waist trim controls
              the dominant modifiable variable in the model.
            </p>

            <h3 className={s.subTitle}>4. Ecological &amp; Cross-Cultural Moderation</h3>
            <p className={s.prose}>
              Cross-cultural studies (Dixson et al., 2003, 2007, 2010; Swami &amp; Tovee, 2005; Xia
              et al., 2025) confirm that mesomorphic, V-tapered physiques dominate across Britain,
              the United States, New Zealand, Sri Lanka, Cameroon, urban Malaysia, and Lithuania.
              Two nuances appear: in resource-scarce rural environments (rural Malaysia, Swami &amp;
              Tovee, 2005), higher overall BMI carries greater weight than inverted-triangle taper,
              and in Chinese cohorts (Dixson et al., 2007; Xia et al., 2025), women slightly favor
              leaner average-mesomorphic builds over heavy muscularity. Even across those cultural
              shifts, avoiding excess abdominal fat and maintaining a clean athletic taper remains
              consistently advantageous.
            </p>
          </section>

          <section id="training-blueprint" className={s.section}>
            <p className={s.sectionNum}>Section 10</p>
            <h2 className={s.sectionTitle}>How to Train for the Most Attractive Male Physique (Weekly Volume)</h2>
            <p className={s.prose}>
              Most popular gym splits distribute weekly sets evenly across chest, quads, and arms
              while neglecting lateral delts, upper lats, glutes, and waistline control. Re-weighting
              your training volume according to the four-signal evidence hierarchy produces a cleaner,
              faster aesthetic return per hour in the gym.
            </p>

            <div className={s.blueprintGrid}>
              {TRAINING_ALLOCATION.map((block) => (
                <div key={block.tier} className={s.blueprintCard}>
                  <div className={s.blueprintTop}>
                    <span className={s.blueprintTier}>{block.tier}</span>
                    <span className={s.blueprintSets}>{block.weeklySets}</span>
                  </div>
                  <h3>{block.muscles}</h3>
                  <p>
                    <strong>Evidence rationale:</strong> {block.why}
                  </p>
                  <p>
                    <strong>Core movements:</strong> {block.exercises}
                  </p>
                  <Link href={block.href} className={s.blueprintLink}>
                    Explore {block.linkLabel} -&gt;
                  </Link>
                </div>
              ))}
            </div>

            <p className={s.prose}>
              Want to audit whether your current split hits these exact muscle priorities? Check your
              weekly hard-set distribution with the{' '}
              <Link href="/tools/weekly-volume-checker/">Weekly Volume Checker</Link>, read our deep
              dive on the{' '}
              <Link href="/blog/male-v-taper-waist-to-chest-ratio-science/">
                science of the male V-taper and waist-to-chest ratio
              </Link>
              , or inspect dedicated frame-building protocols for{' '}
              <Link href="/wider-shoulders/">wider shoulders</Link>,{' '}
              <Link href="/wider-back/">a wider back</Link>,{' '}
              <Link href="/bigger-chest/">an upper-biased chest</Link>, and{' '}
              <Link href="/bigger-arms/">proportional arms</Link>.
            </p>
          </section>

          <section id="methodology" className={s.section}>
            <p className={s.sectionNum}>Section 11</p>
            <h2 className={s.sectionTitle}>Methodology, Formulas &amp; Honest Study Limitations</h2>
            <p className={s.prose}>
              Scientific credibility depends on stating exactly how every number was derived and
              where the evidence stops.
            </p>

            <div className={s.callout}>
              <p className={s.calloutTitle}>Statistical Synthesis Formulas</p>
              <p>
                For the controlled torso-attractiveness meta-analysis (Section 03), reported R2
                values (Maisey 1999: 0.560; Mautz 2013: 0.796; Sell 2017: 0.700) were converted via
                r = sqrt(R2); Price et al. (2013) standardized slopes (-0.532 STR, -0.539 LTR) were
                averaged to |r| = 0.536; Garza et al. (2017) odds ratio (OR = 13.90 for WCR 0.70 vs
                0.90) was converted via Chinn&apos;s (2000) logit transform d = ln(OR) * sqrt(3) / pi
                = 1.451, then r = d / sqrt(d2 + 4) = 0.587. Effects were pooled via Fisher&apos;s z
                and DerSimonian-Laird random-effects variance weighting. For the 14-muscle composite
                score (Section 02), Durkee et al. (2019) female means were rescaled linearly on
                [2.5, 5.5] -&gt; [0, 100] and combined transparently as 0.45 * Survey + 0.35 *
                Silhouette + 0.20 * Gaze. Readers can disable the composite weighting at any time by
                selecting the raw Durkee 2019 tab in Figure 1.
              </p>
            </div>

            <h3 className={s.subTitle}>Key Limitations to Keep in Mind</h3>
            <p className={s.prose}>
              <strong>1. Static shirtless stimuli vs. clothed daily life.</strong> Nearly all
              experimental ratings use shirtless static photos, 3D avatars, or drawings. In clothed
              real-world encounters, shoulder breadth, posture, forearm visibility, and movement
              dynamics carry proportionally higher weight while abdominal definition matters only
              when shirts come off.
            </p>
            <p className={s.prose}>
              <strong>2. Sampling skew toward WEIRD college cohorts.</strong> While Lidborg et al.
              (2022), Dixson et al. (2003-2010), Swami &amp; Tovee (2005), and Xia et al. (2025)
              extend into non-Western and rural societies, the highest-resolution 14-muscle and
              eye-tracking datasets still draw heavily from university-aged heterosexual women.
            </p>
            <p className={s.prose}>
              <strong>3. High heterogeneity (I2 = {meta.i2Pct}%) across controlled designs.</strong>{' '}
              Varying stimulus realism (line drawings vs 3D scans vs real photographs) shifts
              effect-size magnitude meaningfully, which is why our forest plot reports the wide
              random-effects 95% confidence interval ([{meta.pooledLow.toFixed(2)},{' '}
              {meta.pooledHigh.toFixed(2)}]) alongside real-world mating dilution (r = 0.133).
            </p>
            <p className={s.prose}>
              <strong>4. Body attractiveness is one channel among many.</strong> Physical form acts
              as a rapid initial filter and health heuristic, yet long-term relationship choice
              heavily weights facial cues, warmth, humor, reliability, and shared values.
            </p>
          </section>

          <section id="faq" className={s.section}>
            <p className={s.sectionNum}>Section 12</p>
            <h2 className={s.sectionTitle}>Frequently Asked Questions</h2>
            <div className={s.faqList}>
              {FAQ_ITEMS.map((item) => (
                <details key={item.q} className={s.faqItem}>
                  <summary>
                    <span>{item.q}</span>
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="references" className={s.section}>
            <p className={s.sectionNum}>Section 13</p>
            <h2 className={s.sectionTitle}>Peer-Reviewed References ({REFERENCES.length} Studies)</h2>
            <CitationBox />
            <p className={s.prose}>
              Every study cited in this synthesis is verifiable via PubMed or DOI below. Where open
              PMC full-text tables were available (Durkee 2019, Garza 2017, Crossley 2012, Brierley
              2016, Price 2013, Lidborg 2022), values were extracted directly from primary published
              XML tables.
            </p>
            <ol className={s.refList}>
              {REFERENCES.map((ref, idx) => (
                <li key={ref.id} className={s.refItem}>
                  <p className={s.refCitation}>
                    {idx + 1}. {ref.citation}
                  </p>
                  <div className={s.refMeta}>
                    <span>{ref.sample}</span>
                    {ref.pmid ? (
                      <a
                        href={`https://pubmed.ncbi.nlm.nih.gov/${ref.pmid}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        PMID: {ref.pmid}
                      </a>
                    ) : null}
                    {ref.doi ? (
                      <a
                        href={`https://doi.org/${ref.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        DOI: {ref.doi}
                      </a>
                    ) : null}
                  </div>
                  <p className={s.refTakeaway}>{ref.takeaway}</p>
                </li>
              ))}
            </ol>
          </section>
        </article>
      </div>

      <section className={s.finalBand}>
        <div className={s.finalInner}>
          <div>
            <p className={s.kicker}>Apply the Meta-Analysis</p>
            <h2 className={s.finalTitle}>Build the Exact Proportions the Data Favors</h2>
            <p className={s.finalLead}>
              Surpass tracks weekly hard sets across every muscle group on your iPhone with live
              muscle coverage, deterministic progressive overload, and zero account wall. Prioritize
              side delts, upper back, incline chest, glutes, abs, and arms without wasting recovery
              on junk volume.
            </p>
            <div className={s.finalActions}>
              <a
                href={APP_STORE_FINAL}
                target="_blank"
                rel="noopener noreferrer"
                className={s.finalBtnDark}
                data-app-store-placement="attractiveness_study_final"
                data-app-store-campaign="attractiveness_study_final"
              >
                Download Surpass free on iPhone
              </a>
              <Link href="/tools/weekly-volume-checker/" className={s.finalBtnLight}>
                Audit your weekly sets
              </Link>
            </div>
            <div style={{ marginTop: 16 }}>
              <DesktopQrHandoff
                url={APP_STORE_FINAL}
                title="Scan on iPhone"
                caption="Track weekly hard sets across 14 muscles in Surpass"
              />
            </div>
          </div>

          <div className={s.finalLinksCard}>
            <p className={s.finalLinksTitle}>Related Frame &amp; Muscle Guides</p>
            <div className={s.finalLinksGrid}>
              <Link href="/wider-shoulders/">Wider Shoulders</Link>
              <Link href="/wider-back/">Wider Back</Link>
              <Link href="/bigger-chest/">Upper Chest</Link>
              <Link href="/bigger-arms/">Bigger Arms</Link>
              <Link href="/muscles/abs/">Abs &amp; Obliques</Link>
              <Link href="/muscles/glutes/">Glutes Guide</Link>
              <Link href="/whole-frame/">Whole-Frame Plan</Link>
              <Link href="/research/">Surpass Research Lab</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
