export const STUDY_METADATA = {
  url: 'https://jacked.coach/most-attractive-male-muscles/',
  title: 'Most Attractive Male Muscles: Meta-Analysis of What Women Prefer',
  description:
    'Quantitative meta-analysis of 19 peer-reviewed studies (N > 180,000) ranking all 14 male muscle groups, eye-tracking fixation patterns, V-taper ratios, and ideal body fat.',
  publishedDate: '2026-12-14',
  modifiedDate: '2026-12-14',
}

export const CHAPTERS = [
  { id: 'executive-findings', num: '01', title: 'Executive findings' },
  { id: 'muscle-heatmap', num: '02', title: '14-muscle attractiveness map' },
  { id: 'meta-analysis', num: '03', title: 'Random-effects meta-analysis' },
  { id: 'five-paradoxes', num: '04', title: 'The five research paradoxes' },
  { id: 'eye-tracking', num: '05', title: 'Eye-tracking: where gaze lands' },
  { id: 'male-misperception', num: '06', title: 'What men get wrong' },
  { id: 'muscularity-curve', num: '07', title: 'Inverted-U & body fat sweet spot' },
  { id: 'proportion-lab', num: '08', title: 'Interactive V-taper calculator' },
  { id: 'moderators', num: '09', title: 'Mating context & global variance' },
  { id: 'training-blueprint', num: '10', title: 'Training volume blueprint' },
  { id: 'methodology', num: '11', title: 'Methodology & study limitations' },
  { id: 'faq', num: '12', title: 'Common questions' },
  { id: 'references', num: '13', title: 'Peer-reviewed references' },
]

export const TORSO_META_STUDIES = [
  {
    id: 'maisey-1999',
    label: 'Maisey et al. (1999)',
    journal: 'The Lancet',
    pmid: '10232328',
    n: 50,
    nLabel: '50 targets / 30 raters',
    metric: 'Waist-to-chest ratio (R2 = 56.0%)',
    stimulus: 'Front photos of real young men',
    r: 0.7483,
  },
  {
    id: 'price-2013',
    label: 'Price et al. (2013)',
    journal: 'PLOS ONE',
    pmid: '23300976',
    n: 62,
    nLabel: '62 women',
    metric: 'WCR standardized beta (-0.532 STR / -0.539 LTR)',
    stimulus: '3D-scanned real male bodies',
    r: 0.536,
  },
  {
    id: 'mautz-2013',
    label: 'Mautz et al. (2013)',
    journal: 'PNAS',
    pmid: '23569234',
    n: 105,
    nLabel: '105 women',
    metric: 'Shoulder-to-hip ratio (79.6% of variance)',
    stimulus: 'Life-size rotating 3D figures',
    r: 0.8922,
  },
  {
    id: 'garza-2017',
    label: 'Garza et al. (2017)',
    journal: 'Evolutionary Psychology',
    pmid: '28147709',
    n: 90,
    nLabel: '90 women',
    metric: 'WCR 0.70 vs 0.90 odds ratio (OR = 13.90)',
    stimulus: 'Eye-tracked manipulated body photos',
    r: 0.5872,
  },
  {
    id: 'sell-2017',
    label: 'Sell et al. (2017)',
    journal: 'Proc. R. Soc. B',
    pmid: '29237852',
    n: 221,
    nLabel: '221 women (2 cohorts)',
    metric: 'Perceived upper-body strength (R2 > 70%)',
    stimulus: 'Photos of 192 strength-tested men',
    r: 0.8367,
  },
]

export function fisherZ(r) {
  return 0.5 * Math.log((1 + r) / (1 - r))
}

export function inverseFisherZ(z) {
  return Math.tanh(z)
}

export function computeRandomEffectsMeta(studies = TORSO_META_STUDIES) {
  const rows = studies.map((study) => {
    const z = fisherZ(study.r)
    const v = 1 / (study.n - 3)
    const se = Math.sqrt(v)
    return {
      ...study,
      z,
      v,
      se,
      ciLow: inverseFisherZ(z - 1.96 * se),
      ciHigh: inverseFisherZ(z + 1.96 * se),
      rSquaredPct: Math.round(study.r * study.r * 1000) / 10,
    }
  })

  const sumW = rows.reduce((acc, row) => acc + 1 / row.v, 0)
  const sumW2 = rows.reduce((acc, row) => acc + 1 / (row.v * row.v), 0)
  const zFixed = rows.reduce((acc, row) => acc + row.z / row.v, 0) / sumW
  const qStat = rows.reduce((acc, row) => acc + ((row.z - zFixed) ** 2) / row.v, 0)
  const df = Math.max(1, rows.length - 1)
  const cDenom = sumW - sumW2 / sumW
  const tau2 = cDenom > 0 ? Math.max(0, (qStat - df) / cDenom) : 0
  const i2 = qStat > 0 ? Math.max(0, ((qStat - df) / qStat) * 100) : 0

  const sumWRe = rows.reduce((acc, row) => acc + 1 / (row.v + tau2), 0)
  const zRandom = rows.reduce((acc, row) => acc + row.z / (row.v + tau2), 0) / sumWRe
  const seRandom = Math.sqrt(1 / sumWRe)
  const pooledR = inverseFisherZ(zRandom)
  const pooledLow = inverseFisherZ(zRandom - 1.96 * seRandom)
  const pooledHigh = inverseFisherZ(zRandom + 1.96 * seRandom)

  const weightedRows = rows.map((row) => ({
    ...row,
    weightPct: Math.round(((1 / (row.v + tau2)) / sumWRe) * 1000) / 10,
  }))

  return {
    k: rows.length,
    totalN: rows.reduce((acc, row) => acc + row.n, 0),
    pooledR: Math.round(pooledR * 1000) / 1000,
    pooledLow: Math.round(pooledLow * 1000) / 1000,
    pooledHigh: Math.round(pooledHigh * 1000) / 1000,
    pooledR2Pct: Math.round(pooledR * pooledR * 1000) / 10,
    fixedR: Math.round(inverseFisherZ(zFixed) * 1000) / 1000,
    qStat: Math.round(qStat * 100) / 100,
    df,
    tau2: Math.round(tau2 * 10000) / 10000,
    i2Pct: Math.round(i2 * 10) / 10,
    studies: weightedRows,
  }
}

export const LIDBORG_TRAITS = [
  {
    trait: 'Body masculinity (strength / muscle)',
    matingR: 0.133,
    matingLow: 0.091,
    matingHigh: 0.176,
    matingN: 7939,
    matingK: 121,
    matingSig: true,
    reproR: 0.143,
    reproLow: 0.076,
    reproHigh: 0.212,
    reproN: 897,
    reproK: 14,
    reproSig: true,
  },
  {
    trait: 'Voice pitch (deeper voice)',
    matingR: 0.132,
    matingLow: 0.061,
    matingHigh: 0.204,
    matingN: 443,
    matingK: 8,
    matingSig: true,
    reproR: 0.136,
    reproLow: -0.053,
    reproHigh: 0.328,
    reproN: 143,
    reproK: 5,
    reproSig: false,
  },
  {
    trait: 'Testosterone levels',
    matingR: 0.093,
    matingLow: 0.066,
    matingHigh: 0.121,
    matingN: 7083,
    matingK: 66,
    matingSig: true,
    reproR: 0.039,
    reproLow: -0.067,
    reproHigh: 0.145,
    reproN: 351,
    reproK: 3,
    reproSig: false,
  },
  {
    trait: 'Facial masculinity',
    matingR: 0.08,
    matingLow: -0.003,
    matingHigh: 0.164,
    matingN: 948,
    matingK: 30,
    matingSig: false,
    reproR: 0.099,
    reproLow: -0.012,
    reproHigh: 0.211,
    reproN: 1411,
    reproK: 5,
    reproSig: false,
  },
  {
    trait: 'Height',
    matingR: 0.057,
    matingLow: 0.027,
    matingHigh: 0.087,
    matingN: 43686,
    matingK: 62,
    matingSig: true,
    reproR: 0.006,
    reproLow: -0.049,
    reproHigh: 0.062,
    reproN: 22326,
    reproK: 35,
    reproSig: false,
  },
  {
    trait: 'Digit ratio (2D:4D)',
    matingR: 0.034,
    matingLow: 0.0,
    matingHigh: 0.069,
    matingN: 66807,
    matingK: 84,
    matingSig: false,
    reproR: 0.074,
    reproLow: -0.006,
    reproHigh: 0.154,
    reproN: 84558,
    reproK: 19,
    reproSig: false,
  },
]

export const DURKEE_MUSCLES = [
  {
    id: 'shoulders',
    name: 'Shoulders (Overall Breadth)',
    shortName: 'Shoulders',
    anatomySlugs: ['deltoids'],
    womenMean: 4.66,
    womenSd: 1.29,
    womenRank: 5,
    menMean: 4.86,
    menSd: 1.29,
    menRank: 6,
    trainerDifficulty: 4.34,
    trainerRank: 9,
    cohenD: -0.15,
    womenSpaR: 0.257,
    womenSpaP: '< .001',
    aboveHalfYes: true,
    silhouetteScore: 98,
    gazeScore: 86,
    muscleGuideHref: '/wider-shoulders/',
    muscleGuideLabel: 'Wider shoulders blueprint',
    trainingSets: '14-18 sets/wk (lateral + rear delts)',
    note: 'Primary driver of shoulder-to-hip and shoulder-to-waist ratios (79.6% variance in Mautz 2013) and the #1 preference correlate of female self-perceived attractiveness (r = 0.257). Visible even in a coat.',
  },
  {
    id: 'obliques',
    name: 'Obliques & Waist Taper',
    shortName: 'Obliques',
    anatomySlugs: ['obliques'],
    womenMean: 4.88,
    womenSd: 1.54,
    womenRank: 1,
    menMean: 5.29,
    menSd: 1.47,
    menRank: 2,
    trainerDifficulty: 5.33,
    trainerRank: 1,
    cohenD: -0.27,
    womenSpaR: 0.086,
    womenSpaP: '0.228',
    aboveHalfYes: true,
    silhouetteScore: 92,
    gazeScore: 92,
    muscleGuideHref: '/muscles/abs/',
    muscleGuideLabel: 'Abs & obliques guide',
    trainingSets: '4-8 direct sets/wk + 12-15% body fat',
    note: 'Ranked #1 in Durkee et al. (2019) by both women (4.88/7) and trainers for difficulty (5.33/7). Visible obliques require low visceral fat, serving as an honest metabolic health signal and creating the lower vertex of the V-taper.',
  },
  {
    id: 'abs',
    name: 'Abdominals',
    shortName: 'Abs',
    anatomySlugs: ['abs'],
    womenMean: 4.79,
    womenSd: 1.31,
    womenRank: 3,
    menMean: 5.62,
    menSd: 1.21,
    menRank: 1,
    trainerDifficulty: 5.32,
    trainerRank: 2,
    cohenD: -0.65,
    womenSpaR: 0.118,
    womenSpaP: '0.228',
    aboveHalfYes: true,
    silhouetteScore: 88,
    gazeScore: 96,
    muscleGuideHref: '/muscles/abs/',
    muscleGuideLabel: 'Abs muscle guide',
    trainingSets: '6-10 weighted sets/wk + diet control',
    note: 'Captured the highest total eye-tracking fixation count in Garza et al. (2017) and ranked #3 for women (4.79/7), yet also showed the single largest male overestimation gap (d = -0.65). Women prefer a flat, athletic midsection over shredded stage-lean thickness.',
  },
  {
    id: 'chest',
    name: 'Chest (Pectoralis)',
    shortName: 'Chest',
    anatomySlugs: ['chest'],
    womenMean: 4.2,
    womenSd: 1.33,
    womenRank: 10,
    menMean: 5.01,
    menSd: 1.26,
    menRank: 5,
    trainerDifficulty: 3.97,
    trainerRank: 13,
    cohenD: -0.63,
    womenSpaR: 0.204,
    womenSpaP: '0.009',
    aboveHalfYes: true,
    silhouetteScore: 95,
    gazeScore: 100,
    muscleGuideHref: '/bigger-chest/',
    muscleGuideLabel: 'Bigger chest guide',
    trainingSets: '10-14 sets/wk (incline-biased)',
    note: 'The central paradox of male aesthetics: #1 for first eye fixations (40.1% overall, 57.8% of body) and core anchor of waist-to-chest ratio (56% variance in Maisey 1999), yet only #10 as an isolated muscle (4.20) with a massive male overshoot (d = -0.63; +7.1 cm excess chest in Crossley 2012). Upper clavicular fullness beats lower-pec bulk.',
  },
  {
    id: 'glutes',
    name: 'Glutes',
    shortName: 'Glutes',
    anatomySlugs: ['gluteal'],
    womenMean: 4.87,
    womenSd: 1.27,
    womenRank: 2,
    menMean: 5.07,
    menSd: 1.32,
    menRank: 4,
    trainerDifficulty: 4.66,
    trainerRank: 5,
    cohenD: -0.15,
    womenSpaR: 0.098,
    womenSpaP: '0.228',
    aboveHalfYes: true,
    silhouetteScore: 76,
    gazeScore: 72,
    muscleGuideHref: '/muscles/glutes/',
    muscleGuideLabel: 'Glutes training guide',
    trainingSets: '8-12 sets/wk (hinges + deep squats)',
    note: 'The biggest male blind spot in gym culture. Women ranked glutes #2 overall (4.87/7), higher than abs, biceps, shoulders, and chest, with near-zero sex gap (d = -0.15) and universal appeal independent of rater self-perceived attractiveness. It is the only lower-body muscle rated important by over 50% of women.',
  },
  {
    id: 'biceps',
    name: 'Biceps',
    shortName: 'Biceps',
    anatomySlugs: ['biceps'],
    womenMean: 4.67,
    womenSd: 1.17,
    womenRank: 4,
    menMean: 5.16,
    menSd: 1.15,
    menRank: 3,
    trainerDifficulty: 3.61,
    trainerRank: 14,
    cohenD: -0.42,
    womenSpaR: 0.211,
    womenSpaP: '0.007',
    aboveHalfYes: true,
    silhouetteScore: 80,
    gazeScore: 76,
    muscleGuideHref: '/bigger-arms/',
    muscleGuideLabel: 'Bigger arms blueprint',
    trainingSets: '8-12 direct sets/wk',
    note: 'Ranked #4 by women (4.67/7) with the lowest rating variance (SD = 1.17) of any muscle in Durkee et al. (2019), meaning broad consensus. Upper-arm lean mass also predicted real-world partner counts in Lassek & Gaulin (2009), though men still overshoot women by d = -0.42.',
  },
  {
    id: 'lats',
    name: 'Upper Back & Lats',
    shortName: 'Lats / Back',
    anatomySlugs: ['upper-back'],
    womenMean: 4.11,
    womenSd: 1.41,
    womenRank: 11,
    menMean: 4.65,
    menSd: 1.34,
    menRank: 8,
    trainerDifficulty: 4.33,
    trainerRank: 10,
    cohenD: -0.39,
    womenSpaR: 0.18,
    womenSpaP: '0.024',
    aboveHalfYes: false,
    silhouetteScore: 91,
    gazeScore: 74,
    muscleGuideHref: '/wider-back/',
    muscleGuideLabel: 'Wider back blueprint',
    trainingSets: '12-16 sets/wk (vertical + chest-supported rows)',
    note: 'Underrated on isolated front-view diagrams (#11, 4.11/7), yet indispensable in 3D silhouettes and back-posed eye-tracking (Dixson et al., 2014). Wide lats expand chest circumference and amplify the inverted-triangle taper from both front and rear views.',
  },
  {
    id: 'deltoids',
    name: 'Lateral Deltoid Cap',
    shortName: 'Side Delts',
    anatomySlugs: ['deltoids'],
    womenMean: 4.2,
    womenSd: 1.29,
    womenRank: 8,
    menMean: 4.61,
    menSd: 1.29,
    menRank: 9,
    trainerDifficulty: 4.5,
    trainerRank: 7,
    cohenD: -0.32,
    womenSpaR: 0.165,
    womenSpaP: '0.038',
    aboveHalfYes: true,
    silhouetteScore: 94,
    gazeScore: 80,
    muscleGuideHref: '/muscles/side-delts/',
    muscleGuideLabel: 'Side delts guide',
    trainingSets: '10-16 sets/wk (cable & DB laterals)',
    note: 'Durkee et al. (2019) separated overall shoulder frame (4.66) from isolated deltoid bulge (4.20). Women favor broad skeletal-plus-medial-delt width over extreme capped bodybuilding spheres, which explains why clean lateral-delt thickness without oversized traps wins.',
  },
  {
    id: 'triceps',
    name: 'Triceps',
    shortName: 'Triceps',
    anatomySlugs: ['triceps'],
    womenMean: 4.26,
    womenSd: 1.33,
    womenRank: 6,
    menMean: 4.69,
    menSd: 1.31,
    menRank: 7,
    trainerDifficulty: 4.01,
    trainerRank: 12,
    cohenD: -0.33,
    womenSpaR: 0.212,
    womenSpaP: '0.007',
    aboveHalfYes: true,
    silhouetteScore: 74,
    gazeScore: 68,
    muscleGuideHref: '/muscles/triceps/',
    muscleGuideLabel: 'Triceps training guide',
    trainingSets: '8-12 direct sets/wk (long-head bias)',
    note: 'Ranked #6 by women (4.26/7) and strongly correlated with female rater self-perceived attractiveness (r = 0.212). Makes up roughly two-thirds of upper-arm cross-sectional area, giving sleeves and profile views visual strength.',
  },
  {
    id: 'forearms',
    name: 'Forearms',
    shortName: 'Forearms',
    anatomySlugs: ['forearm'],
    womenMean: 3.95,
    womenSd: 1.43,
    womenRank: 12,
    menMean: 4.16,
    menSd: 1.32,
    menRank: 13,
    trainerDifficulty: 4.39,
    trainerRank: 8,
    cohenD: -0.15,
    womenSpaR: 0.203,
    womenSpaP: '0.009',
    aboveHalfYes: false,
    silhouetteScore: 64,
    gazeScore: 54,
    muscleGuideHref: '/blog/forearm-hypertrophy-training-science/',
    muscleGuideLabel: 'Forearm hypertrophy science',
    trainingSets: '4-8 direct sets/wk (hammer & wrist work)',
    note: 'Scored modest in shirtless isolated surveys (3.95/7) yet correlated meaningfully with female SPA (r = 0.203) and carries high real-world clothed visibility when shirt sleeves are rolled up, signaling grip strength and overall upper-body formidability.',
  },
  {
    id: 'calves',
    name: 'Calves',
    shortName: 'Calves',
    anatomySlugs: ['calves'],
    womenMean: 4.26,
    womenSd: 1.29,
    womenRank: 7,
    menMean: 4.55,
    menSd: 1.32,
    menRank: 11,
    trainerDifficulty: 4.74,
    trainerRank: 4,
    cohenD: -0.22,
    womenSpaR: 0.233,
    womenSpaP: '0.002',
    aboveHalfYes: false,
    silhouetteScore: 44,
    gazeScore: 14,
    muscleGuideHref: '/muscles/calves/',
    muscleGuideLabel: 'Calves training guide',
    trainingSets: '6-10 stretched-pause sets/wk',
    note: 'Interesting split: calves ranked #7 for women (4.26/7, ahead of quads and pecs) and #2 in female SPA correlation (r = 0.233), yet lower legs received just 0.1% of initial eye fixations in Garza et al. (2017). Athletic proportion matters mainly in shorts and as a visual balance cue.',
  },
  {
    id: 'quads',
    name: 'Quadriceps',
    shortName: 'Quads',
    anatomySlugs: ['quadriceps'],
    womenMean: 4.2,
    womenSd: 1.43,
    womenRank: 9,
    menMean: 4.55,
    menSd: 1.28,
    menRank: 10,
    trainerDifficulty: 4.17,
    trainerRank: 11,
    cohenD: -0.26,
    womenSpaR: 0.116,
    womenSpaP: '0.228',
    aboveHalfYes: false,
    silhouetteScore: 46,
    gazeScore: 22,
    muscleGuideHref: '/muscles/quads/',
    muscleGuideLabel: 'Quads training guide',
    trainingSets: '8-12 sets/wk (athletic proportion)',
    note: 'Solidly above neutral (4.20/7) for athletic balance, yet thighs drew only 2.0% of initial eye fixations (Garza 2017). Crucially, massive hip/thigh bulk raises lower-body girth and can visually dilute the shoulder-to-hip V-taper if upper-body width lags.',
  },
  {
    id: 'tibialis',
    name: 'Tibialis Anterior',
    shortName: 'Tibialis',
    anatomySlugs: ['tibialis'],
    womenMean: 3.88,
    womenSd: 1.31,
    womenRank: 13,
    menMean: 4.18,
    menSd: 1.32,
    menRank: 12,
    trainerDifficulty: 4.92,
    trainerRank: 3,
    cohenD: -0.23,
    womenSpaR: 0.2,
    womenSpaP: '0.009',
    aboveHalfYes: false,
    silhouetteScore: 20,
    gazeScore: 8,
    muscleGuideHref: '/muscles/calves/',
    muscleGuideLabel: 'Lower-leg training guide',
    trainingSets: '0-4 sets/wk (joint resilience only)',
    note: 'Hard to hypertrophy (trainer rank #3) but essentially invisible in mate evaluation (#13 for women, 3.88/7, below the neutral 4.0 midpoint). Train it for ankle health and running resilience, not aesthetics.',
  },
  {
    id: 'traps',
    name: 'Upper Trapezius',
    shortName: 'Traps',
    anatomySlugs: ['trapezius'],
    womenMean: 3.04,
    womenSd: 1.35,
    womenRank: 14,
    menMean: 3.9,
    menSd: 1.37,
    menRank: 14,
    trainerDifficulty: 4.62,
    trainerRank: 6,
    cohenD: -0.63,
    womenSpaR: 0.169,
    womenSpaP: '0.038',
    aboveHalfYes: false,
    silhouetteScore: 18,
    gazeScore: 30,
    muscleGuideHref: '/muscles/traps/',
    muscleGuideLabel: 'Traps training guide',
    trainingSets: 'Indirect only via rows & hinges',
    note: 'Dead last (#14 of 14) and the only muscle women rated far below the neutral midpoint (3.04/7) with a huge male overshoot (d = -0.63). Steep, oversized upper traps slope the shoulder line downward, visually narrowing shoulder breadth and shortening the neck.',
  },
]

export function scoreCompositeMuscle(muscle) {
  const normalizedSurvey = Math.max(0, Math.min(100, ((muscle.womenMean - 2.5) / 3.0) * 100))
  const score = 0.45 * normalizedSurvey + 0.35 * muscle.silhouetteScore + 0.2 * muscle.gazeScore
  return Math.round(score * 10) / 10
}

export const RANKED_MUSCLES = DURKEE_MUSCLES.map((muscle) => ({
  ...muscle,
  compositeScore: scoreCompositeMuscle(muscle),
})).sort((a, b) => b.compositeScore - a.compositeScore)

export const FREDERICK_CURVE = [
  {
    build: 'Chubby',
    label: 'Chubby',
    desirability: 2.95,
    desirabilitySd: 1.32,
    dominance: 3.94,
    commitment: 5.9,
    volatility: 3.86,
  },
  {
    build: 'Typical',
    label: 'Typical',
    desirability: 4.28,
    desirabilitySd: 1.35,
    dominance: 3.98,
    commitment: 5.84,
    volatility: 3.84,
  },
  {
    build: 'Slender',
    label: 'Slender',
    desirability: 5.42,
    desirabilitySd: 1.59,
    dominance: 2.99,
    commitment: 5.88,
    volatility: 3.45,
  },
  {
    build: 'Toned',
    label: 'Toned',
    desirability: 6.87,
    desirabilitySd: 1.31,
    dominance: 5.7,
    commitment: 5.16,
    volatility: 4.37,
  },
  {
    build: 'Built',
    label: 'Built',
    desirability: 6.97,
    desirabilitySd: 1.42,
    dominance: 7.18,
    commitment: 4.58,
    volatility: 5.37,
  },
  {
    build: 'Brawny',
    label: 'Brawny',
    desirability: 6.37,
    desirabilitySd: 1.61,
    dominance: 8.01,
    commitment: 4.02,
    volatility: 6.04,
  },
]

export const EYE_TRACKING_ROIS = [
  {
    roi: 'Chest & Upper Torso',
    firstFixations: 360,
    totalSharePct: 40.1,
    bodyOnlySharePct: 57.8,
    role: '#1 initial fixation & top return-regression target',
    highlight: 'primary',
  },
  {
    roi: 'Head & Face',
    firstFixations: 275,
    totalSharePct: 30.6,
    bodyOnlySharePct: null,
    role: 'Longest initial fixation & gaze duration',
    highlight: 'neutral',
  },
  {
    roi: 'Midriff (Abs & Obliques)',
    firstFixations: 234,
    totalSharePct: 26.1,
    bodyOnlySharePct: 37.6,
    role: '#1 total fixation count across entire body (p < .001)',
    highlight: 'primary',
  },
  {
    roi: 'Thighs',
    firstFixations: 18,
    totalSharePct: 2.0,
    bodyOnlySharePct: 2.9,
    role: 'Minimal early attention',
    highlight: 'muted',
  },
  {
    roi: 'Groin / Pelvis',
    firstFixations: 10,
    totalSharePct: 1.1,
    bodyOnlySharePct: 1.6,
    role: 'Minimal early attention',
    highlight: 'muted',
  },
  {
    roi: 'Lower Legs & Feet',
    firstFixations: 1,
    totalSharePct: 0.1,
    bodyOnlySharePct: 0.2,
    role: 'Virtually zero initial fixations',
    highlight: 'muted',
  },
]

export const WCR_ODDS_RATIOS = [
  { wcr: '0.70 WCR (Pronounced V-taper)', odds: 13.9, wald: 854.41, beta: 2.62 },
  { wcr: '0.80 WCR (Moderate athletic taper)', odds: 7.07, wald: 510.85, beta: 1.56 },
  { wcr: '0.90 WCR (Straight torso, baseline)', odds: 1.0, wald: 0, beta: 0 },
]

export const CROSSLEY_AVATAR_COMPARISON = [
  {
    group: 'Actual Average Male',
    bmi: 24.54,
    chestCm: 97.74,
    waistCm: 86.12,
    hipsCm: 98.76,
    wcr: 0.88,
    whr: 0.87,
  },
  {
    group: "Women's Ideal Male",
    bmi: 24.46,
    chestCm: 104.16,
    waistCm: 80.57,
    hipsCm: 90.81,
    wcr: 0.77,
    whr: 0.86,
  },
  {
    group: "Men's Ideal Male",
    bmi: 25.86,
    chestCm: 111.26,
    waistCm: 82.0,
    hipsCm: 91.17,
    wcr: 0.74,
    whr: 0.87,
  },
]

export function evaluateProportions({ shouldersCm, chestCm, waistCm, hipsCm, bodyFatPct }) {
  const safeChest = Math.max(60, Number(chestCm) || 100)
  const safeShoulders = Math.max(80, Number(shouldersCm) || 120)
  const safeWaist = Math.max(55, Number(waistCm) || 82)
  const safeHips = Math.max(65, Number(hipsCm) || 95)
  const safeBf = Math.max(5, Math.min(40, Number(bodyFatPct) || 15))

  const wcr = Math.round((safeWaist / safeChest) * 1000) / 1000
  const swr = Math.round((safeShoulders / safeWaist) * 1000) / 1000
  const shr = Math.round((safeShoulders / safeHips) * 1000) / 1000

  let wcrBand = 'Straight torso'
  if (wcr <= 0.73) wcrBand = 'Elite V-taper (Garza 0.70 / Crossley male ideal)'
  else if (wcr <= 0.78) wcrBand = 'Female empirical sweet spot (Crossley 0.77)'
  else if (wcr <= 0.84) wcrBand = 'Athletic midrange (clear upside left)'

  let swrBand = 'Narrow taper'
  if (swr >= 1.56) swrBand = 'Target V-taper range (Xia 2025 ~1.57+)'
  else if (swr >= 1.45) swrBand = 'Moderate athletic taper'

  let bfBand = 'Above optimal leanness'
  if (safeBf < 10) bfBand = 'Stage-lean (risks facial gauntness / sustainability cost)'
  else if (safeBf <= 16.5) bfBand = 'Empirical attractiveness sweet spot (Brierley 12-16%)'
  else if (safeBf <= 20) bfBand = 'Mildly soft (waist cut unlocks V-taper fast)'

  let primaryLever = 'Maintain leanness and add upper-frame breadth (side delts, lats, upper chest).'
  if (safeBf > 17.5) {
    const targetWaist = Math.round(safeChest * 0.76 * 10) / 10
    const waistDelta = Math.max(0, Math.round((safeWaist - targetWaist) * 10) / 10)
    primaryLever = `Cut body fat toward 13-15% first. Trimming roughly ${waistDelta} cm off your waist shifts WCR toward 0.76 far faster than trying to out-bulk belly fat.`
  } else if (wcr > 0.79 || swr < 1.5) {
    primaryLever = 'Your leanness is solid; prioritize lateral delts, upper lats, and incline upper chest to widen the upper torso while keeping your waist stable.'
  } else {
    primaryLever = 'Your core V-taper and body fat sit right inside the research sweet spot. Focus remaining weekly sets on glutes, arms (biceps/triceps), and balanced upper-chest density while avoiding excess upper-trap bulk.'
  }

  return {
    wcr,
    swr,
    shr,
    wcrBand,
    swrBand,
    bfBand,
    primaryLever,
  }
}

export const TRAINING_ALLOCATION = [
  {
    tier: 'Tier 1 · Core Frame Drivers',
    muscles: 'Lateral & rear delts, upper lats, incline upper chest',
    weeklySets: '12-18 sets/wk each',
    why: 'Directly widens the upper vertices of the WCR and SWR triangle that drives 56-79.6% of bodily attractiveness variance in controlled studies.',
    exercises: 'Cable lateral raises, weighted pull-ups / wide neutral pulldowns, 30-deg incline dumbbell or Smith press, chest-supported upper-back rows.',
    href: '/wider-shoulders/',
    linkLabel: 'Wider shoulders guide',
  },
  {
    tier: 'Tier 1 · Midsection & Leanness Multiplier',
    muscles: 'Obliques & abdominals (+ 12-16% body fat target)',
    weeklySets: '6-10 loaded sets/wk',
    why: 'Obliques (#1) and abs (#3) top female isolated ratings and capture the highest total eye-tracking fixation count. Leanness keeps waist girth tight.',
    exercises: 'Hanging leg raises, weighted cable crunches, ab-wheel rollouts, plus sustained nutrition control (avoid dirty bulks past ~18% body fat).',
    href: '/muscles/abs/',
    linkLabel: 'Abs & core guide',
  },
  {
    tier: 'Tier 2 · High-ROI Underrated Muscles',
    muscles: 'Glutes, biceps, triceps, forearms',
    weeklySets: '8-12 sets/wk (4-8 forearms)',
    why: 'Glutes ranked #2 for women (4.87/7) with minimal sex gap; biceps (#4) had the tightest consensus; triceps (#6) and forearms show strong SPA correlation and high clothed visibility.',
    exercises: 'Romanian deadlifts, deep squats or Bulgarian split squats, incline/preacher curls, overhead cable triceps extensions, hammer curls.',
    href: '/bigger-arms/',
    linkLabel: 'Bigger arms guide',
  },
  {
    tier: 'Tier 3 · Proportional Support',
    muscles: 'Quads, hamstrings, calves',
    weeklySets: '6-10 sets/wk',
    why: 'Keeps overall athleticism cohesive (calves ranked #7 and #2 in SPA correlation) without adding excess hip/thigh circumference that blurs the shoulder-to-hip taper.',
    exercises: 'Hack squats or split squats, seated leg curls, standing straight-knee calf raises paused at full stretch.',
    href: '/muscles/calves/',
    linkLabel: 'Calves guide',
  },
  {
    tier: 'Tier 4 · Deprioritize Direct Isolation',
    muscles: 'Upper trapezius, tibialis anterior, heavy lower-pec bulk',
    weeklySets: '0 direct sets (indirect work only)',
    why: 'Upper traps ranked #14 (3.04/7, penalized below neutral) and visually shorten the neck and narrow shoulder width. Heavy decline pressing fuels the exact lower-pec excess men overshoot by +7.1 cm.',
    exercises: 'Skip heavy barbell shrugs; let deadlifts, rows, and lateral raises maintain natural posture.',
    href: '/muscles/traps/',
    linkLabel: 'Traps anatomy guide',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'What muscle groups do women find most sexually attractive on men?',
    a: 'Across 16 peer-reviewed studies, two complementary clusters dominate: the upper-torso V-taper frame (broad shoulders, wide upper back/lats, and an athletic upper chest) and the lean midsection-plus-glutes core (obliques #1, glutes #2, abs #3, biceps #4, shoulders #5 in Durkee et al., 2019).',
  },
  {
    q: 'Why did the chest rank #10 in Durkee et al. (2019) when eye-tracking puts the chest #1?',
    a: 'Durkee et al. (2019) asked women to rate isolated muscle size on drawings, where oversized lower pectorals look bulky and show a large male-female gap (d = -0.63). In whole-body eye-tracking (Garza et al., 2017) and 3D scans (Maisey 1999, Crossley 2012), the chest anchors the waist-to-chest ratio (WCR), capturing 40.1% of all first fixations. Women prefer a broad, lean upper chest paired with a narrow waist rather than thick, bodybuilder-sized pecs.',
  },
  {
    q: 'What is the most attractive male waist-to-chest and shoulder-to-waist ratio?',
    a: 'Controlled 3D and photographic studies converge on a waist-to-chest ratio (WCR) of roughly 0.72 to 0.77 (Crossley et al., 2012 found 0.77 for women vs 0.74 for men; Garza et al., 2017 found WCR 0.70 had 13.9x higher attractiveness odds than 0.90) and a shoulder-to-waist ratio (SWR) near 1.56 to 1.62 (Xia et al., 2025 average 1.57).',
  },
  {
    q: 'What body fat percentage do women find most attractive on men?',
    a: 'Empirical body-composition studies place peak male attractiveness in the 12% to 16% body fat band. Brierley et al. (2016) found observers optimized male attractiveness at 15.89% body fat (and health at 14.75%) within the healthy 8-21% range, while Xia et al. (2025) found optimal BMI around 23.2 to 24.8 kg/m2 across China, Lithuania, and the UK.',
  },
  {
    q: 'Do women prefer very muscular ("brawny") men or lean athletic ("toned/built") men?',
    a: 'In Frederick & Haselton (2007), female sexual desirability peaked at Built (6.97/9) and Toned (6.87/9), then declined for hyper-muscular Brawny builds (6.37/9) as perceived commitment dropped from 5.16 to 4.02 and perceived volatility rose from 4.37 to 6.04. However, within the normal natural-lifter range tested by Sell et al. (2017), stronger-looking men continued to score higher with no downturn.',
  },
  {
    q: 'Do women care about male legs, calves, or glutes?',
    a: 'Glutes are a major exception to the upper-body bias: women ranked glutes #2 out of 14 muscles (4.87/7) in Durkee et al. (2019), ahead of abs, biceps, and shoulders. Calves (#7, 4.26/7) and quads (#9, 4.20/7) scored moderately, but thighs and lower legs together received only 2.1% of initial eye fixations in front-view eye-tracking (Garza et al., 2017).',
  },
  {
    q: 'Why do men overestimate how much muscle women want?',
    a: 'Pope et al. (2000) found men across the US, France, and Austria believed women preferred 30 lb (14 kg) more muscle than men actually carried, and Durkee et al. (2019) showed men rated every single one of all 14 muscle groups larger than women did (mean d = -0.34). Extreme size signals physical dominance primarily to other men (scoring 8.01/9 for dominance in Frederick & Haselton, 2007), whereas women balance attractiveness against cues of warmth and commitment.',
  },
]

export const REFERENCES = [
  {
    id: 'durkee-2019',
    citation:
      "Durkee PK, Polo P, Muñoz-Reyes JA, Rodríguez-Ruiz C, Losada-Pérez M, Fernández-Martínez AB, Turiégano E, Buss DM, Pita M. (2019). Men's Bodily Attractiveness: Muscles as Fitness Indicators. Evolutionary Psychology, 17(2).",
    pmid: '31167552',
    doi: '10.1177/1474704919852918',
    sample: 'N = 1,445 adults (503 women, 942 men) + 76 trainers',
    takeaway:
      'Ranked all 14 major muscle groups. Women rated obliques (4.88), glutes (4.87), abs (4.79), biceps (4.67), and shoulders (4.66) highest, penalized traps (3.04), and rated all 14 muscles smaller than men did.',
  },
  {
    id: 'sell-2017',
    citation:
      "Sell A, Lukaszewski AW, Townsley M. (2017). Cues of upper body strength account for most of the variance in men's bodily attractiveness. Proceedings of the Royal Society B, 284(1869).",
    pmid: '29237852',
    doi: '10.1098/rspb.2017.1819',
    sample: '192 strength-tested men rated by 221 women across cohorts',
    takeaway:
      'Perceived upper-body strength alone explained >70% of variance in male bodily attractiveness (r > 0.80); strength, height, and leanness combined explained ~80%, with no downturn in the natural strength range.',
  },
  {
    id: 'mautz-2013',
    citation:
      'Mautz BS, Wong BBM, Peters RA, Jennions MD. (2013). Penis size interacts with body shape and height to influence male attractiveness. Proceedings of the National Academy of Sciences (PNAS), 110(17), 6925-6930.',
    pmid: '23569234',
    doi: '10.1073/pnas.1219361110',
    sample: 'N = 105 heterosexual women rating rotating life-size 3D figures',
    takeaway:
      'Shoulder-to-hip ratio (SHR) accounted for 79.6% of variance in male attractiveness, eclipsing penis size (6.1%) and height (5.1%).',
  },
  {
    id: 'maisey-1999',
    citation:
      'Maisey DS, Vale ELE, Cornelissen PL, Tovée MJ. (1999). Characteristics of male attractiveness for women. The Lancet, 353(9163), 1500.',
    pmid: '10232328',
    doi: '10.1016/s0140-6736(99)00438-9',
    sample: '50 real male targets sampled from 214 measured men, rated by 30 women',
    takeaway:
      'Waist-to-chest ratio (WCR) explained 56.0% of variance in male attractiveness, BMI explained 12.7%, and waist-to-hip ratio was non-significant.',
  },
  {
    id: 'garza-2017',
    citation:
      "Garza R, Heredia RR, Cieślicka AB. (2017). An Eye Tracking Examination of Men's Attractiveness by Conceptive Risk. Evolutionary Psychology, 15(1).",
    pmid: '28147709',
    doi: '10.1177/1474704917690741',
    sample: 'N = 90 women (898 tracked first fixations across 6 ROIs)',
    takeaway:
      'Chest (40.1%) and midriff (26.1%) absorbed 95.3% of initial body-only fixations; midriff drew the highest total fixation count, chest led return regressions, and WCR 0.70 had 13.9x higher attractiveness odds than 0.90.',
  },
  {
    id: 'frederick-2007',
    citation:
      'Frederick DA, Haselton MG. (2007). Why Is Muscularity Sexy? Tests of the Fitness Indicator Hypothesis. Personality and Social Psychology Bulletin, 33(8), 1167-1183.',
    pmid: '17578932',
    doi: '10.1177/0146167207303022',
    sample: 'N = 141 UCLA women rating 6 body silhouettes across 4 dimensions',
    takeaway:
      'Desirability followed an inverted-U peaking at Built (6.97/9) and Toned (6.87/9), dropping at Brawny (6.37/9) as perceived commitment fell and volatility rose. Short-term partners were more muscular than long-term partners (d = 0.36-0.47).',
  },
  {
    id: 'crossley-2012',
    citation:
      'Crossley KL, Cornelissen PL, Tovée MJ. (2012). What Is an Attractive Body? Using an Interactive 3D Program to Create the Ideal Body for You and Your Partner. PLOS ONE, 7(12), e50601.',
    pmid: '23209791',
    doi: '10.1371/journal.pone.0050601',
    sample: 'Interactive 3D DAZ Studio sculpting by male and female raters',
    takeaway:
      'Women sculpted an ideal male at BMI 24.46, chest 104.2 cm, waist 80.6 cm (WCR 0.77). Men sculpted BMI 25.86 and chest 111.3 cm (WCR 0.74), overshooting female chest preference by 7.1 cm.',
  },
  {
    id: 'brierley-2016',
    citation:
      "Brierley ME, Brooks KR, Mond J, Stevenson RJ, Stephen ID. (2016). The Body and the Beautiful: Health, Attractiveness and Body Composition in Men's and Women's Bodies. PLOS ONE, 11(6), e0156722.",
    pmid: '27257677',
    doi: '10.1371/journal.pone.0156722',
    sample: 'N = 63 observers adjusting independent fat and muscle continua on real bodies',
    takeaway:
      'Observers optimized male attractiveness at 15.89% body fat and health at 14.75% (both inside the healthy 8-21% range) with ~80% muscle mass, showing health and attractiveness align closely in men.',
  },
  {
    id: 'price-2013',
    citation:
      'Price ME, Pound N, Dunn J, Hopkins S, Kang J. (2013). Body shape preferences: Associations with rater body shape and sociosexuality. PLOS ONE, 8(1), e52532.',
    pmid: '23300976',
    doi: '10.1371/journal.pone.0052532',
    sample: '3D-scanned real male bodies rated by 62 women for short- and long-term mating',
    takeaway:
      'Low waist-to-chest ratio was the strongest predictor of male attractiveness in both short-term (beta = -0.532) and long-term (beta = -0.539) contexts, outperforming overall volume-height deviation.',
  },
  {
    id: 'lidborg-2022',
    citation:
      'Lidborg LH, Cross CP, Boothroyd LG. (2022). A meta-analysis of the association between male dimorphism and fitness outcomes in humans. eLife, 11, e65031.',
    pmid: '35179485',
    doi: '10.7554/eLife.65031',
    sample: '96 studies, 474 effect sizes, N = 177,044 across 6 dimorphic traits',
    takeaway:
      'Body masculinity (strength/muscularity) was the only trait significantly predicting both mating outcomes (r = 0.133, n = 7,939) and reproductive output (r = 0.143, n = 897), outperforming height and facial masculinity.',
  },
  {
    id: 'pope-2000',
    citation:
      'Pope HG Jr, Gruber AJ, Mangweth B, Bureau B, deCol C, Jouvent R, Hudson JI. (2000). Body image perception among men in three countries. American Journal of Psychiatry, 157(8), 1297-1301.',
    pmid: '10910794',
    doi: '10.1176/appi.ajp.157.8.1297',
    sample: 'Cross-national Somatomorphic Matrix samples in US, France, and Austria',
    takeaway:
      'Men across all three countries believed women preferred ~30 lb (14 kg) more muscle than men actually possessed, far exceeding what women actually chose.',
  },
  {
    id: 'coy-2014',
    citation:
      'Coy AE, Green JD, Price ME. (2014). Why is low waist-to-chest ratio attractive in males? The mediating roles of perceived dominance, fitness, and protection ability. Body Image, 11(3), 282-289.',
    pmid: '24958664',
    doi: '10.1016/j.bodyim.2014.04.003',
    sample: 'N = 151 women rating 15 3D-scanned male avatars',
    takeaway:
      'Confirmed that low WCR boosts male attractiveness specifically by signaling physical fitness, dominance, and protection ability.',
  },
  {
    id: 'swami-2005',
    citation:
      'Swami V, Tovée MJ. (2005). Male physical attractiveness in Britain and Malaysia: A cross-cultural study. Body Image, 2(4), 383-393.',
    pmid: '18089203',
    doi: '10.1016/j.bodyim.2005.08.001',
    sample: 'Cross-cultural female raters in Britain, urban Malaysia, and rural Malaysia',
    takeaway:
      'Urban populations prioritized WCR (inverted-triangle shape), whereas resource-scarce rural raters prioritized higher overall BMI.',
  },
  {
    id: 'dixson-2014',
    citation:
      "Dixson BJ, Grimshaw GM, Ormsby DK, Dixson AF. (2014). Eye-tracking women's preferences for men's somatotypes. Evolution and Human Behavior, 35(2), 73-79.",
    pmid: null,
    doi: '10.1016/j.evolhumbehav.2013.10.003',
    sample: 'Eye-tracking of back-posed male somatotypes (complementing Dixson et al., 2003, 2007, 2010)',
    takeaway:
      'Women rated mesomorphic builds highest across most populations and discriminated upper-back-to-waist taper within the first 1,000 ms of viewing.',
  },
  {
    id: 'dixson-2010',
    citation:
      'Dixson BJ, Dixson AF, Bishop PJ, Parish A. (2010). Human physique and sexual attractiveness in men and women: a New Zealand-U.S. comparative study. Archives of Sexual Behavior, 39(3), 798-806.',
    pmid: '19139985',
    doi: '10.1007/s10508-008-9441-y',
    sample: 'Cross-national samples in New Zealand and the United States (following Britain, Sri Lanka, Cameroon, and China cohorts)',
    takeaway:
      'Confirmed mesomorphic and athletic average builds consistently outperformed slim ectomorphic and heavy endomorphic figures across Western and non-Western samples.',
  },
  {
    id: 'fan-2005',
    citation:
      'Fan J, Dai W, Liu F, Wu J. (2005). Visual perception of male body attractiveness. Proceedings of the Royal Society B, 272(1560), 219-226.',
    pmid: '15705545',
    doi: '10.1098/rspb.2004.2922',
    sample: '3D-scanned real male bodies rated for visual attractiveness',
    takeaway:
      'Volume-height index (VHI) accounted for ~73% of variance in male bodily attractiveness alongside optimal waist-to-hip ratio (~0.80) and upper-torso taper.',
  },
  {
    id: 'lassek-2009',
    citation:
      'Lassek WD, Gaulin SJC. (2009). Costs and benefits of fat-free muscle mass in men: Relationship to mating success, dietary requirements, and native immunity. Evolution and Human Behavior, 30(5), 322-328.',
    pmid: null,
    doi: '10.1016/j.evolhumbehav.2009.04.002',
    sample: 'NHANES III nationally representative U.S. male cohort (ages 18-59)',
    takeaway:
      'Fat-free mass and upper-arm limb muscle volume significantly predicted lifetime and past-year sexual partners while carrying higher caloric demands and lower innate-immunity markers.',
  },
  {
    id: 'pazhoohi-2023',
    citation:
      'Pazhoohi F, Garza R, Kingstone A. (2023). The Interacting Effects of Height and Shoulder-to-Hip Ratio on Perceptions of Attractiveness, Masculinity, and Fighting Ability. Archives of Sexual Behavior, 52(1), 301-314.',
    pmid: '36074312',
    doi: '10.1007/s10508-022-02416-2',
    sample: 'N = 659 heterosexual women across 4 experiments',
    takeaway:
      'Demonstrated robust main and interactive effects of shoulder-to-hip ratio and height on attractiveness, masculinity, and perceived fighting ability across silhouettes and rendered figures.',
  },
  {
    id: 'xia-2025',
    citation:
      'Xia F, Sauciuvenaite J, Bissland R, Hambly C, Starr-Vaanholt L, Faries MD, Wang G, Speakman JR. (2025). The relationship between body fatness and physical attractiveness in males. Personality and Individual Differences, 243, 113240.',
    pmid: null,
    doi: '10.1016/j.paid.2025.113240',
    sample: 'Cross-cultural DXA-derived male body ratings in China, Lithuania, and the UK',
    takeaway:
      'Showed that adiposity (optimal BMI ~23.2-24.8 kg/m2) acts as the primary gatekeeper across cultures; an average SWR around 1.57 helps, but broad shoulders cannot rescue excess body fat.',
  },
]
