export default function LibraryStyles() {
  return (
    <style>{`
      .lib-sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
      .lib-page {
        background: var(--void, #08090c);
        color: var(--bone, #f4f6f9);
        min-height: 100vh;
        padding-bottom: 40px;
      }
      .lib-page [hidden] {
        display: none !important;
      }
      .lib-wrap {
        width: min(1160px, calc(100% - 32px));
        margin: 0 auto;
      }
      .lib-crumbs {
        padding-top: 24px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        color: #808A99;
        font-size: 0.84rem;
        font-weight: 500;
      }
      .lib-crumbs a {
        color: #A8B3C2;
        text-decoration: none;
        transition: color 140ms ease;
      }
      .lib-crumbs a:hover,
      .lib-crumbs a:focus-visible {
        color: #FFD60A;
      }
      .lib-crumbs [aria-current="page"] {
        color: #F2F4F8;
      }
      .lib-hero {
        padding: 24px 0 34px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(280px, 360px);
        gap: 32px;
        align-items: center;
      }
      .lib-exercise-hero {
        padding: 20px 0 36px;
        display: grid;
        grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.85fr);
        gap: 34px;
        align-items: center;
      }
      .lib-hero h1,
      .lib-exercise-hero h1 {
        margin: 0 0 14px;
        color: var(--bone, #f4f6f9);
        font-size: clamp(2.1rem, 4.2vw, 3.2rem);
        line-height: 1.08;
        letter-spacing: -0.032em;
        font-weight: 700;
        text-wrap: balance;
      }
      .lib-hero p:not(.lib-eyebrow),
      .lib-lead {
        margin: 0;
        color: var(--fog, #9da6b5);
        font-size: clamp(1rem, 1.35vw, 1.08rem);
        line-height: 1.62;
        max-width: 60ch;
        text-wrap: pretty;
      }
      .lib-eyebrow {
        margin: 0 0 10px;
        color: var(--signal, #ffd60a);
        font-family: var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.74rem;
        font-weight: 500;
        letter-spacing: 0.07em;
        text-transform: uppercase;
      }
      .lib-meta-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 0 0 14px;
      }
      .lib-meta-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid #2A2E38;
        background: #12141A;
        color: #A8B3C2;
        font-size: 0.78rem;
        font-weight: 650;
        letter-spacing: 0.01em;
      }
      .lib-meta-pill-accent {
        border-color: rgba(255, 214, 10, 0.36);
        background: rgba(255, 214, 10, 0.09);
        color: #FFD60A;
      }
      .lib-spec-grid {
        margin: 22px 0 0;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 14px;
        overflow: hidden;
      }
      .lib-spec-cell {
        padding: 12px 16px;
        display: grid;
        gap: 4px;
        border-bottom: 1px solid #2A2E38;
      }
      .lib-spec-cell:nth-child(odd) {
        border-right: 1px solid #2A2E38;
      }
      .lib-spec-cell:nth-last-child(-n + 2) {
        border-bottom: 0;
      }
      .lib-spec-cell dt {
        margin: 0;
        color: #808A99;
        font-size: 0.72rem;
        font-weight: 750;
        letter-spacing: 0.06em;
        text-transform: uppercase;
      }
      .lib-spec-cell dd {
        margin: 0;
        color: #F2F4F8;
        font-size: 0.94rem;
        font-weight: 720;
        font-variant-numeric: tabular-nums;
        line-height: 1.35;
      }
      .lib-facts {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 14px;
        padding: 16px 18px;
        display: grid;
        gap: 10px;
        margin: 0;
      }
      .lib-facts div {
        display: flex;
        justify-content: space-between;
        gap: 14px;
      }
      .lib-facts dt {
        color: #808A99;
        font-size: 0.86rem;
      }
      .lib-facts dd {
        margin: 0;
        color: #F2F4F8;
        font-weight: 700;
        font-size: 0.9rem;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .lib-section {
        padding: 36px 0;
        border-top: 1px solid #2A2E38;
      }
      .lib-section h2 {
        margin: 0 0 16px;
        color: #F2F4F8;
        font-size: clamp(1.38rem, 2.8vw, 1.95rem);
        line-height: 1.15;
        letter-spacing: -0.022em;
        font-weight: 780;
        text-wrap: balance;
      }
      .lib-section h3 {
        margin: 0 0 8px;
        color: #F2F4F8;
        font-size: 1.04rem;
        font-weight: 720;
      }
      .lib-section p,
      .lib-section li {
        color: #A8B3C2;
        line-height: 1.65;
        font-size: 0.98rem;
      }
      .lib-section p {
        margin: 0 0 12px;
        max-width: 72ch;
      }
      .lib-section-head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px 18px;
        margin-bottom: 16px;
      }
      .lib-section-head h2 {
        margin: 0;
      }
      .lib-two {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 28px;
        align-items: start;
      }
      .lib-guide-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 18px;
        align-items: stretch;
      }
      .lib-guide-card {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 16px;
        padding: 22px 24px;
      }
      .lib-guide-kicker {
        display: block;
        margin-bottom: 6px;
        color: #FFD60A;
        font-size: 0.74rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .lib-guide-card h2 {
        margin-bottom: 18px;
        font-size: clamp(1.26rem, 2.2vw, 1.56rem);
      }
      .lib-steps {
        margin: 0;
        padding-left: 22px;
        display: grid;
        gap: 8px;
      }
      .lib-steps-numbered {
        list-style: none;
        counter-reset: step;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 14px;
      }
      .lib-steps-numbered li {
        counter-increment: step;
        display: grid;
        grid-template-columns: 28px minmax(0, 1fr);
        gap: 12px;
        align-items: start;
        color: #C7CFDB;
        font-size: 0.96rem;
        line-height: 1.6;
      }
      .lib-steps-numbered li::before {
        content: counter(step);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 8px;
        background: #1A1D24;
        border: 1px solid #2A2E38;
        color: #FFD60A;
        font-size: 0.8rem;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        margin-top: 1px;
      }
      .lib-mistakes {
        display: grid;
        gap: 14px;
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
      .lib-card {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 14px;
        padding: 18px;
      }
      .lib-card p {
        margin: 0;
        font-size: 0.94rem;
      }
      .lib-mistake-card {
        border: 1px solid #2A2E38;
        box-shadow: inset 3px 0 0 0 #FF8A3D;
        background: #12141A;
        border-radius: 14px;
        padding: 18px 18px 18px 20px;
        display: grid;
        gap: 8px;
        align-content: start;
      }
      .lib-mistake-badge {
        color: #FF8A3D;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .lib-mistake-card h3 {
        margin: 0;
        font-size: 1.03rem;
        color: #F2F4F8;
      }
      .lib-mistake-card p {
        margin: 0;
        font-size: 0.93rem;
        color: #A8B3C2;
      }
      .lib-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 12px;
      }
      .lib-alt-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
      }
      .lib-tools-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
      }
      .lib-faq-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
      }
      .lib-faq-card {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 14px;
        padding: 20px 22px;
      }
      .lib-faq-card h3 {
        margin: 0 0 10px;
        font-size: 1.04rem;
      }
      .lib-faq-card p {
        margin: 0;
        font-size: 0.95rem;
      }
      .lib-link-card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 8px;
        padding: 16px 18px;
        border-radius: 14px;
        background: #12141A;
        border: 1px solid #2A2E38;
        color: inherit;
        text-decoration: none;
        transition: border-color 140ms ease, background 140ms ease, transform 140ms ease;
      }
      .lib-link-card:hover,
      .lib-link-card:focus-visible {
        border-color: #FFD60A;
        background: #161921;
        transform: translateY(-1px);
      }
      .lib-link-card strong {
        color: #F2F4F8;
        font-size: 0.98rem;
        font-weight: 740;
        line-height: 1.3;
      }
      .lib-link-card span {
        color: #A8B3C2;
        font-size: 0.86rem;
        line-height: 1.45;
      }
      .lib-card-meta {
        color: #808A99;
        font-size: 0.78rem;
        font-weight: 650;
        font-variant-numeric: tabular-nums;
      }
      .lib-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .lib-chips > li > a,
      .lib-chips > li > span {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 7px 13px;
        border-radius: 999px;
        border: 1px solid #2A2E38;
        background: #12141A;
        color: #F2F4F8;
        text-decoration: none;
        font-size: 0.85rem;
        font-weight: 650;
        transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
      }
      .lib-chips > li > a:hover,
      .lib-chips > li > a:focus-visible {
        border-color: #FFD60A;
        color: #FFD60A;
      }
      .lib-chips > li > a.lib-chip-primary,
      .lib-chips > li > span.lib-chip-primary {
        border-color: rgba(255, 214, 10, 0.44);
        background: rgba(255, 214, 10, 0.08);
      }
      .lib-chips > li > a.lib-chip-secondary,
      .lib-chips > li > span.lib-chip-secondary {
        border-color: rgba(255, 138, 61, 0.36);
        background: rgba(255, 138, 61, 0.07);
      }
      .lib-chip-role {
        font-size: 0.72rem;
        font-weight: 750;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #808A99;
      }
      .lib-chip-primary .lib-chip-role {
        color: #FFD60A;
      }
      .lib-chip-secondary .lib-chip-role {
        color: #FF8A3D;
      }
      .lib-muscle-roles {
        display: grid;
        gap: 12px;
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 14px;
        padding: 18px 20px;
      }
      .lib-muscle-role-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .lib-muscle-role-row + .lib-muscle-role-row {
        padding-top: 12px;
        border-top: 1px solid #2A2E38;
      }
      .lib-muscle-role-label {
        font-size: 0.76rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.07em;
        color: #808A99;
      }
      .lib-table-wrap {
        overflow-x: auto;
        border: 1px solid #2A2E38;
        border-radius: 14px;
        background: #12141A;
      }
      .lib-table {
        width: 100%;
        border-collapse: collapse;
        min-width: 560px;
        table-layout: fixed;
      }
      .lib-table th:first-child,
      .lib-table td:first-child {
        width: 46%;
      }
      .lib-table th,
      .lib-table td {
        text-align: left;
        padding: 12px 14px;
        border-bottom: 1px solid #2A2E38;
        font-size: 0.93rem;
        color: #F2F4F8;
        vertical-align: top;
      }
      .lib-table th {
        color: #A8B3C2;
        font-weight: 700;
        font-size: 0.82rem;
        background: #1A1D24;
      }
      .lib-table tr:last-child td {
        border-bottom: 0;
      }
      .lib-table td a {
        color: #F2F4F8;
        text-decoration: none;
        border-bottom: 1px solid #FFD60A;
      }
      .lib-table td a:hover {
        color: #FFD60A;
      }
      .lib-table .lib-note {
        display: block;
        color: #808A99;
        font-size: 0.84rem;
        margin-top: 4px;
      }
      .lib-day {
        margin-bottom: 26px;
      }
      .lib-day-head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 10px 14px;
        margin-bottom: 10px;
      }
      .lib-day-head h3 {
        margin: 0;
        font-size: 1.16rem;
      }
      .lib-day-head span {
        color: #808A99;
        font-size: 0.88rem;
      }
      .lib-ranked-list {
        display: grid;
        gap: 12px;
      }
      .lib-ranked-card {
        display: grid;
        grid-template-columns: 44px minmax(0, 1fr);
        gap: 16px;
        align-items: start;
        padding: 18px 20px;
        border-radius: 14px;
        background: #12141A;
        border: 1px solid #2A2E38;
        color: inherit;
        text-decoration: none;
        transition: border-color 140ms ease, background 140ms ease, transform 140ms ease;
      }
      .lib-ranked-card:hover,
      .lib-ranked-card:focus-visible {
        border-color: #FFD60A;
        background: #161921;
        transform: translateY(-1px);
      }
      .lib-rank-num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 10px;
        background: #1A1D24;
        border: 1px solid #2A2E38;
        color: #FFD60A;
        font-weight: 800;
        font-size: 0.9rem;
        font-variant-numeric: tabular-nums;
      }
      .lib-ranked-head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 6px 14px;
        margin-bottom: 6px;
      }
      .lib-ranked-head strong {
        color: #F2F4F8;
        font-size: 1.06rem;
        font-weight: 760;
      }
      .lib-ranked-meta {
        color: #808A99;
        font-size: 0.84rem;
        font-weight: 650;
        font-variant-numeric: tabular-nums;
      }
      .lib-ranked-card p {
        margin: 0;
        color: #A8B3C2;
        font-size: 0.94rem;
        line-height: 1.55;
        max-width: 72ch;
      }
      .lib-cta {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 16px;
        padding: 22px;
        display: grid;
        gap: 12px;
      }
      .lib-cta-featured {
        border: 1px solid rgba(255, 214, 10, 0.3);
        box-shadow: inset 0 2px 0 0 #FFD60A;
        background: linear-gradient(180deg, rgba(255, 214, 10, 0.05) 0%, #12141A 48%);
        border-radius: 16px;
        padding: 24px;
        display: grid;
        gap: 14px;
      }
      .lib-cta h2,
      .lib-cta strong,
      .lib-cta-featured strong {
        margin: 0;
        color: #F2F4F8;
        font-size: 1.08rem;
      }
      .lib-cta p,
      .lib-cta-featured p {
        margin: 0;
        color: #A8B3C2;
        line-height: 1.6;
      }
      .lib-target-preview {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 12px;
        padding: 10px 12px;
        border-radius: 10px;
        background: #0A0C10;
        border: 1px solid #2A2E38;
        color: #F2F4F8;
        font-size: 0.85rem;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      .lib-target-tag {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 6px;
        background: rgba(0, 255, 135, 0.12);
        color: #00FF87;
        font-size: 0.74rem;
        font-weight: 800;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }
      .lib-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .lib-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 46px;
        padding: 0 20px;
        border-radius: 11px;
        text-decoration: none;
        font-weight: 800;
        font-size: 0.92rem;
        transition: background 140ms ease, border-color 140ms ease, transform 140ms ease;
      }
      .lib-button-primary {
        background: #FFD60A;
        color: #050507;
      }
      .lib-button-primary:hover,
      .lib-button-primary:focus-visible {
        background: #ffe047;
        transform: translateY(-1px);
      }
      .lib-button-secondary {
        border: 1px solid #2A2E38;
        background: #1A1D24;
        color: #F2F4F8;
      }
      .lib-button-secondary:hover,
      .lib-button-secondary:focus-visible {
        border-color: #FFD60A;
      }
      .lib-small {
        color: #808A99 !important;
        font-size: 0.84rem !important;
      }
      .lib-bars {
        display: grid;
        gap: 8px;
        max-width: 620px;
      }
      .lib-bar {
        display: grid;
        grid-template-columns: 110px 1fr 36px;
        gap: 10px;
        align-items: center;
        font-size: 0.9rem;
        color: #F2F4F8;
        font-variant-numeric: tabular-nums;
      }
      .lib-bar-track {
        height: 8px;
        background: #1A1D24;
        border-radius: 99px;
        overflow: hidden;
      }
      .lib-bar-fill {
        height: 100%;
        background: #FFD60A;
        border-radius: 99px;
      }
      .lib-anatomy-card {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 18px;
        padding: 16px;
        display: grid;
        gap: 14px;
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.42);
      }
      .lib-anatomy-stage {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        padding: 14px 12px 10px;
        border-radius: 12px;
        border: 1px solid rgba(42, 46, 56, 0.8);
        background: radial-gradient(circle at 50% 42%, rgba(255, 214, 10, 0.06), transparent 68%), #0A0C10;
      }
      .lib-anatomy-compact {
        width: 100%;
        padding: 12px 10px 10px;
        border-radius: 10px;
        border: 1px solid #222630;
        background: radial-gradient(circle at 50% 45%, rgba(255, 214, 10, 0.05), transparent 70%), #0A0C10;
        margin-bottom: 4px;
      }
      .lib-anatomy-stage-compact {
        padding: 0;
        border: 0;
        background: none;
        gap: 10px;
      }
      .lib-anatomy-figure {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .lib-anatomy-svg {
        width: 100%;
        max-width: 132px;
        height: auto;
        display: block;
      }
      .lib-anatomy-svg-compact {
        max-width: 82px;
      }
      .lib-anat-primary-glow {
        filter: drop-shadow(0 0 8px rgba(255, 214, 10, 0.28));
      }
      .lib-anatomy-label {
        font-size: 0.72rem;
        font-weight: 750;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #808A99;
      }
      .lib-anatomy-label-compact {
        font-size: 0.64rem;
      }
      .lib-anatomy-legend {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 18px;
        padding: 0 2px;
      }
      .lib-anatomy-legend-item {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 0.84rem;
      }
      .lib-anatomy-legend-role {
        color: #F2F4F8;
        font-weight: 720;
      }
      .lib-anatomy-legend-muscles {
        color: #A8B3C2;
      }
      .lib-diagram-dot {
        display: inline-block;
        width: 9px;
        height: 9px;
        border-radius: 999px;
        flex: none;
      }
      .lib-diagram-dot-primary {
        background: #FFD60A;
        box-shadow: 0 0 8px rgba(255, 214, 10, 0.45);
      }
      .lib-diagram-dot-secondary {
        background: #FF8A3D;
      }
      .lib-filter-bar {
        display: grid;
        gap: 14px;
        margin-top: 18px;
      }
      .lib-filter-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
      }
      .lib-search-input {
        flex: 1 1 260px;
        min-height: 44px;
        padding: 0 14px;
        border-radius: 11px;
        border: 1px solid #2A2E38;
        background: #12141A;
        color: #F2F4F8;
        font-size: 0.95rem;
      }
      .lib-search-input::placeholder {
        color: #808A99;
      }
      .lib-search-input:focus-visible {
        border-color: #FFD60A;
        outline: none;
      }
      .lib-filter-count {
        color: #808A99;
        font-size: 0.86rem;
        font-weight: 650;
        font-variant-numeric: tabular-nums;
      }
      .lib-filter-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .lib-filter-chip {
        appearance: none;
        cursor: pointer;
        padding: 6px 12px;
        border-radius: 999px;
        border: 1px solid #2A2E38;
        background: #12141A;
        color: #A8B3C2;
        font-size: 0.82rem;
        font-weight: 650;
        transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
      }
      .lib-filter-chip:hover {
        border-color: #808A99;
        color: #F2F4F8;
      }
      .lib-filter-chip[aria-pressed="true"] {
        border-color: #FFD60A;
        background: rgba(255, 214, 10, 0.12);
        color: #FFD60A;
      }
      .lib-empty-filter {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 14px;
        padding: 22px;
        color: #A8B3C2;
      }
      .lib-faq article {
        margin-bottom: 18px;
      }
      @media (max-width: 920px) {
        .lib-hero,
        .lib-exercise-hero,
        .lib-two,
        .lib-guide-grid,
        .lib-faq-grid {
          grid-template-columns: 1fr;
        }
        .lib-mistakes {
          grid-template-columns: 1fr;
        }
        .lib-alt-grid,
        .lib-tools-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 580px) {
        .lib-spec-cell {
          padding: 10px 12px;
        }
        .lib-spec-cell dd {
          font-size: 0.88rem;
        }
        .lib-alt-grid,
        .lib-tools-grid {
          grid-template-columns: 1fr;
        }
        .lib-ranked-card {
          grid-template-columns: 36px minmax(0, 1fr);
          gap: 12px;
          padding: 15px;
        }
        .lib-rank-num {
          width: 34px;
          height: 34px;
          font-size: 0.84rem;
        }
      }
    `}</style>
  )
}
