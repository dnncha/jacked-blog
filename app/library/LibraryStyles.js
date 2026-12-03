export default function LibraryStyles() {
  return (
    <style>{`
      .lib-page {
        background: #050507;
        color: #F2F4F8;
        min-height: 100vh;
        padding-bottom: 12px;
      }
      .lib-wrap {
        width: min(1120px, calc(100% - 32px));
        margin: 0 auto;
      }
      .lib-crumbs {
        padding-top: 26px;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        color: #808A99;
        font-size: 0.86rem;
      }
      .lib-crumbs a { color: #A8B3C2; text-decoration: none; }
      .lib-crumbs a:hover { color: #FFD60A; }
      .lib-hero {
        padding: 26px 0 30px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(260px, 360px);
        gap: 32px;
        align-items: end;
      }
      .lib-hero h1 {
        margin: 0 0 14px;
        color: #F2F4F8;
        font-size: clamp(2.1rem, 4.8vw, 3.6rem);
        line-height: 1.02;
        letter-spacing: -0.025em;
        font-weight: 800;
      }
      .lib-hero p {
        margin: 0;
        color: #A8B3C2;
        font-size: 1.04rem;
        line-height: 1.65;
        max-width: 720px;
      }
      .lib-eyebrow {
        margin: 0 0 10px;
        color: #FFD60A;
        font-size: 0.82rem;
        font-weight: 700;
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
      .lib-facts div { display: flex; justify-content: space-between; gap: 14px; }
      .lib-facts dt { color: #808A99; font-size: 0.86rem; }
      .lib-facts dd { margin: 0; color: #F2F4F8; font-weight: 700; font-size: 0.9rem; text-align: right; }
      .lib-section {
        padding: 34px 0;
        border-top: 1px solid #2A2E38;
      }
      .lib-section h2 {
        margin: 0 0 16px;
        color: #F2F4F8;
        font-size: clamp(1.36rem, 3vw, 2rem);
        line-height: 1.15;
        letter-spacing: -0.02em;
        font-weight: 750;
      }
      .lib-section h3 {
        margin: 0 0 8px;
        color: #F2F4F8;
        font-size: 1.04rem;
        font-weight: 720;
      }
      .lib-section p, .lib-section li {
        color: #A8B3C2;
        line-height: 1.65;
        font-size: 0.99rem;
      }
      .lib-section p { margin: 0 0 12px; max-width: 760px; }
      .lib-two {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 28px;
        align-items: start;
      }
      .lib-steps { margin: 0; padding-left: 22px; display: grid; gap: 8px; }
      .lib-mistakes { display: grid; gap: 12px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .lib-card {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 14px;
        padding: 16px;
      }
      .lib-card p { margin: 0; font-size: 0.94rem; }
      .lib-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
        gap: 12px;
      }
      .lib-link-card {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 16px;
        border-radius: 14px;
        background: #12141A;
        border: 1px solid #2A2E38;
        color: inherit;
        text-decoration: none;
        transition: border-color 140ms ease;
      }
      .lib-link-card:hover, .lib-link-card:focus-visible { border-color: #FFD60A; }
      .lib-link-card strong { color: #F2F4F8; font-size: 0.98rem; font-weight: 720; }
      .lib-link-card span { color: #A8B3C2; font-size: 0.86rem; line-height: 1.45; }
      .lib-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
      .lib-chips a, .lib-chips span {
        display: inline-block;
        padding: 6px 12px;
        border-radius: 999px;
        border: 1px solid #2A2E38;
        background: #12141A;
        color: #F2F4F8;
        text-decoration: none;
        font-size: 0.85rem;
        font-weight: 650;
      }
      .lib-chips a:hover { border-color: #FFD60A; color: #FFD60A; }
      .lib-table-wrap { overflow-x: auto; border: 1px solid #2A2E38; border-radius: 14px; background: #12141A; }
      .lib-table { width: 100%; border-collapse: collapse; min-width: 560px; table-layout: fixed; }
      .lib-table th:first-child, .lib-table td:first-child { width: 46%; }
      .lib-table th, .lib-table td {
        text-align: left;
        padding: 12px 14px;
        border-bottom: 1px solid #2A2E38;
        font-size: 0.93rem;
        color: #F2F4F8;
        vertical-align: top;
      }
      .lib-table th { color: #A8B3C2; font-weight: 700; font-size: 0.82rem; background: #1A1D24; }
      .lib-table tr:last-child td { border-bottom: 0; }
      .lib-table td a { color: #F2F4F8; text-decoration: none; border-bottom: 1px solid #FFD60A; }
      .lib-table td a:hover { color: #FFD60A; }
      .lib-table .lib-note { display: block; color: #808A99; font-size: 0.84rem; margin-top: 4px; }
      .lib-day { margin-bottom: 26px; }
      .lib-day-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px 14px; margin-bottom: 10px; }
      .lib-day-head h3 { margin: 0; font-size: 1.16rem; }
      .lib-day-head span { color: #808A99; font-size: 0.88rem; }
      .lib-cta {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 16px;
        padding: 22px;
        display: grid;
        gap: 12px;
      }
      .lib-cta h2, .lib-cta strong { margin: 0; color: #F2F4F8; }
      .lib-cta p { margin: 0; color: #A8B3C2; line-height: 1.6; }
      .lib-actions { display: flex; flex-wrap: wrap; gap: 10px; }
      .lib-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 46px;
        padding: 0 18px;
        border-radius: 11px;
        text-decoration: none;
        font-weight: 800;
        font-size: 0.92rem;
      }
      .lib-button-primary { background: #FFD60A; color: #050507; }
      .lib-button-primary:hover { background: #ffe047; }
      .lib-button-secondary { border: 1px solid #2A2E38; background: #1A1D24; color: #F2F4F8; }
      .lib-button-secondary:hover { border-color: #FFD60A; }
      .lib-small { color: #808A99 !important; font-size: 0.84rem !important; }
      .lib-bars { display: grid; gap: 8px; max-width: 620px; }
      .lib-bar { display: grid; grid-template-columns: 110px 1fr 36px; gap: 10px; align-items: center; font-size: 0.9rem; color: #F2F4F8; }
      .lib-bar-track { height: 8px; background: #1A1D24; border-radius: 99px; overflow: hidden; }
      .lib-bar-fill { height: 100%; background: #FFD60A; border-radius: 99px; }
      .lib-diagram-panel {
        border: 1px solid #2A2E38;
        background: #12141A;
        border-radius: 14px;
        padding: 16px;
        display: grid;
        gap: 10px;
      }
      .lib-diagram-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        font-size: 0.82rem;
        color: #A8B3C2;
      }
      .lib-diagram-dot {
        display: inline-block;
        width: 10px;
        height: 10px;
        border-radius: 999px;
        margin-right: 6px;
      }
      .lib-faq article { margin-bottom: 18px; }
      @media (max-width: 820px) {
        .lib-hero, .lib-two { grid-template-columns: 1fr; }
        .lib-mistakes { grid-template-columns: 1fr; }
      }
    `}</style>
  )
}
