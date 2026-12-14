import { EYE_TRACKING_ROIS, WCR_ODDS_RATIOS } from './studyData.mjs'
import s from './study.module.css'

export default function EyeTrackingChart() {
  return (
    <div className={s.labCard}>
      <div className={s.labHeader}>
        <div>
          <p className={s.labKicker}>Figure 3 · Infrared Eye-Tracking (Garza, Heredia &amp; Cieslicka, 2017)</p>
          <h3 className={s.labTitle}>95.3% of Initial Body Fixations Land on Chest and Midriff</h3>
          <p className={s.labSub}>
            Self-reports can miss automatic visual scanning. Across 898 initial fixations by 90
            women, the chest captured 40.1% of all first glances (57.8% excluding the head) and the
            midriff captured 26.1% (37.6% excluding the head). Thighs, groin, and lower legs combined
            drew just 3.2%.
          </p>
        </div>
      </div>

      <div className={s.twoColCharts}>
        <div className={s.subPanel}>
          <h4 className={s.subPanelTitle}>First Fixations by Region of Interest (n = 898)</h4>
          <p className={s.subPanelSub}>
            Chi-square = 636.36, p &lt; 0.001. Chest also led visual return regressions, while the
            midriff logged the highest total fixation count across the viewing window.
          </p>
          <div className={s.eyeBarList}>
            {EYE_TRACKING_ROIS.map((item) => {
              const barClass =
                item.highlight === 'primary'
                  ? s.eyeBarFillPrimary
                  : item.highlight === 'neutral'
                    ? s.eyeBarFillNeutral
                    : s.eyeBarFillMuted
              return (
                <div key={item.roi} className={s.eyeBarItem}>
                  <div className={s.eyeBarMeta}>
                    <span className={s.eyeBarName}>{item.roi}</span>
                    <span className={s.eyeBarVal}>
                      {item.totalSharePct.toFixed(1)}% ({item.firstFixations})
                    </span>
                  </div>
                  <div className={s.eyeBarTrack}>
                    <div
                      className={barClass}
                      style={{ width: `${Math.max(1.5, (item.totalSharePct / 42) * 100)}%` }}
                    />
                  </div>
                  <span className={s.eyeBarRole}>
                    {item.role}
                    {item.bodyOnlySharePct !== null
                      ? ` · ${item.bodyOnlySharePct.toFixed(1)}% of body-only first fixations`
                      : ''}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className={s.subPanel}>
          <h4 className={s.subPanelTitle}>Attractiveness Odds Multiplier by Waist-to-Chest Ratio</h4>
          <p className={s.subPanelSub}>
            Logistic regression (Model chi-square = 1,220.54, p &lt; 0.001, Nagelkerke R2 = 0.30).
            Reference category: WCR 0.90 (straight torso = 1.0x baseline).
          </p>
          <div className={s.eyeBarList} style={{ gap: 18, marginTop: 18 }}>
            {WCR_ODDS_RATIOS.map((row) => (
              <div key={row.wcr} className={s.eyeBarItem}>
                <div className={s.eyeBarMeta}>
                  <span className={s.eyeBarName}>{row.wcr}</span>
                  <span className={s.eyeBarVal}>{row.odds.toFixed(2)}x odds</span>
                </div>
                <div className={s.eyeBarTrack} style={{ height: 14 }}>
                  <div
                    className={row.odds > 1 ? s.eyeBarFillPrimary : s.eyeBarFillMuted}
                    style={{ width: `${Math.max(7, (row.odds / 14.5) * 100)}%` }}
                  />
                </div>
                <span className={s.eyeBarRole}>
                  {row.wald > 0
                    ? `Beta = ${row.beta.toFixed(2)}, Wald = ${row.wald.toFixed(2)}, p < 0.001`
                    : 'Reference baseline category'}
                </span>
              </div>
            ))}
          </div>
          <p className={s.chartCaption} style={{ marginTop: 18 }}>
            Complementing front-view data, Dixson et al. (2014) tracked women viewing back-posed male
            bodies and found they discriminated upper-back-to-waist taper within the first 1,000 ms,
            dwelling heavily on excess midsection fat on endomorphic physiques.
          </p>
        </div>
      </div>
    </div>
  )
}
