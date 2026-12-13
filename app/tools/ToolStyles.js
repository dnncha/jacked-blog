export default function ToolStyles() {
  return (
    <style>{`
      .tools-page {
        background: var(--void, #08090c);
        color: var(--bone, #f4f6f9);
        min-height: 100vh;
      }
      .tools-wrap {
        width: min(1120px, calc(100% - 32px));
        margin: 0 auto;
      }
      .tools-hero {
        padding: 52px 0 30px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(280px, 380px);
        gap: 32px;
        align-items: end;
      }
      .tools-hero h1 {
        margin: 0 0 14px;
        color: #F2F4F8;
        font-size: clamp(2.2rem, 5vw, 3.8rem);
        line-height: 1;
        letter-spacing: -0.025em;
        font-weight: 800;
      }
      .tools-hero p {
        margin: 0;
        color: #A8B3C2;
        font-size: 1.02rem;
        line-height: 1.62;
        max-width: 720px;
      }
      .tools-signal {
        border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
        background: var(--ink, #0f1116);
        border-radius: 14px;
        padding: 16px 18px;
        color: var(--fog, #9da6b5);
        font-size: 0.94rem;
        font-weight: 500;
        line-height: 1.55;
      }
      .tools-signal a {
        color: var(--signal, #ffd60a);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
      .tools-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 14px;
      }
      .tool-link-card {
        display: flex;
        min-height: 156px;
        flex-direction: column;
        justify-content: space-between;
        padding: 20px;
        border-radius: 16px;
        background: var(--ink, #0f1116);
        border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
        color: inherit;
        text-decoration: none;
        transition: border-color 140ms ease, background-color 140ms ease;
      }
      .tool-link-card:hover,
      .tool-link-card:focus-visible {
        border-color: rgba(255, 255, 255, 0.28);
        background: var(--graphite, #151820);
      }
      .tool-link-card strong {
        color: #F2F4F8;
        font-size: 1.04rem;
        font-weight: 720;
      }
      .tool-link-card p {
        color: #A8B3C2;
        margin: 10px 0 18px;
        line-height: 1.55;
        font-size: 0.94rem;
      }
      .tool-link-card span {
        color: #FFD60A;
        font-weight: 720;
      }
      .tool-section {
        padding: 38px 0;
        border-top: 1px solid #2A2E38;
      }
      .tool-section h2 {
        margin: 0 0 18px;
        color: #F2F4F8;
        font-size: clamp(1.42rem, 3.2vw, 2.2rem);
        line-height: 1.12;
        letter-spacing: -0.02em;
        font-weight: 750;
      }
      .tool-workspace {
        display: grid;
        grid-template-columns: minmax(0, 1.02fr) minmax(320px, 0.98fr);
        gap: 18px;
        align-items: start;
        padding: 24px 0 54px;
      }
      .tool-card,
      .tool-result-card {
        border-radius: 16px;
        border: 1px solid #2A2E38;
        background: #12141A;
      }
      .tool-card {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        padding: 20px;
      }
      .tool-card-head,
      .tool-field-wide {
        grid-column: 1 / -1;
      }
      .tool-card-head {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: baseline;
        padding-bottom: 6px;
      }
      .tool-card-head h2 {
        margin: 0;
        color: #F2F4F8;
        font-size: 1rem;
        font-weight: 720;
      }
      .tool-card-head span,
      .tool-kicker {
        color: #808A99;
        font-size: 0.78rem;
        font-weight: 700;
      }
      .tool-field {
        display: grid;
        gap: 6px;
      }
      .tool-field span {
        color: #A8B3C2;
        font-size: 0.84rem;
        font-weight: 650;
      }
      .tool-field input,
      .tool-field textarea,
      .tool-field select {
        min-height: 44px;
        width: 100%;
        box-sizing: border-box;
        border-radius: 10px;
        border: 1px solid #2A2E38;
        background: #0A0C10;
        color: #F2F4F8;
        padding: 0 12px;
        font-size: 0.96rem;
      }
      .tool-field textarea {
        min-height: 180px;
        padding: 12px;
        resize: vertical;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        line-height: 1.5;
      }
      .tool-field input:focus,
      .tool-field textarea:focus,
      .tool-field select:focus {
        border-color: #FFD60A;
      }
      .tool-primary,
      .tool-secondary {
        min-height: 46px;
        border-radius: 10px;
        padding: 0 18px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 780;
        cursor: pointer;
        text-decoration: none;
        font-size: 0.94rem;
      }
      .tool-primary {
        border: 1px solid #FFD60A;
        background: #FFD60A;
        color: #050507;
        grid-column: 1 / -1;
      }
      .tool-primary:hover {
        background: #ffe047;
      }
      .tool-secondary {
        border: 1px solid #2A2E38;
        background: #1A1D24;
        color: #F2F4F8;
      }
      .tool-result-card {
        position: sticky;
        top: 88px;
        padding: 22px;
      }
      .tool-result-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        margin-bottom: 10px;
      }
      .tool-result-cta {
        flex: 0 0 auto;
        min-height: 42px;
        padding: 0 14px;
        font-size: 0.84rem;
        grid-column: auto;
      }
      .tool-result-handoff {
        margin: 0 0 12px;
        color: #F2F4F8 !important;
        font-weight: 700;
      }
      .tool-result-card h2 {
        margin: 8px 0 12px;
        color: #FFD60A;
        font-size: clamp(1.55rem, 3.8vw, 2.55rem);
        line-height: 1.06;
        letter-spacing: -0.02em;
        font-weight: 800;
      }
      .tool-result-card p {
        color: #A8B3C2;
        line-height: 1.62;
      }
      .tool-muted {
        color: #808A99 !important;
        font-size: 0.92rem;
      }
      .tool-result-line {
        display: flex;
        justify-content: space-between;
        gap: 14px;
        padding: 12px 0;
        border-top: 1px solid #2A2E38;
      }
      .tool-result-line span {
        color: #808A99;
      }
      .tool-result-line strong {
        color: #F2F4F8;
        text-align: right;
      }
      .tool-result-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 12px;
      }
      .rir-table {
        overflow-x: auto;
        border: 1px solid #2A2E38;
        border-radius: 10px;
      }
      .rir-table table {
        border-collapse: collapse;
        min-width: 560px;
        width: 100%;
      }
      .rir-table th,
      .rir-table td {
        padding: 8px;
        border-bottom: 1px solid #2A2E38;
        text-align: right;
        font-size: 0.86rem;
      }
      .rir-table th {
        color: #FFD60A;
      }
      .rir-table td {
        color: #F2F4F8;
      }
      .mini-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0 14px;
      }
      .warmup-list {
        display: grid;
        gap: 8px;
      }
      .warmup-list div {
        display: flex;
        justify-content: space-between;
        border: 1px solid #2A2E38;
        border-radius: 10px;
        padding: 12px;
        background: #0A0C10;
      }
      .warmup-list strong {
        color: #F2F4F8;
      }
      .warmup-list span {
        color: #808A99;
      }
      .split-day-list {
        display: grid;
        gap: 12px;
        margin-top: 14px;
      }
      .split-day-card {
        border: 1px solid #2A2E38;
        border-radius: 10px;
        background: #0A0C10;
        overflow: hidden;
      }
      .split-day-card header {
        display: flex;
        justify-content: space-between;
        gap: 14px;
        align-items: flex-start;
        padding: 12px;
        border-bottom: 1px solid #2A2E38;
      }
      .split-day-card header div {
        display: grid;
        gap: 3px;
      }
      .split-day-card header strong {
        color: #F2F4F8;
        font-weight: 750;
      }
      .split-day-card header span,
      .split-day-card header em {
        color: #A8B3C2;
        font-size: 0.86rem;
        font-style: normal;
      }
      .split-day-card header em {
        flex: 0 0 auto;
        color: #FFD60A;
        font-weight: 720;
      }
      .split-exercise-list {
        display: grid;
      }
      .split-exercise-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto auto;
        gap: 10px;
        align-items: baseline;
        padding: 9px 12px;
      }
      .split-exercise-row + .split-exercise-row {
        border-top: 1px solid #2A2E38;
      }
      .split-exercise-row strong {
        color: #F2F4F8;
        font-size: 0.92rem;
      }
      .split-exercise-row span {
        color: #FFD60A;
        font-size: 0.86rem;
        font-weight: 720;
        white-space: nowrap;
      }
      .split-exercise-row em {
        color: #808A99;
        font-size: 0.84rem;
        font-style: normal;
        white-space: nowrap;
      }
      .split-volume-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        margin-top: 14px;
      }
      .split-volume-grid div {
        display: grid;
        gap: 2px;
        border: 1px solid #2A2E38;
        border-radius: 10px;
        padding: 10px;
        background: #1A1D24;
      }
      .split-volume-grid strong {
        color: #F2F4F8;
        font-size: 0.88rem;
      }
      .split-volume-grid span {
        color: #FFD60A;
        font-size: 0.9rem;
        font-weight: 720;
      }
      .split-volume-grid em {
        color: #808A99;
        font-size: 0.82rem;
        font-style: normal;
      }
      .split-rules {
        display: grid;
        gap: 8px;
        margin-top: 14px;
      }
      .split-rules p {
        margin: 0;
        padding-left: 12px;
        border-left: 2px solid #FFD60A;
      }
      .volume-list,
      .swap-list,
      .standards-list {
        display: grid;
        gap: 8px;
        margin-top: 12px;
      }
      .volume-list div,
      .swap-list div,
      .standards-list div {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 4px 12px;
        border: 1px solid #2A2E38;
        border-radius: 10px;
        padding: 12px;
        background: #0A0C10;
      }
      .swap-list div {
        grid-template-columns: 1fr;
      }
      .standards-list div {
        grid-template-columns: 1fr auto auto;
        align-items: baseline;
      }
      .standards-list div.is-current {
        border-color: #FFD60A;
        background: #1A1D24;
      }
      .volume-list strong,
      .swap-list strong,
      .standards-list strong {
        color: #F2F4F8;
      }
      .volume-list span,
      .standards-list span {
        color: #FFD60A;
        font-weight: 720;
      }
      .volume-list em,
      .swap-list span,
      .standards-list em {
        grid-column: 1 / -1;
        color: #A8B3C2;
        font-style: normal;
        font-size: 0.9rem;
      }
      .standards-list em {
        grid-column: auto;
      }
      .copy-blocks {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(280px, 0.7fr);
        gap: 26px;
      }
      .copy-blocks h2,
      .copy-blocks h3 {
        color: #F2F4F8;
        margin: 0 0 10px;
      }
      .copy-blocks p,
      .copy-blocks li {
        color: #A8B3C2;
        line-height: 1.7;
      }
      .copy-list {
        display: grid;
        gap: 16px;
      }
      .copy-list article {
        padding-bottom: 16px;
        border-bottom: 1px solid #2A2E38;
      }
      .related-tools {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .related-tools a {
        padding: 7px 13px;
        border-radius: 999px;
        border: 1px solid var(--hairline-strong, rgba(255, 255, 255, 0.14));
        background: var(--ink, #0f1116);
        color: var(--fog, #9da6b5);
        font-size: 0.84rem;
        font-weight: 500;
        text-decoration: none;
        transition: border-color 140ms ease, color 140ms ease;
      }
      .related-tools a:hover,
      .related-tools a:focus-visible {
        border-color: rgba(255, 255, 255, 0.28);
        color: var(--bone, #f4f6f9);
      }
      .tool-cta-band {
        background: #12141A;
        border-top: 1px solid #2A2E38;
        color: #F2F4F8;
        padding: 44px 0;
      }
      .tool-cta-band h2 {
        margin: 0 0 10px;
        color: #F2F4F8;
      }
      .tool-cta-band p {
        color: #A8B3C2;
        max-width: 760px;
        line-height: 1.65;
      }
      @media (max-width: 820px) {
        .tools-hero,
        .tool-workspace,
        .copy-blocks {
          grid-template-columns: 1fr;
        }
        .tool-card {
          grid-template-columns: 1fr;
        }
        .tool-result-card {
          position: static;
        }
        .tool-result-head {
          align-items: stretch;
          flex-direction: column;
        }
        .tool-result-cta {
          width: 100%;
        }
        .split-exercise-row {
          grid-template-columns: minmax(0, 1fr) auto;
        }
        .split-exercise-row em {
          grid-column: 1 / -1;
        }
        .split-volume-grid {
          grid-template-columns: 1fr;
        }
        .tools-hero {
          padding-top: 44px;
        }
      }
    `}</style>
  )
}
